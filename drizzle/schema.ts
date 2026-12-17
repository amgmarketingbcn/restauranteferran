import { sql } from "drizzle-orm";
import { check, date, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const reservationRequests = pgTable("reservation_requests", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  visitDate: date("visit_date", { mode: "string" }).notNull(),
  visitTime: text("visit_time").notNull(),
  guests: integer("guests").notNull(),
  allergies: text("allergies"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (table) => [
  check("reservation_requests_guests_check", sql`${table.guests} between 1 and 12`),
  check("reservation_requests_visit_time_check", sql`${table.visitTime} ~ '^([01]\\d|2[0-3]):[0-5]\\d$'`),
]);
