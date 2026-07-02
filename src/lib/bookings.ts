import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "bookings.json");

export type BookingKind = "shuttle" | "tour";
export type BookingStatus = "new" | "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: string;
  createdAt: string;
  kind: BookingKind;
  name: string;
  email: string;
  phone: string;
  service: string;
  pickup: string;
  dropoff: string;
  date: string;
  passengers: string;
  message: string;
  status: BookingStatus;
}

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

export async function getBookings(): Promise<Booking[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw) as Booking[];
  } catch {
    return [];
  }
}

export async function addBooking(
  data: Omit<Booking, "id" | "createdAt" | "status">
): Promise<Booking> {
  const bookings = await getBookings();
  const booking: Booking = {
    ...data,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };
  bookings.unshift(booking);
  await fs.writeFile(DATA_FILE, JSON.stringify(bookings, null, 2), "utf-8");
  return booking;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<Booking | null> {
  const bookings = await getBookings();
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  bookings[idx].status = status;
  await fs.writeFile(DATA_FILE, JSON.stringify(bookings, null, 2), "utf-8");
  return bookings[idx];
}
