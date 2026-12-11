"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ANNOUNCEMENTS = [
  {
    text: "Now Delivering Authentic Guntur Pickles & Sweets • Free Delivery on orders above ₹750/-",
    ctaLabel: "Shop Now",
    href: "#catalog",
  },
  {
    text: "Open 24/7 (Mon–Sun) • Custom Orders & NRI Packing Available • Call 9948243318",
    ctaLabel: "Order Custom Pack",
    href: "#contact",
  },
  {
    text: "Fresh Small-Batch Veg Pickles, Non-Veg Pickles, Pure Ghee Sweets & Karam Podis from Guntur",
    ctaLabel: "Explore Menu",
    href: "#collections",
  },
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[index];

  return (
    <div className="bg-[#E51E25] text-white text-xs sm:text-[13px] font-medium relative z-40">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() =>
            setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
          }
          aria-label="Previous announcement"
          className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <p className="text-center flex-1 tracking-wide flex items-center justify-center gap-1.5 min-w-0">
          <span className="truncate">{current.text}</span>
          <a
            href={current.href}
            className="underline underline-offset-2 font-semibold hover:text-[#FDF8E4] shrink-0"
          >
            {current.ctaLabel}
          </a>
        </p>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          aria-label="Next announcement"
          className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
