"use client";

import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Phone,
  MessageCircle,
  Truck,
} from "lucide-react";
import {
  BUSINESS_INFO,
  PackWeight,
  Product,
  formatPrice,
} from "@/data/products";

export interface CartItem {
  key: string;
  product: Product;
  weight: PackWeight;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 750;

export default function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const whatsappText = encodeURIComponent(
    `Hello GSK FOODS! I would like to place an order:\n\n${items
      .map(
        (i) =>
          `• ${i.product.name} (${i.weight}) x ${i.quantity} = ₹${formatPrice(
            i.unitPrice * i.quantity
          )}`
      )
      .join("\n")}\n\nTotal: ₹${formatPrice(
      subtotal
    )}\nPlease confirm availability & delivery.`
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-[#F9F4EF] h-full shadow-2xl flex flex-col z-10 border-l border-[#DED5CD]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#F6E8DE] border-b border-[#DED5CD] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E51E25]" />
            <h2 className="text-lg font-bold text-[#211E1E]">
              Your Basket ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-1.5 rounded-full hover:bg-[#E7D5C7] text-[#211E1E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="px-5 py-3 bg-[#FDF8E4] border-b border-[#DED5CD] text-xs">
          <div className="flex items-center gap-2 text-[#211E1E] font-medium mb-1.5">
            <Truck className="w-4 h-4 text-[#1E7E34]" />
            {remainingForFree === 0 ? (
              <span className="text-[#1E7E34] font-semibold">
                You&apos;ve unlocked Free Delivery!
              </span>
            ) : (
              <span>
                Add <strong>₹{formatPrice(remainingForFree)}</strong> more for{" "}
                <strong>Free Delivery</strong> (above ₹750)
              </span>
            )}
          </div>
          <div className="h-1.5 w-full bg-[#DED5CD] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1E7E34] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F6E8DE] flex items-center justify-center text-[#E51E25] mb-3">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="font-semibold text-[#211E1E]">
                Your GSK Foods basket is empty
              </p>
              <p className="text-xs text-[#545252] mt-1 max-w-xs">
                Add authentic Avakaya, Boneless Chicken Pickle, Sunnundalu, or
                Karam Podis in 250g, 500g, or 1kg packs.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-[6px] bg-[#E51E25] text-white text-sm font-semibold cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            items.map(({ key, product, weight, unitPrice, quantity }) => (
              <div
                key={key}
                className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-3 flex gap-3"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 rounded-[6px] object-cover bg-[#F9F4EF] shrink-0 border border-[#DED5CD]/60"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-sm text-[#211E1E] truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#545252]">
                        <span className="font-semibold text-[#8B1218]">
                          {weight}
                        </span>{" "}
                        • ₹{formatPrice(unitPrice)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(key)}
                      aria-label={`Remove ${product.name}`}
                      className="text-[#8E8985] hover:text-[#E51E25] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-[#DED5CD] rounded-[6px] bg-[#F9F4EF]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(key, -1)}
                        className="px-2 py-1 hover:bg-[#EDE4DA] text-[#211E1E] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#211E1E]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(key, 1)}
                        className="px-2 py-1 hover:bg-[#EDE4DA] text-[#211E1E] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-bold text-sm text-[#211E1E]">
                      ₹{formatPrice(unitPrice * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Actions */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-[#FFFDF9] border-t border-[#DED5CD] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#545252]">Subtotal</span>
              <span className="text-lg font-bold text-[#211E1E]">
                ₹{formatPrice(subtotal)}
              </span>
            </div>

            <a
              href={`https://wa.me/91${BUSINESS_INFO.phone}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-[#1E7E34] hover:bg-[#176429] text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp ({BUSINESS_INFO.phone})
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[6px] bg-[#E51E25] hover:bg-[#C8161D] text-white font-semibold text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call to Order (24/7)
              </a>
              <button
                type="button"
                onClick={onClearCart}
                className="px-3 py-2.5 rounded-[6px] border border-[#DED5CD] hover:border-[#E51E25] text-xs font-semibold text-[#545252] hover:text-[#E51E25] transition-colors cursor-pointer"
              >
                Clear Basket
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
