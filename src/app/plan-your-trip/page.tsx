import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import TripPlanner from "@/components/TripPlanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Plan Your Trip | CapeBound",
  description:
    "Tell us how many days you have and what you love, and get an instant suggested Western Cape itinerary — then book it with CapeBound.",
};

export default function PlanYourTripPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Trip"
        title="Tell Us What You Love. We'll Map the Route."
        description="Answer two quick questions and we'll suggest a day-by-day route across the Western Cape — yours to book as-is or tweak with our team."
      />

      <section className="py-20 bg-sand">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <TripPlanner />
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-[#f0e3cb]">
        <Reveal className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-ink/60 leading-relaxed">
            Prefer to talk it through? Our team plans custom routes every week — reach out and tell us what kind
            of trip you're imagining.
          </p>
          <Link
            href="/book"
            className="inline-block mt-6 bg-sunset hover:bg-sunset-light text-sand font-bold px-8 py-3.5 rounded-full transition-colors duration-300"
          >
            Talk to Our Team
          </Link>
        </Reveal>
      </section>
    </>
  );
}
