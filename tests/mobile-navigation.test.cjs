const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "insights.css"), "utf8");

test("mobile and small-tablet widths use the collapsible navigation", () => {
  assert.match(css, /@media\s*\(max-width:\s*900px\)/);
  assert.match(css, /\.menu-toggle\s*\{[^}]*min-width:\s*44px/);
  assert.match(css, /\.menu-toggle\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.primary-navigation\s*\{[^}]*display:\s*none/);
  assert.match(css, /\.menu-open\s+\.primary-navigation\s*\{\s*display:\s*flex\s*\}/);
});

test("opened mobile navigation is layered above page content and uses touch-sized links", () => {
  assert.match(css, /\.insights-header\s*\{[^}]*z-index:\s*30/);
  assert.match(css, /\.primary-navigation\s*\{[^}]*z-index:\s*31/);
  assert.match(css, /\.primary-navigation\s+a\s*\{[^}]*min-height:\s*48px/);
});

test("navigation toggle exposes its state and controls the primary navigation", () => {
  assert.match(html, /<button class="menu-toggle"[^>]*aria-expanded="false"[^>]*aria-controls="primary-navigation"/);
  assert.match(html, /<nav class="primary-navigation" id="primary-navigation"/);
  assert.match(html, /toggle\.setAttribute\("aria-expanded", String\(open\)\)/);
  assert.match(html, /if \(event\.key === "Escape"\) closeMenu\(\)/);
});
