"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Clock, MapPin, Phone } from "lucide-react";
import SmartImage from "./SmartImage";
import { Eyebrow, SectionTitle, WhatsAppIcon } from "./ui";
import { CONTACT_IMAGE, PLOT_SIZES, openWhatsApp } from "@/lib/site";

const CITIES = ["Lahore", "Islamabad", "Bahawalpur", "Overseas (UK / UAE / KSA / USA)"];

type Errors = Partial<Record<"name" | "phone", string>>;

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plot, setPlot] = useState(PLOT_SIZES[1].label);
  const [city, setCity] = useState(CITIES[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    const cleanPhone = phone.replace(/[^\d+]/g, "");
    if (name.trim().length < 2) next.name = "Please enter your name";
    if (cleanPhone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid WhatsApp number";
    setErrors(next);
    if (Object.keys(next).length) return;

    const message = [
      "Assalam o Alaikum! New inquiry from the Aurelia website:",
      "",
      `Name: ${name.trim()}`,
      `WhatsApp: ${cleanPhone}`,
      `Interested Plot Size: ${plot}`,
      `City: ${city}`,
      "",
      "Please share available options and payment plans.",
    ].join("\n");

    setSent(true);
    openWhatsApp(message);
  }

  const field =
    "w-full rounded-xl border bg-obsidian/70 px-4 py-3.5 text-[16px] text-ivory placeholder:text-mist/60 outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/20";

  return (
    <section id="contact" className="relative border-t border-white/[0.06] bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-gold/20 bg-surface lg:grid-cols-2">
          {/* Visual side */}
          <div className="relative min-h-[260px] lg:min-h-full">
            <SmartImage
              src={CONTACT_IMAGE}
              alt="Elegant interior of an Aurelia villa"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent lg:bg-gradient-to-r lg:from-obsidian/30 lg:via-obsidian/60 lg:to-surface" />
            <div className="relative flex h-full flex-col justify-end p-6 sm:p-10">
              <Eyebrow index="05">Contact</Eyebrow>
              <SectionTitle>
                Reserve your plot
                <br />
                <em className="text-gold-gradient font-medium">before balloting.</em>
              </SectionTitle>
              <ul className="mt-6 hidden space-y-3 text-sm text-ivory/80 sm:block">
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-gold" /> Sales Gallery, Main Boulevard, Phase II
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-gold" /> Mon – Sun · 10:00 AM – 8:00 PM PKT
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gold" /> Advisors reply on WhatsApp within minutes
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6 sm:p-10">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-mist">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ahmed Raza"
                aria-invalid={!!errors.name}
                className={`${field} ${errors.name ? "border-red-400/70" : "border-white/10"}`}
              />
              {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-mist">
                WhatsApp Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 1234567"
                aria-invalid={!!errors.phone}
                className={`${field} ${errors.phone ? "border-red-400/70" : "border-white/10"}`}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-300">{errors.phone}</p>}
            </div>

            <fieldset>
              <legend className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-mist">
                Interested Plot Size
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {PLOT_SIZES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlot(p.label)}
                    aria-pressed={plot === p.label}
                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                      plot === p.label
                        ? "border-gold bg-gold/15 text-gold-soft"
                        : "border-white/10 bg-obsidian/70 text-ivory/80 hover:border-gold/40"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="city" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-mist">
                City
              </label>
              <div className="relative">
                <select
                  id="city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={`${field} appearance-none border-white/10 pr-10`}
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c} className="bg-surface">
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-4 text-sm font-bold text-[#06240f] shadow-lg shadow-whatsapp/20 transition-transform active:scale-[0.98] sm:hover:scale-[1.01]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Send Inquiry on WhatsApp
            </button>

            {sent ? (
              <p className="flex items-center justify-center gap-2 text-xs text-emerald-300" role="status">
                <CheckCircle2 className="h-4 w-4" /> Opening WhatsApp with your details…
              </p>
            ) : (
              <p className="text-center text-[11px] text-mist">
                Your details go only to our advisor on WhatsApp. No spam, ever.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
