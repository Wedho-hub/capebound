"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Booking, BookingStatus } from "@/lib/bookings";

const statusStyles: Record<BookingStatus, string> = {
  new: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  completed: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

type Filter = "all" | "shuttle" | "tour" | BookingStatus;

export default function AdminDashboard({ initialBookings }: { initialBookings: Booking[] }) {
  const router = useRouter();
  const [bookings, setBookings] = useState(initialBookings);
  const [filter, setFilter] = useState<Filter>("all");
  const [loggingOut, setLoggingOut] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "all") return bookings;
    if (filter === "shuttle" || filter === "tour") return bookings.filter((b) => b.kind === filter);
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  async function updateStatus(id: string, status: BookingStatus) {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const { booking } = await res.json();
      setBookings((prev) => prev.map((b) => (b.id === id ? booking : b)));
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "shuttle", label: "Shuttle" },
    { key: "tour", label: "Tour" },
    { key: "new", label: "New" },
    { key: "confirmed", label: "Confirmed" },
    { key: "completed", label: "Completed" },
    { key: "cancelled", label: "Cancelled" },
  ];

  return (
    <div className="min-h-screen bg-sand pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading text-3xl font-semibold text-ocean">Bookings</h1>
            <p className="text-ink/50 text-sm mt-1">{bookings.length} total requests</p>
          </div>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="self-start sm:self-auto border-2 border-ocean text-ocean hover:bg-ocean hover:text-sand font-semibold px-5 py-2.5 rounded-full transition-colors text-sm"
          >
            {loggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === f.key ? "bg-ocean text-sand" : "bg-white text-ink/60 border border-ocean/10 hover:border-sunset"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-ink/50 text-center py-16">No bookings match this filter yet.</p>
        ) : (
          <div className="space-y-4">
            {filtered.map((booking) => (
              <div key={booking.id} className="bg-white border border-ocean/10 rounded-2xl p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-heading text-lg font-semibold text-ocean">{booking.name}</h3>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${
                          booking.kind === "shuttle"
                            ? "bg-ocean/5 text-ocean border border-ocean/10"
                            : "bg-sunset/10 text-sunset border border-sunset/20"
                        }`}
                      >
                        {booking.kind}
                      </span>
                    </div>
                    <p className="text-sm text-ink/60">
                      {booking.service} · {booking.date} · {booking.passengers} pax
                    </p>
                  </div>
                  <span className={`text-xs font-semibold uppercase px-3 py-1 rounded-full border ${statusStyles[booking.status]}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="text-sm text-ink/70 mt-4 leading-relaxed space-y-1">
                  <p>
                    <span className="text-ink/40">Pickup:</span> {booking.pickup}
                    {booking.dropoff && (
                      <>
                        {" "}
                        <span className="text-ink/40">→ Drop-off:</span> {booking.dropoff}
                      </>
                    )}
                  </p>
                  {booking.message && <p>{booking.message}</p>}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-ocean/8">
                  <div className="flex flex-wrap gap-4 text-sm text-ink/50">
                    <a href={`tel:${booking.phone}`} className="hover:text-sunset transition-colors">
                      📞 {booking.phone}
                    </a>
                    <a href={`mailto:${booking.email}`} className="hover:text-sunset transition-colors">
                      📧 {booking.email}
                    </a>
                    <span>{new Date(booking.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2">
                    {(["new", "confirmed", "completed", "cancelled"] as BookingStatus[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(booking.id, s)}
                        disabled={booking.status === s}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                          booking.status === s
                            ? "opacity-40 cursor-not-allowed border-ocean/10"
                            : "border-ocean/15 hover:border-sunset hover:text-sunset"
                        }`}
                      >
                        Mark {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
