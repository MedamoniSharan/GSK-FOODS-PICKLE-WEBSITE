"use client";

import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Flame,
  ArrowRight,
  Scale,
} from "lucide-react";
import {
  PACK_WEIGHTS,
  PackWeight,
  PRODUCTS,
  Product,
  ProductCategory,
  formatPrice,
} from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductCatalogSectionProps {
  selectedCategory: ProductCategory | "all";
  onSelectCategory: (cat: ProductCategory | "all") => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onAddToCart: (product: Product, weight: PackWeight) => void;
  onQuickView: (product: Product, weight: PackWeight) => void;
  recentlyAddedKey: string | null;
}

const TABS: {
  id: ProductCategory | "all";
  label: string;
  count: number;
  range: string;
}[] = [
  {
    id: "all",
    label: "All Products",
    count: PRODUCTS.length,
    range: "₹87.50 – ₹1,400",
  },
  {
    id: "veg-pickles",
    label: "Pickles – Veg",
    count: PRODUCTS.filter((p) => p.category === "veg-pickles").length,
    range: "₹110 – ₹500",
  },
  {
    id: "non-veg-pickles",
    label: "Pickles – Non-Veg",
    count: PRODUCTS.filter((p) => p.category === "non-veg-pickles").length,
    range: "₹225 – ₹1,400",
  },
  {
    id: "sweets",
    label: "Sweets & Snacks",
    count: PRODUCTS.filter((p) => p.category === "sweets").length,
    range: "₹87.50 – ₹1,400",
  },
  {
    id: "karam-podis",
    label: "Karam Podis",
    count: PRODUCTS.filter((p) => p.category === "karam-podis").length,
    range: "₹150 – ₹720",
  },
];

export default function ProductCatalogSection({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onQuickView,
  recentlyAddedKey,
}: ProductCatalogSectionProps) {
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );
  const [vegOnly, setVegOnly] = useState(false);
  const [activeWeightView, setActiveWeightView] = useState<
    PackWeight | "default"
  >("default");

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

    const getComparePrice = (p: Product) =>
      activeWeightView === "default"
        ? p.prices[p.weight]
        : p.prices[activeWeightView];

    if (sortBy === "price-asc") {
      list.sort((a, b) => getComparePrice(a) - getComparePrice(b));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => getComparePrice(b) - getComparePrice(a));
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy, vegOnly, activeWeightView]);

  const activeTabInfo = TABS.find((t) => t.id === selectedCategory);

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
                justAdded={recentlyAddedKey?.startsWith(product.id + "-") ?? false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dark Maroon Guntur Spotlight Banner */}
      <section className="bg-[#5B0E13] text-white py-12 sm:py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F6C453] text-xs font-semibold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              Authentic Guntur Recipe Craft • 250g / 500g / 1kg Packs
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold leading-tight">
              Handcrafted Veg &amp; Non-Veg Pickles,{" "}
              <span className="font-serif italic text-[#F6C453]">
                Sweets &amp; Snacks
              </span>{" "}
              &amp; Spice Podis
            </h2>
            <p className="text-sm sm:text-base text-[#F6E8DE]">
              Available in convenient 250g, 500g, and 1kg family jars &amp; packs.
              Prepared fresh at Nehru Nagar 10th line, Guntur.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <div className="px-5 py-3 rounded-[8px] bg-black/25 border border-white/15 text-center">
              <div className="text-2xl font-bold text-[#F6C453]">3 Sizes</div>
              <div className="text-xs text-[#F6E8DE]">250g • 500g • 1kg</div>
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
              Complete GSK Foods Menu • 250g / 500g / 1kg
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
              Taste What&apos;s <span className="heading-highlight">Fresh</span>{" "}
              in Our Kitchen
            </h2>
            <p className="text-sm text-[#545252] mt-2">
              Pick any pack size (250g, 500g, or 1kg) directly on each item, or
              toggle a pack size below to compare prices across the entire range.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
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

          {/* Active Category Price Range Summary Banner */}
          {activeTabInfo && (
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF8E4] border border-[#DED5CD] text-[#211E1E] font-medium">
                <Scale className="w-3.5 h-3.5 text-[#E51E25]" />
                <strong>{activeTabInfo.label}</strong> Price Range:{" "}
                <strong className="text-[#8B1218]">{activeTabInfo.range}</strong>{" "}
                (across 250g / 500g / 1kg)
              </span>
            </div>
          )}

          {/* Search, Weight Switcher, Veg Toggle & Sort Bar */}
          <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-3 sm:p-4 mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8E8985] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by name (e.g. Avakaya, Gongura Mutton, Sunnundalu, Kaju Pakam)..."
                className="w-full pl-10 pr-4 py-2 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-sm text-[#211E1E] focus:outline-none focus:border-[#E51E25]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Global Weight View Switcher */}
              <div className="inline-flex items-center rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveWeightView("default")}
                  className={`px-2.5 py-1.5 rounded-[4px] transition-colors cursor-pointer ${
                    activeWeightView === "default"
                      ? "bg-[#211E1E] text-white"
                      : "text-[#545252] hover:text-[#211E1E]"
                  }`}
                >
                  Standard
                </button>
                {PACK_WEIGHTS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setActiveWeightView(w)}
                    className={`px-2.5 py-1.5 rounded-[4px] transition-colors cursor-pointer ${
                      activeWeightView === w
                        ? "bg-[#E51E25] text-white"
                        : "text-[#545252] hover:text-[#211E1E]"
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>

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
                  setActiveWeightView("default");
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
                  activeWeightOverride={activeWeightView}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                  justAdded={recentlyAddedKey?.startsWith(product.id + "-") ?? false}
                />
              ))}
            </div>
          )}

          {/* Complete 250g / 500g / 1kg Rate Reference Card */}
          <div className="mt-14 bg-[#FFFDF9] border border-[#DED5CD] rounded-[10px] p-5 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25]">
                  Transparent Pricing Across All Pack Sizes
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#211E1E]">
                  Complete <span className="heading-highlight">Price List</span>{" "}
                  (250g / 500g / 1kg)
                </h3>
              </div>
              <span className="text-xs text-[#545252]">
                Click any item in the grid above to add 250g, 500g, or 1kg to your basket
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Pickles – Veg",
                  items: PRODUCTS.filter((p) => p.category === "veg-pickles"),
                },
                {
                  title: "Pickles – Non-Veg",
                  items: PRODUCTS.filter((p) => p.category === "non-veg-pickles"),
                },
                {
                  title: "Sweets & Snacks",
                  items: PRODUCTS.filter((p) => p.category === "sweets"),
                },
              ].map((group) => (
                <div
                  key={group.title}
                  className="border border-[#DED5CD] rounded-[8px] overflow-hidden bg-[#F9F4EF]/50"
                >
                  <div className="px-4 py-2.5 bg-[#F6E8DE] border-b border-[#DED5CD] font-semibold text-sm text-[#8B1218]">
                    {group.title}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs sm:text-[13px] min-w-[300px]">
                    <thead>
                      <tr className="border-b border-[#DED5CD] text-[#545252] bg-[#FDF8E4]">
                        <th className="text-left py-2 px-3 font-semibold">Item</th>
                        <th className="text-right py-2 px-2 font-semibold">250g</th>
                        <th className="text-right py-2 px-2 font-semibold">500g</th>
                        <th className="text-right py-2 px-3 font-semibold">1kg</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.items.map((item) => (
                        <tr
                          key={item.id}
                          className="border-b border-[#DED5CD]/50 last:border-b-0 hover:bg-[#FDF8E4]/70"
                        >
                          <td className="py-2 px-3 font-medium text-[#211E1E]">
                            {item.name}
                          </td>
                          <td className="py-2 px-2 text-right text-[#545252]">
                            ₹{formatPrice(item.prices["250g"])}
                          </td>
                          <td className="py-2 px-2 text-right text-[#545252]">
                            ₹{formatPrice(item.prices["500g"])}
                          </td>
                          <td className="py-2 px-3 text-right font-semibold text-[#211E1E]">
                            ₹{formatPrice(item.prices["1kg"])}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. "Last Seen on Your Plate" – Signature Karam Podis */}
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
              250g / 500g / 1kg Aroma-Sealed Packs • Perfect with hot idli, dosa
              &amp; ghee rice
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {karamPodis.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                justAdded={recentlyAddedKey?.startsWith(product.id + "-") ?? false}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
