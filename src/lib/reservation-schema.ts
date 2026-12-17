import { z } from "zod";
import { MAX_GUESTS } from "@/data/reservation-flow";

export const reservationSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(3).max(20),
  visit_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  visit_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  guests: z.coerce.number().int().min(1).max(MAX_GUESTS),
  allergies: z.string().trim().max(1000).optional(),
  privacy_accepted: z.literal(true),
});