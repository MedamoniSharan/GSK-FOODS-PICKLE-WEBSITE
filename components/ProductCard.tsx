"use client";

import { Eye, Plus, ShoppingBag, Star, Check } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  justAdded?: boolean;
}

export default function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  justAdded = false,
}: ProductCardProps) {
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
          onClick={() => onQuickView(product)}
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
          onClick={() => onQuickView(product)}
          className="text-base sm:text-[17px] font-semibold text-[#211E1E] group-hover:text-[#E51E25] transition-colors cursor-pointer line-clamp-1"
        >
          {product.name}
        </h3>

        <p className="text-xs text-[#545252] mt-1 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Pack Size & Spice Tag */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#FDF8E4] border border-[#DED5CD] text-[#211E1E]">
            {product.weight}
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

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[#DED5CD]/60">
          <div>
            <div className="text-lg font-bold text-[#211E1E]">
              ₹{product.price.toLocaleString("en-IN")}
            </div>
            <div className="text-[11px] text-[#545252]">
              per {product.weight}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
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
