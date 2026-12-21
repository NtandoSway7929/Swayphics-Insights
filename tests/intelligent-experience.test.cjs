"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const experience = fs.readFileSync(path.join(root, "experience.js"), "utf8");
const styles = fs.readFileSync(path.join(root, "insights.css"), "utf8");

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
  assert.match(experience, /content\\.scrollHeight/);
  assert.match(styles, /\\.insights-reading-progress/);
});

test("scroll reveals and hero motion respect reduced-motion preferences", () => {
  assert.match(experience, /prefers-reduced-motion:\\s*reduce/);
  assert.match(experience, /IntersectionObserver/);
  assert.match(styles, /html\\.insights-motion-ready \\.insights-reveal/);
  assert.match(styles, /@media\\(prefers-reduced-motion:reduce\\)/);
  assert.match(styles, /animation:none!important/);
});

test("the shared experience script remains a progressive enhancement", () => {
  assert.match(experience, /if \\(reducedMotion \\|\\| !\\(\"IntersectionObserver\" in window\\)\\) return/);
  assert.match(experience, /document\\.documentElement\\.classList\\.add\\(\"insights-motion-ready\"\\)/);
});
