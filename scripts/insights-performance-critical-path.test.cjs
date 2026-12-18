const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "insights.css"), "utf8");

test("Insights preloads its above-the-fold hero image at high priority", () => {
  const preload = '<link rel="preload" as="image" href="/assets/insights-reading-hero.webp" fetchpriority="high">';
  assert.ok(html.includes(preload));
  assert.ok(html.indexOf(preload) < html.indexOf('rel="stylesheet" href="/insights.css'));
  const hero = html.match(/<section class="insights-hero-banner"[^>]*>([\s\S]*?)<\/section>/);
  assert.ok(hero, "the Insights hero banner must exist");
  assert.match(hero[1], /src="\/assets\/insights-reading-hero\.webp"/);
  assert.match(hero[1], /fetchpriority="high"/);
  assert.doesNotMatch(hero[1], /loading="lazy"/);
});

test("Insights brand gradient stylesheet is loaded once without an @import chain", () => {
  assert.equal((html.match(/brand-gradient\.css/g) || []).length, 1);
  assert.doesNotMatch(css, /@import\s+url\(["']\/brand-gradient\.css/i);
  assert.ok(html.includes('href="/brand-gradient.css?v=20261218-contrast-1"'));
});

test("Insights hero banner is capped and centred on wide desktop screens", () => {
  const desktopRule = css.match(/@media\\(min-width:1201px\\)\\s*\\{([\\s\\S]*?)\\n\\}/);
  assert.ok(desktopRule, "wide desktop hero sizing rule must exist");
  assert.match(desktopRule[1], /\\.insights-hero-banner\\s*\\{/);
  assert.match(desktopRule[1], /width:min\\(100vw,1200px\\)/);
  assert.match(desktopRule[1], /max-width:1200px/);
  assert.match(desktopRule[1], /margin:0 auto/);
  const imageRule = css.match(/\\.insights-hero-banner img\\s*\\{([^}]*)\\}/);
  assert.ok(imageRule, "hero image rule must remain present");
  assert.match(imageRule[1], /height:auto/);
  assert.match(imageRule[1], /object-fit:contain/);
});

test("Insights retains early font-origin connections", () => {
  assert.ok(html.includes('<link rel="preconnect" href="https://fonts.googleapis.com">'));
  assert.ok(html.includes('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'));
});
