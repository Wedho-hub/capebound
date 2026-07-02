import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About CapeBound | Western Cape Shuttle & Touring",
  description:
    "CapeBound was built by locals who wanted visitors to experience the Western Cape the way it deserves — reliable transfers, honest pricing, and routes planned by people who actually live here.",
};

const values = [
  { icon: "🛟", title: "Reliability First", description: "Flight delays, traffic, last-minute changes — we plan around real life, not just a schedule." },
  { icon: "🗺️", title: "Local Knowledge", description: "Every driver and guide lives here. Routes, timing, and recommendations come from experience, not a script." },
  { icon: "💬", title: "Straight Talk", description: "Clear quotes, clear pickup times, no surprise charges. If something changes, we tell you first." },
  { icon: "🌍", title: "Open to Everyone", description: "Solo travellers, families, corporate teams, and tour groups — every trip gets the same care." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Why We Built CapeBound"
        description="The Western Cape is one of the most rewarding places in the world to explore — if you can get to where you're going without the stress. That's the gap we set out to close."
      />

      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <h2 className="font-heading text-3xl font-semibold text-ocean mb-6">Our Story</h2>
              <div className="space-y-4 text-ink/65 leading-relaxed">
                <p>
                  CapeBound started with a familiar frustration: travellers landing in Cape Town with big plans for
                  the Winelands, the Peninsula, or the Garden Route, and no easy way to get there beyond renting a
                  car or piecing together unreliable transfers.
                </p>
                <p>
                  We set out to fix both halves of that problem — dependable airport and point-to-point shuttles,
                  and guided touring built by people who know exactly when the whales pass through Hermanus, which
                  cellar pours the better Chenin, and how to beat the traffic out of the City Bowl.
                </p>
                <p>
                  Today CapeBound handles everything from a single airport pickup to a full multi-day touring
                  itinerary — always with the same goal: let you experience the Western Cape, not just pass through
                  it.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="bg-ocean rounded-3xl p-10 md:p-12 text-sand text-center">
                <div className="text-5xl mb-6">🧭</div>
                <p className="font-heading text-2xl leading-snug">CapeBound</p>
                <p className="text-sunset text-sm uppercase tracking-[0.3em] mt-2">bound for the Cape</p>
                <p className="text-sand/60 text-sm mt-6 leading-relaxed">
                  A name that goes both ways — for everyone arriving here, and for everywhere we'll take you once
                  you do.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f0e3cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Stand For" title="The Values Behind Every Trip" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="bg-white border border-ocean/10 rounded-2xl p-7 text-center h-full hover:border-sunset hover:shadow-md transition-all duration-300">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-heading font-semibold text-ocean text-lg mb-2">{v.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-sand">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Who We Serve"
              title="Travellers, Teams, and Tour Groups"
              description="From a solo airport pickup to coordinating a wedding party across three vehicles, the same care goes into every booking."
            />
            <div className="flex flex-wrap justify-center gap-3">
              {["Solo & Independent Travellers", "Families & Groups", "Corporate & Conference Travel", "Wedding & Event Parties", "Tour Operators & Travel Agents"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="bg-ocean/5 border border-ocean/10 text-ocean text-sm px-5 py-2 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-ocean text-sand">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-semibold mb-4">Ready to See the Cape Properly?</h2>
          <p className="text-sand/70 mb-8 leading-relaxed">
            Tell us your dates and where you're headed — we'll handle the rest.
          </p>
          <Link
            href="/book"
            className="inline-block bg-sunset hover:bg-sunset-light text-sand font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
          >
            Book Your Trip
          </Link>
        </Reveal>
      </section>
    </>
  );
}
