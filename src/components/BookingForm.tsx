"use client";

import { useState } from "react";
import { motion } from "motion/react";

const shuttleServices = [
  "Airport → City Centre",
  "Airport → Winelands (Stellenbosch / Franschhoek)",
  "Airport → Garden Route",
  "Airport → Hermanus",
  "Departure Transfer (City → Airport)",
  "Custom Route",
];

const tourServices = [
  "Cape Peninsula & Cape Point Day Tour",
  "Cape Winelands Tour",
  "Hermanus Whale Watching Day Trip",
  "Robben Island Ferry Transfer",
  "Garden Route Multi-Day Tour",
  "Custom / Private Tour",
];

type Kind = "shuttle" | "tour";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  pickup: string;
  dropoff: string;
  date: string;
  passengers: string;
  message: string;
}

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  pickup: "",
  dropoff: "",
  date: "",
  passengers: "",
  message: "",
};

export default function BookingForm({ initialKind = "shuttle" }: { initialKind?: Kind }) {
  const [kind, setKind] = useState<Kind>(initialKind);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const services = kind === "shuttle" ? shuttleServices : tourServices;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function switchKind(next: Kind) {
    setKind(next);
    setForm((prev) => ({ ...prev, service: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...form }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setErrorMsg(data?.error || "Something went wrong. Please call us directly.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMsg("We could not reach our server. Please call us directly.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center h-full py-16 text-center"
      >
        <div className="text-6xl mb-4">🚐</div>
        <h3 className="font-heading text-2xl font-semibold text-ocean mb-3">Booking Request Received</h3>
        <p className="text-ink/60 max-w-sm">
          Thank you — we will confirm availability and pricing with you shortly by email or phone.
        </p>
        <button
          onClick={() => {
            setForm(emptyForm);
            setStatus("idle");
          }}
          className="mt-8 border-2 border-ocean text-ocean hover:bg-ocean hover:text-sand font-semibold px-6 py-2.5 rounded-full transition-colors"
        >
          Make Another Booking
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex gap-2 bg-ocean/5 rounded-full p-1.5 w-full sm:w-fit">
        <button
          type="button"
          onClick={() => switchKind("shuttle")}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 flex-1 sm:flex-none ${
            kind === "shuttle" ? "bg-ocean text-sand" : "text-ocean/60 hover:text-ocean"
          }`}
        >
          Airport Shuttle
        </button>
        <button
          type="button"
          onClick={() => switchKind("tour")}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 flex-1 sm:flex-none ${
            kind === "tour" ? "bg-ocean text-sand" : "text-ocean/60 hover:text-ocean"
          }`}
        >
          Touring
        </button>
      </div>

      <h2 className="font-heading text-2xl font-semibold text-ocean">
        {kind === "shuttle" ? "Book Your Airport Transfer" : "Book a Western Cape Tour"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink/70 mb-1.5">
            Full Name <span className="text-sunset">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink/70 mb-1.5">
            Phone Number <span className="text-sunset">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+27 00 000 0000"
            className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink/70 mb-1.5">
          Email Address <span className="text-sunset">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
        />
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-ink/70 mb-1.5">
          {kind === "shuttle" ? "Route" : "Tour Package"} <span className="text-sunset">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
        >
          <option value="">Select an option...</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="pickup" className="block text-sm font-medium text-ink/70 mb-1.5">
            {kind === "shuttle" ? "Pickup Location" : "Starting Point"} <span className="text-sunset">*</span>
          </label>
          <input
            id="pickup"
            name="pickup"
            type="text"
            required
            value={form.pickup}
            onChange={handleChange}
            placeholder={kind === "shuttle" ? "e.g. Cape Town International Airport" : "e.g. Your hotel in the City Bowl"}
            className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
          />
        </div>
        <div>
          <label htmlFor="dropoff" className="block text-sm font-medium text-ink/70 mb-1.5">
            {kind === "shuttle" ? "Drop-off Location" : "Drop-off / End Point"}
          </label>
          <input
            id="dropoff"
            name="dropoff"
            type="text"
            value={form.dropoff}
            onChange={handleChange}
            placeholder={kind === "shuttle" ? "e.g. Stellenbosch" : "Leave blank if same as pickup"}
            className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-ink/70 mb-1.5">
            Date Needed <span className="text-sunset">*</span>
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            value={form.date}
            onChange={handleChange}
            className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
          />
        </div>
        <div>
          <label htmlFor="passengers" className="block text-sm font-medium text-ink/70 mb-1.5">
            Number of Passengers <span className="text-sunset">*</span>
          </label>
          <input
            id="passengers"
            name="passengers"
            type="text"
            required
            value={form.passengers}
            onChange={handleChange}
            placeholder="e.g. 2 adults"
            className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink/70 mb-1.5">
          Anything Else We Should Know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder={
            kind === "shuttle"
              ? "Flight number, luggage details, child seats, etc."
              : "Interests, special occasions, accessibility needs, etc."
          }
          className="w-full border border-ocean/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sunset focus:border-transparent transition resize-none bg-white"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-sunset hover:bg-sunset-light disabled:opacity-60 text-sand font-bold py-4 rounded-full transition-colors text-lg"
      >
        {status === "submitting" ? "Sending..." : "Request This Booking"}
      </button>
      <p className="text-center text-xs text-ink/40">
        This confirms a request — our team will follow up to confirm availability and final pricing.
      </p>
    </form>
  );
}
