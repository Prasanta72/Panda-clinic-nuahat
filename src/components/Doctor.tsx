import Img from "./Img";
import Reveal from "./Reveal";
import { CLINIC } from "../lib/clinic";
import { useLightMode, useScrollProgress } from "../lib/hooks";

export default function Doctor() {
  const light = useLightMode();
  const { ref, p } = useScrollProgress<HTMLDivElement>(!light);
  const y = light ? 0 : (p - 0.5) * -48;

  return (
    <section id="doctor" className="relative overflow-hidden bg-paper">
      <div
        ref={ref}
        className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-32"
      >
        {/* portrait */}
        <div className="relative lg:col-span-6">
          <Reveal y={40} scale={0.98}>
            <div className="media relative overflow-hidden rounded-[24px] shadow-[0_60px_100px_-58px_rgba(6,24,43,0.75)] lg:rounded-[32px]">
              <div className="aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/4.6]">
                <Img
                  name="doctor"
                  alt="Dr. Bishnu Prasad Panda, Dental Surgeon, seated in his consultation room at Panda Dental Clinic"
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="h-full w-full object-cover"
                  style={{ transform: `translate3d(0, ${y * 0.22}px, 0) scale(1.05)` }}
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 55%, rgba(6,24,43,0.55) 100%)" }}
              />
            </div>
          </Reveal>

        </div>

        {/* text */}
        <div className="mt-10 lg:col-span-6 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:pl-6">
          <Reveal className="flex items-center gap-3">
            <span className="h-[1px] w-9 bg-blue" />
            <span className="eyebrow text-blue">Meet your dentist</span>
          </Reveal>

          <Reveal delay={90}>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,8vw,3rem)] font-bold leading-[0.94] text-navy lg:text-[clamp(2.6rem,4vw,4rem)]">
              Dr. Bishnu
              <br />
              <span className="font-extrabold text-blue">Prasad Panda</span>
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-4 text-[13px] font-bold uppercase tracking-[0.26em] text-slate-ink">
              {CLINIC.doctor.title}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-8 max-w-[46ch] border-l-2 border-blue pl-5 font-display text-[19px] font-medium leading-[1.45] text-navy sm:text-[22px]">
              “A patient who understands what is about to happen is already halfway to being
              comfortable.”
            </p>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-7 max-w-[48ch] text-[16px] leading-[1.72] text-slate-ink">
              Dr. Panda sees patients personally at Panda Dental Clinic in Nayahat, Nua Hata — from
              routine dental care through to root canal treatment, implants, braces and gum care.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="font-display text-[30px] font-extrabold leading-none text-navy">5.0</p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-ink">
                  Google rating
                </p>
              </div>
              <span className="h-9 w-px bg-line" />
              <div>
                <p className="font-display text-[30px] font-extrabold leading-none text-navy">22</p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-ink">
                  Google reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
