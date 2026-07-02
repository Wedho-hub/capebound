"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Counter from "./Counter";

const stats = [
  { value: 12000, suffix: "+", label: "Airport Transfers" },
  { value: 480, suffix: "+", label: "Tours Guided" },
  { value: 9, suffix: "", label: "SADC & Cape Routes" },
];

export default function Hero() {
  return (
    <section className="relative bg-ocean text-sand overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sunset/10 blur-3xl animate-float-soft" />
        <div
          className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-fynbos/15 blur-3xl animate-float-soft"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 bg-white/8 border border-sunset/30 text-sunset text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sunset" />
              Cape Town Airport · Winelands · Garden Route &amp; Beyond
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl md:text-6xl font-semibold leading-[1.1]"
            >
              From touchdown
              <span className="text-sunset"> to trail&apos;s end</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg text-sand/75 mt-7 leading-relaxed max-w-xl"
            >
              Reliable airport shuttles and unforgettable Western Cape touring, planned around you. Tell us your
              flight or your dream route — we&apos;ll handle the driving so you can take in the view.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 mt-10"
            >
              <Link
                href="/book"
                className="bg-sunset hover:bg-sunset-light text-sand font-bold px-8 py-4 rounded-full text-center transition-colors duration-300 text-base shadow-lg shadow-sunset/20"
              >
                Book Your Shuttle
              </Link>
              <Link
                href="/plan-your-trip"
                className="border border-sand/30 hover:border-sand text-sand font-semibold px-8 py-4 rounded-full text-center transition-colors duration-300 text-base"
              >
                Plan Your Trip
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-x-10 gap-y-4 mt-12"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-heading text-3xl text-sand">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-sand/50 text-xs uppercase tracking-widest mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block relative"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="flex items-center gap-2 text-sand">
                  <span className="w-2.5 h-2.5 rounded-full bg-sunset" /> Cape Town Int&apos;l Airport
                </span>
                <span className="flex items-center gap-2 text-sand">
                  Table Mountain <span className="w-2.5 h-2.5 rounded-full bg-fynbos-light" />
                </span>
              </div>
              <svg viewBox="0 0 320 60" className="w-full h-14 mt-4 text-sand/40" fill="none">
                <path
                  d="M10 30 C 90 -10, 230 70, 310 30"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  className="animate-route-dash"
                />
              </svg>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-2xl">🚐</p>
                  <p className="text-sand text-sm font-semibold mt-2">Private &amp; Shared Transfers</p>
                  <p className="text-sand/50 text-xs mt-1">Door-to-door, on your schedule</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-2xl">🗺️</p>
                  <p className="text-sand text-sm font-semibold mt-2">Guided Day &amp; Multi-Day Tours</p>
                  <p className="text-sand/50 text-xs mt-1">Winelands, Peninsula, Garden Route</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-sunset text-sand rounded-2xl px-5 py-3 shadow-xl animate-float-soft">
              <p className="text-xs uppercase tracking-widest opacity-80">Live Quote</p>
              <p className="font-heading text-lg">Airport → Stellenbosch</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
