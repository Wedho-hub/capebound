import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import PricingCard from "@/components/PricingCard";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Pricing | CapeBound Shuttle & Tours",
  description:
    "Transparent shuttle and tour pricing, a-la-carte add-ons, and custom quotes for groups, corporate travel, and multi-day touring across the Western Cape.",
};

const addOns = [
  { item: "Child / Booster Seat", price: "Free on request" },
  { item: "Extra Stop En Route", price: "From R150 / stop" },
  { item: "After-Hours Pickup (22:00 – 05:00)", price: "From R200" },
  { item: "Extra Luggage / Sports Equipment", price: "From R100" },
  { item: "Wait Time Beyond Free Allowance", price: "R50 / 15 min" },
  { item: "Robben Island Ferry Booking Assistance", price: "R75 booking fee + ticket" },
  { item: "Round-Trip Bundle Discount", price: "Save 10% vs two one-ways" },
  { item: "Multi-Day Tour", price: "Custom quote" },
];

const planSteps = [
  { step: "1", title: "Tell Us Your Plans", description: "Group size, dates, and what you want to see — a single transfer or a full touring itinerary." },
  { step: "2", title: "We Build a Custom Quote", description: "A clear, written quote within a few hours, with volume and multi-day discounts already applied." },
  { step: "3", title: "Lock In Your Rate", description: "Confirm with a deposit and your rate is fixed — no surprise add-ons on the day." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear Rates, Built to Flex"
        description="Every trip is a little different. These are our standard starting points — we'll always work with you on group size, routes, and schedule."
      />

      {/* Packages */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Standard Rates"
            title="Three Starting Points"
            description="Indicative pricing — your final quote is confirmed in writing within a few hours of your booking request, with no hidden costs."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Shared Shuttle"
              price="R 280"
              unit="from / pp"
              description="The most affordable way between the airport and the City Bowl or Winelands."
              features={["Shared with up to 6 other travellers", "Fixed daily departure times", "Door-to-door on popular routes", "Luggage included"]}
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
              name="Premium Transfer"
              price="R 1,200"
              unit="from"
              description="A more comfortable ride for business travel or special occasions."
              features={["Luxury sedan or SUV", "Complimentary bottled water", "Priority scheduling", "Meet & greet at arrivals where permitted"]}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* A la carte */}
      <section className="py-24 bg-[#f0e3cb]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Build Your Own"
            title="A La Carte Add-Ons"
            description="Adjusting a standard transfer or tour? Here is our indicative price list."
          />
          <Reveal className="bg-white rounded-2xl border border-ocean/10 shadow-sm overflow-hidden">
            {addOns.map((row, i) => (
              <div
                key={row.item}
                className={`flex items-center justify-between px-6 sm:px-8 py-4 ${
                  i !== addOns.length - 1 ? "border-b border-ocean/8" : ""
                }`}
              >
                <span className="text-ink/80 text-sm sm:text-base">{row.item}</span>
                <span className="font-heading font-semibold text-ocean whitespace-nowrap ml-4">{row.price}</span>
              </div>
            ))}
          </Reveal>
          <p className="text-center text-ink/50 text-xs mt-5">
            Multi-day touring and SADC-region transfers depend on distance, vehicle type, and itinerary — we
            provide a custom written quote before any commitment.
          </p>
        </div>
      </section>

      {/* Group & custom quotes */}
      <section className="py-24 bg-ocean text-sand">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-4xl">🧭</span>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold mt-5">
              Travelling as a Group, or Planning Something Custom?
            </h2>
            <p className="text-sand/70 mt-5 max-w-2xl mx-auto leading-relaxed">
              Corporate teams, wedding parties, and multi-day touring groups get volume pricing and a dedicated
              point of contact — built around your exact itinerary.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {planSteps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.12}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full">
                  <div className="w-12 h-12 rounded-full bg-sunset text-sand font-heading font-bold text-lg flex items-center justify-center mx-auto mb-5">
                    {s.step}
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-sand/65 text-sm leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-12">
            <Link
              href="/book"
              className="inline-block bg-sunset hover:bg-sunset-light text-sand font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
            >
              Request a Custom Quote
            </Link>
            <p className="text-sand/50 text-xs mt-4">
              Round-trip and multi-day bookings already include our standard discount — no need to ask.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
