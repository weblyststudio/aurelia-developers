"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import SmartImage from "./SmartImage";
import { WhatsAppIcon } from "./ui";
import { BRAND, HERO_IMAGE, waLink } from "@/lib/site";

const SITE_VISIT_MSG =
  "Assalam o Alaikum! I'd like to book a site visit for Aurelia Phase II. Please share available dates and the location pin.";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-24"
    >
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
        <SmartImage
          src={HERO_IMAGE}
          alt="Contemporary luxury residence at dusk"
          sizes="100vw"
          eager
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/40 to-transparent" />
      <div className="blueprint-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

      {/* Vertical architectural rule */}
      <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent lg:block xl:left-12" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8"
      >
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.a
            variants={item}
            href="#calculator"
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-obsidian/60 py-1.5 pl-2 pr-4 text-[11px] font-semibold tracking-wide text-ivory backdrop-blur-md sm:text-xs"
          >
            <span className="relative flex h-2.5 w-2.5 text-emerald-400">
              <span className="pulse-ring relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-gold">Now Booking:</span>
            <span>Phase II — 5, 10 Marla &amp; 1 Kanal Plots</span>
          </motion.a>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.85rem] font-semibold leading-[0.98] tracking-tight text-ivory sm:text-7xl lg:text-[5.6rem]"
          >
            Where heritage
            <br />
            meets <em className="text-gold-gradient font-medium">high yield.</em>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/75 sm:text-lg"
          >
            {BRAND.tagline}.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#calculator"
              className="bg-gold-gradient glow-gold group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-bold text-obsidian transition-transform active:scale-[0.98] sm:hover:scale-[1.02]"
            >
              Explore Payment Plans
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={waLink(SITE_VISIT_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/20 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-ivory backdrop-blur-md transition-colors hover:border-gold/60 hover:bg-white/[0.08]"
            >
              <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
              Book Site Visit via WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#trust"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { repeat: Infinity, duration: 2.2 } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-gold/70 sm:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
