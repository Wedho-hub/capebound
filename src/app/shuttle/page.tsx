import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Airport Shuttle | CapeBound",
  description:
    "Private and shared airport shuttle transfers between Cape Town International Airport and the City Bowl, Winelands, Garden Route, Hermanus and beyond.",
};

const routes = [
  {
    icon: "🏙️",
    title: "Airport → City Bowl & Atlantic Seaboard",
    description: "Our highest-frequency route — door-to-door transfers to hotels, guesthouses, and Airbnbs across the city and coastline.",
  },
  {
    icon: "🍇",
    title: "Airport → Stellenbosch, Franschhoek & Paarl",
    description: "Head straight into the Winelands without renting a car. Ideal for wine-tasting trips and conference travel.",
  },
  {
    icon: "🐋",
    title: "Airport → Hermanus",
    description: "A comfortable two-hour transfer direct to the Whale Coast, with stops available on request.",
  },
  {
    icon: "🌴",
    title: "Airport → Garden Route Towns",
    description: "Longer-distance transfers to Mossel Bay, George, and Knysna for travellers continuing along the coast.",
  },
  {
    icon: "🛫",
    title: "Departure Transfers",
    description: "Hotel or home pickup timed precisely to your flight, with buffer time built in for Cape Town traffic.",
  },
  {
    icon: "🚍",
    title: "Group & Corporate Transport",
    description: "Minibus and multi-vehicle coordination for conferences, weddings, and larger travelling parties.",
  },
];

const vehicles = [
  { icon: "🚗", title: "Sedan", capacity: "1–3 passengers", description: "Quick, efficient, and ideal for solo or business travel." },
  { icon: "🚐", title: "Minivan", capacity: "4–7 passengers", description: "Our most popular option for families and small groups." },
  { icon: "🚌", title: "Minibus", capacity: "8–15 passengers", description: "For larger groups, corporate teams, and wedding parties." },
];

const steps = [
  { step: "01", title: "Book Your Route", description: "Tell us your flight details, pickup point, and passenger count." },
  { step: "02", title: "We Track Your Flight", description: "Delays and early landings are handled automatically — no extra charge." },
  { step: "03", title: "Meet Your Driver", description: "A named driver greets you with a sign, helps with luggage, and confirms your destination." },
  { step: "04", title: "Relax", description: "Sit back for a comfortable, air-conditioned ride straight to your door." },
];

export default function ShuttlePage() {
  return (
    <>
      <PageHero
        eyebrow="Airport Shuttle"
        title="Touchdown to Doorstep, Without the Stress"
        description="Private and shared shuttle transfers between Cape Town International Airport and anywhere in the Western Cape you need to be."
      />

      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Routes"
            title="Wherever You're Headed, We Know the Way"
            description="Don't see your exact destination? Every route below can be adjusted — just tell us where you're going."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {routes.map((route, i) => (
              <Reveal key={route.title} delay={(i % 3) * 0.08}>
                <div className="bg-white border border-ocean/10 rounded-2xl p-7 h-full hover:border-sunset hover:shadow-md transition-all duration-300">
                  <div className="text-3xl mb-4">{route.icon}</div>
                  <h3 className="font-heading text-lg font-semibold text-ocean mb-2">{route.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{route.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f0e3cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Choose Your Vehicle" title="Sized Right for Your Group" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {vehicles.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 text-center h-full border border-ocean/10">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-heading text-xl font-semibold text-ocean mb-1">{v.title}</h3>
                  <p className="text-sunset text-sm font-semibold mb-3">{v.capacity}</p>
                  <p className="text-ink/60 text-sm leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How It Works" title="Four Steps to a Stress-Free Arrival" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((item) => (
              <Reveal key={item.step} delay={Number(item.step) * 0.05}>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full bg-ocean text-sunset font-heading font-semibold text-lg flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-heading font-semibold text-ocean text-lg mb-2">{item.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ocean text-sand">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-semibold mb-4">Landing Soon?</h2>
          <p className="text-sand/70 mb-8 leading-relaxed">
            Give us your flight details and we&apos;ll have a driver waiting — no stress, no guesswork.
          </p>
          <Link
            href="/book"
            className="inline-block bg-sunset hover:bg-sunset-light text-sand font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
          >
            Book Your Transfer
          </Link>
        </Reveal>
      </section>
    </>
  );
}
