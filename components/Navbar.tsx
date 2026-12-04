"use client";

import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Phone,
  Menu,
  X,
  Clock,
  ChevronDown,
} from "lucide-react";
import { BUSINESS_INFO, ProductCategory } from "@/data/products";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: ProductCategory | "all") => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onSelectCategory,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryNav = (cat: ProductCategory | "all") => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F4EF]/95 backdrop-blur-md border-b border-[#DED5CD] shadow-[0_2px_12px_rgba(33,30,30,0.04)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="h-[74px] sm:h-[82px] flex items-center justify-between gap-4">
          {/* Mobile menu toggle + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-md text-[#211E1E] hover:bg-[#EDE4DA] transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <a
              href="#top"
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="relative h-12 w-16 sm:h-14 sm:w-20 rounded-lg overflow-hidden bg-black border border-[#D68641]/50 shadow-sm">
                <img
                  src="/images/gsk-logo.jpg"
                  alt="GSK FOODS - Taste of Guntur"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-lg sm:text-xl tracking-tight text-[#8B1218]">
                  GSK <span className="text-[#211E1E]">FOODS</span>
                </div>
                <div className="text-[11px] font-medium tracking-wider uppercase text-[#1E7E34]">
                  Taste of Guntur
                </div>
              </div>
            </a>
          </div>

          {/* Center Desktop Navigation (Priya Foods style) */}
          <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#211E1E]">
            <a
              href="#top"
              className="hover:text-[#E51E25] transition-colors py-2"
            >
              Home
            </a>

            <button
              type="button"
              onClick={() => handleCategoryNav("all")}
              className="hover:text-[#E51E25] transition-colors py-2 cursor-pointer"
            >
              Shop All
            </button>

            <div className="relative group">
              <button
                type="button"
                onClick={() => handleCategoryNav("veg-pickles")}
                className="flex items-center gap-1 hover:text-[#E51E25] transition-colors py-2 cursor-pointer"
              >
                Pickles
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>
              <div className="absolute left-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-md shadow-xl p-2 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => handleCategoryNav("veg-pickles")}
                    className="text-left px-3 py-2 rounded text-sm hover:bg-[#FDF8E4] hover:text-[#E51E25] flex items-center justify-between cursor-pointer"
                  >
                    <span>Veg Pickles</span>
                    <span className="text-xs text-[#1E7E34] font-semibold">7 items</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryNav("non-veg-pickles")}
                    className="text-left px-3 py-2 rounded text-sm hover:bg-[#FDF8E4] hover:text-[#E51E25] flex items-center justify-between cursor-pointer"
                  >
                    <span>Non-Veg Pickles</span>
                    <span className="text-xs text-[#E51E25] font-semibold">7 items</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCategoryNav("sweets")}
              className="hover:text-[#E51E25] transition-colors py-2 cursor-pointer"
            >
              Sweets &amp; Snacks
            </button>

            <button
              type="button"
              onClick={() => handleCategoryNav("karam-podis")}
              className="hover:text-[#E51E25] transition-colors py-2 cursor-pointer"
            >
              Karam Podis
            </button>

            <a
              href="#services"
              className="hover:text-[#E51E25] transition-colors py-2"
            >
              Services
            </a>

            <a
              href="#about"
              className="hover:text-[#E51E25] transition-colors py-2"
            >
              About Us
            </a>

            <a
              href="#contact"
              className="hover:text-[#E51E25] transition-colors py-2"
            >
              Contact
            </a>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FDF8E4] border border-[#DED5CD] text-xs font-semibold text-[#211E1E] hover:border-[#E51E25] transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-[#1E7E34]" />
              <span>24/7</span>
              <span className="text-[#DED5CD]">|</span>
              <Phone className="w-3.5 h-3.5 text-[#E51E25]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search products"
              className="p-2.5 rounded-full hover:bg-[#EDE4DA] text-[#211E1E] transition-colors cursor-pointer"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#211E1E] text-white text-sm font-medium hover:bg-[#E51E25] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#E51E25] text-white text-xs font-bold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="pb-4 pt-1 border-t border-[#DED5CD]/70">
            <div className="relative max-w-2xl mx-auto">
              <Search className="w-4 h-4 text-[#545252] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  const el = document.getElementById("catalog");
                  if (el && e.target.value.length === 1) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder="Search Avakaya, Boneless Chicken Pickle, Sunnundalu, Ghee Ariselu, Karam Podi..."
                className="w-full pl-11 pr-10 py-2.5 rounded-md bg-white border border-[#DED5CD] text-sm text-[#211E1E] placeholder:text-[#8E8985] focus:outline-none focus:border-[#E51E25]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#E51E25] font-medium cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#F9F4EF] h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            <div className="p-4 border-b border-[#DED5CD] flex items-center justify-between bg-[#F6E8DE]">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/gsk-logo.jpg"
                  alt="GSK FOODS"
                  className="w-12 h-9 rounded object-cover"
                />
                <div>
                  <p className="font-bold text-[#8B1218] text-sm">GSK FOODS</p>
                  <p className="text-[11px] text-[#1E7E34] font-medium">
                    Taste of Guntur
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded hover:bg-[#EDE4DA] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-1 text-[#211E1E] font-medium">
              <a
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded hover:bg-[#FDF8E4]"
              >
                Home
              </a>
              <button
                type="button"
                onClick={() => handleCategoryNav("all")}
                className="text-left px-3 py-2.5 rounded hover:bg-[#FDF8E4] cursor-pointer"
              >
                Shop All (26 Products)
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav("veg-pickles")}
                className="text-left px-3 py-2.5 rounded hover:bg-[#FDF8E4] cursor-pointer flex justify-between"
              >
                <span>Veg Pickles</span>
                <span className="text-xs text-[#1E7E34]">7</span>
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav("non-veg-pickles")}
                className="text-left px-3 py-2.5 rounded hover:bg-[#FDF8E4] cursor-pointer flex justify-between"
              >
                <span>Non-Veg Pickles</span>
                <span className="text-xs text-[#E51E25]">7</span>
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav("sweets")}
                className="text-left px-3 py-2.5 rounded hover:bg-[#FDF8E4] cursor-pointer flex justify-between"
              >
                <span>Sweets &amp; Snacks</span>
                <span className="text-xs text-[#D68641]">9</span>
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav("karam-podis")}
                className="text-left px-3 py-2.5 rounded hover:bg-[#FDF8E4] cursor-pointer flex justify-between"
              >
                <span>Karam Podis</span>
                <span className="text-xs text-[#8B1218]">3</span>
              </button>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded hover:bg-[#FDF8E4]"
              >
                Our Services
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded hover:bg-[#FDF8E4]"
              >
                About GSK Foods
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded hover:bg-[#FDF8E4]"
              >
                Contact & Hours
              </a>
            </div>

            <div className="mt-auto p-4 bg-[#FDF8E4] border-t border-[#DED5CD] text-xs space-y-2">
              <p className="font-semibold text-[#211E1E]">
                Open 24/7 • Nehru Nagar 10th line, Guntur
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center gap-1.5 text-[#E51E25] font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
