import test from "node:test";
import assert from "node:assert/strict";
import {
  buildLocalizedPath,
  buildRouteHead,
  getLangFromPathname,
  getPageKeyFromPathname,
  SITE_ORIGIN,
} from "./route-seo";

test("detects language from pathname without confusing Spanish slugs", () => {
  assert.equal(getLangFromPathname("/"), "es");
  assert.equal(getLangFromPathname("/carta"), "es");
  assert.equal(getLangFromPathname("/ca"), "ca");
  assert.equal(getLangFromPathname("/ca/carta"), "ca");
  assert.equal(getLangFromPathname("/en/menus"), "en");
  assert.equal(getLangFromPathname("/fr/contacto"), "fr");
  assert.equal(getLangFromPathname("/es/carta"), "es");
});

test("extracts page key across root and prefixed paths", () => {
  assert.equal(getPageKeyFromPathname("/"), "");
  assert.equal(getPageKeyFromPathname("/ca"), "");
  assert.equal(getPageKeyFromPathname("/en/"), "");
  assert.equal(getPageKeyFromPathname("/carta"), "carta");
  assert.equal(getPageKeyFromPathname("/fr/politica-privacidad"), "politica-privacidad");
  assert.equal(getPageKeyFromPathname("/es/menus"), "menus");
});

test("builds unprefixed Spanish URLs and prefixed CA/EN/FR URLs", () => {
  assert.equal(buildLocalizedPath("", "es"), "/");
  assert.equal(buildLocalizedPath("carta", "es"), "/carta");
  assert.equal(buildLocalizedPath("", "ca"), "/ca");
  assert.equal(buildLocalizedPath("carta", "ca"), "/ca/carta");
  assert.equal(buildLocalizedPath("menus", "en"), "/en/menus");
  assert.equal(buildLocalizedPath("contacto", "fr"), "/fr/contacto");
});

test("builds localized head metadata with canonical and all hreflang links", () => {
  const head = buildRouteHead("carta", "ca");
  const titleTag = head.meta.find((m) => "title" in m);
  assert.equal(titleTag?.title, "La Carta — Restaurant Ferran");

  const canonical = head.links.find((l) => l.rel === "canonical");
  assert.equal(canonical?.href, `${SITE_ORIGIN}/ca/carta`);

  const alternates = head.links.filter((l) => l.rel === "alternate");
  assert.equal(alternates.length, 5);
  assert.deepEqual(
    alternates.map((a) => [a.hrefLang, a.href]),
    [
      ["es", `${SITE_ORIGIN}/carta`],
      ["ca", `${SITE_ORIGIN}/ca/carta`],
      ["en", `${SITE_ORIGIN}/en/carta`],
      ["fr", `${SITE_ORIGIN}/fr/carta`],
      ["x-default", `${SITE_ORIGIN}/carta`],
    ],
  );
});