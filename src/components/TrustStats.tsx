"use client";

import { motion } from "framer-motion";
import { BadgeCheck, CalendarClock, FileCheck2, Globe2 } from "lucide-react";

const BADGES = [
  { icon: BadgeCheck, title: "LDA / CDA / DHA", sub: "Approved Projects" },
  { icon: FileCheck2, title: "100% Clear Title", sub: "& NOC Verified" },
  { icon: Globe2, title: "Overseas Pakistanis", sub: "Dedicated Desk" },
  { icon: CalendarClock, title: "4-Year Easy", sub: "Installment Plans" },
];

const STATS = [
  { value: "12+", label: "Delivered Projects" },
  { value: "PKR 18B+", label: "Portfolio Value" },
  { value: "100%", label: "NOC Approved" },
  { value: "2,400+", label: "Overseas Families" },
];

export default function TrustStats() {
  return (
    <section id="trust" className="relative border-y border-white/[0.06] bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compliance badges */}
        <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 py-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
          {BADGES.map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="flex min-w-[220px] snap-start items-center gap-3 rounded-xl border border-gold/15 bg-obsidian/60 px-4 py-3"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10">
                <Icon className="h-5 w-5 text-gold" strokeWidth={1.75} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-ivory">{title}</span>
                <span className="block text-xs text-mist">{sub}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="gold-hairline h-px w-full" />

        {/* Stats */}
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`px-2 py-7 text-center sm:py-10 ${i % 2 === 0 ? "border-r border-white/[0.06]" : ""} ${
                i < 2 ? "border-b border-white/[0.06] lg:border-b-0" : ""
              } ${i === 1 ? "lg:border-r" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="text-gold-gradient block font-display text-4xl font-semibold sm:text-5xl">
                  {s.value}
                </span>
                <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.22em] text-mist sm:text-xs">
                  {s.label}
                </span>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
