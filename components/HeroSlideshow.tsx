"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, Phone } from "lucide-react";
import { BUSINESS_INFO, ProductCategory } from "@/data/products";

interface HeroSlideshowProps {
  onExploreCategory: (cat: ProductCategory | "all") => void;
}

const SLIDES = [
  {
    id: 0,
    eyebrow: "GSK FOODS • Taste of Guntur",
    headlineStart: "Authentic Andhra",
    headlineHighlight: "Pickles",
    headlineEnd: "& Homemade Flavors",
    description:
      "Handcrafted in Guntur with cold-pressed oils, farm-fresh mangoes, fiery Guntur red chillies, and slow-roasted spices. Veg & Non-Veg Pickles delivered fresh.",
    image: "/images/banners/hero-pickles.jpg",
    primaryCta: "Shop Veg & Non-Veg Pickles",
    primaryCat: "veg-pickles" as ProductCategory,
    secondaryCta: "Non-Veg Specials",
    secondaryCat: "non-veg-pickles" as ProductCategory,
    badges: ["Avakaya ₹350/500g", "Boneless Chicken ₹650/500g", "Gongura Mutton ₹1,100/500g"],
  },
  {
    id: 1,
    eyebrow: "Festive Heritage • Pure Ghee & Jaggery",
    headlineStart: "Traditional",
    headlineHighlight: "Sweets",
    headlineEnd: "& Stone-Ground Karam Podis",
    description:
      "From pure ghee Sunnundalu and Ghee Ariselu to crunchy Kaju Pakam and fiery Guntur Red Chilli Karam — taste the warmth of an authentic Telugu kitchen.",
    image: "/images/banners/gsk-promise.jpg",
    primaryCta: "Explore Traditional Sweets",
    primaryCat: "sweets" as ProductCategory,
    secondaryCta: "Shop Karam Podis",
    secondaryCat: "karam-podis" as ProductCategory,
    badges: ["Sunnundalu ₹900/kg", "Dry Fruit Laddu ₹1,500/kg", "Idli Karam ₹180/250g"],
  },
  {
    id: 2,
    eyebrow: "Open 24/7 • Nehru Nagar 10th line, Guntur",
    headlineStart: "Taste of",
    headlineHighlight: "Tradition,",
    headlineEnd: "Quality & Trust",
    description:
      "Need bulk festive packs, NRI travel-friendly sealing, or custom spice levels? We craft Custom Orders around your family's preferences—available 24/7.",
    image: "/images/banners/hero-pickles.jpg",
    primaryCta: "Browse All 26 Products",
    primaryCat: "all" as const,
    secondaryCta: "Call 9948243318",
    secondaryCat: null,
    badges: ["Open 24/7 Mon–Sun", "Custom Orders", "Authentic Guntur Recipes"],
  },
];

export default function HeroSlideshow({ onExploreCategory }: HeroSlideshowProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[active];

  const handleJump = (cat: ProductCategory | "all") => {
    onExploreCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#211E1E] text-white"
    >
      {/* Background Image with Rich Gradient Scrim */}
      <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center">
        <img
          src={slide.image}
          alt="GSK Foods Authentic Guntur Pickles & Sweets"
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0D0D]/92 via-[#211312]/78 to-[#211312]/30" />

        {/* Content Container */}
        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-16 lg:px-20 py-14 sm:py-20">
          <div className="max-w-2xl space-y-5">
            {/* Eyebrow + Uploaded Logo Seal */}
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full pl-1.5 pr-4 py-1">
              <img
                src="/images/gsk-logo.jpg"
                alt="GSK Foods Logo"
                className="w-8 h-6 rounded-full object-cover"
              />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-[#FDF8E4]">
                {slide.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.12] tracking-tight text-white">
              {slide.headlineStart}{" "}
              <span className="font-serif italic font-semibold text-[#F6C453]">
                {slide.headlineHighlight}
              </span>{" "}
              {slide.headlineEnd}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#F4ECE4] leading-relaxed max-w-xl">
              {slide.description}
            </p>

            {/* Quick Price Highlights */}
            <div className="flex flex-wrap gap-2 pt-1">
              {slide.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-black/45 border border-[#F6C453]/35 text-[#FDF8E4]"
                >
                  <Sparkles className="w-3 h-3 text-[#F6C453]" />
                  {badge}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleJump(slide.primaryCat)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[6px] bg-[#E51E25] hover:bg-[#C8161D] text-white font-semibold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
              >
                {slide.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </button>

              {slide.secondaryCat ? (
                <button
                  type="button"
                  onClick={() => handleJump(slide.secondaryCat!)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[6px] bg-[#FDF8E4] hover:bg-white text-[#211E1E] font-semibold text-sm sm:text-base shadow-md transition-all cursor-pointer"
                >
                  {slide.secondaryCta}
                </button>
              ) : (
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[6px] bg-[#FDF8E4] hover:bg-white text-[#211E1E] font-semibold text-sm sm:text-base shadow-md transition-all"
                >
                  <Phone className="w-4 h-4 text-[#E51E25]" />
                  {slide.secondaryCta}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Left/Right Slide Arrows */}
        <button
          type="button"
          onClick={() =>
            setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
          }
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-[#E51E25] text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-[#E51E25] text-white items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Slide Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                active === i
                  ? "w-8 bg-[#E51E25]"
                  : "w-2.5 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
