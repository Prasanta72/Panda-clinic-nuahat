import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { CLINIC, LINKS, NAV, REMOTE } from "../lib/clinic";

function go(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(46,147,255,0.5), transparent)" }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-16 sm:px-8 lg:px-12 lg:pb-16 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/img/logo.webp"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = REMOTE.logo;
                }}
                alt="Panda Dental Clinic official logo"
                width={52}
                height={52}
                loading="lazy"
                className="h-12 w-12 object-contain"
              />
              <div>
                <p className="font-display text-[20px] font-extrabold leading-none tracking-[-0.02em]">
                  Panda Dental Clinic
                </p>
                <p className="mt-1.5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-white/45">
                  {CLINIC.tagline}
                </p>
              </div>
            </div>

            <p className="mt-7 max-w-[36ch] text-[14.5px] leading-[1.7] text-white/55">
              Professional dental care by {CLINIC.doctor.name}, {CLINIC.doctor.title}, in Nua Hata,
              Odisha.
            </p>

            <button onClick={() => go("appointment")} className="btn btn-light group mt-8">
              Book an Appointment
              <ArrowUpRight
                size={16}
                className="transition-transform duration-400 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-white/40">Navigate</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1 lg:gap-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => go(n.id)}
                    className="text-[14.5px] text-white/65 transition-colors duration-300 hover:text-white"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow text-white/40">Visit &amp; call</p>
            <address className="mt-6 not-italic">
              <p className="flex items-start gap-3 text-[14.5px] leading-[1.7] text-white/65">
                <MapPin size={16} className="mt-[4px] shrink-0 text-blue-bright" />
                <span>
                  {CLINIC.addressLines[0]},<br />
                  {CLINIC.addressLines[1]}
                </span>
              </p>
              <a
                href={LINKS.call}
                className="mt-5 inline-flex items-center gap-3 font-display text-[24px] font-extrabold text-white transition-colors duration-300 hover:text-blue-bright"
              >
                <Phone size={18} className="text-blue-bright" />
                {CLINIC.phoneDisplay}
              </a>
            </address>
            <p className="mt-5 text-[12.5px] leading-relaxed text-white/40">
              Appointment required · Google Pay and NFC payments accepted.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[12.5px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Panda Dental Clinic · {CLINIC.category}, Nua Hata, Odisha
          </p>
          <p>
            {CLINIC.rating} rating from {CLINIC.reviewCount} Google reviews
          </p>
        </div>
      </div>
    </footer>
  );
}
