import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve("out");
const paperUrl =
  "https://as-proceeding.com/index.php/ijanser/article/view/2805";
const title =
  "A Comprehensive Study of Deep Learning Models for Potato Leaf Blight Disease Classification";

function scholarlyArticles(html) {
  return Array.from(
    html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ([, json]) => JSON.parse(json),
  )
    .flat()
    .filter((item) => item["@type"] === "ScholarlyArticle");
}

for (const page of ["Education/index.html", "ar/Education/index.html"]) {
  test(`${page} lists the published paper with a safe external link`, () => {
    const html = readFileSync(resolve(root, page), "utf8");
    assert.ok(html.includes(title), "paper title is shown");
    const links = Array.from(
      html.matchAll(new RegExp(`<a\\b[^>]*href="${paperUrl}"[^>]*>`, "g")),
      ([tag]) => tag,
    );
    assert.ok(links.length > 0, "links to the publisher's page");
    for (const tag of links) {
      assert.match(tag, /target="_blank"/);
      assert.match(tag, /rel="[^"]*noopener/);
    }
  });

  test(`${page} describes the paper as a ScholarlyArticle`, () => {
    const html = readFileSync(resolve(root, page), "utf8");
    const [article] = scholarlyArticles(html);
    assert.ok(article, "ScholarlyArticle JSON-LD present");
    assert.equal(article.headline, title);
    assert.equal(article.url, paperUrl);
    assert.equal(article.datePublished, "2025-09-06");
    assert.equal(article.author[0].name, "Moazam Khan");
  });
}

test("the Arabic citation uses Arabic-Indic digits like the rest of the page", () => {
  const html = readFileSync(resolve(root, "ar/Education/index.html"), "utf8");
  assert.ok(html.includes("المجلد ٩، العدد ٨، الصفحات ٢٧٠–٢٧٨"));
});
