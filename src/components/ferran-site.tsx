import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { LANGUAGES, LocalizedLink, useLanguage, type PageKey } from "@/lib/i18n";
import { ReservationWidget } from "@/components/reservation-widget";
import { siteCopy } from "@/data/translations-site";
import logoAsset from "@/assets/ferran-logo.png.asset.json";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { lang, page } = useLanguage();
  const t = siteCopy[lang].nav;
  const nav: readonly (readonly [string, PageKey])[] = [
    [t.home, ""],
    [t.restaurant, "restaurante"],
    [t.gallery, "galeria"],
    [t.carta, "carta"],
    [t.menus, "menus"],
    [t.contact, "contacto"],
  ];
  return (
    <header className="font-nav absolute inset-x-0 top-0 z-40 text-primary-foreground">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <LocalizedLink page="" className="block md:hidden" aria-label={t.goHome}>
          <img src={logoAsset.url} alt="Ferran" className="h-8 w-auto" />
        </LocalizedLink>
        <nav aria-label={t.langLabel} className="hidden items-center gap-2 text-[11px] md:flex">
          {LANGUAGES.map((l) => (
            <LocalizedLink
              key={l.code}
              page={page}
              lang={l.code}
              aria-current={lang === l.code ? "true" : undefined}
              aria-label={l.name}
              hrefLang={l.code}
              className={`cursor-pointer uppercase transition-opacity hover:opacity-75 ${lang === l.code ? "underline underline-offset-4" : "opacity-65"}`}
            >
              {l.label}
            </LocalizedLink>
          ))}
        </nav>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 whitespace-nowrap md:flex lg:gap-7 xl:gap-9" aria-label={t.mainNavLabel}>
          {nav.map(([label, target]) => <LocalizedLink key={target || "home"} page={target} activeOptions={{ exact: target === "" }} className="text-[12px] font-medium uppercase transition-opacity hover:opacity-65 lg:text-[13px]" activeProps={{ className: "underline underline-offset-8" }}>{label}</LocalizedLink>)}
        </nav>
        <Button size="sm" onClick={() => document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth" })} className="ml-auto hidden rounded-none px-4 text-[11px] md:inline-flex lg:px-6">{t.reserve}</Button>
        <Button size="icon" variant="ghost" className="md:hidden" aria-label={t.openMenu} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav className="mx-4 flex flex-col border border-primary-foreground/20 bg-background/95 p-5 text-foreground shadow-xl backdrop-blur md:hidden">
        <div role="group" aria-label={t.langLabel} className="mb-3 flex items-center gap-3 border-b border-border pb-3 text-xs">
          {LANGUAGES.map((l) => (
            <LocalizedLink
              key={l.code}
              page={page}
              lang={l.code}
              onClick={() => setOpen(false)}
              aria-current={lang === l.code ? "true" : undefined}
              aria-label={l.name}
              hrefLang={l.code}
              className={`cursor-pointer uppercase ${lang === l.code ? "font-semibold text-foreground underline underline-offset-4" : "opacity-65"}`}
            >
              {l.label}
            </LocalizedLink>
          ))}
        </div>
        {nav.map(([label, target]) => <LocalizedLink key={target || "home"} page={target} onClick={() => setOpen(false)} className="border-b border-border py-3 text-xs font-semibold">{label}</LocalizedLink>)}
        <Button className="mt-4 rounded-none" onClick={() => { setOpen(false); setTimeout(() => document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth" }), 100); }}>{t.reserve}</Button>
      </nav>}
    </header>
  );
}

export function Hero({ title, image, home = false, overlapTitle = false, imgPosition = "center" }: { title: string; image: string; home?: boolean; overlapTitle?: boolean; imgPosition?: string }) {
  const { lang } = useLanguage();
  const heroCopy = siteCopy[lang].hero;
  const titleSize = title.length > 18 ? "text-[clamp(2.7rem,8vw,7rem)]" : "text-[clamp(4rem,10vw,8.5rem)]";
  return <section className={`relative flex items-end justify-center ${(home || overlapTitle) ? "overflow-visible" : "overflow-hidden"} ${home ? "min-h-[84svh] md:min-h-[92svh]" : "min-h-[54svh]"}`}>
    <img src={image} alt={heroCopy.alt} style={{ objectPosition: imgPosition }} className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-overlay" />
    <SiteHeader />
    <div className={`relative z-10 flex w-full justify-center px-5 text-center text-primary-foreground ${home ? "translate-y-[12%] pb-0 md:translate-y-[14%]" : overlapTitle ? "translate-y-[22%] pb-0" : "pb-5 md:pb-0"}`}>
      {home ? <h1 className="sr-only">{heroCopy.restaurantWord} Ferran</h1> : <h1 className={`font-display leading-[.86] ${titleSize}`}>{title}</h1>}
      {home && <div className="flex flex-col items-center">
        <p className="mb-0 mr-[5%] self-end font-sans text-[clamp(1.25rem,3vw,2.35rem)] font-light leading-none md:mr-[9%]">{heroCopy.restaurantWord}</p>
        <img src={logoAsset.url} alt="Ferran" className="w-[min(88vw,680px)] drop-shadow-lg" />
      </div>}
    </div>
  </section>;
}

export function PatternSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`pattern-bg bg-background text-foreground ${className}`}>{children}</section>;
}

export function ImageBand({ image, title, text, imgPosition = "center", children }: { image: string; title: string; text?: string; imgPosition?: string; children?: ReactNode }) {
  const { lang } = useLanguage();
  return <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden text-center text-primary-foreground">
    <img src={image} alt={siteCopy[lang].hero.bandAlt} style={{ objectPosition: imgPosition }} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
    <div className="absolute inset-0 bg-overlay" />
    <div className="relative z-10 px-6"><h2 className="font-display text-4xl md:text-5xl">{title}</h2>{text && <p className="mt-3 text-sm">{text}</p>}{children}</div>
  </section>;
}

export function Reservation() {
  return <PatternSection className="px-4 py-12 md:py-16"><ReservationWidget /></PatternSection>;
}

export function Footer() {
  const { lang } = useLanguage();
  const t = siteCopy[lang].footer;
  const goHome = siteCopy[lang].nav.goHome;
  return <footer className="bg-primary px-6 py-14 text-primary-foreground"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
    <LocalizedLink page="" aria-label={goHome} className="block w-fit"><img src={logoAsset.url} alt="Restaurante Ferran" className="h-auto w-44" /></LocalizedLink>
    <div><h2 className="footer-title">{t.contact}</h2><a href="tel:+34935005585">(+34) 935 005 585</a><br/><a href="mailto:info@restauranteferran.com">info@restauranteferran.com</a><p className="mt-2">{t.addressLine1}<br/>08002 Barcelona</p></div>
    <div><h2 className="footer-title">{t.hours}</h2><p>{t.hoursText}</p></div>
    <div><h2 className="footer-title">{t.follow}</h2><a href="https://www.facebook.com/restauranteferran.barcelona/" target="_blank" rel="noreferrer">FB</a><br/><a href="https://www.instagram.com/restauranteferran/" target="_blank" rel="noreferrer">IG</a></div>
  </div><div className="mx-auto mt-14 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-primary-foreground/20 pt-5 text-[10px]"><a href="https://dinamicagency.com/" target="_blank" rel="noreferrer">© 2026 Dinamic Agency</a><LocalizedLink page="aviso-legal">{t.legalNotice}</LocalizedLink><LocalizedLink page="politica-privacidad">{t.privacyPolicy}</LocalizedLink><LocalizedLink page="politica-de-cookies">{t.cookiePolicy}</LocalizedLink></div></footer>;
}

export function Page({ children }: { children: ReactNode }) { return <main>{children}<Reservation/><Footer/></main>; }
