import { test } from "node:test";
import assert from "node:assert/strict";
import { reservationSchema } from "./reservation-schema";

const request = { name: "Prueba", email: "test@example.com", phone: "600000000", visit_date: "2026-12-01", visit_time: "13:00", guests: 2 };
test("reservation validation accepts 12 guests but rejects 13", () => {
  assert.equal(reservationSchema.safeParse({ ...request, guests: 12, privacy_accepted: true }).success, true);
  assert.equal(reservationSchema.safeParse({ ...request, guests: 13, privacy_accepted: true }).success, false);
});
test("privacy acceptance is mandatory for every reservation", () => {
  assert.equal(reservationSchema.safeParse(request).success, false);
  assert.equal(reservationSchema.safeParse({ ...request, privacy_accepted: false }).success, false);
  assert.equal(reservationSchema.safeParse({ ...request, privacy_accepted: "true" }).success, false);
  assert.equal(reservationSchema.safeParse({ ...request, privacy_accepted: true }).success, true);
});