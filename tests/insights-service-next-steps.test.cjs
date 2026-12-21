"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const css = fs.readFileSync(path.join(root, "insights.css"), "utf8");

const articles = [
  {
    file: "why-branding-is-more-than-a-logo/index.html",
    href: "https://swayphics.co.za/services/brand-identity/",
    heading: "Turn the principles into a consistent brand identity.",
    label: "Explore Brand Identity"
  },
  {
    file: "website-checklist-for-small-business/index.html",
    href: "https://swayphics.co.za/services/website-design/",
    heading: "Need to put the website checklist into practice?",
    label: "Explore Website Design"
  },
  {
    file: "google-business-profile-local-visibility/index.html",
    href: "https://swayphics.co.za/services/google-business-profile/",
    heading: "Would structured support with your Business Profile help?",
    label: "Explore Google Business Profile support"
  },
  {
    file: "how-to-ask-customers-for-google-reviews/index.html",
    href: "https://swayphics.co.za/services/review-collection/",
    heading: "Make honest review requests easier to repeat.",
    label: "Explore the Review Collection System"
  }
];

function channel(value) {
  const number = Number.parseInt(value, 16) / 255;
  return number <= 0.04045 ? number / 12.92 : ((number + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const value = hex.replace("#", "");
  assert.match(value, /^[0-9a-f]{6}$/i);
  return 0.2126 * channel(value.slice(0, 2))
    + 0.7152 * channel(value.slice(2, 4))
    + 0.0722 * channel(value.slice(4, 6));
}

function contrastRatio(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("each relevant guide has one contextual Studio service link after Related reading", () => {
  for (const article of articles) {
    const html = fs.readFileSync(path.join(root, article.file), "utf8");
    const start = html.indexOf('<section class="article-service-next-step"');
    const end = html.indexOf("</section>", start);
    const relatedStart = html.indexOf('<section class="article-related"');
    const relatedEnd = html.indexOf("</section>", relatedStart);
    const community = html.indexOf('<section class="insights-community"');

    assert.ok(start >= 0 && end > start, article.file + " must contain its service next-step section");
    assert.ok(relatedStart >= 0 && relatedEnd > relatedStart, article.file + " must preserve related reading");
    assert.ok(start > relatedEnd, article.file + " must place the service link after related reading");
    assert.ok(community > end, article.file + " must keep the reader community after the optional service link");

    const section = html.slice(start, end);
    assert.equal((html.match(/class="article-service-next-step"/g) || []).length, 1);
    assert.ok(section.includes("<h2 id=") && section.includes(article.heading), article.file + " must show its contextual heading");
    assert.ok(section.includes('href="' + article.href + '"'), article.file + " must link to the relevant service page");
    assert.ok(section.includes(article.label), article.file + " must use its clear service link label");
    assert.doesNotMatch(section, /<form\b|email address|subscribe|limited-time|discount/i, article.file + " must remain an editorial next step, not an email capture or promotion");
  }
});

test("the contextual link styling remains restrained and readable", () => {
  for (const selector of [
    ".article-service-next-step{",
    "width:min(710px,100%);",
    "margin:38px auto 0;",
    "color:#646a75;",
    "color:#5d3ca7;",
    "text-underline-offset:4px;"
  ]) assert.ok(css.includes(selector), "missing editorial service-link style: " + selector);

  assert.ok(contrastRatio("#646A75", "#FFFFFF") >= 4.5, "body and label text must meet WCAG AA on white");
  assert.ok(contrastRatio("#5D3CA7", "#FFFFFF") >= 4.5, "the service link must meet WCAG AA on white");
  const sectionStyle = css.slice(css.lastIndexOf(".article-service-next-step{"));
  assert.doesNotMatch(sectionStyle, /border-(?:top|bottom|left|right)\\s*:/, "the service link must not use a decorative divider");
  assert.doesNotMatch(sectionStyle, /background:|box-shadow:|border-radius:/, "the service link must not become a promotional card");
});
