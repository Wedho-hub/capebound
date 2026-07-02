import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { addBooking, getBookings } from "@/lib/bookings";
import { bookingSchema } from "@/lib/validation";
import { ADMIN_COOKIE, getSessionValue } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const message = z.prettifyError(parsed.error);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const booking = await addBooking(parsed.data);
  return NextResponse.json({ booking }, { status: 201 });
}

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE);

  if (!session || session.value !== getSessionValue()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookings = await getBookings();
  return NextResponse.json({ bookings });
}
