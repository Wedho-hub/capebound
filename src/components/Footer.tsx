import Link from "next/link";

const quickLinks = [
  { href: "/shuttle", label: "Airport Shuttle" },
  { href: "/tours", label: "Western Cape Tours" },
  { href: "/plan-your-trip", label: "Plan Your Trip" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/book", label: "Book Now" },
];

const destinations = [
  "Table Mountain & City Bowl",
  "Cape Point & Boulders Beach",
  "Stellenbosch & Franschhoek Winelands",
  "Hermanus Whale Coast",
  "Garden Route",
  "Robben Island Transfers",
];

export default function Footer() {
  return (
    <footer className="relative bg-ocean text-sand/80">
      <div className="absolute -top-px inset-x-0 text-sand" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full h-10 md:h-14" preserveAspectRatio="none">
          <path d="M0 32C240 64 480 0 720 16C960 32 1200 64 1440 24V60H0V32Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl text-sand">CapeBound</span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-sunset">Shuttle &amp; Tours</span>
            </div>
            <p className="text-sm leading-relaxed mt-4 max-w-sm text-sand/70">
              Reliable airport transfers and unforgettable Western Cape touring — from Cape Town International to
              the Winelands, the Peninsula, and beyond. We plan it, drive it, and make sure you arrive relaxed.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-sand/70">
              <span className="w-2 h-2 rounded-full bg-sunset animate-pulse" />
              Airport pickups available around the clock
            </div>
          </div>

          <div>
            <h3 className="text-sand font-semibold mb-4 text-xs uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-sunset transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sand font-semibold mb-4 text-xs uppercase tracking-widest">Popular Destinations</h3>
            <ul className="space-y-2.5 text-sm text-sand/70">
              {destinations.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sunset mt-1.5 flex-shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-sand/50">
          <p>© {new Date().getFullYear()} CapeBound Shuttle &amp; Tours. All rights reserved.</p>
          <p className="flex items-center gap-1.5">Proudly showing the world the Western Cape</p>
        </div>

        <div className="text-center text-[11px] text-sand/40 mt-6">
          Developed and maintained by{" "}
          <a
            href="https://tishbitedigital.co.za"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-semibold text-sunset animate-gentle-pulse transition-all duration-300 hover:scale-110 hover:text-sunset-light hover:drop-shadow-[0_0_6px_rgba(226,112,58,0.5)]"
          >
            Tishbite Digital
          </a>
        </div>
      </div>
    </footer>
  );
}
