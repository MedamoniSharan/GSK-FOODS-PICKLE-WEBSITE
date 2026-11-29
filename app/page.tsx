"use client";

import { useState, useCallback } from "react";
import { Product, ProductCategory } from "@/data/products";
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
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleAddToCart = useCallback((product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });

    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  }, []);

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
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
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onQuickView={setQuickViewProduct}
          recentlyAddedId={recentlyAddedId}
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
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
