import { Phone, MapPin, MessageCircle, Navigation, CalendarCheck, CreditCard, Nfc, Clock } from "lucide-react";
import Reveal from "./Reveal";
import { CLINIC, LINKS } from "../lib/clinic";

const NOTES = [
  { icon: CalendarCheck, label: "Appointment required" },
  { icon: CreditCard, label: "Google Pay accepted" },
  { icon: Nfc, label: "NFC mobile payments" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" });
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue" />
              <span className="eyebrow text-blue">Contact</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.1rem,7.5vw,2.9rem)] font-bold leading-[0.96] text-navy lg:text-[clamp(2.4rem,3.4vw,3.6rem)]">
                Contact <span className="font-extrabold text-blue">Panda Dental Clinic</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.7] text-slate-ink">
                Call the clinic directly, send a message on WhatsApp, or open directions and come
                in. Appointments are required.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 flex flex-wrap gap-2.5">
                {NOTES.map((n) => {
                  const Icon = n.icon;
                  return (
                    <span
                      key={n.label}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-ink"
                    >
                      <Icon size={14} className="text-blue" />
                      {n.label}
                    </span>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={250}>
              <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-ink/70">
                <Clock size={14} className="mt-[2px] shrink-0" />
                Opening hours are not published here — please call the clinic to confirm a time.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <Reveal y={26}>
              <a
                href={LINKS.call}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-t border-line py-7 transition-all duration-500 hover:border-navy lg:hover:pl-2"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-blue transition-all duration-500 group-hover:-translate-y-1 group-hover:border-blue">
                  <Phone size={19} />
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-slate-ink">
                    Phone
                  </span>
                  <span className="mt-1.5 block font-display text-[26px] font-extrabold leading-none text-navy sm:text-[34px]">
                    {CLINIC.phoneDisplay}
                  </span>
                </span>
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  Call
                </span>
              </a>
            </Reveal>

            <Reveal y={26} delay={90}>
              <div className="grid grid-cols-[auto_1fr] items-start gap-5 border-t border-line py-7">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-blue">
                  <MapPin size={19} />
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-slate-ink">
                    Address
                  </span>
                  <span className="mt-2 block font-display text-[19px] font-bold leading-[1.3] text-navy sm:text-[23px]">
                    {CLINIC.addressLines[0]},
                    <br />
                    {CLINIC.addressLines[1]}
                  </span>
                </span>
              </div>
            </Reveal>

            <div className="border-t border-line pt-8">
              <Reveal y={22} delay={140}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a href={LINKS.call} className="btn btn-primary w-full">
                    <Phone size={17} /> Call Now
                  </a>
                  <a
                    href={LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost w-full"
                  >
                    <MessageCircle size={17} /> WhatsApp
                  </a>
                  <a
                    href={LINKS.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost w-full"
                  >
                    <Navigation size={17} /> Get Directions
                  </a>
                  <button onClick={() => scrollToId("appointment")} className="btn btn-ghost w-full">
                    <CalendarCheck size={17} /> Book Appointment
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
