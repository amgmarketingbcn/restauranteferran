import { cartaUiCopy } from "@/data/carta-i18n";
import { cookiesCopy, legalNoticeCopy, privacyCopy } from "@/data/translations-legal";
import { menusCopy } from "@/data/translations-menus";
import { siteCopy } from "@/data/translations-site";

export type Lang = "es" | "ca" | "en" | "fr";
export type PrefixedLang = "ca" | "en" | "fr";

export type PageKey =
  | ""
  | "restaurante"
  | "galeria"
  | "carta"
  | "menus"
  | "contacto"
  | "aviso-legal"
  | "politica-privacidad"
  | "politica-de-cookies";

export const SITE_ORIGIN = (import.meta.env.PUBLIC_SITE_ORIGIN ?? "https://restauranteferran.com").replace(/\/$/, "");

const ALL_LANGS: readonly Lang[] = ["es", "ca", "en", "fr"];

const OG_LOCALE: Record<Lang, string> = {
  es: "es_ES",
  ca: "ca_ES",
  en: "en_GB",
  fr: "fr_FR",
};

const PAGE_KEYS: ReadonlySet<string> = new Set<PageKey>([
  "",
  "restaurante",
  "galeria",
  "carta",
  "menus",
  "contacto",
  "aviso-legal",
  "politica-privacidad",
  "politica-de-cookies",
]);

export function isPrefixedLang(value: string): value is PrefixedLang {
  return value === "ca" || value === "en" || value === "fr";
}

export function getLangFromPathname(pathname: string): Lang {
  const segment = pathname.split("/").filter(Boolean)[0] ?? "";
  return isPrefixedLang(segment) ? segment : "es";
}

export function getPageKeyFromPathname(pathname: string): PageKey {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const rest = first === "es" || isPrefixedLang(first) ? segments.slice(1) : segments;
  const key = rest.join("/");
  return PAGE_KEYS.has(key) ? (key as PageKey) : "";
}

export function buildLocalizedPath(page: PageKey, lang: Lang): string {
  if (lang === "es") return page ? `/${page}` : "/";
  return page ? `/${lang}/${page}` : `/${lang}`;
}

const DESCRIPTIONS: Record<PageKey, Record<Lang, string>> = {
  "": {
    es: "Cocina mediterránea, paellas y tapas en pleno Barrio Gótico de Barcelona. Reserva tu mesa en Restaurante Ferran.",
    ca: "Cuina mediterrània, paelles i tapes al cor del Barri Gòtic de Barcelona. Reserva la teva taula a Restaurant Ferran.",
    en: "Mediterranean cuisine, paellas and tapas in the heart of Barcelona's Gothic Quarter. Book your table at Restaurante Ferran.",
    fr: "Cuisine méditerranéenne, paellas et tapas au cœur du Quartier Gothique de Barcelone. Réservez votre table au Restaurante Ferran.",
  },
  restaurante: {
    es: "Conoce la cocina mediterránea, el equipo y la historia del Restaurante Ferran en Barcelona.",
    ca: "Coneix la cuina mediterrània, l'equip i la història del Restaurant Ferran a Barcelona.",
    en: "Discover the Mediterranean kitchen, team and story of Restaurante Ferran in Barcelona.",
    fr: "Découvrez la cuisine méditerranéenne, l'équipe et l'histoire du Restaurante Ferran à Barcelone.",
  },
  galeria: {
    es: "Imágenes de los platos, arroces, ambiente y ubicación del Restaurante Ferran en Barcelona.",
    ca: "Imatges dels plats, arrossos, ambient i ubicació del Restaurant Ferran a Barcelona.",
    en: "Photos of the dishes, rice specialties, atmosphere and location of Restaurante Ferran in Barcelona.",
    fr: "Photos des plats, riz, ambiance et emplacement du Restaurante Ferran à Barcelone.",
  },
  carta: {
    es: "Consulta la carta de tapas, arroces, pescados, carnes y vinos de Restaurante Ferran.",
    ca: "Consulta la carta de tapes, arrossos, peixos, carns i vins de Restaurant Ferran.",
    en: "Explore the menu of tapas, paellas, seafood, meats and wines at Restaurante Ferran.",
    fr: "Consultez la carte de tapas, paellas, poissons, viandes et vins du Restaurante Ferran.",
  },
  menus: {
    es: "Menús para grupos y ocasiones especiales en Restaurante Ferran: Grupo A, B, C, Tapas, Salón, Navidad y San Esteban, y Fin de Año.",
    ca: "Menús per a grups i ocasions especials a Restaurant Ferran: Grup A, B, C, Tapes, Saló, Nadal i Sant Esteve, i Cap d'Any.",
    en: "Group menus and special occasions at Restaurante Ferran: Group A, B, C, Tapas, Lounge, Christmas and New Year's Eve.",
    fr: "Menus pour groupes et occasions spéciales au Restaurante Ferran : Groupe A, B, C, Tapas, Salon, Noël et Réveillon.",
  },
  contacto: {
    es: "Contacto, horario, ubicación y política de reservas de Restaurante Ferran en Barcelona.",
    ca: "Contacte, horari, ubicació i política de reserves de Restaurant Ferran a Barcelona.",
    en: "Contact details, opening hours, location and reservation policy of Restaurante Ferran in Barcelona.",
    fr: "Contact, horaires, emplacement et politique de réservation du Restaurante Ferran à Barcelone.",
  },
  "aviso-legal": {
    es: "Información legal y condiciones de uso del sitio web de Restaurante Ferran.",
    ca: "Informació legal i condicions d'ús del lloc web de Restaurant Ferran.",
    en: "Legal notice and terms of use for the Restaurante Ferran website.",
    fr: "Mentions légales et conditions d'utilisation du site web du Restaurante Ferran.",
  },
  "politica-privacidad": {
    es: "Información sobre el tratamiento de datos personales en Restaurante Ferran.",
    ca: "Informació sobre el tractament de dades personals a Restaurant Ferran.",
    en: "Information on personal data processing at Restaurante Ferran.",
    fr: "Informations sur le traitement des données personnelles au Restaurante Ferran.",
  },
  "politica-de-cookies": {
    es: "Información sobre el uso y la gestión de cookies en la web de Restaurante Ferran.",
    ca: "Informació sobre l'ús i la gestió de cookies al web de Restaurant Ferran.",
    en: "Information on cookie usage and management on the Restaurante Ferran website.",
    fr: "Informations sur l'utilisation et la gestion des cookies sur le site du Restaurante Ferran.",
  },
};

function getPageTitle(page: PageKey, lang: Lang): string {
  switch (page) {
    case "":
      return siteCopy[lang].home.pageTitle;
    case "restaurante":
      return siteCopy[lang].restaurant.pageTitle;
    case "galeria":
      return siteCopy[lang].gallery.pageTitle;
    case "carta":
      return cartaUiCopy[lang].pageTitle;
    case "menus":
      return menusCopy[lang].pageTitle;
    case "contacto":
      return siteCopy[lang].contact.pageTitle;
    case "aviso-legal":
      return legalNoticeCopy[lang].pageTitle;
    case "politica-privacidad":
      return privacyCopy[lang].pageTitle;
    case "politica-de-cookies":
      return cookiesCopy[lang].pageTitle;
  }
}

export function buildRouteHead(page: PageKey, lang: Lang) {
  const title = getPageTitle(page, lang);
  const description = DESCRIPTIONS[page][lang];
  const canonical = `${SITE_ORIGIN}${buildLocalizedPath(page, lang)}`;
  const defaultUrl = `${SITE_ORIGIN}${buildLocalizedPath(page, "es")}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:locale", content: OG_LOCALE[lang] },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: canonical },
      ...ALL_LANGS.map((code) => ({
        rel: "alternate",
        hrefLang: code,
        href: `${SITE_ORIGIN}${buildLocalizedPath(page, code)}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: defaultUrl },
    ],
  };
}
