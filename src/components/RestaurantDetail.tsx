import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Phone,
  Coins,
  Heart,
  Calendar,
  Users,
  Check,
  Flame,
  User,
  Coffee,
  Ticket,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { Restaurant, MenuItem, Review, Waitlist, Reservation } from "../types";

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
}

export function RestaurantDetail({ restaurant, onBack }: RestaurantDetailProps) {
  const [activeTab, setActiveTab] = useState<"info" | "menu" | "reviews">("info");
  const [isLiked, setIsLiked] = useState(false);

  // Waitlist state
  const [waitlistQueue, setWaitlistQueue] = useState<Waitlist[]>([]);
  const [userWaitlist, setUserWaitlist] = useState<Waitlist | null>(null);
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistPhone, setWaitlistPhone] = useState("");
  const [waitlistSize, setWaitlistSize] = useState(2);
  const [isWaitlistLoading, setIsWaitlistLoading] = useState(false);

  // Reservation state
  const [userReservation, setUserReservation] = useState<Reservation | null>(null);
  const [reserveName, setReserveName] = useState("");
  const [reserveSize, setReserveSize] = useState(2);
  const [reserveDate, setReserveDate] = useState("");
  const [reserveTime, setReserveTime] = useState("");
  const [isReserveLoading, setIsReserveLoading] = useState(false);

  // Load initial waitlist info from local server DB state
  const fetchWaitlist = async () => {
    try {
      const res = await fetch(`/api/waitlist/${restaurant.id}`);
      if (res.ok) {
        const data = await res.json();
        setWaitlistQueue(data);
      }
    } catch (err) {
      console.error("Failed to load waitlist", err);
    }
  };

  useEffect(() => {
    fetchWaitlist();
    // Autorefresh waitlist state every 5 seconds for simulation feel
    const interval = setInterval(fetchWaitlist, 5000);
    return () => clearInterval(interval);
  }, [restaurant.id]);

  // Submit Waitlist Handler
  const handleRegisterWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistName.trim() || !waitlistPhone.trim()) return;

    setIsWaitlistLoading(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId: restaurant.id,
          userName: waitlistName,
          partySize: waitlistSize,
          phone: waitlistPhone
        })
      });

      if (response.ok) {
        const data = await response.json();
        setUserWaitlist(data);
        fetchWaitlist();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsWaitlistLoading(false);
    }
  };

  // Simulate Tick Down / Advance Queue
  const handleAdvanceSimulation = async () => {
    if (!userWaitlist) return;

    try {
      const response = await fetch(`/api/waitlist/${userWaitlist.id}/advance`, {
        method: "POST"
      });
      if (response.ok) {
        const data = await response.json();
        setUserWaitlist(data); // update status
        fetchWaitlist();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Cancel reservation or waitlist
  const handleCancelWaitlist = () => {
    setUserWaitlist(null);
    setWaitlistName("");
    setWaitlistPhone("");
  };

  // Submit Reservation Handler
  const handleMakeReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveName.trim() || !reserveDate || !reserveTime) return;

    setIsReserveLoading(true);
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId: restaurant.id,
          userName: reserveName,
          partySize: reserveSize,
          date: reserveDate,
          time: reserveTime
        })
      });

      if (response.ok) {
        const data = await response.json();
        setUserReservation(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsReserveLoading(false);
    }
  };

  // Theme-specific color classes per restaurant
  let primaryButtonColor = "bg-stone-900 border-stone-950 text-amber-400 hover:bg-stone-850";
  let activeTabColor = "border-amber-600 text-amber-800";
  let accentBgColor = "bg-amber-50 text-amber-800 border-amber-100";
  
  if (restaurant.category === "Japanese") {
    primaryButtonColor = "bg-indigo-600 border-indigo-700 text-stone-50 hover:bg-indigo-700";
    activeTabColor = "border-indigo-600 text-indigo-700";
    accentBgColor = "bg-indigo-50 text-indigo-800 border-indigo-100";
  } else if (restaurant.category === "Western") {
    primaryButtonColor = "bg-violet-600 border-violet-700 text-stone-50 hover:bg-violet-700";
    activeTabColor = "border-violet-600 text-violet-700";
    accentBgColor = "bg-violet-50 text-violet-800 border-violet-100";
  } else if (restaurant.category === "Chinese") {
    primaryButtonColor = "bg-rose-700 border-rose-800 text-stone-50 hover:bg-rose-800";
    activeTabColor = "border-rose-700 text-rose-800";
    accentBgColor = "bg-rose-50 text-rose-800 border-rose-100";
  }

  return (
    <div className="bg-[#fcfbf9] min-h-screen pb-16">
      {/* 1. Header Banner Image with Overlay */}
      <div className="relative h-72 md:h-96 w-full overflow-hidden bg-stone-900">
        <img
          src={restaurant.heroImage}
          alt={restaurant.nameKo}
          className="w-full h-full object-cover opacity-85"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />

        {/* Back Button & Heart */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
          <button
            onClick={onBack}
            className="bg-white/95 text-stone-800 hover:bg-stone-100 p-2.5 rounded-full shadow-lg transition-all focus:outline-none flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`bg-white/95 p-2.5 rounded-full shadow-lg transition-all focus:outline-none flex items-center justify-center ${
              isLiked ? "text-rose-500 scale-110" : "text-stone-600 hover:text-rose-500"
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-rose-500" : ""}`} />
          </button>
        </div>

        {/* Floating Category Tag / Distance info */}
        <div className="absolute bottom-6 left-6 right-6 text-stone-100 z-10">
          <div className="flex flex-wrap gap-2 items-center mb-2">
            <span className={`px-2.5 py-0.5 text-[10.5px] font-sans font-bold uppercase tracking-wider rounded border/20 ${accentBgColor} bg-white/90`}>
              {restaurant.category === "Korean" ? "한식" :
               restaurant.category === "Japanese" ? "일식" :
               restaurant.category === "Chinese" ? "중식" : "양식"}
            </span>
            <span className="bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded text-[10.5px] font-sans font-medium text-stone-100 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              캠퍼스 도보 {restaurant.durationWalking}분 ({restaurant.distance}m)
            </span>
          </div>

          <h1 className="font-sans font-extrabold text-2xl md:text-4xl text-white tracking-tight leading-none mb-2">
            {restaurant.nameKo}
          </h1>

          <p className="font-sans text-stone-200/95 text-sm md:text-base font-light tracking-wide line-clamp-1">
            {restaurant.tagline}
          </p>
        </div>
      </div>

      {/* 2. Restaurant Content & Grid */}
      <div className="max-w-7xl mx-auto px-6 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main info Content Panel (Left & Center) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Metrics stats bar */}
            <div className="grid grid-cols-4 bg-white border border-stone-200 rounded-2xl p-4 text-center divide-x divide-stone-100 shadow-sm font-sans">
              <div>
                <span className="block text-[10px] text-stone-400 font-medium mb-0.5">평점</span>
                <span className="flex items-center justify-center gap-1 text-base font-bold text-stone-950">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-400" />
                  {restaurant.rating.toFixed(1)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-stone-400 font-medium mb-0.5">리뷰 수</span>
                <span className="block text-base font-bold text-stone-850">{restaurant.reviewCount}건</span>
              </div>
              <div>
                <span className="block text-[10px] text-stone-400 font-medium mb-0.5">평균 예상 소요</span>
                <span className="block text-base font-bold text-stone-850">도보 {restaurant.durationWalking}분</span>
              </div>
              <div>
                <span className="block text-[10px] text-stone-400 font-medium mb-0.5">예산 대</span>
                <span className="block text-xs font-bold text-stone-800 leading-normal line-clamp-1 px-1">
                  {restaurant.averagePrice.split(" ")[0]}
                </span>
              </div>
            </div>

            {/* Sub Tabs Section Navigation */}
            <div className="border-b border-stone-200 flex gap-6 select-none">
              {(["info", "menu", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3.5 px-1 font-sans font-bold text-sm tracking-wide capitalize border-b-2 transition-all focus:outline-none ${
                    activeTab === tab
                      ? activeTabColor
                      : "border-transparent text-stone-400 hover:text-stone-700"
                  }`}
                >
                  {tab === "info" ? "상세 정보" : tab === "menu" ? "추천 메뉴" : "포토 및 리뷰"}
                </button>
              ))}
            </div>

            {/* TAB CONTAINER CONTENT */}
            {activeTab === "info" && (
              <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="font-sans font-bold text-stone-900 text-base mb-2.5 flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-amber-600 rounded-full" />
                    매장 소개
                  </h3>
                  <p className="font-sans text-stone-600 text-[13.5px] leading-relaxed whitespace-pre-line">
                    {restaurant.description}
                  </p>
                </div>

                <div className="border-t border-stone-100 pt-5 space-y-4">
                  <h3 className="font-sans font-bold text-stone-900 text-base mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-amber-600 rounded-full" />
                    상세 및 연락 정보
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans text-stone-600 pt-1.5">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                      <span>{restaurant.location}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                      <span>{restaurant.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-stone-400 shrink-0" />
                      <span>{restaurant.operatingHours}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Coins className="w-4 h-4 text-stone-400 shrink-0" />
                      <span>{restaurant.averagePrice} (평균 단가)</span>
                    </div>
                  </div>
                </div>

                {/* Additional interior images gallery */}
                <div className="border-t border-stone-100 pt-5">
                  <h3 className="font-sans font-bold text-stone-900 text-base mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-amber-600 rounded-full" />
                    매장 내부 및 디테일 컷
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {restaurant.additionalImages.map((img, i) => (
                      <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
                        <img
                          src={img}
                          alt={`${restaurant.nameKo} gallery`}
                          className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "menu" && (
              <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex items-center justify-between mb-1 border-b border-stone-100 pb-3">
                  <h3 className="font-sans font-bold text-stone-900 text-base flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-amber-600 rounded-full" />
                    추천 메뉴 가격 리스트
                  </h3>
                  <span className="text-[10.5px] text-stone-400 font-mono">*매장 상황에 따라 조금 변동이 있을 수 있습니다.</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {restaurant.menu.map((item, idx) => (
                    <div
                      key={idx}
                      className="border border-stone-100 rounded-xl p-4 flex gap-4 bg-stone-50/50 hover:border-amber-200/50 transition-colors shadow-sm"
                    >
                      {/* Menu Left image */}
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-stone-200 border border-stone-200">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Menu Right Details */}
                      <div className="flex-1 flex flex-col justify-between font-sans">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="font-bold text-stone-900 text-xs">{item.name}</span>
                            {item.isSignature && (
                              <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[8.5px] font-bold px-1.5 py-0.2 rounded">
                                시그니처
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-stone-500 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                        <span className="font-bold text-amber-800 text-xs mt-1">
                          ₩{item.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6">
                <h3 className="font-sans font-bold text-stone-900 text-base border-b border-stone-105 pb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-amber-600 rounded-full" />
                    이용자 생생 리뷰
                  </span>
                  <span className="text-xs text-stone-500 font-normal">총 {restaurant.reviews.length}명의 학생 피드백</span>
                </h3>

                <div className="space-y-5">
                  {restaurant.reviews.map((rev) => (
                    <div key={rev.id} className="border-b border-stone-100 last:border-b-0 pb-5 last:pb-0 space-y-2.5">
                      <div className="flex items-center justify-between font-sans">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full overflow-hidden bg-stone-200 border border-stone-300">
                            {rev.profilePic ? (
                              <img src={rev.profilePic} alt={rev.user} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <User className="w-4 h-4 mx-auto text-stone-400 mt-1.5" />
                            )}
                          </div>
                          <div>
                            <span className="font-bold text-stone-900 text-xs block">{rev.user}</span>
                            <span className="text-[9px] text-stone-400 font-mono">{rev.date}</span>
                          </div>
                        </div>

                        {/* Star Rating Display */}
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < rev.rating ? "fill-amber-500 text-amber-500" : "text-stone-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="font-sans text-stone-600 text-xs leading-relaxed pl-10">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Waitlist / Booking Widget Column (Right Sidebar) */}
          <div className="space-y-6">
            {/* 1. Real-time Waitlist 줄서기 Card Widget */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-sans font-bold text-stone-900 text-sm">실시간 원격 줄서기</h4>
                </div>
                <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full">
                  현재 대기 {waitlistQueue.length}팀
                </span>
              </div>

              {!userWaitlist ? (
                /* Waitlist Input Form */
                <form onSubmit={handleRegisterWaitlist} className="space-y-3 font-sans text-xs">
                  <div>
                    <label className="block text-stone-500 mb-1">예약자 성함</label>
                    <input
                      type="text"
                      required
                      value={waitlistName}
                      onChange={(e) => setWaitlistName(e.target.value)}
                      placeholder="홍길동"
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none text-stone-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-500 mb-1">방문 인원</label>
                      <select
                        value={waitlistSize}
                        onChange={(e) => setWaitlistSize(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none text-stone-800"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n}명</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-stone-500 mb-1">연락처</label>
                      <input
                        type="tel"
                        required
                        value={waitlistPhone}
                        onChange={(e) => setWaitlistPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none text-stone-800"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isWaitlistLoading}
                    className="w-full py-2.5 bg-indigo-600 border border-indigo-700 text-stone-100 font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow flex items-center justify-center gap-1.5"
                  >
                    <span>원격 대기 등록하기</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* User is Waiting - Show Queue Details & Ticket Receipt */
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-4.5 space-y-4 text-center font-sans">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-stone-400 font-medium">나의 대기 번호</span>
                    <span className="text-3xl font-black text-indigo-700 mt-1">{userWaitlist.queueNumber || 1}번</span>
                    <span className="text-[10px] text-stone-500 mt-1 font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 예상 대기 약 {((userWaitlist.queueNumber || 1) * 10)}분
                    </span>
                  </div>

                  {userWaitlist.status === "waiting" ? (
                    <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-2.5 text-[10px] text-indigo-850 flex items-center gap-1.5 justify-center">
                      <span className="w-2 h-2 rounded bg-indigo-500 animate-ping" />
                      <span>줄서기 접수 완료! 번장 호출 안내 알림 발송 대기 중</span>
                    </div>
                  ) : (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-2.5 text-[10px] text-emerald-800 flex items-center gap-1.5 justify-center font-bold">
                      <Check className="w-4 h-4" />
                      <span>입장 알람! 매장 번장 직원에게 대기표를 보여주세요.</span>
                    </div>
                  )}

                  {/* Simulator Ticker to advance the queue */}
                  <div className="space-y-2 border-t border-stone-150 pt-3">
                    <button
                      onClick={handleAdvanceSimulation}
                      disabled={userWaitlist.status === "called"}
                      className="w-full py-2 bg-indigo-100 border border-indigo-200 text-indigo-800 font-medium text-[10.5px] rounded-lg hover:bg-indigo-200/80 transition-all flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>대기 당기기 (호출 시뮬레이션)</span>
                    </button>
                    
                    <button
                      onClick={handleCancelWaitlist}
                      className="w-full text-[10px] text-stone-400 hover:text-stone-600 transition-all underline"
                    >
                      대기 취소하기
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Classic Reservation 예약하기 Card Widget */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-600" />
                  <h4 className="font-sans font-bold text-stone-900 text-sm">사전 단체/테이블 예약</h4>
                </div>
                <span className="bg-amber-50 border border-amber-100 text-amber-800 font-mono text-[9px] px-2 py-0.5 rounded-full">
                  테이블 확정
                </span>
              </div>

              {!userReservation ? (
                /* Reservation Register Form */
                <form onSubmit={handleMakeReservation} className="space-y-3 font-sans text-xs">
                  <div>
                    <label className="block text-stone-500 mb-1">예약자 성함</label>
                    <input
                      type="text"
                      required
                      value={reserveName}
                      onChange={(e) => setReserveName(e.target.value)}
                      placeholder="김혜화"
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-amber-500 outline-none text-stone-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-500 mb-1">식사 인원</label>
                      <select
                        value={reserveSize}
                        onChange={(e) => setReserveSize(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-amber-500 outline-none text-stone-800"
                      >
                        {[2, 3, 4, 5, 8, 12].map((n) => (
                          <option key={n} value={n}>{n}명</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-stone-500 mb-1">예약 일자</label>
                      <input
                        type="date"
                        required
                        value={reserveDate}
                        onChange={(e) => setReserveDate(e.target.value)}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-amber-500 outline-none text-stone-800"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-500 mb-1">식사 희망 시간</label>
                    <select
                      value={reserveTime}
                      onChange={(e) => setReserveTime(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-1 focus:ring-amber-500 outline-none text-stone-800"
                    >
                      <option value="">시간대를 골라보세요</option>
                      {["11:30", "12:00", "13:00", "13:30", "17:30", "18:00", "19:00", "19:30"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isReserveLoading}
                    className={`w-full py-2.5 font-semibold rounded-xl transition-colors shadow flex items-center justify-center gap-1.5 ${primaryButtonColor}`}
                  >
                    <span>테이블 예약 접수</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* User Reservation Confirmed receipt */
                <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 text-center font-sans space-y-3.5">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-100 flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  
                  <div>
                    <span className="text-[10px] text-stone-400 font-medium block">예약 확인증</span>
                    <h5 className="font-bold text-stone-900 text-sm mt-0.5">{restaurant.nameKo}</h5>
                    <div className="bg-white border border-stone-200 rounded-lg py-2 px-3 text-[10px] text-stone-600 mt-2.5 text-left leading-relaxed space-y-1">
                      <div>• 예약자: {userReservation.userName} 님</div>
                      <div>• 인원: {userReservation.partySize} 명</div>
                      <div>• 일시: {userReservation.date} | {userReservation.time}</div>
                    </div>
                    
                    <button
                      onClick={() => setUserReservation(null)}
                      className="text-[9px] text-stone-400 hover:text-stone-600 transition-all underline mt-3 block justify-center mx-auto"
                    >
                      예약 취소 및 새로 신청
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default RestaurantDetail;
