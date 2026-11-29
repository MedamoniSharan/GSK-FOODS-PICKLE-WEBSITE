import { Award, HeartHandshake, PackageCheck, UtensilsCrossed } from "lucide-react";
import { BUSINESS_INFO } from "@/data/products";

const ICONS: Record<string, typeof Award> = {
  jar: UtensilsCrossed,
  award: Award,
  package: PackageCheck,
  heart: HeartHandshake,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 bg-[#FDF8E4] border-y border-[#DED5CD]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E51E25] mb-1.5">
            Our Services &amp; Commitment
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-[#211E1E]">
            The Benefits{" "}
            <span className="heading-highlight">We Provide</span> in our
            Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BUSINESS_INFO.services.map((service) => {
            const Icon = ICONS[service.icon] || Award;
            return (
              <div
                key={service.id}
                className="bg-[#FFFDF9] border border-[#DED5CD] rounded-[8px] p-6 text-center hover:border-[#D68641] hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#F6E8DE] border border-[#D68641]/30 flex items-center justify-center text-[#8B1218]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-[#211E1E] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#545252] leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
