import type { Lang } from "@/lib/i18n";

export const MAX_GUESTS = 12;
export const reservationSlots = Array.from({ length: 38 }, (_, index) => {
  const minutes = 13 * 60 + index * 15;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});

export const reservationFlowCopy = {
  es: {
    steps: ["Tu mesa", "Horario", "Tus datos", "Revisión"],
    headings: ["Una mesa para ti", "¿A qué hora nos vemos?", "¿A nombre de quién?", "Tu próxima visita"],
    acceptPrivacy: "He leído y acepto la", privacyRequired: "Debes aceptar la política de privacidad para continuar.",
    next: "Continuar", back: "Volver", edit: "Cambiar", less: "Menos personas", more: "Más personas",
    lunch: "Mediodía", dinner: "Tarde y noche", summary: "Tu mesa en Ferran", chooseDate: "Elige una fecha", chooseTime: "Elige una hora",
    allergyToggle: "Hay alergias o intolerancias", noAllergies: "Sin alergias indicadas", pending: "Solicitud sujeta a confirmación del restaurante.",
    sending: "Enviando solicitud…", received: "Solicitud recibida", privacy: "Política de privacidad", progress: "Pasos de tu reserva",
  },
  ca: {
    steps: ["La teva taula", "Horari", "Les teves dades", "Revisió"],
    headings: ["Una taula per a tu", "A quina hora ens veiem?", "A nom de qui?", "La teva pròxima visita"],
    acceptPrivacy: "He llegit i accepto la", privacyRequired: "Has d'acceptar la política de privacitat per continuar.",
    next: "Continuar", back: "Tornar", edit: "Canviar", less: "Menys persones", more: "Més persones",
    lunch: "Migdia", dinner: "Tarda i nit", summary: "La teva taula a Ferran", chooseDate: "Tria una data", chooseTime: "Tria una hora",
    allergyToggle: "Hi ha al·lèrgies o intoleràncies", noAllergies: "Sense al·lèrgies indicades", pending: "Sol·licitud subjecta a confirmació del restaurant.",
    sending: "Enviant sol·licitud…", received: "Sol·licitud rebuda", privacy: "Política de privacitat", progress: "Passos de la reserva",
  },
  en: {
    steps: ["Your table", "Time", "Your details", "Review"],
    headings: ["A table for you", "What time shall we meet?", "Who is joining us?", "Your next visit"],
    acceptPrivacy: "I have read and accept the", privacyRequired: "You must accept the privacy policy to continue.",
    next: "Continue", back: "Back", edit: "Change", less: "Fewer guests", more: "More guests",
    lunch: "Midday", dinner: "Afternoon & evening", summary: "Your table at Ferran", chooseDate: "Choose a date", chooseTime: "Choose a time",
    allergyToggle: "There are allergies or intolerances", noAllergies: "No allergies specified", pending: "Request subject to confirmation by the restaurant.",
    sending: "Sending request…", received: "Request received", privacy: "Privacy policy", progress: "Reservation steps",
  },
  fr: {
    steps: ["Votre table", "Horaire", "Vos coordonnées", "Vérification"],
    headings: ["Une table pour vous", "À quelle heure se voit-on ?", "À quel nom ?", "Votre prochaine visite"],
    acceptPrivacy: "J’ai lu et j’accepte la", privacyRequired: "Vous devez accepter la politique de confidentialité pour continuer.",
    next: "Continuer", back: "Retour", edit: "Modifier", less: "Moins de personnes", more: "Plus de personnes",
    lunch: "Midi", dinner: "Après-midi et soir", summary: "Votre table chez Ferran", chooseDate: "Choisissez une date", chooseTime: "Choisissez une heure",
    allergyToggle: "Il y a des allergies ou intolérances", noAllergies: "Aucune allergie indiquée", pending: "Demande soumise à confirmation du restaurant.",
    sending: "Envoi de la demande…", received: "Demande reçue", privacy: "Politique de confidentialité", progress: "Étapes de réservation",
  },
} satisfies Record<Lang, {
  acceptPrivacy: string; privacyRequired: string;
  steps: string[]; headings: string[]; next: string; back: string; edit: string; less: string; more: string;
  lunch: string; dinner: string; summary: string; chooseDate: string; chooseTime: string;
  allergyToggle: string; noAllergies: string; pending: string; sending: string; received: string; privacy: string; progress: string;
}>;