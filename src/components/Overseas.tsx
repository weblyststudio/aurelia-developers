"use client";

import { motion } from "framer-motion";
import { Landmark, ScanSearch, Video, ArrowUpRight } from "lucide-react";
import { Eyebrow, SectionTitle } from "./ui";
import { waLink } from "@/lib/site";

const PILLARS = [
  {
    icon: Landmark,
    title: "Roshan Digital Account Support",
    body: "Pay booking and installments directly through your RDA in PKR or foreign currency. Our desk coordinates with your bank so every payment is documented and tax-compliant.",
    points: ["Direct RDA transfers", "Naya Pakistan Certificates accepted", "Official payment receipts"],
  },
  {
    icon: ScanSearch,
    title: "Transparent File Verification",
    body: "Every file and allotment is verifiable on the authority record before you pay. We share NOC, title and transfer documents upfront — no open files, no surprises.",
    points: ["LDA / CDA / DHA NOC copies", "Biometric transfer support", "Power of attorney guidance"],
  },
  {
    icon: Video,
    title: "Dedicated Video Site Updates",
    body: "Watch your plot and construction progress from abroad. Your relationship manager sends live WhatsApp video walk-throughs and quarterly drone updates.",
    points: ["Live video site visits", "Quarterly drone footage", "Time-zone friendly advisors"],
  },
];

const COUNTRIES = [
  { flag: "🇬🇧", name: "United Kingdom" },
  { flag: "🇦🇪", name: "UAE" },
  { flag: "🇸🇦", name: "Saudi Arabia" },
  { flag: "🇺🇸", name: "USA" },
  { flag: "🇨🇦", name: "Canada" },
  { flag: "🇶🇦", name: "Qatar" },
];

const OVERSEAS_MSG =
  "Assalam o Alaikum! I'm an overseas Pakistani and would like to invest with Aurelia. Please guide me on RDA payments and file verification.";

export default function Overseas() {
  return (
    <section id="why-invest" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow index="04">Why Invest · Overseas Desk</Eyebrow>
            <SectionTitle>
              Invest from abroad
              <br />
              <em className="text-gold-gradient font-medium">with total clarity.</em>
            </SectionTitle>
          </div>
          <p className="text-[15px] leading-relaxed text-ivory/70 lg:pb-2">
            Over 2,400 families in the UK, UAE, Saudi Arabia and USA trust our Overseas Pakistanis
            Desk to secure plots back home — verified, documented and updated on video.
          </p>
        </div>

        <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {COUNTRIES.map((c) => (
            <span
              key={c.name}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 text-xs font-medium text-ivory/85"
            >
              <span aria-hidden="true">{c.flag}</span>
              {c.name}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {PILLARS.map(({ icon: Icon, title, body, points }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-surface p-6 transition-colors hover:border-gold/40 sm:p-7"
            >
              <span className="absolute right-5 top-4 font-display text-6xl font-semibold text-white/[0.04]">
                0{i + 1}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/40 bg-gold/10">
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-ivory">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">{body}</p>
              <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-5">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-[13px] text-ivory/85">
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={waLink(OVERSEAS_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            Talk to the Overseas Desk on WhatsApp
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
