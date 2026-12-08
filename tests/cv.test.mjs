import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const page = (route) =>
  readFileSync(resolve("out", route, "index.html"), "utf8");

test("the CV email is reachable from every contact surface", () => {
  for (const route of ["", "Contact", "ar", "ar/Contact"]) {
    assert.ok(
      page(route).includes('href="mailto:contact@moazamkhan.com"'),
      route || "home",
    );
  }
});

test("the experience pages carry the CV's roles and dates", () => {
  const english = page("Experience");
  for (const text of [
    "BI Technology (B-IT)",
    "Dec 2025 – Present",
    "Nov 2025",
    "Jan 2024 – May 2025",
    "Jan 2022 – Apr 2022",
    "Wrapify Solutions",
    "Dec 2025 – Mar 2026",
  ])
    assert.ok(english.includes(text), text);
  const arabic = page("ar/Experience");
  for (const text of ["ديسمبر ٢٠٢٥ – حتى الآن", "Wrapify Solutions"])
    assert.ok(arabic.includes(text), text);
});

test("every Arabic project shows a status", () => {
  const html = page("ar/work");
  const captions = Array.from(
    html.matchAll(/class="preview-caption"><span>[^<]*<\/span><span>([^<]*)</g),
    ([, status]) => status,
  );
  assert.ok(captions.length >= 21);
  for (const status of captions) assert.notEqual(status, "");
});

test("immigration details stay off the public site", () => {
  for (const route of ["", "about", "Experience", "Contact", "ar", "ar/about"])
    assert.doesNotMatch(page(route), /iqama|إقامة/i, route);
});
