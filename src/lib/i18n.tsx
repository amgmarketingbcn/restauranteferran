import { createContext, useContext, useEffect, type AnchorHTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
import { buildLocalizedPath, type Lang, type PageKey } from "@/lib/route-seo";

export type { Lang, PageKey };

export const LANGUAGES: readonly { code: Lang; label: string; name: string }[] = [
  { code: "es", label: "ES", name: "Español" },
  { code: "ca", label: "CA", name: "Català" },
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
];

type LanguageContextValue = {
  lang: Lang;
  page: PageKey;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "es",
  page: "",
  setLang: () => {},
});

export function LanguageProvider({
  children,
  lang,
  page,
}: {
  children: ReactNode;
  lang: Lang;
  page: PageKey;
}) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    window.location.assign(buildLocalizedPath(page, next));
  }

  return (
    <LanguageContext.Provider value={{ lang, page, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

type LocalizedLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  page: PageKey;
  lang?: Lang;
  activeProps?: { className?: string };
  activeOptions?: { exact?: boolean };
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function LocalizedLink({
  page,
  lang: targetLang,
  activeProps,
  activeOptions,
  className,
  ...props
}: LocalizedLinkProps) {
  const { lang: activeLang, page: activePage } = useLanguage();
  const resolvedLang = targetLang ?? activeLang;
  const isActive = resolvedLang === activeLang && page === activePage;
  const isExactHome = page === "" && (activeOptions?.exact ?? true);
  const classes = [className, isActive && activeProps?.className]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      href={buildLocalizedPath(page, resolvedLang)}
      className={classes || undefined}
      aria-current={props["aria-current"] ?? (isActive && (!isExactHome || activePage === "") ? "page" : undefined)}
      {...props}
    />
  );
}
