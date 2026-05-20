import React, { useState, useEffect } from "react";
import { Search, Compass, GraduationCap, ArrowUpDown, HelpCircle, RefreshCw } from "lucide-react";
import { RESTAURANTS } from "./data";
import { Restaurant } from "./types";
import { CampusMap } from "./components/CampusMap";
import { RestaurantCard } from "./components/RestaurantCard";
import { RestaurantDetail } from "./components/RestaurantDetail";
import { DiningAssistant } from "./components/DiningAssistant";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"distance" | "rating" | "reviews">("distance");

  const [restaurants, setRestaurants] = useState<Restaurant[]>(RESTAURANTS);

  // Load live updated waitlist counts for display
  const [waitlistCounts, setWaitlistCounts] = useState<{ [key: string]: number }>({});

  const fetchWaitlistCounts = async () => {
    try {
      const counts: { [key: string]: number } = {};
      for (const r of RESTAURANTS) {
        const res = await fetch(`/api/waitlist/${r.id}`);
        if (res.ok) {
          const waitlist = await res.json();
          counts[r.id] = waitlist.length;
        }
      }
      setWaitlistCounts(counts);
    } catch (err) {
      console.error("Failed to fetch fresh waitlist counts", err);
    }
  };

  useEffect(() => {
    fetchWaitlistCounts();
    const interval = setInterval(fetchWaitlistCounts, 7000);
    return () => clearInterval(interval);
  }, []);

  // Filter & Sort Logic
  const filteredAndSortedRestaurants = restaurants
    .filter((r) => {
      // Category filter
      if (activeCategory !== "All" && r.category !== activeCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesName = r.nameKo.toLowerCase().includes(q) || r.name.toLowerCase().includes(q);
        const matchesTagline = r.tagline.toLowerCase().includes(q);
        const matchesFeature = r.features.some((f) => f.toLowerCase().includes(q));
        const matchesMenu = r.menu.some((m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
        return matchesName || matchesTagline || matchesFeature || matchesMenu;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "distance") {
        return a.distance - b.distance; // Ascending order
      }
      if (sortBy === "rating") {
        return b.rating - a.rating; // Descending order
      }
      if (sortBy === "reviews") {
        return b.reviewCount - a.reviewCount; // Descending order
      }
      return 0;
    });

  const selectedRestaurant = restaurants.find((r) => r.id === selectedId);

  return (
    <div className="bg-[#f7f6f2] text-stone-900 min-h-screen relative font-sans antialiased selection:bg-amber-100 flex flex-col">
      {/* Dynamic Navigation and Detail layer Switch */}
      {selectedRestaurant ? (
        <RestaurantDetail
          restaurant={selectedRestaurant}
          onBack={() => {
            setSelectedId(null);
            fetchWaitlistCounts();
          }}
        />
      ) : (
        /* MAIN DASHBOARD HOME */
        <main className="flex-1 pb-24">
          
          {/* 1. Header Hero Panel with Authentic Warm Slate Styling */}
          <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-amber-950 text-stone-100 border-b border-stone-850">
            <div className="max-w-7xl mx-auto px-6 py-8 md:py-12 space-y-6">
              
              {/* Logo / Top section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-amber-500" />
                    <span className="font-sans font-bold text-xs tracking-wider uppercase text-amber-400">
                      정화예술대학교 대학로 캠퍼스 미식 안내
                    </span>
                  </div>
                  <h1 className="font-sans font-black text-2.5xl md:text-4xl text-stone-100 tracking-tight leading-none pt-1">
                    Vibrant Hearth <span className="text-amber-500 font-medium">정화의 화로</span>
                  </h1>
                </div>

                {/* Simulated Student Portal Badge Info */}
                <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl py-3 px-4.5 flex items-center gap-3.5 shadow-md">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/30 border border-amber-500/30 flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-amber-400 animate-pulse" />
                  </div>
                  <div className="font-sans text-xs">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-stone-200">정화예대 학생 인증됨</span>
                      <span className="w-2 h-2 rounded bg-emerald-500 animate-ping" />
                    </div>
                    <span className="text-[10px] text-stone-400">대학로 학식 제휴 할인 가맹점 조회 가능</span>
                  </div>
                </div>
              </div>

              {/* Tagline details */}
              <p className="font-sans text-stone-300 text-sm max-w-2xl leading-normal mt-1">
                정화예대 로컬 캠퍼스 반경 400m 이내, 수요미식회 극찬 맛집부터 아늑한 데이트 비스트로, 백년 전통 노포 화상까지! 우리 손으로 공들여 선정한 명품 5대 핵심 가이드입니다.
              </p>

              {/* Dynamic Filtering Row (Cuisine switcher & Search) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-stone-800">
                
                {/* Search input bar */}
                <div className="relative md:col-span-2 flex items-center">
                  <Search className="w-4.5 h-4.5 text-stone-400 absolute left-4.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="매장명, 메뉴 (돈까스, 뇨끼, 솥밥, 짜장면, 닭볶음탕), 특징 태그 검색..."
                    className="w-full pl-12 pr-4 py-3 bg-stone-800/50 border border-stone-700/80 rounded-xl text-xs text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-amber-500/80 focus:border-amber-500/80 transition-all shadow-inner"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 text-[10px] font-mono text-stone-400 hover:text-stone-200"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Sorby selection grid */}
                <div className="relative flex items-center bg-stone-800/50 border border-stone-700/80 rounded-xl px-4 py-1 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-sans text-xs text-stone-300">
                    <ArrowUpDown className="w-4 h-4 text-stone-400 shrink-0" />
                    <span>정렬 기준:</span>
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-xs text-stone-100 font-sans border-0 focus:outline-none focus:ring-0 cursor-pointer text-amber-400 font-bold"
                  >
                    <option value="distance" className="bg-stone-900 text-stone-100">가까운 거리순</option>
                    <option value="rating" className="bg-stone-900 text-stone-100">평점 높은순</option>
                    <option value="reviews" className="bg-stone-900 text-stone-100">리뷰 많은순</option>
                  </select>
                </div>
              </div>

              {/* Category selector pill badges */}
              <div className="flex flex-wrap items-center gap-2 pt-2 select-none">
                {[
                  { id: "All", label: "전체 미식" },
                  { id: "Korean", label: "한식 (K-Food)" },
                  { id: "Japanese", label: "일식 (Japanese)" },
                  { id: "Chinese", label: "중식 (Chinese)" },
                  { id: "Western", label: "양식 (Western)" }
                ].map((cat) => {
                  const isSelected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-4.5 py-2 rounded-xl text-xs font-sans font-bold tracking-wide border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-amber-500 border-amber-600 text-stone-950 font-black shadow-md scale-102"
                          : "bg-stone-800/80 border-stone-700 text-stone-300 hover:bg-stone-750 hover:text-stone-100"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Campus Map & Grid content */}
          <div className="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Map Column (Left or top) */}
            <div className="lg:col-span-1 lg:sticky lg:top-6 space-y-4">
              <CampusMap
                restaurants={RESTAURANTS}
                selectedId={selectedId}
                onSelect={(id) => setSelectedId(id)}
              />

              {/* Helpful Student Tip Card */}
              <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-5 shadow-sm font-sans relative overflow-hidden">
                <div className="absolute right-[-10px] bottom-[-10px] w-20 h-20 bg-amber-500/5 rounded-full" />
                <h4 className="font-bold text-amber-900 text-xs mb-1.5 flex items-center gap-1">
                  💡 정화인 점심 꿀팁가이드
                </h4>
                <p className="text-[10.5px] text-amber-850 leading-relaxed font-light">
                  대학로 캠퍼스 특성상 정오부터 12:40분까지는 인근 연극인 및 직장인들로 매장이 무척 혼잡합니다.
                  정돈 또는 솔솥 방문 시에는 **이곳 미식 AI의 '원격 줄서기' 기능**을 활용하여 수업이 마칠 무렵 미리 줄을 등록해두면 기다림 없이 쾌적하게 식사하실 수 있어요!
                </p>
              </div>
            </div>

            {/* List columns (Right) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200/80 pb-3">
                <h2 className="font-sans font-black text-stone-900 text-lg flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-600 animate-pulse" />
                  <span>맛집 탐색 피드</span>
                  <span className="font-mono text-xs text-stone-400 font-normal">
                    전체 {filteredAndSortedRestaurants.length}곳 발견
                  </span>
                </h2>
                
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                    setSortBy("distance");
                    fetchWaitlistCounts();
                  }}
                  className="p-1 px-2.5 bg-stone-200/60 hover:bg-stone-200 border border-stone-300 rounded-lg text-[10.5px] font-sans font-semibold text-stone-600 flex items-center gap-1.5 transition-all outline-none"
                >
                  <RefreshCw className="w-3 h-3 text-stone-500" />
                  필터 초기화
                </button>
              </div>

              {/* Restaurants Bento Grid */}
              {filteredAndSortedRestaurants.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredAndSortedRestaurants.map((restaurant) => (
                    <div key={restaurant.id} className="relative">
                      {/* Floating Active waitlist pill count */}
                      {waitlistCounts[restaurant.id] > 0 && (
                        <span className="absolute top-4 right-4 z-15 bg-rose-600 border border-rose-500 text-white font-mono text-[8px] font-black px-2 py-0.5 rounded-full shadow animate-pulse">
                          대기 {waitlistCounts[restaurant.id]}팀
                        </span>
                      )}
                      
                      <RestaurantCard
                        restaurant={restaurant}
                        onClick={() => setSelectedId(restaurant.id)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                /* Empty state feedback */
                <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center font-sans space-y-4 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-850 text-sm">일치하는 미식 장소가 없습니다</h4>
                    <p className="text-xs text-stone-500 mt-1.5">
                      검색어 또는 카테고리 필터를 변경해 다시 시도해보세요.
                    </p>
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </main>
      )}

      {/* 3. Floating AI Dining Assistant with ground coordinates */}
      <DiningAssistant />
    </div>
  );
}
