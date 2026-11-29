"use client";

import { useState } from "react";
import {
  ChevronDown,
  Star,
  BookOpen,
  Instagram,
  Facebook,
  CheckCircle2,
} from "lucide-react";
import {
  BUSINESS_INFO,
  CULINARY_STORIES,
  FAQS,
  TESTIMONIALS,
} from "@/data/products";

export default function HeritageStoryFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Why GSK Foods + Ingredients + FAQ (Mirrors Priya Foods' Rich Editorial Section) */}
      <section className="py-14 sm:py-16 bg-[#F9F4EF] border-t border-[#DED5CD]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Editorial Craft Guide */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
                From Guntur To Your Table
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#211E1E]">
                Why Choose{" "}
                <span className="heading-highlight">GSK FOODS</span> Pickles
                &amp; Sweets
              </h2>
            </div>

            <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-6 space-y-4 text-sm text-[#545252] leading-relaxed">
              <div>
                <h3 className="font-semibold text-[#211E1E] text-base mb-1">
                  Authentic Guntur Ingredients
                </h3>
                <p>
                  Every jar begins with hand-picked Guntur Sannam red chillies,
                  sun-cured raw mangoes, farm-fresh gongura leaves, cold-pressed
                  oils, and whole spices roasted in small batches.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#211E1E] text-base mb-1">
                  Veg, Non-Veg, Sweets &amp; Podis Under One Roof
                </h3>
                <p>
                  Enjoy 7 Veg Pickles (Avakaya, Gongura, Lemon, Tomato, Ginger,
                  Usiri, Pandu Mirchi), 7 Non-Veg Pickles (Chicken, Boneless
                  Chicken, Mutton, Prawn &amp; Gongura specials), 9 Traditional
                  Sweets, and 3 Karam Podis.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {[
                  "Traditional Guntur Recipes",
                  "Hygienic Fresh Preparation",
                  "Custom Orders & Spice Levels",
                  "Open 24/7 Including Weekends",
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#211E1E]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1E7E34] shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right FAQ Accordion */}
          <div className="lg:col-span-6">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
                Frequently Asked Questions
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#211E1E]">
                Quick <span className="heading-highlight">Answers</span>
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#211E1E] hover:text-[#E51E25] transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#E51E25]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#545252] leading-relaxed border-t border-[#DED5CD]/60 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Testimonials (Mirrors Priya Foods' Testimonials Section) */}
      <section className="py-14 sm:py-16 bg-[#FDF8E4] border-y border-[#DED5CD]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
              Testimonials
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
              Loved by <span className="heading-highlight">Families</span>{" "}
              Everywhere
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#D68641] text-[#D68641]"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#545252] leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DED5CD]/70">
                  <div className="font-semibold text-sm text-[#211E1E]">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#8E8985]">
                    {t.location} • {t.product}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Explore More on Our Stories + Follow for Flavour */}
      <section className="py-14 sm:py-16 bg-[#F9F4EF]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-14">
          {/* Stories */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
                  Culinary Journal
                </p>
                <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
                  Explore More on{" "}
                  <span className="heading-highlight">Our Stories</span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CULINARY_STORIES.map((story) => (
                <article
                  key={story.id}
                  className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                >
                  <div className="aspect-[16/10] bg-[#FDF8E4] overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs text-[#8B1218] font-semibold mb-2">
                      <span>{story.tag}</span>
                      <span className="inline-flex items-center gap-1 text-[#8E8985] font-normal">
                        <BookOpen className="w-3.5 h-3.5" />
                        {story.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#211E1E] leading-snug mb-2">
                      {story.title}
                    </h3>
                    <p className="text-sm text-[#545252] leading-relaxed">
                      {story.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Follow for Flavour (Mirrors Priya Foods Media Gallery) */}
          <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[10px] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25]">
                Follow for Flavour
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#211E1E]">
                Join the{" "}
                <span className="heading-highlight">GSK Foods</span> Community
              </h2>
              <p className="text-sm text-[#545252]">
                Fresh batch updates, festive sweet pre-orders, and authentic
                Guntur recipes straight from our kitchen.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={BUSINESS_INFO.social.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[6px] bg-[#1877F2] hover:bg-[#1465D1] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Facebook: {BUSINESS_INFO.social.facebook}
              </a>

              <a
                href={BUSINESS_INFO.social.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[6px] bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
              >
                <Instagram className="w-4 h-4" />
                Instagram: @{BUSINESS_INFO.social.instagram}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
