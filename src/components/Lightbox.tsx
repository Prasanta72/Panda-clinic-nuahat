import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { REMOTE, type GalleryItem } from "../lib/clinic";

type Props = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

export default function Lightbox({ items, index, onClose, onIndex }: Props) {
  const [zoom, setZoom] = useState(false);
  const open = index !== null;
  const item = open ? items[index] : null;

  const next = useCallback(() => {
    if (index === null) return;
    setZoom(false);
    onIndex((index + 1) % items.length);
  }, [index, items.length, onIndex]);

  const prev = useCallback(() => {
    if (index === null) return;
    setZoom(false);
    onIndex((index - 1 + items.length) % items.length);
  }, [index, items.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, next, prev, onClose]);

  useEffect(() => {
    if (!open) setZoom(false);
  }, [open]);

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[70] flex flex-col bg-navy/97 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
        >
          <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-4 sm:px-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              <span className="ml-3 hidden text-blue-bright sm:inline">{item.category}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom((z) => !z)}
                aria-label={zoom ? "Zoom out" : "Zoom in"}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
              </button>
              <button
                onClick={onClose}
                aria-label="Close gallery"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 sm:px-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                drag={zoom ? true : "x"}
                dragElastic={zoom ? 0.02 : 0.14}
                dragConstraints={zoom ? undefined : { left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (zoom) return;
                  if (info.offset.x < -70) next();
                  else if (info.offset.x > 70) prev();
                }}
                className="flex max-h-full cursor-grab items-center justify-center active:cursor-grabbing"
              >
                <img
                  src={`/img/${item.src}.webp`}
                  srcSet={`/img/${item.src}-640.webp 640w, /img/${item.src}-1200.webp 1200w, /img/${item.src}.webp 1250w`}
                  sizes="96vw"
                  alt={item.alt}
                  draggable={false}
                  onError={(e) => {
                    const remote = REMOTE[item.src];
                    if (!remote) return;
                    e.currentTarget.onerror = null;
                    e.currentTarget.srcset = "";
                    e.currentTarget.src = remote;
                  }}
                  onClick={() => setZoom((z) => !z)}
                  className="max-h-[68vh] w-auto max-w-full rounded-[14px] object-contain shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] transition-transform duration-500 sm:max-h-[74vh]"
                  style={{ transform: zoom ? "scale(1.9)" : "scale(1)" }}
                />
              </motion.div>
            </AnimatePresence>

            <button
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-1 hidden h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:grid"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              aria-label="Next photo"
              className="absolute right-1 hidden h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:grid"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="shrink-0 px-5 pb-7 pt-5 text-center sm:pb-9">
            <p className="mx-auto max-w-[52ch] font-display text-[17px] font-bold text-white sm:text-[20px]">
              {item.caption}
            </p>
            <p className="mt-2 text-[11.5px] uppercase tracking-[0.2em] text-white/40">
              Swipe or use arrow keys · tap image to zoom
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
