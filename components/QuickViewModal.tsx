"use client";

import { useState } from "react";
import { X, Star, ShoppingBag, Plus, Minus, CheckCircle2 } from "lucide-react";
import { Product } from "@/data/products";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, qty);
    setQty(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#FFFDF9] border border-[#DED5CD] rounded-[10px] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 hover:bg-[#E51E25] text-[#211E1E] hover:text-white shadow cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Image */}
        <div className="bg-[#F9F4EF] flex items-center justify-center p-4 sm:p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover rounded-[8px] border border-[#DED5CD]"
          />
        </div>

        {/* Product Info */}
        <div className="p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-[3px] border-2 inline-flex items-center justify-center ${
                  product.isVeg ? "border-[#1E7E34]" : "border-[#8B1218]"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    product.isVeg ? "bg-[#1E7E34]" : "bg-[#8B1218]"
                  }`}
                />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8B1218]">
                {product.categoryLabel}
              </span>
              {product.badge && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E51E25] text-white">
                  {product.badge}
                </span>
              )}
            </div>

            <h3 className="text-2xl font-bold text-[#211E1E]">
              {product.name}
            </h3>

            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-[#211E1E]">
                <Star className="w-4 h-4 fill-[#D68641] text-[#D68641]" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[#8E8985]">
                ({product.reviewsCount} customer reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-2xl font-bold text-[#E51E25]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-sm text-[#545252]">/ {product.weight}</span>
            </div>

            <p className="text-sm text-[#545252] leading-relaxed">
              {product.shortDescription}
            </p>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#211E1E] mb-2">
                Key Ingredients
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-[#FDF8E4] border border-[#DED5CD] text-[#211E1E]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#1E7E34]" />
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity + Add Button */}
          <div className="pt-4 border-t border-[#DED5CD] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#DED5CD] rounded-[6px] bg-[#F9F4EF]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2.5 hover:bg-[#EDE4DA] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-bold text-[#211E1E]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="px-3 py-2.5 hover:bg-[#EDE4DA] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-[#E51E25] hover:bg-[#C8161D] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Basket • ₹{(product.price * qty).toLocaleString("en-IN")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
