import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { RESTAURANTS } from "./src/data";
import { Waitlist, Reservation } from "./src/types";

// In-memory mock database for waitlists and reservations
let mockWaitlists: Waitlist[] = [];
let mockReservations: Reservation[] = [];

// Initialize GoogleGenAI client lazily to avoid startup crashes if key is missing/delayed
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instruction to guide the Gemini Dining Assistant
const SYSTEM_INSTRUCTION = `You are 'Vibrant Hearth', the official AI Culinary Assistant for Jeonghwa Arts University Daehangno Campus (정화예대 대학로 캠퍼스).
Your main goal is to recommend local food hotspots and help students, staff, and visitors select, customize, or simulate booking a table.
Use a warm, friendly, polite, and helpful tone (prefer Korean language default unless the user prompts in another language). Use appropriate food-related expressions.

Here is the exact restaurant guide database you must ground your knowledge in:
${JSON.stringify(RESTAURANTS, null, 2)}

Instructions for answering:
1. Always base operating hours, menus, prices, distance, ratings, and features on this database.
2. If the user asks for suggestions, ask them questions about their preference (e.g., budget, cuisine: Korean/Japanese/Western/Chinese, mood: date/group/solo dining) to narrow it down, or present options tailored to their request.
3. Be conversational, clean, and use markdown (like lists or bolding) to format lists beautifully.
4. If asked about a restaurant or location not in the database, politely state that you currently specialize in the top curated choices around Jeonghwa Arts University Daehangno Campus, but you're happy to talk about Solsot, Jeongdon, E-Mary, Buckwheat Scent House (메밀향 그집), or Jin-a-chun (진아춘).
5. Explain menus and signature items like an executive chef. Mention the exact prices to set correct expectations.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes: Get all restaurants
  app.get("/api/restaurants", (req, res) => {
    try {
      res.json(RESTAURANTS);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // API Routes: Get a single restaurant by ID
  app.get("/api/restaurants/:id", (req, res) => {
    try {
      const restaurant = RESTAURANTS.find((r) => r.id === req.params.id);
      if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      res.json(restaurant);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // AI Dining Assistant chat handler
  app.post("/api/assistant", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array provided." });
    }

    try {
      const ai = getAiClient();

      // Format previous messages for standard chat
      // Map 'user' to 'user' and 'assistant' to 'model' for the Gemini API
      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const lastMessage = messages[messages.length - 1]?.content;

      // Call Gemini API with grounding system instructions
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "죄송합니다. 답변을 생성하지 못했습니다. 다시 시도해 주세요.";

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({
        error: error.message || "Internal assistant error.",
        fallback: "안녕하세요! 정화예대 맛집 도우미 'Vibrant Hearth' 비서입니다. 현재 AI 서비스 서버가 연결 작업 중입니다. 수동 안내 및 예약 신청은 정상 이용할 수 있어요!"
      });
    }
  });

  // Waitlist endpoints (In-memory mock state)
  app.get("/api/waitlist/:restaurantId", (req, res) => {
    const list = mockWaitlists.filter(w => w.restaurantId === req.params.restaurantId && w.status === "waiting");
    res.json(list);
  });

  app.post("/api/waitlist", (req, res) => {
    const { restaurantId, userName, partySize, phone } = req.body;
    if (!restaurantId || !userName || !partySize || !phone) {
      return res.status(400).json({ error: "Missing required fields for waitlist." });
    }

    const rest = RESTAURANTS.find(r => r.id === restaurantId);
    if (!rest) {
      return res.status(404).json({ error: "Restaurant not found." });
    }

    const currentWaiting = mockWaitlists.filter(w => w.restaurantId === restaurantId && w.status === "waiting");
    const queueNumber = currentWaiting.length + 1;

    const newWait: Waitlist = {
      id: `w-${Date.now()}`,
      restaurantId,
      restaurantName: rest.nameKo,
      userName,
      partySize: Number(partySize),
      phone,
      queueNumber,
      status: "waiting"
    };

    mockWaitlists.push(newWait);
    res.json(newWait);
  });

  // Simulate tick down of waitlist (advance queue for immersion effect)
  app.post("/api/waitlist/:id/advance", (req, res) => {
    const item = mockWaitlists.find(w => w.id === req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Waitlist item not found." });
    }

    item.status = "called";
    // Adjust queue numbers of remaining items in waitlist
    mockWaitlists.filter(w => w.restaurantId === item.restaurantId && w.status === "waiting").forEach(w => {
      if (w.queueNumber > 1) w.queueNumber -= 1;
    });

    res.json(item);
  });

  // Reservations endpoints
  app.get("/api/reservations", (req, res) => {
    res.json(mockReservations);
  });

  app.post("/api/reservations", (req, res) => {
    const { restaurantId, userName, partySize, date, time } = req.body;
    if (!restaurantId || !userName || !partySize || !date || !time) {
      return res.status(400).json({ error: "Missing required fields for reservation." });
    }

    const rest = RESTAURANTS.find(r => r.id === restaurantId);
    if (!rest) {
      return res.status(404).json({ error: "Restaurant not found." });
    }

    const newRes: Reservation = {
      id: `r-${Date.now()}`,
      restaurantId,
      restaurantName: rest.nameKo,
      userName,
      partySize: Number(partySize),
      date,
      time,
      status: "confirmed" // Auto confirm for simulated immersion
    };

    mockReservations.push(newRes);
    res.json(newRes);
  });

  // Vite Integration: Handle Asset Serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Vibrant Hearth core backend running perfectly on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical: Failed to launch Vibrant Hearth server", err);
});
