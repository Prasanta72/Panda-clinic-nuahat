import { useState } from "react";
import { Phone, Send, Info, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import { CLINIC, LINKS, TREATMENTS } from "../lib/clinic";

type Form = {
  name: string;
  phone: string;
  treatment: string;
  preferred: string;
  message: string;
};

const EMPTY: Form = { name: "", phone: "", treatment: "", preferred: "", message: "" };

const field =
  "w-full rounded-[14px] border border-white/15 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 transition-colors duration-300 focus:border-blue-bright focus:bg-white/[0.1] focus:outline-none";

export default function Appointment() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 8) next.phone = "Please enter a reachable phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [
      "Appointment request — Panda Dental Clinic",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.treatment ? `Treatment: ${form.treatment}` : "",
      form.preferred ? `Preferred day/time: ${form.preferred}` : "",
      form.message.trim() ? `Note: ${form.message.trim()}` : "",
    ].filter(Boolean);

    window.open(
      `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  return (
    <section id="appointment" className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[-15%] h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(46,147,255,0.26), transparent 68%)" }}
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-32">
        <div className="lg:col-span-5">
          <Reveal className="flex items-center gap-3">
            <span className="h-[1px] w-9 bg-blue-bright" />
            <span className="eyebrow text-blue-bright">Appointments</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(2.2rem,8vw,3rem)] font-bold leading-[0.95] lg:text-[clamp(2.5rem,3.8vw,4rem)]">
              Your Smile Deserves{" "}
              <span className="font-extrabold text-blue-bright">Expert Care.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.72] text-white/60">
              Send a request with your details and the clinic will get back to you to agree a time.
              You can also simply call — that is often quickest.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#appointment-form" className="btn btn-light">
                Book an Appointment
              </a>
              <a href={LINKS.call} className="btn btn-outline-light">
                <Phone size={17} /> Call the Clinic
              </a>
            </div>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-8 flex max-w-[40ch] items-start gap-2.5 text-[12.5px] leading-relaxed text-white/45">
              <Info size={15} className="mt-[1px] shrink-0" />
              This is a request form only. Nothing is booked or confirmed until the clinic replies to
              you directly.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal y={30}>
            <form
              id="appointment-form"
              onSubmit={submit}
              noValidate
              className="rounded-[24px] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-9"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ap-name" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
                    Your name *
                  </label>
                  <input
                    id="ap-name"
                    value={form.name}
                    onChange={set("name")}
                    className={field}
                    placeholder="Full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="mt-1.5 text-[12.5px] text-blue-bright">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="ap-phone" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
                    Phone *
                  </label>
                  <input
                    id="ap-phone"
                    value={form.phone}
                    onChange={set("phone")}
                    className={field}
                    placeholder="Mobile number"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <p className="mt-1.5 text-[12.5px] text-blue-bright">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="ap-treatment" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
                    Treatment
                  </label>
                  <select
                    id="ap-treatment"
                    value={form.treatment}
                    onChange={set("treatment")}
                    className={`${field} appearance-none`}
                  >
                    <option value="" className="bg-navy">
                      Not sure yet
                    </option>
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.title} className="bg-navy">
                        {t.title}
                      </option>
                    ))}
                    <option value="General consultation" className="bg-navy">
                      General consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ap-when" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
                    Preferred day / time
                  </label>
                  <input
                    id="ap-when"
                    value={form.preferred}
                    onChange={set("preferred")}
                    className={field}
                    placeholder="e.g. Saturday morning"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="ap-msg" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
                    Anything we should know
                  </label>
                  <textarea
                    id="ap-msg"
                    value={form.message}
                    onChange={set("message")}
                    rows={4}
                    className={`${field} resize-none`}
                    placeholder="Symptoms, previous treatment, or a question"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn btn-light w-full sm:w-auto">
                  <Send size={16} /> Send Request
                </button>
                <p className="text-[12px] leading-relaxed text-white/40 sm:max-w-[30ch] sm:text-right">
                  Opens WhatsApp with your details ready to send to {CLINIC.phoneDisplay}.
                </p>
              </div>

              {sent && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-[14px] border border-blue-bright/40 bg-blue-bright/10 p-4"
                >
                  <CheckCircle2 size={18} className="mt-[2px] shrink-0 text-blue-bright" />
                  <p className="text-[13.5px] leading-relaxed text-white/80">
                    Your request has been prepared in WhatsApp. It is <strong>not confirmed</strong>{" "}
                    yet — send the message, or call {CLINIC.phoneDisplay}, and the clinic will
                    confirm a time with you.
                  </p>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
