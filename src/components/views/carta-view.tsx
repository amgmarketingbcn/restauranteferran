import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Hero, ImageBand, Page } from "@/components/ferran-site";
import { foodCategories, drinkCategories, type CartaCategory } from "@/data/carta";
import { cartaUiCopy, categoryLabels, itemTranslations } from "@/data/carta-i18n";
import { useLanguage, type Lang } from "@/lib/i18n";
import heroPhoto from "@/assets/DSC07011.jpg.asset.json";
import musselsPhoto from "@/assets/DSC06879.jpg.asset.json";

function getItemLabel(name: string, translation: string | undefined, lang: Lang) {
  if (lang === "es") return { primary: name, secondary: translation };
  if (lang === "en") return { primary: translation ?? itemTranslations[name]?.en ?? name, secondary: undefined };
  if (lang === "ca") return { primary: itemTranslations[name]?.ca ?? name, secondary: undefined };
  return { primary: itemTranslations[name]?.fr ?? name, secondary: undefined };
}

function List({ title, id, categories }: { title: string; id: string; categories: CartaCategory[] }) {
  const { lang } = useLanguage();
  const ui = cartaUiCopy[lang];
  const [active, setActive] = useState(0);
  const category = categories[active] ?? categories[0];
  if (!category) return null;
  const activeMeta = categoryLabels[category.id]?.[lang];
  const activeName = activeMeta?.name ?? category.name;
  const activeNote = activeMeta?.note ?? category.note;

  return (
    <section aria-labelledby={`${id}-title`} className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 id={`${id}-title`} className="font-display text-5xl">{title}</h2>
        <div className="mt-10 grid items-start gap-10 md:grid-cols-[260px_1fr]">
          <nav aria-label={`${ui.categoriesAriaPrefix} ${title.toLowerCase()}`} className="border-b border-border pb-7 md:border-b-0 md:border-r md:pr-10">
            {categories.map((c, i) => {
              const catName = categoryLabels[c.id]?.[lang]?.name ?? c.name;
              return (
                <Button
                  key={c.id}
                  type="button"
                  variant="ghost"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  aria-controls={`${id}-content`}
                  className="mb-4 flex h-auto w-full items-baseline justify-start gap-2 whitespace-normal rounded-none p-0 text-left font-display text-2xl font-normal text-foreground hover:bg-transparent hover:text-foreground hover:opacity-80"
                >
                  <span className="shrink-0 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className={active === i ? "italic" : undefined}>{catName}</span>
                </Button>
              );
            })}
          </nav>
          <div id={`${id}-content`} role="region" aria-label={activeName} aria-live="polite" aria-atomic="true" className="min-w-0">
            <h3 className="mb-5 font-sans text-[17px] font-light uppercase italic">{activeName}</h3>
            {category.items.map((item) => {
              const { primary, secondary } = getItemLabel(item.name, item.translation, lang);
              return (
                <div key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border/30 py-3 text-sm">
                  <div className="min-w-0">
                    <p>{primary}</p>
                    {secondary && <p lang="en" className="mt-1 text-xs italic text-muted-foreground">{secondary}</p>}
                  </div>
                  <div className="text-right tabular-nums">
                    {item.price && <p className="whitespace-nowrap">{item.price} €</p>}
                    {item.glass && <p className="mt-1 whitespace-nowrap text-xs text-muted-foreground">{ui.glassPrefix} {item.glass} €</p>}
                  </div>
                </div>
              );
            })}
            {activeNote && <p className="mt-5 text-xs leading-relaxed italic text-muted-foreground">{activeNote}</p>}
            <p className="mt-6 text-xs text-muted-foreground">{ui.vatNote}</p>
            {id === "comida" && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{ui.allergyNote}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CartaView() {
  const { lang } = useLanguage();
  const ui = cartaUiCopy[lang];
  return (
    <Page>
      <Hero title={ui.heroTitle} image={heroPhoto.url} overlapTitle />
      <List title={ui.foodTitle} id="comida" categories={foodCategories} />
      <ImageBand title={ui.bandTitle} image={musselsPhoto.url} text={ui.bandText} />
      <List title={ui.drinksTitle} id="bebidas" categories={drinkCategories} />
    </Page>
  );
}
