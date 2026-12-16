"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Car, Cctv, GraduationCap, Plane, Route, Trees, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Eyebrow, SectionTitle } from "./ui";

type Highlight = {
  id: string;
  icon: LucideIcon;
  time: string;
  title: string;
  detail: string;
  x: number;
  y: number;
};

const HIGHLIGHTS: Highlight[] = [
  {
    id: "blvd",
    icon: Route,
    time: "3 min",
    title: "Main Boulevard",
    detail: "220-ft wide signal-free boulevard lined with commercial frontage and date palms.",
    x: 50,
    y: 50,
  },
  {
    id: "ring",
    icon: Car,
    time: "8 min",
    title: "Ring Road / Motorway",
    detail: "Direct interchange access — reach the M-2 / Ring Road without entering city traffic.",
    x: 88,
    y: 18,
  },
  {
    id: "security",
    icon: Cctv,
    time: "24/7",
    title: "Gated Security",
    detail: "Boundary wall, 3 manned gates, ANPR cameras and a central command room.",
    x: 14,
    y: 82,
  },
  {
    id: "power",
    icon: Zap,
    time: "100%",
    title: "Underground Electrification",
    detail: "No overhead cables — underground power, gas and fibre in every street.",
    x: 30,
    y: 28,
  },
  {
    id: "park",
    icon: Trees,
    time: "1 min",
    title: "Central Park & Mosque",
    detail: "12-acre landscaped park, jogging track and grand Jamia Masjid at the heart of Phase II.",
    x: 68,
    y: 70,
  },
  {
    id: "edu",
    icon: GraduationCap,
    time: "5 min",
    title: "Schools & Hospital",
    detail: "Reserved sites for a campus school and 150-bed hospital inside the society.",
    x: 76,
    y: 40,
  },
  {
    id: "airport",
    icon: Plane,
    time: "25 min",
    title: "International Airport",
    detail: "Convenient for overseas families flying in for possession or family visits.",
    x: 92,
    y: 88,
  },
];

export default function MasterPlan() {
  const [active, setActive] = useState(HIGHLIGHTS[0].id);
  const current = HIGHLIGHTS.find((h) => h.id === active) ?? HIGHLIGHTS[0];

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Eyebrow index="01">Master Plan &amp; Location</Eyebrow>
          <SectionTitle>
            Aurelia Phase II —
            <br />
            <em className="text-gold-gradient font-medium">connected by design.</em>
          </SectionTitle>
          <p className="mt-5 text-[15px] leading-relaxed text-ivory/70">
            Tap any landmark to see how close it sits to your plot. Every block is planned around
            wide boulevards, green belts and gated security.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
          {/* Stylised master plan */}
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-3xl border border-gold/20 bg-surface sm:aspect-[4/3]">
            <div className="blueprint-grid absolute inset-0" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Blocks */}
              {[
                [6, 8, 34, 30],
                [44, 8, 22, 30],
                [6, 58, 34, 34],
                [56, 60, 24, 20],
                [70, 8, 24, 22],
                [84, 46, 12, 30],
              ].map(([x, y, w, h], i) => (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="1.5"
                  fill="rgba(248,250,252,0.035)"
                  stroke="rgba(212,175,55,0.22)"
                  strokeWidth="0.25"
                />
              ))}
              {/* Plot subdivisions */}
              {Array.from({ length: 7 }).map((_, i) => (
                <line
                  key={`p${i}`}
                  x1={6 + i * 5}
                  y1="58"
                  x2={6 + i * 5}
                  y2="92"
                  stroke="rgba(212,175,55,0.12)"
                  strokeWidth="0.2"
                />
              ))}
              {/* Park */}
              <ellipse cx="68" cy="70" rx="11" ry="8" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.35)" strokeWidth="0.3" />
              {/* Main boulevard */}
              <path d="M0 50 H100" stroke="rgba(212,175,55,0.55)" strokeWidth="2.2" />
              <path d="M0 50 H100" stroke="#0A0D12" strokeWidth="0.25" strokeDasharray="1.5 1.5" />
              <path d="M50 0 V100" stroke="rgba(212,175,55,0.3)" strokeWidth="1.2" />
              {/* Ring road arc */}
              <path d="M60 0 Q 95 10 100 40" fill="none" stroke="rgba(248,250,252,0.35)" strokeWidth="1" strokeDasharray="2 1" />
            </svg>

            <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-obsidian/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-mist backdrop-blur">
              Phase II · Illustrative
            </span>

            {HIGHLIGHTS.map((h) => {
              const isActive = h.id === active;
              const Icon = h.icon;
              return (
                <button
                  key={h.id}
                  type="button"
                  aria-label={h.title}
                  onClick={() => setActive(h.id)}
                  onMouseEnter={() => setActive(h.id)}
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span className={`relative grid place-items-center ${isActive ? "text-gold" : "text-transparent"}`}>
                    {isActive && <span className="pulse-ring absolute inset-0 rounded-full" />}
                    <span
                      className={`relative grid h-9 w-9 place-items-center rounded-full border transition-all sm:h-10 sm:w-10 ${
                        isActive
                          ? "scale-110 border-gold bg-gold text-obsidian"
                          : "border-gold/50 bg-obsidian/90 text-gold hover:border-gold"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              );
            })}

          </div>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
            className="-mt-3 rounded-2xl border border-gold/30 bg-surface-2 p-4 lg:hidden"
          >
            <p className="text-sm font-bold text-gold">
              {current.time} · {current.title}
            </p>
            <p className="mt-1 text-xs leading-snug text-ivory/75">{current.detail}</p>
          </motion.div>

          {/* Hover cards */}
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1 lg:gap-2.5">
            {HIGHLIGHTS.map((h) => {
              const isActive = h.id === active;
              const Icon = h.icon;
              return (
                <li key={h.id} className={h.id === "airport" ? "col-span-2 lg:col-span-1" : ""}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(h.id)}
                    onFocus={() => setActive(h.id)}
                    onClick={() => setActive(h.id)}
                    className={`relative flex h-full w-full items-start gap-3 overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 sm:p-4 lg:items-center ${
                      isActive
                        ? "border-gold/60 bg-surface-2 lg:translate-x-2"
                        : "border-white/[0.07] bg-surface hover:border-gold/30"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hl-bar"
                        className="absolute inset-y-0 left-0 w-1 bg-gold"
                      />
                    )}
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        isActive ? "bg-gold text-obsidian" : "bg-gold/10 text-gold"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-2xl font-semibold leading-none text-gold-soft">
                        {h.time}
                      </span>
                      <span className="mt-1 block text-[13px] font-semibold leading-tight text-ivory">
                        {h.title}
                      </span>
                      <span
                        className={`hidden text-xs leading-snug text-mist transition-all lg:block ${
                          isActive ? "mt-1 max-h-20 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        {h.detail}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
