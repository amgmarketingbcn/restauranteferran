import type { APIRoute } from "astro";
import { reservationSlots } from "@/data/reservation-flow";
import { getDatabase } from "@/lib/db.server";
import { reservationRequests } from "../../../drizzle/schema";
import { reservationSchema } from "@/lib/reservation-schema";
import { sendReservationNotification } from "@/lib/reservation-email.server";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const parsed = reservationSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const value = parsed.data;
  if (!reservationSlots.includes(value.visit_time)) {
    return Response.json({ ok: false, reason: "time" }, { status: 400 });
  }

  try {
    const database = getDatabase();
    await database.insert(reservationRequests).values({
      name: value.name,
      email: value.email,
      phone: value.phone,
      visitDate: value.visit_date,
      visitTime: value.visit_time,
      guests: value.guests,
      allergies: value.allergies || null,
    });
    try {
      await sendReservationNotification(value);
    } catch (error) {
      console.error("[reservations] notification email failed", error instanceof Error ? error.message : "unknown error");
      return Response.json({ ok: false, reason: "notification" }, { status: 503 });
    }
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[reservations] database insert failed");
    return Response.json({ ok: false, reason: "database" }, { status: 503 });
  }
};

export const ALL: APIRoute = async () =>
  Response.json({ ok: false, reason: "method" }, { status: 405, headers: { Allow: "POST" } });
