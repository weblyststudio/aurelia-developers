"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { WhatsAppIcon } from "./ui";
import { waLink } from "@/lib/site";

const MSG = "Assalam o Alaikum! I'm interested in Aurelia Phase II plots. Please guide me.";

export default function FloatingWhatsApp() {
  const [showLabel, setShowLabel] = useState(true);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setShowLabel(y < 400));

  return (
    <motion.a
      href={waLink(MSG)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex items-center gap-2 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="hidden rounded-full border border-white/10 bg-surface/95 px-3.5 py-2 text-xs font-semibold text-ivory shadow-xl backdrop-blur sm:block"
          >
            Chat with an advisor
          </motion.span>
        )}
      </AnimatePresence>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] transition-transform hover:scale-105 active:scale-95">
        <span className="pulse-ring absolute inset-0 rounded-full text-whatsapp/60" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </motion.a>
  );
}
