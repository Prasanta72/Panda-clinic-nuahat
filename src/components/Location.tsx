import { Navigation, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { CLINIC, LINKS } from "../lib/clinic";

export default function Location() {
  return (
    <section aria-labelledby="location-heading" className="relative overflow-hidden bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal className="flex items-center gap-3">
              <span className="h-[1px] w-9 bg-blue" />
              <span className="eyebrow text-blue">Location</span>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="location-heading"
                className="mt-5 max-w-[16ch] font-display text-[clamp(2.1rem,7.5vw,2.9rem)] font-bold leading-[0.96] text-navy lg:text-[clamp(2.4rem,3.4vw,3.6rem)]"
              >
                Find <span className="font-extrabold text-blue">Panda Dental Clinic</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 flex max-w-[40ch] items-start gap-2.5 text-[15.5px] leading-[1.7] text-slate-ink">
                <MapPin size={17} className="mt-[3px] shrink-0 text-blue" />
                {CLINIC.addressFull}
              </p>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <a
              href={LINKS.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Navigation size={17} /> Get Directions
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} y={30} className="mt-11">
          <div className="overflow-hidden rounded-[22px] border border-line shadow-[0_44px_80px_-56px_rgba(6,24,43,0.7)] lg:rounded-[28px]">
            <iframe
              title="Map showing the location of Panda Dental Clinic in Nua Hata, Odisha"
              src={LINKS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[420px] lg:h-[480px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
