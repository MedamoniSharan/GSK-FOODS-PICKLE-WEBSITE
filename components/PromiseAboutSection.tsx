import {
  Sparkles,
  ShieldCheck,
  History,
  Heart,
  Flame,
  Clock,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/products";

const PILLARS = [
  { label: "Tradition", icon: History },
  { label: "Quality", icon: ShieldCheck },
  { label: "Trust", icon: Heart },
  { label: "Authentic Taste", icon: Flame },
  { label: "Custom Orders", icon: Sparkles },
  { label: "Open 24/7", icon: Clock },
];

export default function PromiseAboutSection() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-[#F9F4EF]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FFFDF9] border border-[#DED5CD] rounded-[10px] p-5 sm:p-8 lg:p-10 shadow-sm">
          {/* Left Heritage Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[8px] overflow-hidden border border-[#DED5CD] aspect-[4/3]">
              <img
                src="/images/banners/gsk-promise.jpg"
                alt="GSK Foods Traditional Guntur Kitchen"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#211E1E]/90 backdrop-blur-sm text-white px-4 py-2.5 rounded-[6px] flex items-center gap-3 border border-[#D68641]/40">
                <img
                  src="/images/gsk-logo.jpg"
                  alt="GSK Foods Seal"
                  className="w-11 h-8 rounded object-cover shrink-0"
                />
                <div className="text-xs leading-snug">
                  <p className="font-semibold text-[#F6C453]">
                    GSK FOODS – Taste of Guntur
                  </p>
                  <p className="text-white/80">
                    Nehru Nagar 10th line, Guntur • Open 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Brand Story (Mirrors "The Priya Promise") */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1.5">
                Made With Real Ingredients
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E] leading-tight">
                The <span className="heading-highlight">GSK FOODS</span> Promise
              </h2>
              <p className="text-sm font-medium text-[#8B1218] mt-1">
                {BUSINESS_INFO.about.title}
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-[#545252] leading-relaxed">
              {BUSINESS_INFO.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* 6 Heritage Pillars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-[6px] bg-[#FDF8E4] border border-[#DED5CD]"
                  >
                    <Icon className="w-4 h-4 text-[#E51E25] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#211E1E]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[6px] bg-[#E51E25] hover:bg-[#C8161D] text-white text-sm font-semibold transition-colors"
              >
                Explore All Products
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[6px] border border-[#211E1E] text-[#211E1E] hover:bg-[#211E1E] hover:text-white text-sm font-semibold transition-colors"
              >
                Request Custom Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
