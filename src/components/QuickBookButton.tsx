"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

export default function QuickBookButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="bg-ocean text-sand rounded-2xl shadow-2xl p-5 w-64"
          >
            <p className="font-heading text-lg leading-snug">Ready When You Are</p>
            <p className="text-xs text-sand/70 mt-1 mb-4">
              Reach us directly or jump straight to a booking request.
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 bg-sunset text-sand font-semibold text-sm py-2.5 rounded-full hover:bg-sunset-light transition-colors"
              >
                Book Now
              </Link>
              <a
                href="https://wa.me/27000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-sand font-semibold text-sm py-2.5 rounded-full hover:bg-white/20 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Quick booking options"
        className="relative w-16 h-16 rounded-full bg-sunset text-sand shadow-xl flex items-center justify-center animate-pulse-ring"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13l1.5-4.5A2 2 0 016.4 7h11.2a2 2 0 011.9 1.5L21 13M5 13h14a1 1 0 011 1v4a1 1 0 01-1 1h-1.2a1 1 0 01-1-1v-.5H6.2v.5a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a1 1 0 011-1z"
          />
          <circle cx="7" cy="17.5" r="0.5" fill="currentColor" />
          <circle cx="17" cy="17.5" r="0.5" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
