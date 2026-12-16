"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { FileText, MapPin, Maximize2 } from "lucide-react";
import SmartImage from "./SmartImage";
import { Eyebrow, SectionTitle } from "./ui";
import { LISTINGS, formatPKR, waLink, type Listing, type ListingCategory } from "@/lib/site";

const FILTERS: ("All" | ListingCategory)[] = ["All", "Residential Plots", "Luxury Villas", "Commercial"];

const TONE: Record<Listing["statusTone"], string> = {
  ready: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  booking: "bg-gold/15 text-gold-soft border-gold/40",
  construction: "bg-sky-500/15 text-sky-300 border-sky-400/30",
};

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function brochureMessage(l: Listing) {
  return [
    "Assalam o Alaikum! Please share the brochure and location pin for:",
    "",
    `${l.title}`,
    `${l.location}, ${l.city}`,
    `Size: ${l.size} · ${l.category}`,
    `Starting price: ${formatPKR(l.price)}`,
    "",
    `Ref: ${l.id.toUpperCase()}`,
  ].join("\n");
}

export default function Listings() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? LISTINGS : LISTINGS.filter((l) => l.category === filter);

  return (
    <section id="listings" className="relative border-t border-white/[0.06] bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow index="03">Featured Listings</Eyebrow>
            <SectionTitle>
              Curated addresses,
              <br />
              <em className="text-gold-gradient font-medium">verified titles.</em>
            </SectionTitle>
          </div>

          <div
            role="tablist"
            aria-label="Filter listings"
            className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            <div className="flex gap-1 rounded-full border border-white/10 bg-obsidian/70 p-1">
              {FILTERS.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                      active ? "text-obsidian" : "text-ivory/70 hover:text-ivory"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="bg-gold-gradient absolute inset-0 rounded-full"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{f}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            variants={grid}
            initial="hidden"
            animate="show"
            exit="exit"
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {shown.map((l) => (
              <motion.article
                key={l.id}
                variants={card}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface transition-colors hover:border-gold/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src={l.image}
                    alt={`${l.title} — ${l.location}, ${l.city}`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-obsidian/40" />
                  <span
                    className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur-md ${TONE[l.statusTone]}`}
                  >
                    {l.status}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-obsidian/70 px-3 py-1 text-[11px] font-semibold text-ivory/90 backdrop-blur-md">
                    {l.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                    <MapPin className="h-3.5 w-3.5" />
                    {l.location}, {l.city}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-ivory">
                    {l.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[11px] font-semibold text-ivory/85">
                      <Maximize2 className="h-3 w-3 text-gold" />
                      {l.size}
                    </span>
                    {l.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-ivory/70"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
                        Starting from
                      </p>
                      <p className="mt-0.5 text-lg font-bold text-ivory">{formatPKR(l.price)}</p>
                    </div>
                  </div>

                  <a
                    href={waLink(brochureMessage(l))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-obsidian active:bg-gold active:text-obsidian"
                  >
                    <FileText className="h-4 w-4" />
                    Get Brochure &amp; Location
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
