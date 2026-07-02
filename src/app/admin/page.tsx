import { getBookings } from "@/lib/bookings";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const bookings = await getBookings();
  return <AdminDashboard initialBookings={bookings} />;
}
