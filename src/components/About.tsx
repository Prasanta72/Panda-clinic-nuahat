import Img from "./Img";
import Reveal from "./Reveal";
import { useLightMode, useScrollProgress } from "../lib/hooks";

const PRINCIPLES = [
  { k: "Professional care", v: "Clinical work carried out with attention and method." },
  { k: "Comfort first", v: "Time taken to settle nerves before anything begins." },
  { k: "Personalised", v: "Plans shaped around your mouth, not a template." },
  { k: "Modern environment", v: "Maintained equipment and prepared, clean rooms." },
];

export default function About() {
  const light = useLightMode();
  const { ref, p } = useScrollProgress<HTMLDivElement>(!light);
  const shift = light ? 0 : (p - 0.5) * -46;

  return (
    <section id="about" className="relative overflow-hidden bg-mist">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* text */}
          <div className="lg:col-span-5 lg:pr-4">
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue" />
              <span className="eyebrow text-blue">About the clinic</span>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,7vw,3rem)] font-bold leading-[0.98] text-navy lg:text-[clamp(2.4rem,3.4vw,3.5rem)]">
                Dental Care,
                <br />
                <span className="font-extrabold text-blue">With a Human Touch.</span>
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-7 max-w-[48ch] text-[16.5px] leading-[1.72] text-slate-ink">
                Panda Dental Clinic is a working neighbourhood practice in Nua Hata, Odisha. Every
                appointment starts with a conversation — what is bothering you, what you are worried
                about, and what the treatment will actually involve.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-4 max-w-[48ch] text-[16.5px] leading-[1.72] text-slate-ink">
                Care is delivered in a prepared, modern clinical environment, at a pace that lets
                patients stay comfortable throughout.
              </p>
            </Reveal>

            <ul className="mt-10">
              {PRINCIPLES.map((item, i) => (
                <Reveal as="li" key={item.k} delay={260 + i * 70} y={18}>
                  <div className="group grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-4 transition-colors duration-400 hover:border-navy">
                    <span className="pt-[3px] font-sans text-[11px] font-bold tracking-[0.2em] text-blue">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-[17px] font-bold text-navy">{item.k}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-slate-ink">{item.v}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* imagery */}
          <div ref={ref} className="relative lg:col-span-7 lg:pl-6">
            <Reveal y={40} scale={0.97}>
              <div className="media media-zoom relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-[0_46px_80px_-52px_rgba(6,24,43,0.6)] sm:aspect-[16/11] lg:rounded-[28px]">
                <Img
                  name="about-room"
                  alt="Treatment bay at Panda Dental Clinic with the dental chair prepared, chairside monitor and overhead operating light"
                  sizes="(max-width: 1024px) 92vw, 54vw"
                  className="h-full w-full object-cover"
                  style={{ transform: `translate3d(0, ${shift * 0.35}px, 0) scale(1.06)` }}
                />
              </div>
            </Reveal>

            <Reveal delay={180} y={44} className="relative z-10 -mt-14 ml-auto w-[62%] sm:-mt-20 sm:w-[46%] lg:-mt-24 lg:ml-0 lg:w-[42%]">
              <div className="media media-zoom overflow-hidden rounded-[18px] border-[6px] border-mist shadow-[0_40px_70px_-46px_rgba(6,24,43,0.7)] lg:rounded-[22px] lg:border-8">
                <div className="aspect-[4/3]">
                  <Img
                    name="xray-machine"
                    alt="Wall mounted dental X-ray machine used for diagnosis at Panda Dental Clinic"
                    sizes="(max-width: 1024px) 55vw, 24vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={260} className="mt-8 lg:absolute lg:bottom-6 lg:right-0 lg:mt-0">
              <p className="max-w-[26ch] border-l-2 border-blue pl-4 text-[13px] leading-relaxed text-slate-ink lg:text-right lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-4">
                Photographed inside the clinic — nothing staged, nothing borrowed.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
