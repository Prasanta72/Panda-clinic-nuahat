import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import { GALLERY, GALLERY_CATEGORIES } from "../lib/clinic";
import { useLightMode } from "../lib/hooks";

export default function Gallery() {
  const [cat, setCat] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const light = useLightMode();

  const items = useMemo(
    () => (cat === "All" ? GALLERY : GALLERY.filter((g) => g.category === cat)),
    [cat]
  );

  /* pointer drag-to-scroll (desktop) */
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startScroll = rail.scrollLeft;
      rail.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      down = false;
      rail.style.cursor = "grab";
      window.setTimeout(() => {
        moved = false;
      }, 0);
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    rail.addEventListener("pointerdown", onDown);
    rail.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    rail.addEventListener("click", onClickCapture, true);
    return () => {
      rail.removeEventListener("pointerdown", onDown);
      rail.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      rail.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  /* subtle perspective driven by horizontal position */
  useEffect(() => {
    if (light) return;
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = rail.getBoundingClientRect();
      const mid = r.left + r.width / 2;
      Array.from(rail.children).forEach((child) => {
        const el = child as HTMLElement;
        if (!el.dataset.card) return;
        const cr = el.getBoundingClientRect();
        const d = Math.max(-1, Math.min(1, (cr.left + cr.width / 2 - mid) / (r.width * 0.7)));
        el.style.transform = `perspective(1400px) rotateY(${d * -7}deg) scale(${1 - Math.abs(d) * 0.035})`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [light, items]);

  const nudge = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: dir * Math.min(rail.clientWidth * 0.72, 520), behavior: "smooth" });
  };

  return (
    <section id="gallery" className="relative overflow-hidden bg-mist py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue" />
              <span className="eyebrow text-blue">Gallery</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,8vw,3.1rem)] font-bold leading-[0.96] text-navy lg:text-[clamp(2.6rem,4vw,4.2rem)]">
                A Closer <span className="font-extrabold text-blue">Look.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140} className="hidden gap-2 lg:flex">
            <button
              onClick={() => nudge(-1)}
              aria-label="Scroll gallery left"
              className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-navy transition-all duration-400 hover:-translate-y-0.5 hover:border-navy"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => nudge(1)}
              aria-label="Scroll gallery right"
              className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-navy transition-all duration-400 hover:-translate-y-0.5 hover:border-navy"
            >
              <ArrowRight size={18} />
            </button>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-9">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            {GALLERY_CATEGORIES.map((c) => {
              const on = c === cat;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  aria-pressed={on}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-[13px] font-bold transition-all duration-400 ${
                    on
                      ? "border-navy bg-navy text-white shadow-[0_14px_26px_-16px_rgba(6,24,43,0.8)]"
                      : "border-line bg-white text-slate-ink hover:border-navy hover:text-navy"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-12"
        style={{ cursor: "grab", scrollPaddingLeft: "20px" }}
      >
        {items.map((g, i) => (
          <button
            key={g.src + cat}
            data-card="1"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open photo: ${g.caption}`}
            className="group relative w-[78vw] shrink-0 snap-start text-left transition-[transform,box-shadow] duration-500 sm:w-[400px] lg:w-[440px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="media media-zoom relative overflow-hidden rounded-[20px] shadow-[0_40px_70px_-50px_rgba(6,24,43,0.8)] lg:rounded-[26px]">
              <div className={g.portrait ? "aspect-[4/5]" : "aspect-[4/3]"}>
                <Img
                  name={g.src}
                  alt={g.alt}
                  sizes="(max-width: 640px) 78vw, 440px"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-navy/35 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand size={16} />
              </span>
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-navy">
                {g.category}
              </span>
            </div>
            <p className="mt-4 pr-4 text-[14px] font-medium leading-snug text-slate-ink transition-colors duration-400 group-hover:text-navy">
              {g.caption}
            </p>
          </button>
        ))}
        <div className="w-1 shrink-0 sm:w-4" aria-hidden />
      </div>

      <p className="mx-auto max-w-[1440px] px-5 text-[12.5px] text-slate-ink/70 sm:px-8 lg:px-12">
        Every photograph on this page was taken inside Panda Dental Clinic.
      </p>

      <Lightbox items={items} index={openIndex} onClose={() => setOpenIndex(null)} onIndex={setOpenIndex} />
    </section>
  );
}
