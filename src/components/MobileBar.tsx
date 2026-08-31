import { useEffect, useState } from "react";
import { Phone, MessageCircle, Navigation, CalendarCheck } from "lucide-react";
import { LINKS } from "../lib/clinic";

export default function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const book = () => {
    const el = document.getElementById("appointment");
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: "smooth" });
  };

  const cls =
    "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.1em] transition-colors duration-300";

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/95 backdrop-blur-xl transition-transform duration-500 lg:hidden"
      style={{
        transform: show ? "translateY(0)" : "translateY(110%)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="flex items-stretch">
        <a href={LINKS.call} className={`${cls} text-white/75 active:text-white`}>
          <Phone size={18} />
          Call
        </a>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} text-white/75 active:text-white`}
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
        <a
          href={LINKS.directions}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} text-white/75 active:text-white`}
        >
          <Navigation size={18} />
          Directions
        </a>
        <button onClick={book} className={`${cls} m-1.5 rounded-[14px] bg-blue text-white`}>
          <CalendarCheck size={18} />
          Book
        </button>
      </div>
    </nav>
  );
}
