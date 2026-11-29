"use client";

import { ArrowRight } from "lucide-react";
import { CATEGORIES, ProductCategory } from "@/data/products";

interface CategoryGridProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export default function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  const handlePick = (cat: ProductCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="collections" className="py-12 sm:py-16 bg-[#F9F4EF]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1.5">
              Curated From Guntur
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
              Explore our{" "}
              <span className="heading-highlight">Collections</span>
            </h2>
          </div>
          <p className="text-sm text-[#545252] max-w-md">
            From fiery Andhra Veg & Non-Veg pickles to pure ghee sweets and
            aromatic Karam Podis—prepared fresh in small batches.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handlePick(cat.id)}
              className="group text-left bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] overflow-hidden hover:border-[#E51E25] hover:shadow-[0_12px_32px_rgba(33,30,30,0.08)] transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FDF8E4]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span
                  className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full text-white shadow-sm"
                  style={{ backgroundColor: cat.accentColor }}
                >
                  {cat.countLabel}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#211E1E] group-hover:text-[#E51E25] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#545252] mt-1">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E51E25]">
                  <span>View Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
