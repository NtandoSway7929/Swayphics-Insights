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
  assert.doesNotMatch(css, /\.footer-brand::after\s*\{/);
  assert.doesNotMatch(findRule(css, ".footer-link-group h2"), /border-left/);
  assert.match(findRule(css, ".footer-group-note"), /color:#6841bd/);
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
  assert.match(insights, /\.menu-toggle\{display:flex;[^}]*border:1px solid/);
  assert.match(community, /\.community-primary-button,\.community-outline-button\{[^}]*border:1px solid/);
  assert.match(findRule(newsletter, ".newsletter-input-row input"), /border:1px solid/);
  assert.match(insights, /:focus-visible\{outline:2px solid/);
});


test("homepage tool callouts use full-width content and inset padding on mobile", () => {
  const css = readCss("insights.css");
  assert.match(css, /\.insights-tool-promo\{[^}]*grid-template-columns:minmax\(0,1fr\);[^}]*padding:22px 18px/);
  assert.match(css, /\.insights-tool-promo\{[^}]*align-items:start;justify-items:stretch/);
  assert.match(css, /\.insights-tool-promo>div\{width:100%;min-width:0\}/);
  assert.match(css, /\.insights-tool-promo a\{[^}]*min-height:44px;[^}]*white-space:normal/);
});

test("all published pages use refreshed stylesheet versions", () => {
  const expected = new Map([
    ["insights.css", "20261221-tool-promo-mobile-spacing-1"],
    ["community.css", "20261221-clean-ui-1&feedback=2"],
    ["newsletter.css", "20261221-clean-ui-1&feedback=2"],
    ["brand-gradient.css", "20261221-clean-ui-1"],
    ["divisions.css", "20261221-clean-ui-1"]
  ]);

  for (const file of htmlFiles(root)) {
    const html = fs.readFileSync(file, "utf8");
    const relativePath = path.relative(root, file);
    for (const match of html.matchAll(/href="\/(insights|community|newsletter|brand-gradient|divisions)\.css\?v=([^"]+)"/g)) {
      const stylesheet = match[1] + ".css";
      const expectedVersion = stylesheet === "insights.css" && relativePath === "index.html"
        ? "20261221-tool-promo-mobile-spacing-1"
        : expected.get(stylesheet);
      assert.equal(match[2], expectedVersion, relativePath + " must load the refreshed " + stylesheet);
    }
  }
});

test("all Insights pages share the accessible redesigned footer", () => {
  const pages = htmlFiles(root);
  assert.ok(pages.length >= 30, "the publication page inventory should be covered");
  for (const pagePath of pages) {
    const html = fs.readFileSync(pagePath, "utf8");
    const match = html.match(/<footer class="insights-footer">[\s\S]*?<\/footer>/);
    const relativePath = path.relative(root, pagePath);
    assert.ok(match, relativePath + " must contain the shared footer");
    const footer = match[0];
    assert.match(footer, /class="insights-footer-inner"/, relativePath + " must use the full-width footer container");
    assert.match(footer, /class="footer-link-group"/, relativePath + " must group footer navigation");
    assert.match(footer, /<h2>Explore<\/h2>\s*<p class="footer-group-note">The Swayphics Edit<\/p>/, relativePath + " must place The Swayphics Edit inside the Explore group");
    assert.match(footer, /href="\/funding-business-opportunities\/"/, relativePath + " must link to the opportunities directory");
    assert.match(footer, /href="\/funding-business-opportunities\/verification-method\/"/, relativePath + " must link to the verification method");
    assert.match(footer, /href="https:\/\/swayphics\.co\.za\/"/, relativePath + " must retain the Studio destination");
    assert.match(footer, /href="https:\/\/swayphics\.co\.za\/privacy-policy\/"/, relativePath + " must retain the privacy policy");
    assert.match(footer, /href="https:\/\/swayphics\.co\.za\/cookie-policy\/"/, relativePath + " must retain the cookie policy");
    assert.match(footer, /href="https:\/\/swayphics\.co\.za\/terms-and-conditions\/"/, relativePath + " must retain the terms");
    assert.match(footer, /href="https:\/\/swayphics\.co\.za\/data-deletion\/"/, relativePath + " must retain the data-deletion destination");
    if (html.includes('id="insights-cookie-banner"')) {
      assert.match(footer, /id="insights-cookie-preferences"/, relativePath + " must retain working cookie preferences");
    } else {
      assert.doesNotMatch(footer, /id="insights-cookie-preferences"/, relativePath + " must not add an unsupported cookie control");
    }
    assert.match(footer, /class="footer-studio-link"/, relativePath + " must present a clear Studio CTA");
  }
});

test("feedback panels use the Insights palette without vertical accent strips", () => {
  const feedbackRules = [
    ["community.css", ".community-status {"],
    ["newsletter.css", ".newsletter-status {"],
    ["funding-readiness.css", ".readiness-status:not(:empty) {"],
    ["assessment-feedback.css", ".presence-status:not(:empty) {"]
  ];

  for (const [file, selector] of feedbackRules) {
    const css = readCss(file);
    const start = css.lastIndexOf(selector);
    assert.notEqual(start, -1, file + " must define its feedback panel");
    const end = css.indexOf("}", start);
    assert.notEqual(end, -1, file + " feedback panel rule must be complete");
    const rule = css.slice(start, end + 1);
    assert.doesNotMatch(rule, /border-left|box-shadow\s*:\s*inset/i, file + " must not draw a vertical feedback accent");
    assert.match(rule, /#8c52ff|rgba\(140,82,255/i, file + " must use Insights violet");
    assert.match(rule, /#5ce1e6|rgba\(92,225,230/i, file + " must use Insights cyan");
  }
});
