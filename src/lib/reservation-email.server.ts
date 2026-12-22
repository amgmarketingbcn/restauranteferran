import nodemailer from "nodemailer";
import type { z } from "zod";
import { reservationSchema } from "@/lib/reservation-schema";

type Reservation = z.infer<typeof reservationSchema>;

const reservationInbox = "laia.dinamic@gmail.com";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

export async function sendReservationNotification(reservation: Reservation) {
  const host = process.env.SMTP_HOST || "mail.restauranteferran.com";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 465);
  const from = process.env.SMTP_FROM || user;

  if (!user || !pass || !from || !Number.isInteger(port)) {
    throw new Error("Reservation email SMTP settings are incomplete");
  }

  const transport = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user, pass },
  });

  const rows = [
    ["Nombre", reservation.name],
    ["Email", reservation.email],
    ["Teléfono", reservation.phone],
    ["Fecha", reservation.visit_date],
    ["Hora", reservation.visit_time],
    ["Personas", String(reservation.guests)],
    ["Alergias o comentarios", reservation.allergies || "Ninguno"],
  ] as const;
  const text = ["Nueva solicitud de reserva en Restaurante Ferran", "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n");
  const htmlRows = rows.map(([label, value]) => `<tr><th align="left" style="padding:8px 12px 8px 0">${escapeHtml(label)}</th><td style="padding:8px 0">${escapeHtml(value)}</td></tr>`).join("");

  try {
    await transport.sendMail({
      from,
      to: reservationInbox,
      replyTo: reservation.email,
      subject: `Nueva reserva web · ${reservation.visit_date} ${reservation.visit_time}`,
      text,
      html: `<h1>Nueva solicitud de reserva</h1><table>${htmlRows}</table>`,
    });
  } finally {
    transport.close();
  }
}
