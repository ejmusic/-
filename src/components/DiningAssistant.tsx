import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, X, MessageSquare, Flame, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export function DiningAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-welcome",
      role: "assistant",
      content: "안녕하세요! 정화예대 대학로 캠퍼스 전용 미식 비서 **Vibrant Hearth(정화의 화로)**입니다. 🔥\n\n한식, 양식, 중식, 일식 중 어떤 맛집이 궁금하신가요? 매운 음식이 당기시나요, 아니면 데이트하기 조용한 장소가 필요하신가요?\n\n이곳 5대 한라산 솥밥, 프리미엄 돈카츠, 빈티지 뇨끼, 시그니처 닭볶음탕, 백년 전통 중식당에 대해 상세한 추천이나 메뉴 추천, 대기안내를 도와드릴게요!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const sendPrompt = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setApiError(null);
    const userMsgId = `mu-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages })
      });

      if (!response.ok) {
        throw new Error("서버와의 통신이 원활하지 않습니다.");
      }

      const data = await response.json();

      const aiMsgId = `ma-${Date.now()}`;
      setMessages(prev => [
        ...prev,
        {
          id: aiMsgId,
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setApiError("AI가 화로의 열정 온도를 조절하는 데 문제가 발생했습니다. (Settings > Secrets에서 GEMINI_API_KEY를 등록해보세요!)");
      
      // Push fallback info on connection failure
      const fallbackMsgId = `ma-fallback-${Date.now()}`;
      setMessages(prev => [
        ...prev,
        {
          id: fallbackMsgId,
          role: "assistant",
          content: "⚠️ **알림: AI 응답 지연**\n\n현재 로컬 오프라인 모드입니다. 대학로 캠퍼스 점심 추천 리스트:\n- **가장 가까운 곳**: 진아춘(90m, 중식), 정돈(120m, 돈카츠)\n- **정갈한 혼밥/부모님 동반**: 솔솥(솥밥, 누룽지 서비스)\n- **연인/동기 데이트**: 이매리 (트러플 뇨끼 및 수비드 스테이크)\n- **매운 보양 요리**: 메밀향 그집 (닭볶음탕과 한라산 메밀전 싸묵기)\n\n어떤 메뉴를 상세히 조회해볼까요? 왼쪽 카드에서 클릭하여 즉시 실시간 '예약/줄서기'를 진행해보세요!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendPrompt(inputValue);
    }
  };

  const starterPrompts = [
    { text: "🏫 정화예대에서 제일 가까운 곳 추천", icon: "📍" },
    { text: "💑 데이트 코스로 이매리 뇨끼 어때?", icon: "✨" },
    { text: "🔥 매콤 칼칼한 뒷풀이 장소 찾기", icon: "🌶️" },
    { text: "🍱 정돈 웨이팅 줄이기 비법은?", icon: "⏳" }
  ];

  return (
    <>
      {/* Floating Action Button with pulsing warm ring */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-tr from-amber-600 to-rose-700 text-stone-100 p-4 rounded-full shadow-2xl hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all focus:outline-none flex items-center justify-center group"
      >
        <div className="absolute -inset-1.5 rounded-full bg-amber-500/20 group-hover:bg-amber-500/35 animate-ping pointer-events-none" />
        {isOpen ? (
          <X className="w-6 h-6 rotate-90 transition-transform duration-300" />
        ) : (
          <div className="flex items-center gap-1.5 px-1">
            <Flame className="w-5 h-5 animate-pulse text-amber-300" />
            <span className="font-sans font-semibold text-xs tracking-wide">미식 AI</span>
          </div>
        )}
      </button>

      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[550px] z-50 bg-white border border-stone-200 shadow-2xl rounded-2xl overflow-hidden flex flex-col md:max-w-[calc(100vw-2rem)]">
          {/* Header Panel */}
          <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-amber-950 p-4 flex items-center justify-between text-stone-100 border-b border-stone-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center shadow-md">
                <Flame className="w-5 h-5 text-amber-200 animate-pulse" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-stone-100 tracking-tight">
                  Vibrant Hearth Dining AI
                </h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] text-stone-400 font-medium">캠퍼스 실시간 가이드 온라인</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-stone-200 transition-colors p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Grid */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-stone-50/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 max-w-[85%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Icon wrapper */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                    m.role === "user"
                      ? "bg-stone-300/80 text-stone-700"
                      : "bg-gradient-to-tr from-stone-800 to-stone-950 text-amber-400"
                  }`}
                >
                  {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className="flex flex-col gap-0.5">
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed font-sans whitespace-pre-wrap shadow-sm ${
                      m.role === "user"
                        ? "bg-amber-600 text-stone-50 rounded-tr-none"
                        : "bg-white text-stone-800 border border-stone-200 rounded-tl-none"
                    }`}
                  >
                    {/* Render basic markdown bolding easily */}
                    {m.content.split("**").map((chunk, idx) => {
                      if (idx % 2 === 1) {
                        return <strong key={idx} className="font-bold text-amber-800 dark:text-amber-500">{chunk}</strong>;
                      }
                      return chunk;
                    })}
                  </div>
                  <span
                    className={`text-[9px] text-stone-400 font-mono tracking-tight mt-0.5 ${
                      m.role === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Simulated Typist Indicator */}
            {isLoading && (
              <div className="flex gap-2.5 max-w-[85%] mr-auto items-center">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-stone-800 to-stone-950 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-amber-400 animate-pulse" />
                </div>
                <div className="bg-white border border-stone-100 shadow-sm rounded-2xl rounded-tl-none px-4 py-3 flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Error display */}
            {apiError && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2 text-stone-700 text-xs">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-normal">{apiError}</p>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Starter Quick Actions */}
          <div className="px-3 py-2 bg-stone-100 border-t border-b border-stone-200/60 overflow-x-auto flex gap-2 scrollbar-none">
            {starterPrompts.map((p) => (
              <button
                key={p.text}
                onClick={() => sendPrompt(p.text)}
                className="shrink-0 bg-white border border-stone-300/80 hover:border-amber-500 hover:text-amber-700 px-3 py-1.5 rounded-full text-[10.5px] text-stone-600 font-medium flex items-center gap-1 transition-all shadow-sm"
              >
                <span>{p.icon}</span>
                <span>{p.text}</span>
              </button>
            ))}
          </div>

          {/* Message Input Form */}
          <div className="p-3 bg-white flex items-center gap-2 border-t border-stone-200">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="예: 정화예대 연극연습 끝나고 뒷풀이할 곳"
              className="flex-1 px-3.5 py-2 border border-stone-300 rounded-xl text-xs focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-none text-stone-800"
            />
            <button
              onClick={() => sendPrompt(inputValue)}
              disabled={!inputValue.trim()}
              className="bg-stone-900 border border-stone-950 text-amber-400 hover:bg-stone-850 hover:text-amber-300 p-2 rounded-xl transition-all disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default DiningAssistant;
