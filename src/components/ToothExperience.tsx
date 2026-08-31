import { useEffect, useRef } from "react";
import { Move3d } from "lucide-react";
import Reveal from "./Reveal";
import { TOOTH_PATH } from "./ToothMark";
import { useLightMode, useScrollProgress } from "../lib/hooks";

const FACTS = [
  { k: "Enamel", v: "The hardest tissue in the body — and it does not grow back." },
  { k: "Dentine", v: "The living layer beneath, where sensitivity is usually felt." },
  { k: "Root", v: "Anchored in bone; the part treated during root canal therapy." },
];

function shade(t: number) {
  // back (t=0) -> front (t=1): soft blue to warm white ceramic
  const from = [188, 209, 231];
  const to = [255, 255, 255];
  const c = from.map((f, i) => Math.round(f + (to[i] - f) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export default function ToothExperience() {
  const light = useLightMode();
  const { ref: sectionRef, p } = useScrollProgress<HTMLDivElement>(!light);
  const stageRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const scrollRot = useRef(0);

  scrollRot.current = light ? 0 : (p - 0.5) * 26;

  useEffect(() => {
    const stage = stageRef.current;
    const model = modelRef.current;
    if (!stage || !model) return;

    const state = { rx: -6, ry: -16, vx: 0, vy: 0 };
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let raf = 0;
    let idle = 0;

    const apply = () => {
      model.style.transform = `rotateX(${state.rx}deg) rotateY(${state.ry + scrollRot.current}deg)`;
    };

    const loop = () => {
      if (!dragging) {
        state.vx *= 0.93;
        state.vy *= 0.93;
        state.ry += state.vx;
        state.rx += state.vy;
        // gentle return of the vertical axis only
        state.rx += (-6 - state.rx) * 0.035;
      }
      apply();
      const still = Math.abs(state.vx) < 0.01 && Math.abs(state.vy) < 0.01 && Math.abs(state.rx + 6) < 0.05;
      if (still && !dragging) {
        idle += 1;
        if (idle > 20) {
          raf = 0;
          return;
        }
      } else {
        idle = 0;
      }
      raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      idle = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      state.vx = 0;
      state.vy = 0;
      stage.setPointerCapture(e.pointerId);
      stage.style.cursor = "grabbing";
      kick();
    };

    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        state.ry += dx * 0.42;
        state.rx = Math.max(-32, Math.min(32, state.rx - dy * 0.3));
        state.vx = dx * 0.24;
        state.vy = -dy * 0.14;
        kick();
        return;
      }
      if (light || e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      state.ry += (nx * 22 - state.ry) * 0.08;
      state.rx += (-6 - ny * 14 - state.rx) * 0.08;
      kick();
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      stage.style.cursor = "grab";
      try {
        stage.releasePointerCapture(e.pointerId);
      } catch {
        /* pointer already released */
      }
      kick();
    };

    const onScrollKick = () => kick();

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onUp);
    window.addEventListener("scroll", onScrollKick, { passive: true });
    apply();

    return () => {
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onUp);
      window.removeEventListener("scroll", onScrollKick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [light]);

  const layerCount = light ? 3 : 9;
  const depth = 30;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(170deg, #f4f7fb 0%, #e9f1fa 55%, #f9fbfd 100%)" }}
      aria-label="Interactive dental anatomy model"
    >
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-12 lg:py-32">
        <div className="order-2 lg:order-1">
          <Reveal className="flex items-center gap-3">
            <span className="h-[1px] w-9 bg-blue" />
            <span className="eyebrow text-blue">Dental experience</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.2rem,8vw,3rem)] font-bold leading-[0.96] text-navy lg:text-[clamp(2.5rem,3.6vw,3.9rem)]">
              Precision you can <span className="font-extrabold text-blue">turn around.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.72] text-slate-ink">
              Drag the model to look at a tooth from every side. Understanding the structure is the
              first step in every conversation we have with a patient.
            </p>
          </Reveal>

          <ul className="mt-9 max-w-[46ch]">
            {FACTS.map((f, i) => (
              <Reveal as="li" key={f.k} delay={200 + i * 70} y={16}>
                <div className="grid grid-cols-[92px_1fr] gap-4 border-t border-line py-3.5">
                  <span className="font-display text-[14px] font-bold uppercase tracking-[0.1em] text-navy">
                    {f.k}
                  </span>
                  <span className="text-[14px] leading-relaxed text-slate-ink">{f.v}</span>
                </div>
              </Reveal>
            ))}
            <li className="border-t border-line" />
          </ul>
        </div>

        {/* ---------- model ---------- */}
        <Reveal delay={100} y={30} className="order-1 lg:order-2">
          <div
            ref={stageRef}
            className="scene relative mx-auto flex h-[340px] w-full max-w-[440px] touch-none select-none items-center justify-center sm:h-[430px] lg:h-[520px]"
            style={{ cursor: "grab" }}
            role="img"
            aria-label="Interactive three-dimensional model of a human tooth. Drag to rotate."
          >
            {/* soft floor shadow */}
            <div
              aria-hidden
              className="absolute bottom-[8%] h-8 w-[52%] rounded-[50%] blur-2xl"
              style={{ background: "radial-gradient(ellipse, rgba(10,42,80,0.32), transparent 70%)" }}
            />
            {/* halo */}
            <div
              aria-hidden
              className="absolute h-[78%] w-[78%] rounded-full blur-[50px]"
              style={{ background: "radial-gradient(circle, rgba(46,147,255,0.20), transparent 65%)" }}
            />

            <div
              ref={modelRef}
              className="preserve-3d relative h-[74%] w-auto"
              style={{ aspectRatio: "200 / 260" }}
            >
              {Array.from({ length: layerCount }).map((_, i) => {
                const t = i / Math.max(1, layerCount - 1);
                const z = -depth + t * depth * 2;
                return (
                  <svg
                    key={i}
                    viewBox="0 0 200 260"
                    aria-hidden
                    className="absolute inset-0 h-full w-full"
                    style={{ transform: `translateZ(${z}px)` }}
                  >
                    <path d={TOOTH_PATH} fill={shade(t)} />
                  </svg>
                );
              })}

              {/* front face detailing */}
              <svg
                viewBox="0 0 200 260"
                aria-hidden
                className="absolute inset-0 h-full w-full"
                style={{ transform: `translateZ(${depth + 0.6}px)` }}
              >
                <defs>
                  <linearGradient id="enamel" x1="0.2" y1="0" x2="0.9" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="48%" stopColor="#f2f7fd" />
                    <stop offset="100%" stopColor="#d9e6f4" />
                  </linearGradient>
                  <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0.6">
                    <stop offset="0%" stopColor="#2e93ff" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="#2e93ff" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="toothClip">
                    <path d={TOOTH_PATH} />
                  </clipPath>
                </defs>
                <path d={TOOTH_PATH} fill="url(#enamel)" />
                <g clipPath="url(#toothClip)">
                  <ellipse cx="66" cy="58" rx="22" ry="34" fill="#ffffff" opacity="0.95" transform="rotate(-22 66 58)" />
                  <ellipse cx="142" cy="120" rx="46" ry="90" fill="#c7dbf0" opacity="0.45" />
                  <path d={TOOTH_PATH} fill="url(#rim)" />
                </g>
                <path d={TOOTH_PATH} fill="none" stroke="#b9cee4" strokeWidth="1.6" />
                {/* subtle smile-curve detail */}
                <path
                  d="M56 104c12 15 30 22 44 22s32-7 44-22"
                  fill="none"
                  stroke="#2e93ff"
                  strokeOpacity="0.42"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-ink backdrop-blur-sm">
              <Move3d size={14} className="text-blue" />
              Drag to rotate
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
