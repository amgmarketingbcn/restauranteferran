import { Hero, Page, PatternSection } from "@/components/ferran-site";
import { useLanguage } from "@/lib/i18n";
import { cookiesCopy, legalNoticeCopy, privacyCopy } from "@/data/translations-legal";
import street from "@/assets/ferran-street.jpg.asset.json";

export function LegalNoticeView() {
  const { lang } = useLanguage();
  const t = legalNoticeCopy[lang];
  return (
    <Page>
      <Hero title={t.heroTitle} image={street.url} />
      <PatternSection className="px-6 py-16 md:py-24">
        <article className="legal-content mx-auto max-w-3xl">
          <p>{t.intro}</p>
          <h2>{t.ownerHeading}</h2>
          <ul>
            <li><strong>{t.ownerLabel}</strong> HOSTELERIA JIAJING S.L.</li>
            <li><strong>{t.cifLabel}</strong> B63907851</li>
            <li><strong>{t.addressLabel}</strong> Calle Ferran, 24-26, 08002 Barcelona</li>
            <li><strong>{t.phoneLabel}</strong> <a href="tel:+34935005585">+34 935 005 585</a></li>
            <li><strong>{t.emailLabel}</strong> <a href="mailto:info@restauranteferran.com">info@restauranteferran.com</a></li>
          </ul>
          {t.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </article>
      </PatternSection>
    </Page>
  );
}

export function PrivacyPolicyView() {
  const { lang } = useLanguage();
  const t = privacyCopy[lang];
  return (
    <Page>
      <Hero title={t.heroTitle} image={street.url} />
      <PatternSection className="px-6 py-16 md:py-24">
        <article className="legal-content mx-auto max-w-3xl">
          <p>{t.intro}</p>
          <h2>{t.controllerHeading}</h2>
          <ul>
            <li><strong>{t.controllerLabel}</strong> HOSTELERIA JIAJING S.L.</li>
            <li><strong>{t.cifLabel}</strong> B63907851</li>
            <li><strong>{t.addressLabel}</strong> Calle Ferran, 24-26, 08002 Barcelona</li>
            <li><strong>{t.contactLabel}</strong> <a href="mailto:info@restauranteferran.com">info@restauranteferran.com</a> · <a href="tel:+34935005585">+34 935 005 585</a></li>
          </ul>
          {t.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </div>
          ))}
          <h2>{t.rightsHeading}</h2>
          <p>{t.rightsBeforeEmail}<a href="mailto:info@restauranteferran.com">info@restauranteferran.com</a>{t.rightsAfterEmail}</p>
          <h2>{t.securityHeading}</h2>
          <p>{t.securityText}</p>
        </article>
      </PatternSection>
    </Page>
  );
}

export function CookiePolicyView() {
  const { lang } = useLanguage();
  const t = cookiesCopy[lang];
  return (
    <Page>
      <Hero title={t.heroTitle} image={street.url} />
      <PatternSection className="px-6 py-16 md:py-24">
        <article className="legal-content mx-auto max-w-3xl">
          <p>{t.intro}</p>
          <h2>{t.controllerHeading}</h2>
          <p>{t.controllerBefore}<strong>NATURAL TRESURE ADVISERS, S.L.</strong>{t.controllerAfter}</p>
          <h2>{t.whatHeading}</h2>
          <p>{t.whatText}</p>
          <h2>{t.usedHeading}</h2>
          <div className="mt-6 overflow-x-auto">
            <table>
              <thead><tr><th>{t.tableType}</th><th>{t.tablePurpose}</th></tr></thead>
              <tbody>{t.types.map(([type, description]) => <tr key={type}><td><strong>{type}</strong></td><td>{description}</td></tr>)}</tbody>
            </table>
          </div>
          {t.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </article>
      </PatternSection>
    </Page>
  );
}