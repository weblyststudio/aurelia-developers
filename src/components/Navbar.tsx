"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo, WhatsAppIcon } from "./ui";
import { AGENCY, NAV_LINKS, waLink } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "glass border-b border-white/[0.06]" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[76px] lg:px-8">
        <a href="#top" aria-label="Aurelia Developers home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium tracking-wide text-ivory/75 transition-colors hover:text-ivory xl:px-4"
              >
                {l.label}
                <span className="absolute inset-x-2.5 -bottom-0.5 xl:inset-x-4 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink(AGENCY.message, AGENCY.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`If you want a website like this, message ${AGENCY.name} on WhatsApp`}
            title={`Built by ${AGENCY.name}`}
            className="bg-gold-gradient glow-gold inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-bold text-obsidian transition-transform hover:scale-[1.03] active:scale-95 sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden xl:inline">If you want a website like this, message us</span>
            <span className="hidden sm:inline xl:hidden">Want a website like this?</span>
            <span className="sm:hidden">Get this site</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ivory lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.06] lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-3.5 font-display text-2xl text-ivory/90 active:bg-white/5"
                  >
                    {l.label}
                    <span className="text-xs font-sans tracking-[0.2em] text-gold/60">
                      0{i + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
