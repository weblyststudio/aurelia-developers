"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Info, Layers, Repeat, Wallet } from "lucide-react";
import { Eyebrow, SectionTitle, WhatsAppIcon } from "./ui";
import { PLAN, PLOT_SIZES, TIERS, formatPKR, groupPK, waLink } from "@/lib/site";

function Animated({ value, className }: { value: string; className?: string }) {
  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 14, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -14, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Calculator() {
  const [sizeId, setSizeId] = useState(PLOT_SIZES[1].id);
  const [tierId, setTierId] = useState(TIERS[0].id);

  const size = PLOT_SIZES.find((p) => p.id === sizeId) ?? PLOT_SIZES[0];
  const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[0];

  const plan = useMemo(() => {
    const total = Math.round((size.base * (1 + tier.premium)) / 1000) * 1000;
    return {
      total,
      down: total * PLAN.down,
      confirmation: total * PLAN.confirmation,
      monthly: (total * PLAN.monthlyShare) / PLAN.months,
      balloon: (total * PLAN.balloonShare) / PLAN.balloons,
    };
  }, [size, tier]);

  const message = [
    "Assalam o Alaikum! Please send me this Aurelia payment plan:",
    "",
    `Plot: ${size.label} (${size.area})`,
    `Category: ${tier.label}`,
    `Total Price: PKR ${groupPK(plan.total)} (${formatPKR(plan.total)})`,
    `Down Payment (20%): ${formatPKR(plan.down)}`,
    `Confirmation (10%, after 30 days): ${formatPKR(plan.confirmation)}`,
    `48 Monthly Installments: ${formatPKR(plan.monthly)} each`,
    `8 Half-Yearly Payments: ${formatPKR(plan.balloon)} each`,
    "",
    "Kindly confirm availability and share the booking form.",
  ].join("\n");

  const rows = [
    {
      icon: Wallet,
      label: "Down Payment",
      hint: "20% at booking",
      value: formatPKR(plan.down),
      highlight: true,
    },
    {
      icon: CalendarDays,
      label: "Confirmation",
      hint: "10% after 30 days",
      value: formatPKR(plan.confirmation),
    },
    {
      icon: Repeat,
      label: "48 Monthly Installments",
      hint: "40% spread over 4 years",
      value: formatPKR(plan.monthly),
      suffix: "/ month",
    },
    {
      icon: Layers,
      label: "8 Half-Yearly Balloons",
      hint: "30% every 6 months",
      value: formatPKR(plan.balloon),
      suffix: "each",
    },
  ];

  return (
    <section id="calculator" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Copy */}
          <div className="lg:pt-6">
            <Eyebrow index="02">Payment Calculator</Eyebrow>
            <SectionTitle>
              Own a plot with
              <br />
              <em className="text-gold-gradient font-medium">20% down.</em>
            </SectionTitle>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/70">
              Pick your plot size and category to see the full 4-year schedule instantly — then
              send the exact plan to our advisor on WhatsApp in one tap.
            </p>

            <ul className="mt-8 hidden space-y-3 text-sm text-ivory/70 lg:block">
              {[
                "No hidden development or transfer charges",
                "Balloon payments every 6 months to keep monthly instalments light",
                "Pay from Pakistan or abroad via Roshan Digital Account",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Calculator card */}
          <div className="rounded-3xl border border-gold/20 bg-surface p-4 shadow-2xl shadow-black/40 sm:p-7">
            <fieldset>
              <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-mist">
                Plot Size
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PLOT_SIZES.map((p) => {
                  const active = p.id === sizeId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSizeId(p.id)}
                      aria-pressed={active}
                      className={`relative rounded-xl border px-3 py-3 text-left transition-colors ${
                        active
                          ? "border-gold text-obsidian"
                          : "border-white/10 bg-obsidian/50 text-ivory hover:border-gold/40"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="size-pill"
                          className="bg-gold-gradient absolute inset-0 rounded-[11px]"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative block text-sm font-bold leading-tight">{p.label}</span>
                      <span
                        className={`relative mt-0.5 block text-[11px] ${active ? "text-obsidian/70" : "text-mist"}`}
                      >
                        {p.area}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-mist">
                Project Tier
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {TIERS.map((t) => {
                  const active = t.id === tierId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm transition-all sm:flex-col sm:items-start ${
                        active
                          ? "border-gold bg-gold/10 text-ivory"
                          : "border-white/10 bg-obsidian/50 text-ivory/80 hover:border-gold/40"
                      }`}
                    >
                      <span className="font-semibold leading-tight">{t.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          active ? "bg-gold text-obsidian" : "bg-white/5 text-gold"
                        }`}
                      >
                        {t.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Total */}
            <div className="mt-6 rounded-2xl border border-gold/25 bg-gradient-to-br from-obsidian to-surface-2 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mist">
                Total Price · {size.label}
              </p>
              <p className="mt-1 font-display text-4xl font-semibold text-ivory sm:text-5xl">
                <Animated value={formatPKR(plan.total)} />
              </p>
              {plan.total >= 10_000_000 && (
                <p className="mt-1 text-xs text-mist">PKR {groupPK(plan.total)}</p>
              )}
            </div>

            {/* Breakdown */}
            <ul className="mt-3 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-obsidian/40">
              {rows.map(({ icon: Icon, label, hint, value, highlight, suffix }) => (
                <li key={label} className="flex items-center gap-3 px-4 py-3.5">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                      highlight ? "bg-gold text-obsidian" : "bg-white/5 text-gold"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-sm font-semibold text-ivory">{label}</span>
                    <span className="block text-[11px] text-mist">{hint}</span>
                  </span>
                  <span className="text-right leading-tight">
                    <Animated
                      value={value}
                      className={`text-sm font-bold sm:text-base ${highlight ? "text-gold" : "text-ivory"}`}
                    />
                    {suffix && <span className="block text-[10px] text-mist">{suffix}</span>}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-4 text-sm font-bold text-[#06240f] shadow-lg shadow-whatsapp/20 transition-transform active:scale-[0.98] sm:hover:scale-[1.01]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Send This Payment Plan on WhatsApp
            </a>
            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-snug text-mist">
              <Info className="mt-px h-3.5 w-3.5 shrink-0" />
              Indicative demo pricing. Final rates depend on block, availability and possession
              charges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
