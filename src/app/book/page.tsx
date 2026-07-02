import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Book Now | CapeBound Shuttle & Tours",
  description:
    "Request your airport shuttle transfer or Western Cape tour booking. Tell us your dates and plans — we'll confirm availability and pricing.",
};

const contactInfo = [
  { icon: "📞", label: "Call Us", value: "+27 (0) 00 000 0000", href: "tel:+27000000000" },
  { icon: "💬", label: "WhatsApp", value: "+27 (0) 00 000 0000", href: "https://wa.me/27000000000" },
  { icon: "📧", label: "Email", value: "bookings@capebound.co.za", href: "mailto:bookings@capebound.co.za" },
  { icon: "📍", label: "Based In", value: "Cape Town, Western Cape", href: null },
];

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initialKind = params.type === "tour" ? "tour" : "shuttle";

  return (
    <>
      <PageHero
        eyebrow="Book Now"
        title="Let's Get You Moving"
        description="Whether it's a single airport transfer or a multi-day touring itinerary, tell us the details and we'll take it from there."
      />

      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <Reveal className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-ocean">Reach Us Directly</h2>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-ocean/5 flex items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-ink/40 font-semibold uppercase tracking-widest">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-ocean font-medium hover:text-sunset transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-ocean font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-ocean rounded-2xl p-6 text-sand mt-6">
                <p className="font-semibold mb-1.5">🧭 Good to Know</p>
                <p className="text-sand/70 text-sm leading-relaxed">
                  Submitting this form sends a booking request, not a confirmed reservation. We'll follow up by
                  email or phone to confirm availability and final pricing.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-ocean/10 p-8 md:p-10">
              <BookingForm initialKind={initialKind} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
