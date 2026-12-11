"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS_INFO, ProductCategory } from "@/data/products";

interface FooterProps {
  onSelectCategory: (cat: ProductCategory | "all") => void;
}

export default function Footer({ onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const jumpCategory = (cat: ProductCategory | "all") => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer>
      {/* Newsletter Strip (Mirrors Priya Foods "Sign up for more updates") */}
      <div className="bg-[#E51E25] text-white py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-semibold">
              Sign up for more updates &amp;{" "}
              <span className="font-serif italic text-[#FDF8E4]">
                Seasonal Specials
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-white/90 mt-1">
              Get notified about fresh seasonal Avakaya batches, festive sweet
              boxes, and exclusive Guntur offers.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2.5 rounded-[6px] bg-white text-[#211E1E] text-sm placeholder:text-[#8E8985] focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-[6px] bg-[#211E1E] hover:bg-black text-white font-semibold text-sm transition-colors cursor-pointer shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
        {subscribed && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mt-3 flex items-center justify-center lg:justify-end gap-2 text-xs font-medium text-[#FDF8E4]">
            <CheckCircle2 className="w-4 h-4" />
            Subscribed! Welcome to the GSK FOODS family.
          </div>
        )}
      </div>

      {/* Main Warm Footer (#F6E8DE matching Priya Foods) */}
      <div className="bg-[#F6E8DE] text-[#545252] border-t border-[#DED5CD] pt-14 pb-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#DED5CD]">
            {/* Col 1: Brand Story & Logo */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/gsk-logo.jpg"
                  alt="GSK FOODS"
                  className="w-20 h-14 rounded-lg object-cover border border-[#D68641]/50 shadow-sm"
                />
                <div>
                  <h4 className="text-xl font-bold text-[#8B1218]">
                    GSK FOODS
                  </h4>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E7E34]">
                    Taste of Tradition, Quality &amp; Trust
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed">
                {BUSINESS_INFO.about.paragraphs[0]}
              </p>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BUSINESS_INFO.social.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook GSK Foods Official"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DED5CD] text-xs font-semibold text-[#211E1E] hover:border-[#1877F2]"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
                  {BUSINESS_INFO.social.facebook}
                </a>
                <a
                  href={BUSINESS_INFO.social.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram gskfoods_official"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DED5CD] text-xs font-semibold text-[#211E1E] hover:border-[#E1306C]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                  @{BUSINESS_INFO.social.instagram}
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links (Categories) */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#211E1E]">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpCategory("all")}
                    className="hover:text-[#E51E25] transition-colors cursor-pointer"
                  >
                    ALL PRODUCTS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpCategory("veg-pickles")}
                    className="hover:text-[#E51E25] transition-colors cursor-pointer"
                  >
                    VEG PICKLES
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpCategory("non-veg-pickles")}
                    className="hover:text-[#E51E25] transition-colors cursor-pointer"
                  >
                    NON-VEG PICKLES
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpCategory("sweets")}
                    className="hover:text-[#E51E25] transition-colors cursor-pointer"
                  >
                    TRADITIONAL SWEETS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpCategory("karam-podis")}
                    className="hover:text-[#E51E25] transition-colors cursor-pointer"
                  >
                    KARAM PODIS
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Services & Info */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#211E1E]">
                Services &amp; Info
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="hover:text-[#E51E25]">
                    Traditional Pickles
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E51E25]">
                    Quality Food Products
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E51E25]">
                    Custom Orders
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E51E25]">
                    Customer-Focused Service
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E51E25]">
                    About GSK Foods
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact & 24/7 Business Hours */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#211E1E]">
                Contact &amp; Hours
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#E51E25] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="font-semibold text-[#211E1E] hover:text-[#E51E25]"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#E51E25] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#E51E25] break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E51E25] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-start gap-2.5 pt-1">
                  <Clock className="w-4 h-4 text-[#1E7E34] shrink-0 mt-0.5" />
                  <div className="text-xs space-y-0.5">
                    <div className="font-bold text-[#1E7E34]">
                      Open 24/7 (Mon – Sun)
                    </div>
                    <div>Monday to Friday: 24/7</div>
                    <div>Saturday: 24/7 • Sunday: 24/7</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E6A67] text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} GSK FOODS – Taste of Guntur. All
              rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span>Made by</span>
              <img
                src="/images/staffarc-logo.avif"
                alt="Staffarc"
                className="h-5 w-auto object-contain"
              />
            </div>
            <p>Nehru Nagar 10th line, Guntur • Open 24/7</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
