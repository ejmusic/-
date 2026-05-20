import React from "react";
import { MapPin, Navigation, Compass } from "lucide-react";
import { Restaurant } from "../types";

interface CampusMapProps {
  restaurants: Restaurant[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function CampusMap({ restaurants, selectedId, onSelect }: CampusMapProps) {
  return (
    <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-amber-600 animate-spin-slow" />
          <h3 className="font-sans font-medium text-stone-900 text-lg">
            정화예대 대학로 캠퍼스 미식 지도
          </h3>
        </div>
        <span className="font-mono text-xs text-stone-500 bg-stone-200/60 px-2.5 py-1 rounded-full">
          Hyehwa Subway Area Grid
        </span>
      </div>

      {/* Styled Responsive Coordinate Grid Map */}
      <div className="relative w-full aspect-[16/10] bg-stone-100/90 rounded-xl border border-stone-200 overflow-hidden shadow-inner flex items-center justify-center">
        {/* SVG Grid Paths and Districts */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Subtle Grid Lines */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(120, 110, 90, 0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Dotted Subway Line (Line 4 Concept) */}
          <path
            d="M -10,120 Q 200,240 500,100 T 1100,150"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="3"
            strokeDasharray="6 4"
            opacity="0.2"
          />

          {/* District Labels */}
          <text x="5%" y="15%" fill="#78716c" fontSize="10" fontFamily="monospace" opacity="0.6">창경궁 방향</text>
          <text x="85%" y="15%" fill="#78716c" fontSize="10" fontFamily="monospace" opacity="0.6">성균관대 방향</text>
          <text x="5%" y="85%" fill="#78716c" fontSize="10" fontFamily="monospace" opacity="0.6">대학로 극장 거리</text>
          <text x="85%" y="85%" fill="#78716c" fontSize="10" fontFamily="monospace" opacity="0.6">소나무길 맛집</text>

          {/* Dotted Walking Guideliness from Campus to Restaurants */}
          {restaurants.map((r, i) => {
            // Campus Anchor point is always at x: 50%, y: 55%
            const startX = "50%";
            const startY = "55%";
            const endX = `${r.mapCoords.x}%`;
            const endY = `${r.mapCoords.y}%`;

            return (
              <line
                key={`line-${r.id}`}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#d97706"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className={`transition-opacity duration-300 ${
                  selectedId === r.id ? "opacity-100 stroke-amber-600 stroke-2" : "opacity-30"
                }`}
              />
            );
          })}
        </svg>

        {/* Center Anchor: Jeonghwa Arts University (정화예대 대학로 캠퍼스) */}
        <div
          id="campus-anchor"
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 cursor-default"
          style={{ left: "50%", top: "55%" }}
        >
          <div className="relative group flex flex-col items-center">
            {/* Campus Radial Pulse */}
            <span className="absolute inline-flex h-8 w-8 rounded-full bg-amber-500/20 animate-ping" />
            
            {/* Elegant Main Campus Marker */}
            <div className="bg-gradient-to-br from-amber-600 to-amber-800 text-stone-100 px-4 py-2 rounded-xl shadow-lg border-2 border-amber-300/40 flex items-center gap-1.5 transform hover:scale-105 transition-transform duration-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300 animate-pulse" />
              <span className="font-sans font-bold text-xs tracking-wider whitespace-nowrap">
                정화예대 대학로 캠퍼스
              </span>
            </div>
            
            <div className="absolute top-10 bg-stone-900/90 text-[10px] text-stone-100 px-2 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              출발 기준점 (혜화역 중심)
            </div>
          </div>
        </div>

        {/* Restaurant Pin Markers */}
        {restaurants.map((r) => {
          const isSelected = selectedId === r.id;
          
          // Get specific color badge/pin based on categories
          let colorClass = "bg-rose-500 border-rose-300 text-rose-100";
          if (r.category === "Korean") colorClass = "bg-amber-600 border-amber-400 text-amber-50";
          else if (r.category === "Japanese") colorClass = "bg-indigo-600 border-indigo-400 text-indigo-50";
          else if (r.category === "Western") colorClass = "bg-violet-600 border-violet-400 text-violet-50";
          else if (r.category === "Chinese") colorClass = "bg-rose-700 border-rose-500 text-rose-50";

          return (
            <div
              key={r.id}
              id={`map-pin-${r.id}`}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300"
              style={{ left: `${r.mapCoords.x}%`, top: `${r.mapCoords.y}%` }}
            >
              <button
                onClick={() => onSelect(r.id)}
                className={`group relative flex flex-col items-center p-1 focus:outline-none transition-all ${
                  isSelected ? "scale-115 z-30" : "hover:scale-108"
                }`}
              >
                {/* Active Hover halo effect */}
                {isSelected && (
                  <span className="absolute -inset-1 rounded-full bg-amber-500/10 animate-pulse" />
                )}

                {/* Highly structured Marker Pin */}
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border shadow-md font-sans font-medium text-xs whitespace-nowrap transition-all ${colorClass} ${
                    isSelected ? "ring-2 ring-stone-900 shadow-xl" : "opacity-85 group-hover:opacity-100"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{r.nameKo}</span>
                  <span className="font-mono text-[9px] border-l border-white/20 pl-1 font-normal opacity-80">
                    {r.distance}m
                  </span>
                </div>

                {/* Little triangle arrow below pin */}
                <div
                  className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] -mt-0.5 ${
                    r.category === "Korean" ? "border-t-amber-600" :
                    r.category === "Japanese" ? "border-t-indigo-600" :
                    r.category === "Western" ? "border-t-violet-600" :
                    "border-t-rose-700"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs text-stone-500 font-sans border-t border-stone-200/60 pt-3">
        <span className="font-semibold text-stone-700">도보 거리 안내:</span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-600" /> 솔솥 (3분)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" /> 정돈 (2분)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-600" /> 이매리 (6분)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-600" /> 메밀향 그집 (2분)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-700" /> 진아춘 (1분)
        </span>
      </div>
    </div>
  );
}
