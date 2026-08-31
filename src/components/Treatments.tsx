import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
import { TREATMENTS } from "../lib/clinic";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" });
}

export default function Treatments() {
  const [active, setActive] = useState(0);

  return (
    <section id="treatments" className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] top-[-10%] h-[520px] w-[520px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(46,147,255,0.28), transparent 68%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue-bright" />
              <span className="eyebrow text-blue-bright">Treatments</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,8vw,3.1rem)] font-bold leading-[0.96] lg:text-[clamp(2.6rem,4vw,4.2rem)]">
                Complete <span className="font-extrabold text-blue-bright">Dental Care.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="lg:max-w-[32ch] lg:pb-3">
            <p className="text-[15.5px] leading-[1.7] text-white/60">
              Select a treatment to see what it involves. Everything is explained in the chair before
              it is started.
            </p>
          </Reveal>
        </div>

        {/* ---------- Desktop: expanding horizontal list ---------- */}
        <Reveal delay={160} y={36} className="mt-14 hidden lg:block">
          <div className="scene flex h-[520px] gap-3">
            {TREATMENTS.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.id}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => scrollToId("appointment")}
                  aria-label={`${t.title} — ${t.short}`}
                  className="group relative overflow-hidden rounded-[22px] text-left transition-[flex-grow,box-shadow,transform] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    flexGrow: isActive ? 4.4 : 0.62,
                    flexBasis: 0,
                    boxShadow: isActive
                      ? "0 60px 90px -50px rgba(0,0,0,0.85)"
                      : "0 0 0 1px rgba(255,255,255,0.09) inset",
                    transform: isActive ? "translateY(-6px)" : "translateY(0)",
                  }}
                >
                  <div className="absolute inset-0">
                    <Img
                      name={t.image}
                      alt={t.alt}
                      sizes="50vw"
                      className="h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{
                        opacity: isActive ? 1 : 0.16,
                        transform: isActive ? "scale(1.02)" : "scale(1.16)",
                        filter: isActive ? "none" : "grayscale(1)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        background: isActive
                          ? "linear-gradient(160deg, rgba(6,24,43,0.15) 0%, rgba(6,24,43,0.86) 78%)"
                          : "linear-gradient(180deg, rgba(6,24,43,0.75), rgba(6,24,43,0.92))",
                      }}
                    />
                  </div>

                  {/* collapsed label */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity duration-300"
                    style={{ opacity: isActive ? 0 : 1, pointerEvents: "none" }}
                  >
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-blue-bright">
                      {t.index}
                    </span>
                    <span
                      className="whitespace-nowrap font-display text-[19px] font-bold tracking-[-0.01em] text-white/85"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {t.title}
                    </span>
                    <span className="h-8 w-px bg-white/25" />
                  </div>

                  {/* expanded content */}
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-9 transition-opacity duration-500"
                    style={{ opacity: isActive ? 1 : 0 }}
                  >
                    <span className="font-sans text-[11px] font-bold tracking-[0.24em] text-blue-bright">
                      {t.index} — {t.short}
                    </span>
                    <h3 className="mt-3 max-w-[16ch] font-display text-[34px] font-extrabold leading-[0.98] text-white">
                      {t.title}
                    </h3>
                    <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-white/70">
                      {t.body}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
                      Request appointment
                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ---------- Mobile / tablet: expanding vertical list ---------- */}
        <div className="mt-11 lg:hidden">
          {TREATMENTS.map((t, i) => {
            const isActive = i === active;
            return (
              <Reveal key={t.id} delay={i * 60} y={18}>
                <div
                  className="border-t border-white/12 transition-colors duration-500"
                  style={{ borderColor: isActive ? "rgba(46,147,255,0.5)" : undefined }}
                >
                  <button
                    onClick={() => setActive(isActive ? -1 : i)}
                    aria-expanded={isActive}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-blue-bright">
                      {t.index}
                    </span>
                    <span className="flex-1 font-display text-[22px] font-bold leading-tight text-white sm:text-[26px]">
                      {t.title}
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-white/50 transition-transform duration-500"
                      style={{ transform: isActive ? "rotate(45deg) scale(1.1)" : "none" }}
                    />
                  </button>

                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isActive ? "1fr" : "0fr",
                      opacity: isActive ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7">
                        <div className="media overflow-hidden rounded-[16px]">
                          <div className="aspect-[16/10]">
                            <Img
                              name={t.image}
                              alt={t.alt}
                              sizes="92vw"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-blue-bright">
                          {t.short}
                        </p>
                        <p className="mt-2.5 text-[15px] leading-[1.7] text-white/70">{t.body}</p>
                        <button
                          onClick={() => scrollToId("appointment")}
                          className="btn btn-outline-light mt-5 !min-h-[46px] !px-5 !py-2.5 !text-[13px]"
                        >
                          Request appointment
                          <ArrowUpRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <div className="border-t border-white/12" />
        </div>
      </div>
    </section>
  );
}
