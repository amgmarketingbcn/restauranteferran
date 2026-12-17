import { useState } from "react";
import { Hero, ImageBand, Page, PatternSection } from "@/components/ferran-site";
import { useLanguage } from "@/lib/i18n";
import { menusCopy } from "@/data/translations-menus";
import heroPhoto from "@/assets/DSC07017.jpg.asset.json";
import squidPhoto from "@/assets/DSC07121.jpg.asset.json";
import glassesIcon from "@/assets/WEB_FERRAN-copes_v.png.asset.json";

export function MenusView() {
  const { lang } = useLanguage();
  const t = menusCopy[lang];
  const [active, setActive] = useState(0);
  const menu = t.menus[active] ?? t.menus[0]!;
  return (
    <Page>
      <Hero title={t.heroTitle} image={heroPhoto.url} overlapTitle imgPosition="50% 75%" />
      <PatternSection className="px-6 pb-16 pt-28 text-center md:pt-32">
        <div className="mx-auto max-w-3xl">
          <img src={glassesIcon.url} alt={t.glassesAlt} className="mx-auto mb-7 h-24 w-auto" />
          <p className="leading-relaxed">
            {t.introLines[0]}<br className="hidden md:block" />{" "}
            {t.introLines[1]}<br className="hidden md:block" />{" "}
            {t.introLines[2]}<br className="hidden md:block" />{" "}
            {t.introLines[3]}
          </p>
        </div>
      </PatternSection>
      <section className="bg-primary px-6 py-20 text-primary-foreground">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-5xl">{t.sectionTitle}</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-[290px_1fr]">
            <div className="md:border-r md:border-primary-foreground/60 md:pr-8">
              {t.menus.map((m, i) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className="mb-5 flex w-full cursor-pointer items-baseline gap-2 text-left font-display text-3xl transition-opacity hover:opacity-80"
                >
                  <span className="shrink-0">0{i + 1}</span>
                  <span className={active === i ? "italic" : undefined}>{m.name}</span>
                </button>
              ))}
            </div>
            <div>
              {menu.blocks.map((s) => (
                <div className="mb-9" key={s.t}>
                  {s.t && <h3 className="mb-3 font-sans text-[1.0625rem] font-light uppercase italic tracking-[0.1em]">{s.t}</h3>}
                  {s.d.map((x) => <p className="mb-2 text-sm" key={x}>{x}</p>)}
                </div>
              ))}
              <p className="mt-9 text-base">{menu.price}</p>
              {menu.note && <p className="mt-3 text-sm italic">{menu.note}</p>}
            </div>
          </div>
        </div>
      </section>
      <ImageBand title={t.bandTitle} image={squidPhoto.url} text={t.bandText} imgPosition="50% 60%" />
    </Page>
  );
}
