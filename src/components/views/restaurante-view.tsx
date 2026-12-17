import { Hero, Page, PatternSection } from "@/components/ferran-site";
import { useLanguage } from "@/lib/i18n";
import { siteCopy } from "@/data/translations-site";
import interior from "@/assets/ferran-interior.jpg.asset.json";
import chef from "@/assets/WEB_FERRAN-xef-crop.png.asset.json";
import prawns from "@/assets/WEB_FERRAN-gambes_bl.png.asset.json";
import paella from "@/assets/WEB_FERRAN-paella.png.asset.json";
import glasses from "@/assets/WEB_FERRAN-copes_bl.png.asset.json";
import awardBest from "@/assets/award-best.jpg.asset.json";
import awardRecommended from "@/assets/award-recommended.jpg.asset.json";

export function RestaurantView() {
  const { lang } = useLanguage();
  const t = siteCopy[lang].restaurant;
  const homeT = siteCopy[lang].home;
  const pillars = [
    [prawns.url, t.pillars[0]],
    [paella.url, t.pillars[1]],
    [glasses.url, t.pillars[2]],
  ] as const;
  return (
    <Page>
      <Hero title={t.heroTitle} image={interior.url} overlapTitle />
      <PatternSection className="px-6 pb-20 pt-28 text-center md:pb-24 md:pt-36">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-4xl md:text-5xl">{t.kitchenTitle}</h2>
          <p className="restaurant-intro mx-auto mt-7 max-w-[42rem] text-sm leading-7 md:text-base">{t.kitchenP1}</p>
          <p className="restaurant-intro mx-auto mt-5 max-w-[39rem] text-sm leading-7 md:text-base">{t.kitchenP2}</p>
        </div>
      </PatternSection>
      <section className="bg-primary px-6 py-14 text-primary-foreground">
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-5 text-center">
          {pillars.map(([image, label]) => (
            <div key={label} className="flex min-w-0 flex-col items-center">
              <div className="flex h-20 w-full items-center justify-center md:h-28">
                <img src={image} alt="" className="max-h-full max-w-[6.5rem] object-contain md:max-w-[8.5rem]" />
              </div>
              <p className="mt-4 text-xs md:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-secondary px-6 py-16 text-center text-primary md:py-20">
        <div className="mx-auto max-w-[43rem]">
          <img src={chef.url} alt={t.chefAlt} className="ml-[8%] h-auto w-[min(58vw,225px)] md:ml-[14%]" />
          <h2 className="-mt-1 text-4xl md:text-5xl">{t.chefTitle}</h2>
        </div>
        <div className="mx-auto mt-7 max-w-[43rem] text-sm leading-[1.3] md:text-base">
          <p>{t.chefP1}</p>
          <p className="mt-1">{t.chefP2}</p>
          <p className="mt-5">{t.chefP3Line1}<br className="hidden md:block" />{" "}{t.chefP3Line2}</p>
        </div>
      </section>
      <section className="bg-primary px-6 py-14 text-center text-primary-foreground">
        <h2 className="font-display text-4xl">{homeT.awardTitle}</h2>
        <div className="mt-7 flex justify-center gap-5">
          <img src={awardBest.url} alt={homeT.awardBestAlt} className="h-28" />
          <img src={awardRecommended.url} alt={homeT.awardRecAlt} className="h-28" />
        </div>
      </section>
    </Page>
  );
}