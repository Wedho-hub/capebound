import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Western Cape Tours | CapeBound",
  description:
    "Guided day tours and multi-day touring across the Western Cape — Cape Peninsula, Winelands, Hermanus whale watching, Robben Island, and the Garden Route.",
};

const tours = [
  {
    icon: "🐧",
    duration: "Full Day · 8–9 hrs",
    title: "Cape Peninsula & Cape Point",
    description: "Hout Bay, Chapman's Peak Drive, Cape Point Nature Reserve, and the penguin colony at Boulders Beach.",
  },
  {
    icon: "🍷",
    duration: "Full Day · 7–8 hrs",
    title: "Cape Winelands Tour",
    description: "Stellenbosch, Franschhoek and Paarl — tastings at three hand-picked estates plus a relaxed lunch stop.",
  },
  {
    icon: "🐋",
    duration: "Full Day · Jun – Nov",
    title: "Hermanus Whale Watching",
    description: "Land-based whale watching from the cliff path, with an optional stop at Cape Agulhas, the southernmost tip of Africa.",
  },
  {
    icon: "🏛️",
    duration: "Half Day · 4–5 hrs",
    title: "Robben Island & City Highlights",
    description: "Ferry transfer and guided history tour of Robben Island, paired with Bo-Kaap and Table Mountain.",
  },
  {
    icon: "🌿",
    duration: "3–5 Days",
    title: "Garden Route Multi-Day Tour",
    description: "Mossel Bay to Plettenberg Bay or Knysna, with stops for forest canopy tours, lagoon cruises, and coastal towns.",
  },
  {
    icon: "🧭",
    duration: "Custom",
    title: "Private & Custom Tours",
    description: "Tell us your interests — adventure, food, history, family-friendly — and we'll build your own route.",
  },
];

const bestTimes = [
  { season: "Jun – Nov", title: "Whale Season", description: "Southern right and humpback whales visit the Whale Coast — Hermanus is at its best." },
  { season: "Sep – Apr", title: "Wine Country Weather", description: "Warm, dry days make the Winelands ideal for outdoor tastings and vineyard lunches." },
  { season: "Dec – Feb", title: "Peak Summer", description: "Long sunny days for the Peninsula, beaches, and Garden Route — book ahead, it's busy." },
  { season: "Mar – May", title: "Quiet Season", description: "Fewer crowds, mild weather, and the Winelands turning autumn gold." },
];

export default function ToursPage() {
  return (
    <>
      <PageHero
        eyebrow="Western Cape Tours"
        title="See the Cape the Way Locals Do"
        description="Guided day trips and multi-day journeys across the Western Cape's mountains, coastline, and vineyards — planned around your interests, not a fixed script."
      />

      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Tours" title="Six Ways to Explore" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour, i) => (
              <Reveal key={tour.title} delay={(i % 3) * 0.08}>
                <div className="bg-white border border-ocean/10 rounded-2xl p-7 h-full hover:border-sunset hover:shadow-md transition-all duration-300 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{tour.icon}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-sunset bg-sunset/10 px-2.5 py-1 rounded-full">
                      {tour.duration}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-ocean mb-2">{tour.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed flex-1">{tour.description}</p>
                  <Link
                    href="/book"
                    className="mt-5 text-sm font-semibold text-ocean hover:text-sunset transition-colors"
                  >
                    Book this tour →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f0e3cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="When to Visit"
            title="The Western Cape, Season by Season"
            description="There's no wrong time to visit — but here's what each season does best."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestTimes.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 h-full border border-ocean/10 text-center">
                  <p className="text-sunset font-bold text-sm uppercase tracking-widest mb-2">{b.season}</p>
                  <h3 className="font-heading font-semibold text-ocean mb-2">{b.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{b.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ocean text-sand">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-semibold mb-4">Not Sure Which Tour Fits?</h2>
          <p className="text-sand/70 mb-8 leading-relaxed">
            Use our trip planner to get a suggested route based on how much time you have and what you love.
          </p>
          <Link
            href="/plan-your-trip"
            className="inline-block bg-sunset hover:bg-sunset-light text-sand font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
          >
            Plan Your Trip
          </Link>
        </Reveal>
      </section>
    </>
  );
}
