"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Flame, ArrowRight } from "lucide-react";
import { PRODUCTS, Product, ProductCategory } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductCatalogSectionProps {
  selectedCategory: ProductCategory | "all";
  onSelectCategory: (cat: ProductCategory | "all") => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  recentlyAddedId: string | null;
}

const TABS: { id: ProductCategory | "all"; label: string; count: number }[] = [
  { id: "all", label: "All Products", count: PRODUCTS.length },
  {
    id: "veg-pickles",
    label: "Veg Pickles (500g)",
    count: PRODUCTS.filter((p) => p.category === "veg-pickles").length,
  },
  {
    id: "non-veg-pickles",
    label: "Non-Veg Pickles (500g)",
    count: PRODUCTS.filter((p) => p.category === "non-veg-pickles").length,
  },
  {
    id: "sweets",
    label: "Traditional Sweets (1kg)",
    count: PRODUCTS.filter((p) => p.category === "sweets").length,
  },
  {
    id: "karam-podis",
    label: "Karam Podis (250g)",
    count: PRODUCTS.filter((p) => p.category === "karam-podis").length,
  },
];

export default function ProductCatalogSection({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onQuickView,
  recentlyAddedId,
}: ProductCatalogSectionProps) {
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );
  const [vegOnly, setVegOnly] = useState(false);

  const bestSellers = useMemo(
    () =>
      PRODUCTS.filter((p) =>
        [
          "veg-avakaya",
          "nonveg-boneless-chicken",
          "nonveg-gongura-mutton",
          "sweet-sunnundalu",
          "sweet-dry-fruit-laddu",
          "podi-idli-karam",
          "veg-gongura",
          "nonveg-prawn",
        ].includes(p.id)
      ),
    []
  );

  const karamPodis = useMemo(
    () => PRODUCTS.filter((p) => p.category === "karam-podis"),
    []
  );

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (vegOnly) {
      list = list.filter((p) => p.isVeg);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy, vegOnly]);

  return (
    <>
      {/* 1. Shop our Best Sellers (Priya Foods Style Section) */}
      <section className="py-12 sm:py-16 bg-[#FDF8E4] border-y border-[#DED5CD]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
                Customer Favorites
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
                Shop our <span className="heading-highlight">Best Sellers</span>
              </h2>
            </div>
            <a
              href="#catalog"
              onClick={() => onSelectCategory("all")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E51E25] hover:underline"
            >
              View All {PRODUCTS.length} Items <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                justAdded={recentlyAddedId === product.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dark Maroon Guntur Spotlight Banner (Mirrors Priya Foods Video/Feature Break) */}
      <section className="bg-[#5B0E13] text-white py-12 sm:py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F6C453] text-xs font-semibold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              Authentic Guntur Recipe Craft
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold leading-tight">
              Handcrafted Veg &amp; Non-Veg Pickles,{" "}
              <span className="font-serif italic text-[#F6C453]">
                Pure Ghee Sweets
              </span>{" "}
              &amp; Spice Podis
            </h2>
            <p className="text-sm sm:text-base text-[#F6E8DE]">
              Prepared fresh at Nehru Nagar 10th line, Guntur. Zero shortcuts—just
              time-honored Telugu flavors packed hygienically for your family.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <div className="px-5 py-3 rounded-[8px] bg-black/25 border border-white/15 text-center">
              <div className="text-2xl font-bold text-[#F6C453]">26+</div>
              <div className="text-xs text-[#F6E8DE]">Authentic Varieties</div>
            </div>
            <div className="px-5 py-3 rounded-[8px] bg-black/25 border border-white/15 text-center">
              <div className="text-2xl font-bold text-[#F6C453]">24/7</div>
              <div className="text-xs text-[#F6E8DE]">Orders &amp; Support</div>
            </div>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-[6px] bg-[#E51E25] hover:bg-[#C8161D] text-white font-semibold text-sm shadow-lg transition-colors"
            >
              Custom Order Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* 3. Full Interactive Product Catalog */}
      <section id="catalog" className="py-14 sm:py-20 bg-[#F9F4EF]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
              Complete GSK Foods Menu
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
              Taste What&apos;s <span className="heading-highlight">Fresh</span>{" "}
              in Our Kitchen
            </h2>
            <p className="text-sm text-[#545252] mt-2">
              Browse all Veg Pickles (500g), Non-Veg Pickles (500g), Traditional
              Sweets (1kg), and Karam Podis (250g).
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
            {TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-[#E51E25] text-white border-[#E51E25] shadow-sm"
                      : "bg-[#FFFDF9] text-[#211E1E] border-[#DED5CD] hover:border-[#E51E25]"
                  }`}
                >
                  {tab.label}{" "}
                  <span
                    className={`ml-1 text-xs ${
                      active ? "text-white/90" : "text-[#8E8985]"
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Veg Toggle & Sort Bar */}
          <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-3 sm:p-4 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8E8985] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by name (e.g. Avakaya, Gongura Mutton, Sunnundalu, Idli Karam)..."
                className="w-full pl-10 pr-4 py-2 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-sm text-[#211E1E] focus:outline-none focus:border-[#E51E25]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-xs sm:text-sm font-medium text-[#211E1E] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                  className="accent-[#1E7E34] w-4 h-4"
                />
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#1E7E34]" />
                Veg Only
              </label>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#545252]" />
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as "featured" | "price-asc" | "price-desc"
                    )
                  }
                  aria-label="Sort products"
                  className="px-3 py-2 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-xs sm:text-sm text-[#211E1E] focus:outline-none focus:border-[#E51E25]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-14 bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px]">
              <p className="text-lg font-semibold text-[#211E1E]">
                No matching products found
              </p>
              <p className="text-sm text-[#545252] mt-1">
                Try clearing your search or switching category tabs.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory("all");
                  onSearchChange("");
                  setVegOnly(false);
                }}
                className="mt-4 px-5 py-2 rounded-[6px] bg-[#E51E25] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                  justAdded={recentlyAddedId === product.id}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. "Last Seen on Your Plate" – Signature Karam Podis (Priya Foods Style Section) */}
      <section className="py-12 sm:py-16 bg-[#FDF8E4] border-t border-[#DED5CD]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
                Essential Andhra Pantry
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
                Last Seen{" "}
                <span className="heading-highlight">on Your Plate</span> — Karam
                Podis
              </h2>
            </div>
            <p className="text-sm text-[#545252]">
              250g Aroma-Sealed Packs • Perfect with hot idli, dosa &amp; ghee
              rice
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {karamPodis.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                justAdded={recentlyAddedId === product.id}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
