import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pages = [
  "assess-business-funding-opportunity-south-africa/index.html",
  "build-customer-loyalty-repeat-business-small-business-south-africa/index.html",
  "build-realistic-sales-forecast-small-business-south-africa/index.html",
  "build-simple-customer-service-process-small-business-south-africa/index.html",
  "business-briefing/cash-flow-growth/index.html",
  "business-presence-check/index.html",
  "business-record-keeping-small-business-south-africa/index.html",
  "calculate-break-even-point-realistic-sales-targets-small-business-south-africa/index.html",
  "calculate-profit-margins-small-business-profitability-south-africa/index.html",
  "calculate-small-business-costs-set-sustainable-prices-south-africa/index.html",
  "cash-flow-forecast-small-business-south-africa/index.html",
  "create-small-business-budget-monitor-actual-performance-south-africa/index.html",
  "editorial-standards/index.html",
  "financial-statements-management-accounts-small-business-south-africa/index.html",
  "funding-documents-small-business-south-africa/index.html",
  "google-business-profile-local-visibility/index.html",
  "grants-loans-blended-finance-south-africa/index.html",
  "how-to-ask-customers-for-google-reviews/index.html",
  "improve-small-business-sales-conversion-small-business-south-africa/index.html",
  "improve-working-capital-small-business-stock-debtors-creditors-south-africa/index.html",
  "index.html",
  "manage-late-customer-payments-small-business-south-africa/index.html",
  "map-customer-journey-identify-customer-drop-off-small-business-south-africa/index.html",
  "measure-customer-satisfaction-improve-customer-experience-small-business-south-africa/index.html",
  "prepare-small-business-for-funding-south-africa/index.html",
  "professional-quotations-invoices-small-business-south-africa/index.html",
  "read-use-financial-ratios-small-business-decisions-south-africa/index.html",
  "set-small-business-payment-terms-deposits-milestones-south-africa/index.html",
  "website-checklist-for-small-business/index.html",
  "why-branding-is-more-than-a-logo/index.html"
];

const [widget, experience, styles] = await Promise.all([
  readFile(new URL("../innerme.js", import.meta.url), "utf8"),
  readFile(new URL("../experience.js", import.meta.url), "utf8"),
  readFile(new URL("../innerme.css", import.meta.url), "utf8")
]);

function luminance(hex) {
  const value = hex.replace("#", "");
  const rgb = [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255);
  const linear = (channel) => channel <= 0.04045
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4;
  return 0.2126 * linear(rgb[0]) + 0.7152 * linear(rgb[1]) + 0.0722 * linear(rgb[2]);
}

function contrast(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("InnerMe sends only public-chat data and the allowlisted Insights context", () => {
  assert.match(widget, /action:\s*"public_chat"/);
  assert.match(widget, /surface:\s*"insights"/);
  assert.match(widget, /task:\s*"general_chat"/);
  assert.match(widget, /data-article-slug/);
  assert.match(widget, /x-innerme-session/);
  assert.match(widget, /credentials:\s*"omit"/);
  assert.match(widget, /redirect:\s*"error"/);
  assert.match(widget, /MAX_MESSAGE_CHARS\s*=\s*1400/);
  assert.match(widget, /MAX_HISTORY_MESSAGES\s*=\s*8/);
  assert.doesNotMatch(widget, /Authorization\s*:/);
  assert.doesNotMatch(widget, /apikey\s*:/i);
  assert.doesNotMatch(widget, /localStorage\.setItem\([^\n]*history/i);
  assert.doesNotMatch(widget, /localStorage\.setItem\([^\n]*message/i);
});

test("the common Insights experience loader mounts InnerMe without overwriting page scripts", () => {
  assert.match(experience, /\/innerme\.css\?v=20261217-1/);
  assert.match(experience, /\/innerme\.js\?v=20261217-1/);
  assert.match(experience, /data-innerme-widget-style/);
  assert.match(experience, /data-innerme-widget-script/);
});

test("all 30 published Insights pages load the InnerMe widget", async () => {
  for (const path of pages) {
    const html = await readFile(new URL("../" + path, import.meta.url), "utf8");
    const usesSharedLoader = html.includes("/experience.js");
    const loadsDirectly = html.includes("/innerme.js?v=20261217-1");
    assert.ok(usesSharedLoader || loadsDirectly, path + " must load InnerMe");
    if (path === "editorial-standards/index.html") {
      assert.ok(loadsDirectly, "The standalone editorial standards page must load InnerMe directly");
      assert.ok(html.includes("/innerme.css?v=20261217-1"), "The standalone page must load widget styles");
    }
  }
});

test("InnerMe foreground/background pairs meet WCAG AA for normal text", () => {
  assert.ok(contrast("#ffffff", "#252936") >= 4.5, "Launcher label contrast");
  assert.ok(contrast("#242630", "#ffffff") >= 4.5, "Panel body contrast");
  assert.ok(contrast("#4e5260", "#f7f6fb") >= 4.5, "Privacy notice contrast");
  assert.ok(contrast("#626978", "#ffffff") >= 4.5, "Input placeholder contrast");
  assert.ok(contrast("#6841bd", "#ffffff") >= 4.5, "Accent label contrast");
});
