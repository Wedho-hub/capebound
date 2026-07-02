import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import Testimonials from "@/components/Testimonials";
import Reveal from "@/components/Reveal";

const trustBadges = [
  { icon: "⭐", label: "4.9 / 5 Average Rating" },
  { icon: "🛡️", label: "Licensed & Insured Drivers" },
  { icon: "🗣️", label: "English, Afrikaans & Xhosa Spoken" },
  { icon: "↩️", label: "Free Cancellation up to 24hrs" },
];

const services = [
  { icon: "🚖", title: "Private Airport Transfers", description: "Door-to-door comfort in a private vehicle, timed to your flight — wait included." },
  { icon: "🚐", title: "Shared Shuttle Service", description: "Budget-friendly shared rides on our most popular Cape Town routes." },
  { icon: "🏞️", title: "Guided Day Tours", description: "Cape Point, the Winelands, Hermanus and more — small groups, expert local guides." },
  { icon: "🧳", title: "Multi-Day Touring", description: "Garden Route and beyond, with a fully planned itinerary and one driver throughout." },
];

const destinations = [
  { icon: "⛰️", title: "Table Mountain & City Bowl", description: "Cable car views, the V&A Waterfront, and the city's iconic skyline." },
  { icon: "🐧", title: "Cape Point & Boulders Beach", description: "Dramatic cliffs, penguins, and the meeting of two oceans." },
  { icon: "🍷", title: "Stellenbosch & Franschhoek", description: "World-class wine estates and Cape Dutch charm." },
  { icon: "🐋", title: "Hermanus Whale Coast", description: "Some of the best land-based whale watching on the planet, June to November." },
  { icon: "🌿", title: "Garden Route", description: "Forests, lagoons, and coastal towns stretching toward the Eastern Cape." },
  { icon: "🏛️", title: "Robben Island", description: "A profound piece of South African history, a short ferry ride from the Waterfront." },
];

const values = [
  "Punctual, flight-tracked airport pickups — we adjust automatically for delays",
  "Licensed, insured drivers who know the Cape like locals",
  "Flexible bookings: shared, private, or fully custom routes",
  "Transparent, upfront pricing with no last-minute surprises",
  "One team for the whole journey — transfers and touring together",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Trust badges */}
      <section className="bg-ocean-light text-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex flex-col items-center gap-2">
                <span className="text-2xl">{badge.icon}</span>
                <span className="text-xs md:text-sm text-sand/80 tracking-wide">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Help"
            title="Two Ways to Move Through the Cape"
            description="Whether you're landing for a meeting or staying for a month of adventure, we cover the journey from runway to road trip."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} delay={(i % 4) * 0.08} />
            ))}
          </div>
          <Reveal className="flex flex-wrap justify-center gap-4 mt-12">
            <Link
              href="/shuttle"
              className="inline-block border-2 border-ocean text-ocean hover:bg-ocean hover:text-sand font-semibold px-8 py-3 rounded-full transition-colors duration-300"
            >
              Explore Airport Shuttle
            </Link>
            <Link
              href="/tours"
              className="inline-block bg-sunset hover:bg-sunset-light text-sand font-semibold px-8 py-3 rounded-full transition-colors duration-300"
            >
              Explore Tours
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Advertise Western Cape */}
      <section className="py-24 bg-[#f0e3cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why The Western Cape"
            title="A Province That Has It All"
            description="Mountains, oceans, vineyards, and history — all within a few hours' drive. Here's a taste of what we can show you."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 0.08}>
                <div className="bg-white border border-ocean/10 rounded-2xl p-7 h-full hover:border-sunset hover:shadow-md transition-all duration-300">
                  <div className="text-3xl mb-4">{d.icon}</div>
                  <h3 className="font-heading text-lg font-semibold text-ocean mb-2">{d.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{d.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Link
              href="/plan-your-trip"
              className="inline-block bg-ocean hover:bg-ocean-light text-sand font-semibold px-8 py-3.5 rounded-full transition-colors duration-300"
            >
              Help Me Plan My Trip
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <p className="text-sunset font-semibold text-xs uppercase tracking-[0.3em] mb-3">Why CapeBound</p>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-ocean mb-6">
                Local Drivers, Honest Pricing, Real Care
              </h2>
              <p className="text-ink/60 leading-relaxed mb-8">
                We started CapeBound because too many visitors leave the Cape having only seen the inside of a
                tour bus window. We plan every transfer and every tour around real conversations about what you
                actually want to see.
              </p>
              <ul className="space-y-4">
                {values.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-ink/75">
                    <span className="text-sunset font-bold text-lg mt-0.5">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="bg-ocean rounded-3xl p-10 md:p-12 text-sand">
                <div className="text-5xl mb-6">🧭</div>
                <blockquote className="font-heading text-xl leading-relaxed">
                  &ldquo;CapeBound — your route through the Western Cape, planned with you, driven by people who
                  call this place home.&rdquo;
                </blockquote>
                <div className="mt-6 text-sunset font-semibold text-sm tracking-wide">— The CapeBound Team</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#f0e3cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Traveller Stories" title="Their Words, Not Ours" />
          <Testimonials />
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Clear Rates, Flexible Options"
            description="Three starting points — every booking can flex to your group size, route, and schedule."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Shared Shuttle"
              price="R 280"
              unit="from / pp"
              description="The most affordable way between the airport and the City Bowl or Winelands."
              features={["Shared with up to 6 other travellers", "Fixed daily departure times", "Door-to-door on popular routes", "Luggage included"]}
              delay={0}
            />
            <PricingCard
              name="Private Transfer"
              price="R 650"
              unit="from"
              description="Our most booked option — your own vehicle, your own schedule."
              features={["Private vehicle, just your group", "Flight tracking & free wait time", "Any pickup or drop-off point", "Child seats available on request"]}
              featured
              delay={0.1}
            />
            <PricingCard
              name="Full-Day Tour"
              price="R 1,450"
              unit="from / pp"
              description="A complete guided day out, fully planned and fully driven."
              features={["Expert local guide & driver", "Entry fees guidance included", "Customisable stops", "Small group or fully private"]}
              delay={0.2}
            />
          </div>
          <Reveal className="text-center mt-12">
            <Link
              href="/pricing"
              className="inline-block border-2 border-ocean text-ocean hover:bg-ocean hover:text-sand font-semibold px-8 py-3 rounded-full transition-colors duration-300"
            >
              See Full Pricing
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-sunset">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sand">
          <Reveal>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4">Ready When You Land</h2>
            <p className="text-sand/85 text-lg mb-9 max-w-xl mx-auto">
              Whether it&apos;s a single airport transfer or a week of touring the Cape, tell us your plans and
              we&apos;ll take care of the road.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="bg-ocean text-sand font-bold px-10 py-4 rounded-full hover:bg-ocean-light transition-colors duration-300 text-lg"
              >
                Book Now
              </Link>
              <Link
                href="/plan-your-trip"
                className="border-2 border-sand text-sand font-semibold px-10 py-4 rounded-full hover:bg-sand hover:text-sunset transition-colors duration-300 text-lg"
              >
                Plan Your Trip
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
