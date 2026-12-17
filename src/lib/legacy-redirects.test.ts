import test from "node:test";
import assert from "node:assert/strict";
import { PATH_REDIRECTS, QUERY_REDIRECTS, resolveLegacyRedirect } from "./legacy-redirects";
import { buildLocalizedPath, type Lang, type PageKey } from "./route-seo";

const BASE = "https://www.restauranteferran.com";

test("registers all 155 redirects from the client sheet", () => {
  assert.equal(Object.keys(QUERY_REDIRECTS).length + Object.keys(PATH_REDIRECTS).length, 155);
});

test("resolves query-string legacy URLs with or without trailing slash", () => {
  assert.equal(resolveLegacyRedirect(new URL("/?pagina=1", BASE)), "/");
  assert.equal(resolveLegacyRedirect(new URL("/index.php?pagina=1", BASE)), "/");
  assert.equal(resolveLegacyRedirect(new URL("/?page_id=421", BASE)), "/restaurante");
  assert.equal(resolveLegacyRedirect(new URL("/en/?page_id=421", BASE)), "/en/restaurante");
  assert.equal(resolveLegacyRedirect(new URL("/en?page_id=421", BASE)), "/en/restaurante");
  assert.equal(resolveLegacyRedirect(new URL("/ca/?page_id=475", BASE)), "/ca/menus");
  assert.equal(resolveLegacyRedirect(new URL("/fr/?page_id=478", BASE)), "/fr/carta");
});

test("resolves legacy php, language, slug, and blog paths", () => {
  assert.equal(resolveLegacyRedirect(new URL("/es/", BASE)), "/");
  assert.equal(resolveLegacyRedirect(new URL("/es/home.php", BASE)), "/");
  assert.equal(resolveLegacyRedirect(new URL("/el-restaurante/", BASE)), "/restaurante");
  assert.equal(resolveLegacyRedirect(new URL("/el-restaurante", BASE)), "/restaurante");
  assert.equal(resolveLegacyRedirect(new URL("/en/breakfast.php", BASE)), "/en/menus");
  assert.equal(resolveLegacyRedirect(new URL("/ca/contacte.php", BASE)), "/ca/contacto");
  assert.equal(resolveLegacyRedirect(new URL("/fr/galerie-restaurant-paella/", BASE)), "/fr/galeria");
  assert.equal(resolveLegacyRedirect(new URL("/galeria-restaurante-paella/galeria-2/", BASE)), "/galeria");
  assert.equal(resolveLegacyRedirect(new URL("/blog/tipos-de-paella/", BASE)), "/");
});

test("targets only valid canonical app routes and never redirects canonical routes", () => {
  const langs: Lang[] = ["es", "ca", "en", "fr"];
  const pages: PageKey[] = [
    "",
    "restaurante",
    "galeria",
    "carta",
    "menus",
    "contacto",
    "aviso-legal",
    "politica-privacidad",
    "politica-de-cookies",
  ];
  const validPaths = new Set(langs.flatMap((lang) => pages.map((page) => buildLocalizedPath(page, lang))));

  for (const target of [...Object.values(QUERY_REDIRECTS), ...Object.values(PATH_REDIRECTS)]) {
    assert.equal(validPaths.has(target), true, `Invalid redirect target: ${target}`);
  }

  for (const path of validPaths) {
    assert.equal(resolveLegacyRedirect(new URL(path, BASE)), null, `Canonical path redirected: ${path}`);
  }
});