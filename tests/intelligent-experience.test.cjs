"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const experience = fs.readFileSync(path.join(root, "experience.js"), "utf8");
const styles = fs.readFileSync(path.join(root, "insights.css"), "utf8");
const brandStyles = fs.readFileSync(path.join(root, "brand-gradient.css"), "utf8");

test("article discovery ranks relevant guides from the existing publication content", () => {
  assert.match(experience, /data-discovery-topic/);
  assert.match(experience, /rankVisibleCards/);
  assert.match(experience, /normaliseSearchText/);
  assert.match(experience, /A useful starting point/);
  assert.match(experience, /aria-pressed/);
  assert.match(experience, /Never send raw search text/);
});

test("article reading progress is calculated from the article content", () => {
  assert.match(experience, /initReadingProgress/);
  assert.match(experience, /insights-reading-progress/);
  assert.match(experience, /aria-valuetext/);
  assert.match(experience, /content\.scrollHeight/);
  assert.match(styles, /\.insights-reading-progress/);
});

test("page-level motion respects reduced-motion preferences", () => {
  assert.match(experience, /prefers-reduced-motion:\s*reduce/);
  assert.match(experience, /IntersectionObserver/);
  assert.match(styles, /html\.insights-motion-ready \.insights-reveal/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(styles, /transition:none!important/);
  assert.doesNotMatch(styles, /insights-hero-enter|@keyframes/);
});

test("scroll reveals are limited to high-level page sections, not reading content", () => {
  const motionStart = experience.indexOf("function initMotion()");
  const motionEnd = experience.indexOf("\n  var articleSlug", motionStart);
  const motionSetup = experience.slice(motionStart, motionEnd);
  assert.match(motionSetup, /\.publication-intro/);
  assert.match(motionSetup, /\.insights-discovery/);
  assert.match(motionSetup, /\.insights-tool-promo/);
  assert.match(motionSetup, /\.article-header/);
  assert.doesNotMatch(motionSetup, /\.article-content|\.article-feature-image|\.article-sources|\.article-related/);
  assert.doesNotMatch(motionSetup, /\.story-row|\.featured-read-card|\.section-heading|\.resource-card|\.division-entry/);
  assert.doesNotMatch(motionSetup, /motion-delay|index %/);
  assert.match(styles, /translate3d\(0,8px,0\)/);
  assert.doesNotMatch(styles, /featured-read-image:hover img/);
});

test("the shared experience script remains a progressive enhancement", () => {
  assert.match(experience, /if \(reducedMotion \|\| !\("IntersectionObserver" in window\)\) return/);
  assert.match(experience, /document\.documentElement\.classList\.add\("insights-motion-ready"\)/);
});

test("business-priority topic buttons keep labels inside subtly rounded button shapes", () => {
  const start = styles.indexOf(".insights-discovery-topic{");
  const end = styles.indexOf("}", start);
  assert.notEqual(start, -1);
  const rule = styles.slice(start, end + 1);
  assert.match(rule, /display:inline-flex/);
  assert.match(rule, /min-width:0/);
  assert.match(rule, /max-width:100%/);
  assert.match(rule, /padding:8px 13px/);
  assert.match(rule, /border-radius:6px/);
  assert.match(rule, /white-space:normal/);
  assert.match(rule, /text-align:center/);
  assert.match(styles, /\.insights-discovery-topics\{[^}]*flex-wrap:wrap/);
});
test("discovery shortcuts are excluded from the global gradient action styling", () => {
  const exclusions = brandStyles.match(/:not\(\.insights-discovery-topic\)/g) || [];
  assert.equal(exclusions.length, 3);
});
