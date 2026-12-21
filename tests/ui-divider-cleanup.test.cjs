"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");

function readCss(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function findRule(css, selector) {
  const marker = selector + "{";
  const start = css.indexOf(marker);
  assert.notEqual(start, -1, "missing CSS rule: " + selector);
  const end = css.indexOf("}", start);
  assert.notEqual(end, -1, "unterminated CSS rule: " + selector);
  return css.slice(start, end + 1);
}

function assertNoDivider(css, selector, file) {
  const rule = findRule(css, selector);
  assert.doesNotMatch(
    rule,
    /border-(?:top|bottom|left|right)\s*:\s*(?!0(?:[;\s]))/i,
    file + " " + selector + " should not draw a decorative separator"
  );
}

function htmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".") || entry.name === "node_modules") return [];
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(fullPath);
    return entry.isFile() && entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

test("shared publication layouts avoid unnecessary decorative separators", () => {
  const css = readCss("insights.css");
  for (const selector of [
    ".insights-header",
    ".publication-intro",
    ".topic-nav",
    ".story-row",
    ".insights-footer",
    ".article-meta span+span",
    ".article-sources",
    ".article-related",
    ".article-search",
    ".insights-tool-promo",
    ".article-video-resource",
    ".presence-check-form fieldset",
    ".presence-form-actions",
    ".presence-support",
    ".featured-reads-section",
    ".featured-read-card",
    ".article-service-next-step",
    ".resource-grid",
    ".resource-card"
  ]) assertNoDivider(css, selector, "insights.css");

  assert.doesNotMatch(css, /\.insights-header::before\s*\{/);
  assert.doesNotMatch(css, /\.community-auth-divider::(?:before|after)/);
});

test("community, newsletter and division layouts use spacing instead of separator lines", () => {
  const community = readCss("community.css");
  for (const selector of [
    ".insights-community",
    ".community-review",
    ".community-comment-list",
    ".community-comment",
    ".community-replies"
  ]) assertNoDivider(community, selector, "community.css");

  const newsletter = readCss("newsletter.css");
  for (const selector of [".newsletter-signup", ".newsletter-article", ".newsletter-unsubscribe-panel"]) {
    assertNoDivider(newsletter, selector, "newsletter.css");
  }

  const divisions = readCss("divisions.css");
  for (const selector of [
    ".division-intro",
    ".division-entry",
    ".division-page-header",
    ".division-principles li",
    ".division-status"
  ]) assertNoDivider(divisions, selector, "divisions.css");
  assert.doesNotMatch(divisions, /\.insights-header::before\s*\{/);
});

test("interactive controls keep their visible boundaries and keyboard focus indicators", () => {
  const insights = readCss("insights.css");
  const community = readCss("community.css");
  const newsletter = readCss("newsletter.css");

  assert.match(findRule(insights, ".article-search input"), /border:1px solid/);
  assert.match(insights, /\.menu-toggle\s*\{[^}]*display:\s*flex;[^}]*border:\s*1px solid/);
  assert.match(community, /\.community-primary-button,\.community-outline-button\{[^}]*border:1px solid/);
  assert.match(findRule(newsletter, ".newsletter-input-row input"), /border:1px solid/);
  assert.match(insights, /:focus-visible\{outline:2px solid/);
});

test("all published pages use refreshed stylesheet versions", () => {
  const expected = new Map([
    ["insights.css", "20261221-mobile-nav-three-line-1"],
    ["community.css", "20261221-clean-ui-1"],
    ["newsletter.css", "20261221-clean-ui-1"],
    ["brand-gradient.css", "20261221-clean-ui-1"],
    ["divisions.css", "20261221-clean-ui-1"]
  ]);

  for (const file of htmlFiles(root)) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/href="\/(insights|community|newsletter|brand-gradient|divisions)\.css\?v=([^"]+)"/g)) {
      const stylesheet = match[1] + ".css";
      assert.equal(match[2], expected.get(stylesheet), path.relative(root, file) + " must load the refreshed " + stylesheet);
    }
  }
});
