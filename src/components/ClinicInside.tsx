import Img from "./Img";
import Reveal from "./Reveal";
import { useLightMode, useScrollProgress } from "../lib/hooks";

export default function ClinicInside() {
  const light = useLightMode();
  const { ref, p } = useScrollProgress<HTMLDivElement>(!light);
  const y = light ? 0 : (p - 0.5) * -40;

  return (
    <section id="clinic" className="relative overflow-hidden bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue" />
              <span className="eyebrow text-blue">Real clinic experience</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.2rem,8vw,3.1rem)] font-bold leading-[0.96] text-navy lg:text-[clamp(2.6rem,4vw,4.2rem)]">
                Inside <span className="font-extrabold text-blue">Panda Dental Clinic</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="lg:max-w-[34ch] lg:pb-3">
            <p className="text-[15.5px] leading-[1.7] text-slate-ink">
              The rooms, the chair, the equipment — exactly as you will find them when you walk in.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-12 lg:mt-16">
          {/* featured */}
          <Reveal y={44} scale={0.98}>
            <figure className="media media-zoom group relative overflow-hidden rounded-[24px] shadow-[0_60px_100px_-60px_rgba(6,24,43,0.75)] lg:rounded-[34px]">
              <div className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[16/8]">
                <Img
                  name="treatment-chair"
                  alt="Dental chair, operating light and delivery unit prepared for a patient at Panda Dental Clinic"
                  sizes="(max-width: 1024px) 94vw, 88vw"
                  className="h-full w-full object-cover"
                  style={{ transform: `translate3d(0, ${y * 0.3}px, 0) scale(1.05)` }}
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, rgba(6,24,43,0.28) 0%, transparent 40%, rgba(6,24,43,0.62) 100%)" }}
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-9">
                <div>
                  <p className="eyebrow text-white/60">Treatment room</p>
                  <p className="mt-2 max-w-[18ch] font-display text-[24px] font-bold leading-tight text-white sm:text-[32px]">
                    Prepared before every appointment
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  Real Care
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* overlapping smaller images */}
          <div className="relative z-10 -mt-10 grid grid-cols-1 gap-5 sm:-mt-16 sm:grid-cols-12 sm:gap-6 lg:-mt-24">
            <Reveal delay={120} y={40} className="sm:col-span-5 sm:col-start-2">
              <figure className="media media-zoom overflow-hidden rounded-[18px] border-[6px] border-paper shadow-[0_44px_80px_-50px_rgba(6,24,43,0.7)] lg:rounded-[24px] lg:border-8">
                <div className="aspect-[4/3]">
                  <Img
                    name="scaler-cabinet"
                    alt="Ultrasonic scaler unit beside the clinic supply cabinet and wash basin at Panda Dental Clinic"
                    sizes="(max-width: 640px) 92vw, 40vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="bg-paper px-1 pb-1 pt-4 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-slate-ink">
                  Real Clinic · chairside equipment
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={220} y={40} className="sm:col-span-4 sm:col-start-8 sm:mt-16 lg:mt-24">
              <figure className="media media-zoom overflow-hidden rounded-[18px] border-[6px] border-paper shadow-[0_44px_80px_-50px_rgba(6,24,43,0.7)] lg:rounded-[24px] lg:border-8">
                <div className="aspect-[4/5]">
                  <Img
                    name="clinic-interior"
                    alt="Interior of Panda Dental Clinic showing the working counter, cabinet and clinical reference charts"
                    sizes="(max-width: 640px) 92vw, 32vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="bg-paper px-1 pb-1 pt-4 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-slate-ink">
                  Real Care · working counter
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
