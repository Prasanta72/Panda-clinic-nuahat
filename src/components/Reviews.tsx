import { Star, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { CLINIC, LINKS } from "../lib/clinic";

/**
 * Themes below are summarised from the clinic's own Google reviews.
 * No names, dates, ratings or quotations have been invented.
 */
const THEMES = [
  { label: "On the dentist", text: "Professional and friendly" },
  { label: "On the treatment", text: "Comfortable throughout" },
  { label: "On the visit", text: "A good experience overall" },
  { label: "On the cost", text: "Reasonable pricing" },
  { label: "On the result", text: "Positive outcomes" },
  { label: "On the whole", text: "Highly recommended" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[12%] bottom-[-20%] h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(46,147,255,0.24), transparent 68%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue-bright" />
              <span className="eyebrow text-blue-bright">Reviews</span>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(2.2rem,8vw,3rem)] font-bold leading-[0.95] lg:text-[clamp(2.5rem,3.6vw,3.9rem)]">
                Trusted By <span className="font-extrabold text-blue-bright">Our Patients.</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-10 flex items-end gap-6">
                <p className="font-display text-[86px] font-extrabold leading-[0.8] tracking-[-0.05em] sm:text-[112px]">
                  {CLINIC.rating}
                </p>
                <div className="pb-2">
                  <span className="flex gap-1" aria-hidden>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} className="fill-blue-bright text-blue-bright" />
                    ))}
                  </span>
                  <p className="mt-2.5 text-[13px] font-bold uppercase tracking-[0.2em] text-white/70">
                    {CLINIC.reviewCount} Google Reviews
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <a
                href={LINKS.reviews}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light group mt-10"
              >
                View Google Reviews
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-400 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </Reveal>

            <Reveal delay={280}>
              <p className="mt-6 max-w-[38ch] text-[12.5px] leading-relaxed text-white/45">
                The themes shown here are summarised from the clinic's Google reviews. Individual
                reviews are published on Google.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            {THEMES.map((t, i) => (
              <Reveal key={t.text} delay={i * 70} y={22}>
                <div className="group grid grid-cols-1 items-baseline gap-x-8 border-t border-white/12 py-6 transition-colors duration-500 hover:border-blue-bright/60 sm:grid-cols-[150px_1fr]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-bright/80">
                    {t.label}
                  </span>
                  <p className="mt-2 font-display text-[27px] font-bold leading-[1.05] tracking-[-0.03em] text-white transition-transform duration-500 group-hover:translate-x-1 sm:mt-0 sm:text-[34px] lg:text-[40px]">
                    {t.text}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-white/12" />
          </div>
        </div>
      </div>
    </section>
  );
}
