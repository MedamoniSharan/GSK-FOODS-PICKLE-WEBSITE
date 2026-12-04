"use client";

import { useState, useEffect } from "react";
import { X, Star, ShoppingBag, Plus, Minus, CheckCircle2 } from "lucide-react";
import {
  PACK_WEIGHTS,
  PackWeight,
  Product,
  formatPrice,
} from "@/data/products";

interface QuickViewModalProps {
  product: Product | null;
  initialWeight?: PackWeight;
  onClose: () => void;
  onAddToCart: (product: Product, weight: PackWeight, qty: number) => void;
}

export default function QuickViewModal({
  product,
  initialWeight,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [qty, setQty] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState<PackWeight>("500g");

  useEffect(() => {
    if (product) {
      setSelectedWeight(initialWeight ?? product.weight);
      setQty(1);
    }
  }, [product, initialWeight]);

  if (!product) return null;

  const unitPrice = product.prices[selectedWeight];

  const handleAdd = () => {
    onAddToCart(product, selectedWeight, qty);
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
                ₹{formatPrice(unitPrice)}
              </span>
              <span className="text-sm text-[#545252]">/ {selectedWeight}</span>
            </div>

            {/* Pack Weight Selector */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#211E1E] mb-2">
                Select Pack Size
              </div>
              <div className="grid grid-cols-3 gap-2">
                {PACK_WEIGHTS.map((w) => {
                  const active = selectedWeight === w;
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setSelectedWeight(w)}
                      className={`py-2 px-2 rounded-[6px] border text-center transition-all cursor-pointer ${
                        active
                          ? "bg-[#211E1E] text-white border-[#211E1E]"
                          : "bg-[#F9F4EF] text-[#211E1E] border-[#DED5CD] hover:border-[#E51E25]"
                      }`}
                    >
                      <div className="text-xs font-bold">{w}</div>
                      <div
                        className={`text-[11px] ${
                          active ? "text-[#F6C453]" : "text-[#545252]"
                        }`}
                      >
                        ₹{formatPrice(product.prices[w])}
                      </div>
                    </button>
                  );
                })}
              </div>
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
              Add ({selectedWeight}) • ₹{formatPrice(unitPrice * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
