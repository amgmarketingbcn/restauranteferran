import { Footer, Hero, ImageBand, PatternSection, Reservation } from "@/components/ferran-site";
import { LocalizedLink, useLanguage } from "@/lib/i18n";
import { siteCopy } from "@/data/translations-site";
import street from "@/assets/ferran-street.jpg.asset.json";
import cartaPhoto from "@/assets/DSC07011.jpg.asset.json";
import menusPhoto from "@/assets/DSC07017.jpg.asset.json";
import awardBest from "@/assets/award-best.jpg.asset.json";
import awardRecommended from "@/assets/award-recommended.jpg.asset.json";
import dsc6879 from "@/assets/DSC06879.jpg.asset.json";
import dsc6905 from "@/assets/DSC06905.jpg.asset.json";
import dsc7074 from "@/assets/DSC07074.jpg.asset.json";
import dsc6950 from "@/assets/DSC06950.jpg.asset.json";
import dsc7028 from "@/assets/DSC07028.jpg.asset.json";
import dsc7042 from "@/assets/DSC07042.jpg.asset.json";
import dsc7075 from "@/assets/DSC07075.jpg.asset.json";
import dsc7121 from "@/assets/DSC07121.jpg.asset.json";
import prawn from "@/assets/ferran-prawn.png.asset.json";

const topCarousel = [
  { url: cartaPhoto.url, pos: "50% 50%" },
  { url: dsc7121.url, pos: "50% 76%" },
  { url: dsc6905.url, pos: "50% 60%" },
  { url: dsc7028.url, pos: "50% 52%" },
  { url: dsc6879.url, pos: "70% 55%" },
] as const;

const bottomCarousel = [
  { url: menusPhoto.url, pos: "50% 75%" },
  { url: dsc6950.url, pos: "50% 58%" },
  { url: dsc7074.url, pos: "50% 68%" },
  { url: dsc7042.url, pos: "50% 62%" },
  { url: dsc7075.url, pos: "50% 26%" },
] as const;

export function HomeView() {
  const { lang } = useLanguage();
  const t = siteCopy[lang].home;
  return (
    <main>
      <Hero title="Restaurante Ferran" image={street.url} home />
      <PatternSection className="px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <img src={prawn.url} alt={t.prawnAlt} className="mx-auto mb-7 h-24 w-auto" />
          <p className="leading-relaxed">{t.intro}</p>
          <LocalizedLink page="restaurante" className="mt-7 inline-block bg-primary px-6 py-3 text-xs text-primary-foreground">
            {t.ctaAbout}
          </LocalizedLink>
        </div>
      </PatternSection>
      <ImageBand image={cartaPhoto.url} title={t.cartaTitle} text={t.cartaText}>
        <LocalizedLink page="carta" className="mt-6 inline-block bg-secondary px-7 py-2 text-xs text-secondary-foreground">
          {t.seeMore}
        </LocalizedLink>
      </ImageBand>
      <ImageBand image={menusPhoto.url} title={t.menusTitle} text={t.menusText} imgPosition="50% 75%">
        <LocalizedLink page="menus" className="mt-6 inline-block bg-secondary px-7 py-2 text-xs text-secondary-foreground">
          {t.seeMore}
        </LocalizedLink>
      </ImageBand>
      <section className="bg-primary px-6 py-14 text-center text-primary-foreground">
        <h2 className="font-display text-4xl">{t.awardTitle}</h2>
        <div className="mt-7 flex justify-center gap-5">
          <img src={awardBest.url} alt={t.awardBestAlt} className="h-28 w-auto" />
          <img src={awardRecommended.url} alt={t.awardRecAlt} className="h-28 w-auto" />
        </div>
      </section>
      <section className="gallery-marquee bg-background py-2" aria-label={t.galleryAria}>
        <div className="gallery-marquee-rows">
          <div className="gallery-marquee-track gallery-marquee-track-left">
            {[...Array(2)].flatMap((_, set) =>
              topCarousel.map((g, i) => (
                <img key={`left-${set}-${i}`} src={g.url} alt={set === 0 ? `${t.galleryAlt} ${i + 1}` : ""} aria-hidden={set === 1} loading="lazy" style={{ objectPosition: g.pos }} className="gallery-marquee-image" />
              )),
            )}
          </div>
          <div className="gallery-marquee-track gallery-marquee-track-right">
            {[...Array(2)].flatMap((_, set) =>
              bottomCarousel.map((g, i) => (
                <img key={`right-${set}-${i}`} src={g.url} alt={set === 0 ? `${t.galleryAlt} ${i + 6}` : ""} aria-hidden={set === 1} loading="lazy" style={{ objectPosition: g.pos }} className="gallery-marquee-image" />
              )),
            )}
          </div>
        </div>
      </section>
      <Reservation />
      <Footer />
    </main>
  );
}
