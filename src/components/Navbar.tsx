"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const leftLinks = [
  { href: "/shuttle", label: "Airport Shuttle" },
  { href: "/tours", label: "Tours" },
  { href: "/plan-your-trip", label: "Plan Your Trip" },
];

const rightLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textColor = scrolled ? "text-ink" : "text-sand";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-sand/95 backdrop-blur-md shadow-[0_2px_24px_rgba(0,0,0,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between gap-4">
        <nav className="hidden md:flex items-center gap-8 flex-1">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide hover:text-sunset transition-colors duration-300 ${textColor}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="flex flex-col items-center mx-auto md:mx-0 shrink-0">
          <span className={`font-heading text-2xl md:text-3xl tracking-wide transition-colors duration-300 ${textColor}`}>
            CapeBound
          </span>
          <span className="text-[10px] uppercase tracking-[0.35em] text-sunset mt-0.5">Shuttle &amp; Tours</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 flex-1 justify-end">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide hover:text-sunset transition-colors duration-300 ${textColor}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-sunset hover:bg-sunset-light text-sand text-sm font-bold px-5 py-2.5 rounded-full transition-colors duration-300 shadow-sm"
          >
            Book Now
          </Link>
        </nav>

        <button
          className={`md:hidden p-2 rounded-md transition-colors ${textColor}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-ocean overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-1">
              {[...leftLinks, ...rightLinks].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-sand text-base font-medium py-3 border-b border-white/10 hover:text-sunset transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/book"
                onClick={() => setMenuOpen(false)}
                className="mt-5 bg-sunset hover:bg-sunset-light text-sand text-center font-bold px-5 py-3 rounded-full transition-colors"
              >
                Book Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
