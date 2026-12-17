import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Hero, Page, PatternSection } from "@/components/ferran-site";
import { LocalizedLink, useLanguage } from "@/lib/i18n";
import { notFoundCopy } from "@/data/translations-404";
import { siteCopy } from "@/data/translations-site";
import street from "@/assets/ferran-street.jpg.asset.json";

export function NotFoundView() {
  return <NotFoundPage />;
}

function NotFoundPage() {
  const { lang } = useLanguage();
  const t = notFoundCopy[lang];
  const nav = siteCopy[lang].nav;

  useEffect(() => {
    document.title = t.documentTitle;
  }, [t.documentTitle]);

  return (
    <Page>
      <Hero title={t.heroTitle} image={street.url} />
      <PatternSection className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p aria-hidden="true" className="font-display text-[clamp(5rem,16vw,10rem)] leading-[.8] text-primary-soft">
            404
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{t.text}</p>
          <div className="mt-9">
            <Button asChild size="lg" className="rounded-none px-9 text-[11px] uppercase tracking-[0.18em]">
              <LocalizedLink page="">{t.homeButton}</LocalizedLink>
            </Button>
          </div>
          <p className="mt-12 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{t.helpText}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.12em]">
            <LocalizedLink page="carta" className="text-primary-soft underline-offset-4 hover:underline">
              {nav.carta}
            </LocalizedLink>
            <LocalizedLink page="menus" className="text-primary-soft underline-offset-4 hover:underline">
              {nav.menus}
            </LocalizedLink>
            <LocalizedLink page="contacto" className="text-primary-soft underline-offset-4 hover:underline">
              {nav.contact}
            </LocalizedLink>
          </div>
        </div>
      </PatternSection>
    </Page>
  );
}
