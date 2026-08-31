import { Star, MessageSquareQuote, Stethoscope, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { CLINIC } from "../lib/clinic";
import { useLightMode, useScrollProgress } from "../lib/hooks";

const ITEMS = [
  {
    icon: Star,
    value: CLINIC.rating,
    label: "Google Rating",
    drift: -22,
  },
  {
    icon: MessageSquareQuote,
    value: String(CLINIC.reviewCount),
    label: "Google Reviews",
    drift: 14,
  },
  {
    icon: Stethoscope,
    value: CLINIC.doctor.name,
    label: CLINIC.doctor.title,
    drift: -12,
    small: true,
  },
  {
    icon: MapPin,
    value: "Real Clinic",
    label: CLINIC.addressShort,
    drift: 20,
    small: true,
  },
];

export default function Trust() {
  const light = useLightMode();
  const { ref, p } = useScrollProgress<HTMLDivElement>(!light);

  return (
    <section aria-label="Clinic credibility at a glance" className="relative bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div ref={ref} className="relative grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-4">
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            const offset = light ? 0 : (p - 0.5) * item.drift;
            return (
              <Reveal
                key={item.label}
                delay={i * 90}
                y={30}
                className={i % 2 === 1 ? "lg:pt-16" : "lg:pb-16"}
              >
                <div
                  className="relative"
                  style={{ transform: `translate3d(0, ${offset}px, 0)` }}
                >
                  <Icon size={18} className="text-blue" strokeWidth={2.2} />
                  <p
                    className={`mt-4 font-display font-extrabold tracking-[-0.035em] text-navy ${
                      item.small
                        ? "text-[19px] leading-[1.12] sm:text-[22px]"
                        : "text-[52px] leading-none sm:text-[68px]"
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="mt-2.5 text-[12.5px] font-medium uppercase tracking-[0.2em] text-slate-ink">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
