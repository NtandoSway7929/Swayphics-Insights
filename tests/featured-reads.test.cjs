const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const expectedSlugs = [
  "manage-late-customer-payments-small-business-south-africa",
  "improve-small-business-sales-conversion-small-business-south-africa",
  "cash-flow-forecast-small-business-south-africa",
  "google-business-profile-local-visibility",
  "website-checklist-for-small-business"
];

const sectionMatch = html.match(/<section class="featured-reads-section"[^>]*>[\s\S]*?<\/section>/);
const featuredSection = sectionMatch ? sectionMatch[0] : "";

test("homepage presents the five selected articles in the agreed order", () => {
  assert.ok(featuredSection, "Featured Reads section must exist");
  const slugs = [...featuredSection.matchAll(/data-featured-article="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(slugs, expectedSlugs);
});

test("each featured preview links to its corresponding full article", () => {
  for (const slug of expectedSlugs) {
    const marker = 'data-featured-article="' + slug + '"';
    const markerIndex = featuredSection.indexOf(marker);
    assert.notEqual(markerIndex, -1, slug + " must be present");
    const start = featuredSection.lastIndexOf('<article class="featured-read-card"', markerIndex);
    const end = featuredSection.indexOf("</article>", markerIndex) + "</article>".length;
    const card = featuredSection.slice(start, end);
    assert.ok(card.includes('href="/' + slug + '/"'), slug + " must link to its article");
    assert.match(card, /<h3>[\s\S]*?<\/h3>/);
    assert.match(card, /<p>[^<]{50,240}<\/p>/);
    assert.match(card, /<img[^>]+loading="lazy"[^>]*>/);
  }
});

test("the final row remains centred at desktop and tablet widths", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "insights.css"), "utf8");
  assert.match(css, /\.featured-reads-grid\{display:grid;grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
  assert.match(css, /\.featured-read-card:nth-child\(4\)\{grid-column:2\/span 2\}/);
  assert.match(css, /\.featured-read-card:nth-child\(5\)\{grid-column:4\/span 2\}/);
  assert.match(css, /\.featured-read-card:nth-child\(5\)\{grid-column:1\/-1;width:calc\(\(100% - 22px\)\/2\);justify-self:center\}/);
  assert.match(css, /\.featured-read-card:nth-child\(5\)\{grid-column:1\/-1;width:100%;justify-self:stretch\}/);
});
