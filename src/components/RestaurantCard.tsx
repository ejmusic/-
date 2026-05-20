import React from "react";
import { Star, MapPin, Clock, ArrowRight } from "lucide-react";
import { Restaurant } from "../types";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  // Get Category Badge Style
  let badgeColor = "bg-rose-50 text-rose-700 border-rose-100";
  if (restaurant.category === "Korean") badgeColor = "bg-amber-50 text-amber-800 border-amber-100";
  else if (restaurant.category === "Japanese") badgeColor = "bg-indigo-50 text-indigo-700 border-indigo-100";
  else if (restaurant.category === "Western") badgeColor = "bg-violet-50 text-violet-700 border-violet-100";
  else if (restaurant.category === "Chinese") badgeColor = "bg-rose-50 text-rose-800 border-rose-100";

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col group h-full"
    >
      {/* Restaurant Image with hover zoom effect */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={restaurant.heroImage}
          alt={restaurant.nameKo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {/* Category Floating Badge */}
        <span className={`absolute top-4 left-4 px-2.5 py-1 text-[11px] font-sans font-semibold rounded-full border shadow-sm ${badgeColor}`}>
          {restaurant.category === "Korean" ? "한식" :
           restaurant.category === "Japanese" ? "일식" :
           restaurant.category === "Chinese" ? "중식" : "양식"}
        </span>

        {/* Distance Badge */}
        <span className="absolute bottom-4 right-4 bg-stone-900/80 backdrop-blur-md text-[10px] font-mono font-medium text-stone-100 px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
          <MapPin className="w-3 h-3 text-amber-400" />
          캠퍼스에서 {restaurant.distance}m
        </span>
      </div>

      {/* Card Content Grid */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Title with Star */}
          <div className="flex items-start justify-between mb-1.5">
            <h3 className="font-sans font-bold text-stone-900 text-lg group-hover:text-amber-700 transition-colors">
              {restaurant.nameKo}
            </h3>
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span className="font-mono font-bold text-xs text-amber-800">{restaurant.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Slogan details */}
          <p className="font-sans text-stone-500 text-xs leading-relaxed mb-4 line-clamp-2">
            {restaurant.tagline}
          </p>

          {/* Feature capsules */}
          <div className="flex flex-wrap gap-1.5 mb-5 select-none">
            {restaurant.features.slice(0, 3).map((feat) => (
              <span
                key={feat}
                className="bg-stone-100 text-[10px] text-stone-600 font-sans font-semibold px-2 py-1 rounded-md"
              >
                #{feat}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer row */}
        <div className="flex items-center justify-between pt-3.5 border-t border-stone-100/80">
          <div className="flex items-center gap-1.5 font-sans text-[11px] text-stone-500">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span>도보 {restaurant.durationWalking}분</span>
          </div>
          <span className="font-sans font-bold text-xs text-amber-800 flex items-center gap-1 group-hover:gap-2 transition-all">
            상세 보기 <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
}
export default RestaurantCard;
