import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_GUESTS, reservationSlots } from "./reservation-flow";

test("reservations start at 13:00 and end at 22:15", () => {
  assert.equal(reservationSlots[0], "13:00");
  assert.equal(reservationSlots.at(-1), "22:15");
});

test("every reservation slot is 15 minutes after the previous slot", () => {
  const minutes = reservationSlots.map((slot) => {
    const [hours = 0, minute = 0] = slot.split(":").map(Number);
    return hours * 60 + minute;
  });
  assert.equal(minutes.length, 38);
  assert.equal(minutes.slice(1).every((minute, index) => minute - (minutes[index] ?? 0) === 15), true);
});

test("reservations allow at most 12 guests", () => {
  assert.equal(MAX_GUESTS, 12);
});