"use client";

import { useState, useCallback } from "react";
import { PackWeight, Product, ProductCategory } from "@/data/products";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSlideshow from "@/components/HeroSlideshow";
import CategoryGrid from "@/components/CategoryGrid";
import ServicesSection from "@/components/ServicesSection";
import PromiseAboutSection from "@/components/PromiseAboutSection";
import ProductCatalogSection from "@/components/ProductCatalogSection";
import HeritageStoryFaq from "@/components/HeritageStoryFaq";
import ContactAndHoursSection from "@/components/ContactAndHoursSection";
import Footer from "@/components/Footer";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import QuickViewModal from "@/components/QuickViewModal";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    weight: PackWeight;
  } | null>(null);
  const [recentlyAddedKey, setRecentlyAddedKey] = useState<string | null>(null);

  const handleAddToCart = useCallback(
    (product: Product, weight: PackWeight, qty = 1) => {
      const key = `${product.id}-${weight}`;
      const unitPrice = product.prices[weight];

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + qty }
              : item
          );
        }
        return [...prev, { key, product, weight, unitPrice, quantity: qty }];
      });

      setRecentlyAddedKey(key);
      setTimeout(() => {
        setRecentlyAddedKey((curr) => (curr === key ? null : curr));
      }, 1300);
    },
    []
  );

  const handleUpdateQty = useCallback((itemKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F4EF] text-[#545252]">
      <AnnouncementBar />

      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
      />

      <main className="flex-1">
        <HeroSlideshow onExploreCategory={setSelectedCategory} />

        <CategoryGrid onSelectCategory={setSelectedCategory} />

        <ServicesSection />

        <PromiseAboutSection />

        <ProductCatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddToCart={(p, w) => handleAddToCart(p, w, 1)}
          onQuickView={(product, weight) =>
            setQuickViewState({ product, weight })
          }
          recentlyAddedKey={recentlyAddedKey}
        />

        <HeritageStoryFaq />

        <ContactAndHoursSection />
      </main>

      <Footer onSelectCategory={setSelectedCategory} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <QuickViewModal
        product={quickViewState?.product ?? null}
        initialWeight={quickViewState?.weight}
        onClose={() => setQuickViewState(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
