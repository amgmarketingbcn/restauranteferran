import { Hero, Page, PatternSection } from "@/components/ferran-site";
import { useLanguage } from "@/lib/i18n";
import { siteCopy } from "@/data/translations-site";
import street from "@/assets/ferran-street.jpg.asset.json";
import map from "@/assets/ferran-map.jpg.asset.json";

export function ContactView() {
  const { lang } = useLanguage();
  const t = siteCopy[lang].contact;
  return (
    <Page>
      <Hero title={t.heroTitle} image={street.url} overlapTitle />
      <PatternSection className="px-6 pb-16 pt-28 md:pt-32">
        <div className="mx-auto grid max-w-3xl gap-12 text-center md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl">{t.findUs}</h2>
            <p className="mt-6"><a href="tel:+34935005585">(+34) 935 005 585</a><br /><a href="mailto:info@restauranteferran.com">info@restauranteferran.com</a></p>
            <p className="mt-4">C/ Ferran, 24-26<br />08002 Barcelona</p>
          </div>
          <div>
            <h2 className="font-display text-4xl">{t.hours}</h2>
            <p className="mt-6">{t.everyDay}<br />10:00 – 24:00</p>
            <p className="mt-4">{t.dec24}<br />9:00 – 18:00</p>
          </div>
        </div>
      </PatternSection>
      <a href="https://maps.google.com/?q=Carrer+de+Ferran+24+Barcelona" target="_blank" rel="noreferrer" aria-label={t.mapAria}>
        <img src={map.url} alt={t.mapAlt} className="h-[420px] w-full object-cover" />
      </a>
      <section className="bg-espresso px-6 py-16 text-center text-primary-foreground md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-4xl md:text-5xl">{t.policyTitle}</h2>
          <p className="mx-auto mt-7 max-w-3xl text-sm leading-snug md:text-base">
            {t.policyIntro1}<br className="hidden md:block" />{" "}{t.policyIntro2}
          </p>
          <div className="mt-6 space-y-5 text-sm leading-snug md:text-base">
            <p>*<strong>{t.policyPoint1}</strong></p>
            <p>*{t.policyPoint2Prefix}<strong>{t.policyPoint2Bold}</strong>{t.policyPoint2Suffix}</p>
            <p>*{t.policyPoint3Prefix}<strong>{t.policyPoint3Bold1}<br className="hidden md:block" />{" "}{t.policyPoint3Bold2}</strong></p>
            <p>*{t.policyPoint4}</p>
          </div>
        </div>
      </section>
    </Page>
  );
}