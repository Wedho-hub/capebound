"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Interest = "adventure" | "wine" | "wildlife" | "beaches" | "culture";

interface Stop {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: Interest[];
  priority: number;
}

const interestOptions: { id: Interest; label: string }[] = [
  { id: "adventure", label: "Adventure & Nature" },
  { id: "wine", label: "Wine & Food" },
  { id: "wildlife", label: "Wildlife" },
  { id: "beaches", label: "Beaches & Relaxation" },
  { id: "culture", label: "History & Culture" },
];

const durationOptions = [
  { days: 1, label: "1 Day" },
  { days: 2, label: "2 Days" },
  { days: 3, label: "3 Days" },
  { days: 5, label: "5+ Days" },
];

const stopPool: Stop[] = [
  { id: "table-mountain", icon: "⛰️", title: "Table Mountain Cable Car & City Bowl", description: "Panoramic views, then lunch and shopping in the City Bowl.", tags: ["adventure", "culture"], priority: 1 },
  { id: "cape-point", icon: "🐧", title: "Cape Peninsula & Cape Point", description: "Chapman's Peak, Cape Point Nature Reserve, and penguins at Boulders Beach.", tags: ["adventure", "wildlife"], priority: 2 },
  { id: "winelands", icon: "🍷", title: "Stellenbosch & Franschhoek Winelands", description: "Tastings at hand-picked estates with a relaxed vineyard lunch.", tags: ["wine"], priority: 3 },
  { id: "hermanus", icon: "🐋", title: "Hermanus Whale Watching", description: "Land-based whale watching along the cliff path (seasonal, Jun–Nov).", tags: ["wildlife"], priority: 4 },
  { id: "robben-island", icon: "🏛️", title: "Robben Island & Bo-Kaap", description: "A profound history tour paired with the colourful Bo-Kaap quarter.", tags: ["culture"], priority: 5 },
  { id: "beach-day", icon: "🏖️", title: "Camps Bay & Clifton Beach Day", description: "Slow morning on the sand, sundowners at a beachfront bar.", tags: ["beaches"], priority: 6 },
  { id: "garden-route", icon: "🌿", title: "Garden Route Coastal Drive", description: "Forest canopy tours and lagoon views toward Knysna.", tags: ["adventure", "beaches"], priority: 7 },
  { id: "markets", icon: "🥘", title: "City Bowl Food Markets & Bo-Kaap Cooking", description: "Local flavours, spice routes, and a hands-on cooking experience.", tags: ["wine", "culture"], priority: 8 },
  { id: "free-day", icon: "🧭", title: "Flexible Day — Your Choice", description: "An open day to revisit a favourite spot, shop, or simply rest before the next leg.", tags: [], priority: 99 },
];

export default function TripPlanner() {
  const [days, setDays] = useState<number | null>(null);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [itinerary, setItinerary] = useState<Stop[] | null>(null);

  function toggleInterest(id: Interest) {
    setInterests((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  function generateItinerary() {
    if (!days) return;

    const matching = stopPool
      .filter((s) => interests.length === 0 || s.tags.some((t) => interests.includes(t)))
      .sort((a, b) => a.priority - b.priority);

    const fallback = stopPool.filter((s) => !matching.includes(s)).sort((a, b) => a.priority - b.priority);

    const plan: Stop[] = [];
    const pool = [...matching, ...fallback];
    for (let i = 0; i < days && i < 7; i++) {
      plan.push(pool[i] ?? stopPool[stopPool.length - 1]);
    }
    setItinerary(plan);
  }

  return (
    <div className="bg-white border border-ocean/10 rounded-3xl p-8 md:p-10 shadow-sm">
      <div className="mb-8">
        <p className="text-sunset font-semibold text-xs uppercase tracking-[0.3em] mb-3">Step 1</p>
        <h3 className="font-heading text-xl font-semibold text-ocean mb-4">How many days do you have?</h3>
        <div className="flex flex-wrap gap-3">
          {durationOptions.map((d) => (
            <button
              key={d.days}
              onClick={() => setDays(d.days)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-colors duration-300 ${
                days === d.days ? "bg-ocean text-sand border-ocean" : "border-ocean/15 text-ocean/70 hover:border-sunset"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <p className="text-sunset font-semibold text-xs uppercase tracking-[0.3em] mb-3">Step 2</p>
        <h3 className="font-heading text-xl font-semibold text-ocean mb-4">What do you love? (pick any)</h3>
        <div className="flex flex-wrap gap-3">
          {interestOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => toggleInterest(opt.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-colors duration-300 ${
                interests.includes(opt.id)
                  ? "bg-sunset text-sand border-sunset"
                  : "border-ocean/15 text-ocean/70 hover:border-sunset"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={generateItinerary}
        disabled={!days}
        className="w-full bg-ocean hover:bg-ocean-light disabled:opacity-40 disabled:cursor-not-allowed text-sand font-bold py-4 rounded-full transition-colors text-lg"
      >
        Build My Itinerary
      </button>

      <AnimatePresence>
        {itinerary && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-10 pt-8 border-t border-ocean/10">
              <h3 className="font-heading text-xl font-semibold text-ocean mb-6">Your Suggested Route</h3>
              <div className="space-y-4">
                {itinerary.map((stop, i) => (
                  <motion.div
                    key={`${stop.id}-${i}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 bg-sand rounded-2xl p-5"
                  >
                    <div className="w-11 h-11 rounded-full bg-ocean text-sand flex items-center justify-center font-heading font-semibold flex-shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-sunset font-semibold mb-1">Day {i + 1}</p>
                      <h4 className="font-heading font-semibold text-ocean">
                        {stop.icon} {stop.title}
                      </h4>
                      <p className="text-ink/60 text-sm mt-1 leading-relaxed">{stop.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="text-ink/50 text-sm mt-6">
                This is a starting point — book it as-is or tell us what to change when you submit your booking
                request.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
