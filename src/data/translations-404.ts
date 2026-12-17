import type { Lang } from "@/lib/i18n";

export type NotFoundCopy = {
  documentTitle: string;
  heroTitle: string;
  title: string;
  text: string;
  homeButton: string;
  helpText: string;
};

export const notFoundCopy: Record<Lang, NotFoundCopy> = {
  es: {
    documentTitle: "Página no encontrada (404) — Restaurante Ferran",
    heroTitle: "Página no encontrada",
    title: "Esta página no existe",
    text: "La dirección que has escrito no existe o la página se ha movido. Vuelve al inicio para seguir descubriendo la cocina mediterránea de Ferran en el Barrio Gótico.",
    homeButton: "Volver a la home",
    helpText: "O, si lo prefieres, echa un vistazo a:",
  },
  ca: {
    documentTitle: "Pàgina no trobada (404) — Restaurant Ferran",
    heroTitle: "Pàgina no trobada",
    title: "Aquesta pàgina no existeix",
    text: "L'adreça que has escrit no existeix o la pàgina s'ha mogut. Torna a l'inici per seguir descobrint la cuina mediterrània de Ferran al Barri Gòtic.",
    homeButton: "Tornar a l'inici",
    helpText: "O, si ho prefereixes, fes una ullada a:",
  },
  en: {
    documentTitle: "Page not found (404) — Restaurante Ferran",
    heroTitle: "Page not found",
    title: "This page doesn't exist",
    text: "The address you typed doesn't exist or the page has moved. Head back to the start to keep exploring Ferran's Mediterranean cooking in the Gothic Quarter.",
    homeButton: "Back to home",
    helpText: "Or, if you prefer, take a look at:",
  },
  fr: {
    documentTitle: "Page introuvable (404) — Restaurante Ferran",
    heroTitle: "Page introuvable",
    title: "Cette page n'existe pas",
    text: "L'adresse que vous avez saisie n'existe pas ou la page a été déplacée. Retournez à l'accueil pour poursuivre la découverte de la cuisine méditerranéenne de Ferran dans le Quartier Gothique.",
    homeButton: "Retour à l'accueil",
    helpText: "Ou, si vous préférez, consultez :",
  },
};
