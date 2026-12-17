import test from "node:test";
import assert from "node:assert/strict";
import { notFoundCopy, type NotFoundCopy } from "./translations-404";
import type { Lang } from "@/lib/route-seo";

const LANGS: readonly Lang[] = ["es", "ca", "en", "fr"];
const KEYS: readonly (keyof NotFoundCopy)[] = [
  "documentTitle",
  "heroTitle",
  "title",
  "text",
  "homeButton",
  "helpText",
];

test("404 copy exists for every site language", () => {
  assert.deepEqual(Object.keys(notFoundCopy).sort(), [...LANGS].sort());
  for (const lang of LANGS) {
    const copy = notFoundCopy[lang];
    for (const key of KEYS) {
      assert.ok(copy[key].trim().length > 0, `${lang}.${key} is empty`);
    }
  }
});

test("404 home call to action differs from the page headline", () => {
  for (const lang of LANGS) {
    const copy = notFoundCopy[lang];
    assert.notEqual(copy.homeButton, copy.title);
    assert.notEqual(copy.heroTitle, copy.title);
  }
});
