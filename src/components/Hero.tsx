import { useEffect, useRef } from "react";
import { ArrowRight, Star, MapPin } from "lucide-react";
import Img from "./Img";
import ToothMark from "./ToothMark";
import { CLINIC } from "../lib/clinic";
import { useLightMode } from "../lib/hooks";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" });
}

export default function Hero() {
  const light = useLightMode();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const toothRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (light) return;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const render = () => {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      card.style.transform = `rotateY(${cx * 7}deg) rotateX(${-cy * 6}deg) translate3d(${cx * -10}px, ${cy * -8}px, 0)`;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx * 60}%, ${cy * 60}%, 0)`;
      }
      if (toothRef.current) {
        toothRef.current.style.transform = `translate3d(${cx * -26}px, ${cy * -20}px, 90px) rotate(${cx * 8}deg)`;
      }
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [light]);

  return (
    <section id="home" className="relative overflow-hidden bg-paper pt-[68px]">
      {/* atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[18%] top-[-14%] h-[560px] w-[560px] rounded-full opacity-70 blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(46,147,255,0.20), transparent 66%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,24,43,0.045) 1px, transparent 1px)",
          backgroundSize: "clamp(60px, 8vw, 120px) 100%",
          maskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",
        }}
      />

      <div
        ref={stageRef}
        className="scene relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100vh-68px)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8 lg:px-12 lg:pb-24 lg:pt-6"
      >
        {/* ---------- LEFT ---------- */}
        <div className="relative z-10 max-w-[620px]">
          <div
            className="reveal in flex items-center gap-3"
            style={{ "--rv-d": "60ms" } as React.CSSProperties}
          >
            <span className="h-[1px] w-9 bg-blue" />
            <span className="eyebrow text-blue">{CLINIC.name}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,10.5vw,4.1rem)] font-bold uppercase leading-[0.92] text-navy sm:text-[clamp(3.4rem,7vw,5.6rem)]">
            <span className="block overflow-hidden">
              <span className="block animate-[rise_0.9s_cubic-bezier(0.16,1,0.3,1)_both]">Your</span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="relative block animate-[rise_0.9s_cubic-bezier(0.16,1,0.3,1)_0.1s_both] font-extrabold text-blue"
                style={{ letterSpacing: "-0.045em" }}
              >
                Smile,
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="block animate-[rise_0.9s_cubic-bezier(0.16,1,0.3,1)_0.2s_both] font-medium">
                Our Passion
              </span>
            </span>
          </h1>

          <p
            className="reveal in mt-6 max-w-[46ch] text-[16px] leading-[1.65] text-slate-ink sm:text-[17.5px]"
            style={{ "--rv-d": "380ms" } as React.CSSProperties}
          >
            A calm, unhurried dental practice where treatment is explained before it begins — so
            you leave with comfort, confidence and a smile you are happy to show.
          </p>

          <div
            className="reveal in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ "--rv-d": "470ms" } as React.CSSProperties}
          >
            <button onClick={() => scrollToId("appointment")} className="btn btn-primary group">
              Book Appointment
              <ArrowRight
                size={17}
                className="transition-transform duration-400 group-hover:translate-x-1"
              />
            </button>
            <button onClick={() => scrollToId("clinic")} className="btn btn-ghost">
              Explore Our Clinic
            </button>
          </div>

          <div
            className="reveal in mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7"
            style={{ "--rv-d": "560ms" } as React.CSSProperties}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex gap-[3px]" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-blue text-blue" />
                ))}
              </span>
              <span className="text-[13.5px] font-bold text-navy">
                {CLINIC.rating} · {CLINIC.reviewCount} Google Reviews
              </span>
            </div>
            <span aria-hidden className="hidden h-5 w-px bg-line sm:block" />
            <p className="flex items-start gap-2 text-[13px] leading-snug text-slate-ink">
              <MapPin size={15} className="mt-[2px] shrink-0 text-blue" />
              <span>{CLINIC.addressFull}</span>
            </p>
          </div>
        </div>

        {/* ---------- RIGHT ---------- */}
        <div className="relative lg:-mr-12 xl:-mr-6">
          <div
            ref={cardRef}
            className="preserve-3d relative will-change-transform"
            style={{ transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)" }}
          >
            <div className="media relative aspect-[4/5] w-full overflow-hidden rounded-[26px] shadow-[0_50px_90px_-50px_rgba(6,24,43,0.6)] sm:aspect-[5/4] lg:aspect-[4/4.4] lg:rounded-[34px]">
              <Img
                name="hero-room"
                priority
                alt="Treatment room at Panda Dental Clinic in Nua Hata, Odisha — dental chair, operating light and the illuminated clinic sign reading Panda Dental Clinic, Healthy Smile Happy Life"
                sizes="(max-width: 1024px) 92vw, 52vw"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(200deg, rgba(6,24,43,0) 35%, rgba(6,24,43,0.55) 100%)",
                }}
              />
              <div
                ref={glowRef}
                aria-hidden
                className="pointer-events-none absolute -inset-1/4 opacity-60 mix-blend-screen"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(120,190,255,0.30), transparent 70%)",
                  transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)",
                }}
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <p className="eyebrow text-white/60">Real Clinic</p>
                  <p className="mt-1.5 font-display text-[19px] font-bold text-white sm:text-[22px]">
                    Nayahat, Nua Hata
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  Odisha
                </span>
              </div>
            </div>

            {/* single minimal floating tooth visual */}
            <div
              ref={toothRef}
              aria-hidden
              className="floaty absolute -left-3 top-8 h-24 w-24 sm:-left-8 sm:h-32 sm:w-32 lg:-left-12 lg:top-14 lg:h-40 lg:w-40"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="grid h-full w-full place-items-center rounded-[26px] border border-line/80 bg-white/85 shadow-[0_30px_60px_-34px_rgba(6,24,43,0.55)] backdrop-blur-md">
                <ToothMark className="h-[58%] w-auto text-blue" strokeWidth={7} />
              </div>
            </div>
          </div>

          <div
            aria-hidden
            className="absolute -right-6 -top-6 hidden h-28 w-28 rounded-full border border-blue/20 lg:block"
          />
        </div>
      </div>

      <style>{`@keyframes rise{from{transform:translateY(105%)}to{transform:translateY(0)}}`}</style>
    </section>
  );
}
