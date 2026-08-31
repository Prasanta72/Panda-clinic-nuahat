import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import { CLINIC, LINKS, NAV, REMOTE } from "../lib/clinic";
import { useActiveSection } from "../lib/hooks";

const IDS = NAV.map((n) => n.id);

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    window.setTimeout(() => {
      const y = el.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, open ? 260 : 0);
  };

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,border-color] duration-500 ${
          scrolled || open
            ? "border-b border-line/80 bg-white/85 shadow-[0_10px_40px_-30px_rgba(6,24,43,0.75)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
        >
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-3 text-left"
            aria-label="Panda Dental Clinic — go to top"
          >
            <img
              src="/img/logo.webp"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = REMOTE.logo;
              }}
              alt="Panda Dental Clinic official logo"
              width={40}
              height={40}
              className="h-9 w-9 object-contain transition-transform duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <span className="leading-none">
              <span className="block font-display text-[15px] font-extrabold tracking-[-0.02em] text-navy sm:text-[17px]">
                PANDA DENTAL CLINIC
              </span>
              <span className="mt-[3px] hidden text-[10px] font-medium uppercase tracking-[0.26em] text-slate-ink sm:block">
                {CLINIC.tagline}
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    onClick={() => go(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-300 ${
                      isActive ? "text-navy" : "text-slate-ink hover:text-navy"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-x-3 -bottom-[3px] h-[2px] rounded-full bg-blue"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={LINKS.call}
              className="hidden h-11 items-center gap-2 rounded-full border border-line px-4 text-[13px] font-bold text-navy transition-colors hover:border-navy lg:inline-flex"
            >
              <Phone size={15} strokeWidth={2.4} />
              {CLINIC.phoneDisplay}
            </a>
            <button onClick={() => go("appointment")} className="btn btn-primary hidden !min-h-[44px] !px-5 !py-2.5 !text-[13.5px] sm:inline-flex">
              Book Appointment
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-white/70 xl:hidden"
            >
              <span className="relative block h-[13px] w-[19px]">
                <span
                  className={`absolute left-0 block h-[2px] w-full rounded-full bg-navy transition-all duration-400 ${
                    open ? "top-[6px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-[2px] rounded-full bg-navy transition-all duration-300 ${
                    open ? "w-0 opacity-0" : "w-[13px] opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] w-full rounded-full bg-navy transition-all duration-400 ${
                    open ? "top-[6px] -rotate-45" : "top-[12px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 xl:hidden"
          >
            <motion.div
              initial={{ clipPath: "circle(0% at 92% 5%)" }}
              animate={{ clipPath: "circle(150% at 92% 5%)" }}
              exit={{ clipPath: "circle(0% at 92% 5%)" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-navy"
            />
            <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-24">
              <ul>
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14 + i * 0.045, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/10"
                  >
                    <button
                      onClick={() => go(item.id)}
                      className="flex w-full items-baseline gap-4 py-3.5 text-left"
                    >
                      <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-blue-bright/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[30px] font-extrabold tracking-[-0.03em] text-white">
                        {item.label}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8 space-y-4"
              >
                <button onClick={() => go("appointment")} className="btn btn-light w-full">
                  Book Appointment
                </button>
                <div className="space-y-2 text-[13.5px] text-white/65">
                  <a href={LINKS.call} className="flex items-center gap-2.5 hover:text-white">
                    <Phone size={15} /> {CLINIC.phoneDisplay}
                  </a>
                  <p className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-[3px] shrink-0" />
                    <span>{CLINIC.addressFull}</span>
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
