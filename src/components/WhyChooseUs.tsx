import { ShieldCheck, HeartHandshake, Armchair, UserRoundCheck } from "lucide-react";
import Reveal from "./Reveal";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Professional Dental Care",
    body: "Treatment carried out methodically, with clinical steps explained as they happen.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-Focused Approach",
    body: "Your concerns set the direction of the appointment, not a fixed script.",
  },
  {
    icon: Armchair,
    title: "Comfortable Treatment Environment",
    body: "A prepared, calm room and a chair set up before you sit down in it.",
  },
  {
    icon: UserRoundCheck,
    title: "Personalised Attention",
    body: "You are seen by Dr. Panda himself, from first consultation through to review.",
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="relative overflow-hidden bg-mist">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue" />
              <span className="eyebrow text-blue">Why choose us</span>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="why-heading"
                className="mt-5 max-w-[12ch] font-display text-[clamp(2.1rem,7.5vw,2.9rem)] font-bold leading-[0.96] text-navy lg:text-[clamp(2.3rem,3.2vw,3.4rem)]"
              >
                Four things we <span className="font-extrabold text-blue">hold to.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            {POINTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 80} y={20}>
                  <div className="group grid grid-cols-[auto_1fr] items-start gap-x-5 border-t border-line py-7 transition-all duration-500 hover:border-navy sm:grid-cols-[64px_auto_1fr] sm:gap-x-7 lg:hover:pl-3">
                    <span className="hidden pt-1 font-sans text-[11px] font-bold tracking-[0.22em] text-blue sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-blue transition-all duration-500 group-hover:-translate-y-1 group-hover:border-blue group-hover:shadow-[0_16px_28px_-18px_rgba(14,111,212,0.8)]">
                      <Icon size={19} strokeWidth={2} />
                    </span>
                    <div className="col-span-2 mt-4 sm:col-span-1 sm:mt-0">
                      <h3 className="font-display text-[21px] font-bold leading-tight text-navy sm:text-[25px]">
                        {p.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.7] text-slate-ink">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
            <div className="border-t border-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
