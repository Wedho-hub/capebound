import Reveal from "./Reveal";

// Placeholder quotes for layout purposes — replace with real, consented traveller testimonials before launch.
const testimonials = [
  {
    quote:
      "Our flight landed late and the driver was still there with a sign and a smile. Made the whole trip feel easy from minute one.",
    name: "Laura D.",
    context: "Airport transfer, Cape Town International",
  },
  {
    quote:
      "We told them we loved wine and wildlife and they built us the perfect two-day route through Stellenbosch and the Peninsula. Best trip planning we've had.",
    name: "Marco & Elena R.",
    context: "Custom Winelands & Peninsula tour",
  },
  {
    quote:
      "Booked a shared shuttle to Hermanus for whale season — comfortable vehicle, friendly driver, and we saw whales within an hour of arriving.",
    name: "Sipho N.",
    context: "Hermanus Whale Coast tour",
  },
];

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.1}>
          <div className="bg-white rounded-2xl p-7 h-full border border-ocean/10 shadow-sm">
            <div className="flex gap-1 text-sunset mb-4" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span key={idx}>★</span>
              ))}
            </div>
            <p className="text-ink/70 text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-5 pt-4 border-t border-ocean/10">
              <p className="text-ocean font-semibold text-sm">{t.name}</p>
              <p className="text-ink/50 text-xs">{t.context}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
