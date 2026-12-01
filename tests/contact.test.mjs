import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { resolve, join, relative } from "node:path";

const root = resolve("out");
const phone = "+966502544790";
const chatBase = "https://wa.me/966502544790?text=";
const greeting = {
  en: "Hi Moazam, I found your portfolio and would like to discuss a project.",
  ar: "مرحبًا معظم، اطلعت على أعمالك وأرغب في مناقشة مشروع.",
};

function htmlFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const filename = join(directory, name);
    return statSync(filename).isDirectory()
      ? htmlFiles(filename)
      : name.endsWith(".html")
        ? [filename]
        : [];
  });
}

function whatsappAnchors(html) {
  return Array.from(
    html.matchAll(/<a\b[^>]*href="(https:\/\/wa\.me\/[^"]*)"[^>]*>/g),
    ([tag, href]) => ({ tag, href }),
  );
}

// The site has one root layout per language and no shared root, so the static
// export's 404 is Next's built-in fallback page, which renders without SiteDocument.
const builtInNotFound = new Set(["404.html", join("404", "index.html")]);

test("every page offers the floating WhatsApp button with a greeting in its own language", () => {
  for (const filename of htmlFiles(root)) {
    const page = relative(root, filename);
    if (builtInNotFound.has(page)) continue;
    const html = readFileSync(filename, "utf8");
    const locale = /<html lang="ar"/.test(html) ? "ar" : "en";
    const floating = whatsappAnchors(html).filter(({ tag }) =>
      tag.includes('class="whatsapp-float"'),
    );
    assert.equal(floating.length, 1, page + ": expected one floating button");
    assert.equal(
      floating[0].href,
      chatBase + encodeURIComponent(greeting[locale]),
      page,
    );
  }
});

test("WhatsApp links open safely in a new tab and all use the same number", () => {
  for (const filename of htmlFiles(root)) {
    const page = relative(root, filename);
    for (const { tag, href } of whatsappAnchors(
      readFileSync(filename, "utf8"),
    )) {
      assert.ok(href.startsWith(chatBase), page + ": " + href);
      assert.match(tag, /target="_blank"/, page);
      assert.match(tag, /rel="[^"]*noopener[^"]*"/, page);
    }
  }
});

test("structured data exposes the business phone number", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const json = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  )?.[1];
  assert.ok(json, "missing JSON-LD");
  const person = JSON.parse(json);
  assert.equal(person.telephone, phone);
  assert.equal(person.contactPoint.telephone, phone);
  assert.ok(person.contactPoint.url.startsWith(chatBase));
});

test("retired portraits are no longer deployed", () => {
  for (const name of ["moazam-suit.jpg", "moazam-cutout.webp"]) {
    assert.ok(!existsSync(join(root, "images", name)), name);
  }
});
