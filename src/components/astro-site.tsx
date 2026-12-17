import type { ComponentType } from "react";
import { HomeView } from "@/components/views/home-view";
import { RestaurantView } from "@/components/views/restaurante-view";
import { GalleryView } from "@/components/views/galeria-view";
import { CartaView } from "@/components/views/carta-view";
import { MenusView } from "@/components/views/menus-view";
import { ContactView } from "@/components/views/contacto-view";
import {
  LegalNoticeView,
  PrivacyPolicyView,
  CookiePolicyView,
} from "@/components/views/legal-views";
import { NotFoundView } from "@/components/views/not-found-view";
import { LanguageProvider, type Lang, type PageKey } from "@/lib/i18n";

const pages: Record<PageKey, ComponentType> = {
  "": HomeView,
  restaurante: RestaurantView,
  galeria: GalleryView,
  carta: CartaView,
  menus: MenusView,
  contacto: ContactView,
  "aviso-legal": LegalNoticeView,
  "politica-privacidad": PrivacyPolicyView,
  "politica-de-cookies": CookiePolicyView,
};

export function AstroSite({
  lang,
  page,
  notFound = false,
}: {
  lang: Lang;
  page: PageKey;
  notFound?: boolean;
}) {
  const View = notFound ? NotFoundView : pages[page];

  return (
    <LanguageProvider lang={lang} page={page}>
      <View />
    </LanguageProvider>
  );
}
