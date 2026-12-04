"use client";

import { useState, useEffect } from "react";
import { Eye, Plus, ShoppingBag, Star, Check } from "lucide-react";
import {
  PACK_WEIGHTS,
  PackWeight,
  Product,
  formatPrice,
} from "@/data/products";

interface ProductCardProps {
  product: Product;
  activeWeightOverride?: PackWeight | "default";
  onAddToCart: (product: Product, weight: PackWeight) => void;
  onQuickView: (product: Product, weight: PackWeight) => void;
  justAdded?: boolean;
}

export default function ProductCard({
  product,
  activeWeightOverride = "default",
  onAddToCart,
  onQuickView,
  justAdded = false,
}: ProductCardProps) {
  const [selectedWeight, setSelectedWeight] = useState<PackWeight>(
    activeWeightOverride === "default" ? product.weight : activeWeightOverride
  );

  useEffect(() => {
    if (activeWeightOverride === "default") {
      setSelectedWeight(product.weight);
    } else {
      setSelectedWeight(activeWeightOverride);
    }
  }, [activeWeightOverride, product.weight]);

  const currentPrice = product.prices[selectedWeight];
  const minPrice = product.prices["250g"];
  const maxPrice = product.prices["1kg"];

  return (
    <article className="group bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] overflow-hidden flex flex-col hover:border-[#D68641] hover:shadow-[0_12px_28px_rgba(33,30,30,0.08)] transition-all duration-300">
      {/* Image Stage */}
      <div className="relative aspect-square bg-[#F9F4EF] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Veg / Non-Veg Official Indian Food Marker */}
        <div
          title={product.isVeg ? "Vegetarian" : "Non-Vegetarian"}
          className={`absolute top-3 left-3 w-5 h-5 rounded-[3px] bg-white/95 border-2 flex items-center justify-center shadow-sm ${
            product.isVeg ? "border-[#1E7E34]" : "border-[#8B1218]"
          }`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              product.isVeg ? "bg-[#1E7E34]" : "bg-[#8B1218]"
            }`}
          />
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E51E25] text-white shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Quick View Hover Pill */}
        <button
          type="button"
          onClick={() => onQuickView(product, selectedWeight)}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#211E1E] text-[#211E1E] hover:text-white text-xs font-medium shadow-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          Quick View
        </button>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#545252] mb-1">
          <span className="uppercase tracking-wider font-semibold text-[#8B1218]">
            {product.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#211E1E]">
            <Star className="w-3.5 h-3.5 fill-[#D68641] text-[#D68641]" />
            {product.rating.toFixed(1)} ({product.reviewsCount})
          </span>
        </div>

        <h3
          onClick={() => onQuickView(product, selectedWeight)}
          className="text-base sm:text-[17px] font-semibold text-[#211E1E] group-hover:text-[#E51E25] transition-colors cursor-pointer line-clamp-1"
        >
          {product.name}
        </h3>

        <p className="text-xs text-[#545252] mt-1 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Price Range & Spice Tag */}
        <div className="flex items-center justify-between gap-2 mt-2.5">
          <span className="text-[11px] font-medium text-[#6E6A67]">
            Range: ₹{formatPrice(minPrice)} – ₹{formatPrice(maxPrice)}
          </span>
          {product.spiceLevel && (
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                product.spiceLevel === "Sweet"
                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                  : product.spiceLevel === "Extra Hot"
                  ? "bg-red-50 text-[#E51E25] border border-red-200"
                  : "bg-orange-50 text-orange-800 border border-orange-200"
              }`}
            >
              {product.spiceLevel}
            </span>
          )}
        </div>

        {/* Interactive Weight Selector (250g / 500g / 1kg) */}
        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {PACK_WEIGHTS.map((w) => {
            const active = selectedWeight === w;
            return (
              <button
                key={w}
                type="button"
                onClick={() => setSelectedWeight(w)}
                className={`py-1.5 px-1 rounded-[5px] text-center border transition-all cursor-pointer ${
                  active
                    ? "bg-[#211E1E] text-white border-[#211E1E] shadow-xs"
                    : "bg-[#F9F4EF] text-[#211E1E] border-[#DED5CD] hover:border-[#E51E25]"
                }`}
              >
                <div className="text-[11px] font-bold leading-tight">{w}</div>
                <div
                  className={`text-[10px] leading-tight mt-0.5 ${
                    active ? "text-[#F6C453]" : "text-[#545252]"
                  }`}
                >
                  ₹{formatPrice(product.prices[w])}
                </div>
              </button>
            );
          })}
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-3.5 mt-3 flex items-center justify-between gap-2 border-t border-[#DED5CD]/60">
          <div>
            <div className="text-lg font-bold text-[#211E1E]">
              ₹{formatPrice(currentPrice)}
            </div>
            <div className="text-[11px] text-[#545252]">
              per {selectedWeight} pack
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, selectedWeight)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              justAdded
                ? "bg-[#1E7E34] text-white"
                : "bg-[#E51E25] hover:bg-[#C8161D] text-white"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                Add
                <Plus className="w-3 h-3" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
