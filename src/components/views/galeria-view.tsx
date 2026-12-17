import { Page, SiteHeader } from "@/components/ferran-site";
import { useLanguage } from "@/lib/i18n";
import { siteCopy } from "@/data/translations-site";
import dsc6879 from "@/assets/DSC06879.jpg.asset.json";
import dsc6905 from "@/assets/DSC06905.jpg.asset.json";
import dsc7074 from "@/assets/DSC07074.jpg.asset.json";
import dsc6950 from "@/assets/DSC06950.jpg.asset.json";
import dsc7011 from "@/assets/DSC07011.jpg.asset.json";
import dsc7017 from "@/assets/DSC07017.jpg.asset.json";
import dsc7028 from "@/assets/DSC07028.jpg.asset.json";
import dsc7042 from "@/assets/DSC07042.jpg.asset.json";
import dsc7075 from "@/assets/DSC07075.jpg.asset.json";
import dsc7121 from "@/assets/DSC07121.jpg.asset.json";

const images = [
  { asset: dsc7011, position: "md:mr-auto md:w-[52%]" },
  { asset: dsc7121, position: "md:ml-auto md:mr-[8%] md:w-[52%]" },
  { asset: dsc6905, position: "md:ml-[7%] md:w-[52%]" },
  { asset: dsc7028, position: "md:ml-auto md:w-[52%]" },
  { asset: dsc7017, position: "md:mx-auto md:w-[52%]" },
  { asset: dsc6950, position: "md:mr-auto md:ml-[6%] md:w-[52%]" },
  { asset: dsc6879, position: "md:ml-auto md:mr-[5%] md:w-[52%]" },
  { asset: dsc7042, position: "md:ml-[10%] md:w-[52%]" },
  { asset: dsc7074, position: "md:ml-auto md:w-[52%]" },
  { asset: dsc7075, position: "md:mx-auto md:w-[52%]" },
] as const;

export function GalleryView() {
  const { lang } = useLanguage();
  const t = siteCopy[lang].gallery;
  return (
    <Page>
      <section className="gallery-background relative isolate overflow-clip bg-espresso text-foreground">
        <SiteHeader />
        <div className="relative mx-auto max-w-7xl">
          <div className="pointer-events-none sticky top-0 z-0 flex h-svh items-center justify-center px-5 text-center">
            <h1 className="font-display text-[clamp(4.5rem,13vw,11rem)] leading-[0.78]">
              {t.titleLine1}<br />{t.titleLine2}
            </h1>
          </div>
          <div className="relative z-10 -mt-[100svh] px-6 pb-[32vh] pt-[82vh] md:px-12 md:pb-[42vh] md:pt-[88vh]">
            {images.map(({ asset, position }, index) => (
              <figure key={asset.url} className={`mb-[26vh] w-full last:mb-0 md:mb-[34vh] ${position}`}>
                <img src={asset.url} alt={`${t.imageAlt} ${index + 1}`} className="block h-auto w-full object-cover shadow-lg" loading={index > 1 ? "lazy" : "eager"} />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
