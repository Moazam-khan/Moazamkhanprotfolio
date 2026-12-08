import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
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
    "2022 – 2023",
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

test("the project count on the site matches the published project pages", () => {
  const count = readdirSync(resolve("out/work"), {
    withFileTypes: true,
  }).filter((entry) => entry.isDirectory()).length;
  const text = (route) =>
    page(route)
      .replace(/<!-- -->/g, "")
      .replace(/\s+/g, " ");
  const arabicCount = new Intl.NumberFormat("ar-EG").format(count);
  assert.ok(text("").includes(`4+ years and ${count} projects`));
  assert.ok(text("about").includes(`experience, ${count} projects`));
  for (const route of ["ar", "ar/about"])
    assert.ok(text(route).includes(`${arabicCount} مشروعًا`), route);
});

test("the CV can be downloaded from the main English pages", () => {
  for (const route of ["", "Experience", "Contact"])
    assert.ok(
      page(route).includes(
        'href="https://drive.google.com/uc?export=download&amp;id=',
      ),
      route,
    );
});

test("certifications are listed by name, without dates", () => {
  for (const route of ["Education", "ar/Education"]) {
    const html = page(route);
    const start = html.indexOf(
      route === "Education" ? "certification-list" : "<h2>الشهادات</h2>",
    );
    assert.ok(start > 0, route);
    const list = html.slice(start, html.indexOf("</ul>", start));
    assert.equal(list.split("<li").length - 1, 6, route);
    for (const year of ["2025", "٢٠٢٥"])
      assert.ok(!list.includes(year), route + " " + year);
  }
});

test("awards and community certificates appear in both languages", () => {
  const expected = {
    Education: [
      "Let’s Help Welfare Society",
      "Blood Donation Awareness Seminar",
      "National Seminar on Drug Addiction Awareness",
      "Prime Minister’s Laptop Scheme",
      "Green Youth Movement",
      "UET Sports Society Expo",
    ],
    "ar/Education": [
      "جمعية Let’s Help",
      "التبرع بالدم",
      "جمعية مكافحة المخدرات",
      "الحواسيب المحمولة",
      "الحركة الشبابية",
      "الجمعية الرياضية",
    ],
  };
  for (const [route, names] of Object.entries(expected))
    for (const name of names)
      assert.ok(page(route).includes(name), route + ": " + name);
});
