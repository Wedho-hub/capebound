import { z } from "zod";

export const bookingSchema = z.object({
  kind: z.enum(["shuttle", "tour"]),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("A valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  service: z.string().min(1, "Please select a service"),
  pickup: z.string().min(1, "Pickup location is required"),
  dropoff: z.string().default(""),
  date: z.string().min(1, "Date is required"),
  passengers: z.string().min(1, "Passenger count is required"),
  message: z.string().default(""),
});
