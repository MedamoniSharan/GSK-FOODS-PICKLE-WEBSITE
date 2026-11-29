"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Send,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/products";

export default function ContactAndHoursSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setName("");
    setPhone("");
    setDetails("");
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 bg-[#FDF8E4] border-t border-[#DED5CD]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1">
            Contact &amp; Custom Orders
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
            Visit or Reach{" "}
            <span className="heading-highlight">GSK FOODS</span> Anytime
          </h2>
          <p className="text-sm text-[#545252] mt-2">
            Open 24/7 in Guntur for retail packs, family combos, and custom
            orders tailored to your spice &amp; quantity preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Info + Business Hours + Social Links */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-6 space-y-5">
              <h3 className="text-xl font-semibold text-[#211E1E] border-b border-[#DED5CD] pb-3">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F6E8DE] flex items-center justify-center text-[#E51E25] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#8E8985] font-semibold">
                      Phone
                    </div>
                    <div className="text-base font-bold text-[#211E1E] group-hover:text-[#E51E25]">
                      {BUSINESS_INFO.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F6E8DE] flex items-center justify-center text-[#E51E25] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#8E8985] font-semibold">
                      Email
                    </div>
                    <div className="text-base font-semibold text-[#211E1E] group-hover:text-[#E51E25] break-all">
                      {BUSINESS_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F6E8DE] flex items-center justify-center text-[#E51E25] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#8E8985] font-semibold">
                      Address
                    </div>
                    <div className="text-base font-semibold text-[#211E1E]">
                      {BUSINESS_INFO.address}
                    </div>
                    <div className="text-xs text-[#545252]">
                      {BUSINESS_INFO.cityState}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-3 border-t border-[#DED5CD]">
                <div className="text-xs uppercase tracking-wider text-[#8E8985] font-semibold mb-3">
                  Social Media Links
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_INFO.social.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] hover:border-[#1877F2] text-xs sm:text-sm font-medium text-[#211E1E]"
                  >
                    <Facebook className="w-4 h-4 text-[#1877F2]" />
                    <span>Facebook: {BUSINESS_INFO.social.facebook}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.social.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] hover:border-[#E1306C] text-xs sm:text-sm font-medium text-[#211E1E]"
                  >
                    <Instagram className="w-4 h-4 text-[#E1306C]" />
                    <span>Instagram: {BUSINESS_INFO.social.instagram}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-6">
              <div className="flex items-center justify-between border-b border-[#DED5CD] pb-3 mb-4">
                <h3 className="text-xl font-semibold text-[#211E1E] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#1E7E34]" />
                  Business Hours
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#1E7E34] text-white text-xs font-bold">
                  {BUSINESS_INFO.hours.summary} OPEN
                </span>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between py-1.5 border-b border-dashed border-[#DED5CD]">
                  <span className="font-medium text-[#545252]">
                    Monday to Friday
                  </span>
                  <span className="font-semibold text-[#1E7E34]">
                    {BUSINESS_INFO.hours.mondayToFriday}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-dashed border-[#DED5CD]">
                  <span className="font-medium text-[#545252]">Saturday</span>
                  <span className="font-semibold text-[#1E7E34]">
                    {BUSINESS_INFO.hours.saturday}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-medium text-[#545252]">Sunday</span>
                  <span className="font-semibold text-[#1E7E34]">
                    {BUSINESS_INFO.hours.sunday}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Custom Orders & Quick Enquiry Form */}
          <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#211E1E] mb-1">
                Place a <span className="heading-highlight">Custom Order</span>{" "}
                or Enquiry
              </h3>
              <p className="text-sm text-[#545252] mb-6">
                Looking for bulk event packs, custom spice levels, or doorstep
                delivery? Leave your request and our Guntur team will reach back
                promptly.
              </p>

              <form onSubmit={handleEnquiry} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#211E1E] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-sm text-[#211E1E] focus:outline-none focus:border-[#E51E25]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#211E1E] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9948243318"
                    className="w-full px-4 py-2.5 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-sm text-[#211E1E] focus:outline-none focus:border-[#E51E25]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#211E1E] mb-1.5">
                    Items &amp; Custom Requirements
                  </label>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="e.g. 1kg Avakaya Pickle, 500g Boneless Chicken Pickle, 1kg Sunnundalu, 250g Idli Karam Podi..."
                    className="w-full px-4 py-2.5 rounded-[6px] bg-[#F9F4EF] border border-[#DED5CD] text-sm text-[#211E1E] focus:outline-none focus:border-[#E51E25]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-[#E51E25] hover:bg-[#C8161D] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Custom Order Request
                </button>

                {submitted && (
                  <div className="p-3.5 rounded-[6px] bg-green-50 border border-green-200 text-[#1E7E34] text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Thank you! Your inquiry is ready. For instant 24/7
                      dispatch, call{" "}
                      <a
                        href={`tel:${BUSINESS_INFO.phone}`}
                        className="font-bold underline"
                      >
                        {BUSINESS_INFO.phone}
                      </a>
                      .
                    </span>
                  </div>
                )}
              </form>
            </div>

            <div className="mt-6 pt-5 border-t border-[#DED5CD] flex flex-wrap items-center justify-between gap-2 text-xs text-[#545252]">
              <span>Direct Order Hotline:</span>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="font-bold text-[#E51E25] text-sm hover:underline"
              >
                📞 {BUSINESS_INFO.phone} (24/7)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
