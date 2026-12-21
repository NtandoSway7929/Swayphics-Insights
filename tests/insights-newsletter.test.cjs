"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "newsletter.css"), "utf8");
const client = fs.readFileSync(path.join(root, "newsletter.js"), "utf8");
const linkGuard = fs.readFileSync(path.join(root, "newsletter-link-guard.js"), "utf8");

const articlePages = [
  "assess-business-funding-opportunity-south-africa/index.html",
  "build-customer-loyalty-repeat-business-small-business-south-africa/index.html",
  "build-realistic-sales-forecast-small-business-south-africa/index.html",
  "build-simple-customer-service-process-small-business-south-africa/index.html",
  "business-record-keeping-small-business-south-africa/index.html",
  "calculate-break-even-point-realistic-sales-targets-small-business-south-africa/index.html",
  "calculate-profit-margins-small-business-profitability-south-africa/index.html",
  "calculate-small-business-costs-set-sustainable-prices-south-africa/index.html",
  "cash-flow-forecast-small-business-south-africa/index.html",
  "create-small-business-budget-monitor-actual-performance-south-africa/index.html",
  "financial-statements-management-accounts-small-business-south-africa/index.html",
  "funding-documents-small-business-south-africa/index.html",
  "google-business-profile-local-visibility/index.html",
  "grants-loans-blended-finance-south-africa/index.html",
  "how-to-ask-customers-for-google-reviews/index.html",
  "improve-small-business-sales-conversion-small-business-south-africa/index.html",
  "improve-working-capital-small-business-stock-debtors-creditors-south-africa/index.html",
  "map-customer-journey-identify-customer-drop-off-small-business-south-africa/index.html",
  "manage-late-customer-payments-small-business-south-africa/index.html",
  "measure-customer-satisfaction-improve-customer-experience-small-business-south-africa/index.html",
  "prepare-small-business-for-funding-south-africa/index.html",
  "professional-quotations-invoices-small-business-south-africa/index.html",
  "read-use-financial-ratios-small-business-decisions-south-africa/index.html",
  "set-small-business-payment-terms-deposits-milestones-south-africa/index.html",
  "website-checklist-for-small-business/index.html",
  "why-branding-is-more-than-a-logo/index.html",
];

function channel(hex) {
  const value = Number.parseInt(hex, 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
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

test("Insights homepage has one complete, explicit-consent newsletter form", () => {
  assert.match(home, /<section class="newsletter-signup newsletter-home" id="newsletter"/);
  assert.match(home, /data-newsletter-form data-source="insights"/);
  assert.match(home, /id="newsletter-email" name="email" type="email"[^>]*required/);
  assert.match(home, /id="newsletter-consent" name="consent" type="checkbox" required/);
  assert.match(home, /I agree to receive The Swayphics Edit by email/);
  assert.match(home, /https:\/\/swayphics\.co\.za\/privacy-policy\//);
  assert.match(home, /name="website" type="text" tabindex="-1" autocomplete="off"/);
  assert.match(home, /data-newsletter-status role="status" aria-live="polite"/);
  assert.match(home, /You will be asked to confirm your email address before the subscription becomes active/);
  assert.match(home, /newsletter\.css\?v=20261221-clean-ui-1/);
  assert.match(home, /newsletter\.js\?v=20261218-double-opt-in-1/);
  assert.match(home, /newsletter-link-guard\.js\?v=20261218-1/);
  assert.ok(home.indexOf("newsletter-link-guard.js") < home.indexOf("/analytics.js"));
});

test("all published article pages load the shared signup client and stylesheet", () => {
  assert.equal(articlePages.length, 26);
  for (const relativePath of articlePages) {
    const html = fs.readFileSync(path.join(root, relativePath), "utf8");
    assert.match(html, /class="article-content"/, relativePath + " must retain its article reading container");
    assert.match(html, /newsletter\.css\?v=20261221-clean-ui-1/, relativePath + " must load newsletter styling");
    assert.match(html, /newsletter\.js\?v=20261218-double-opt-in-1/, relativePath + " must load the shared newsletter client");
    assert.match(html, /newsletter-link-guard\.js\?v=20261218-1/, relativePath + " must load the early token guard");
    const guardIndex = html.indexOf("newsletter-link-guard.js");
    const analyticsIndex = html.indexOf("analytics.js");
    if (analyticsIndex >= 0) assert.ok(guardIndex < analyticsIndex, relativePath + " must scrub newsletter tokens before analytics");
    assert.equal((html.match(/newsletter\.js\?v=20261218-double-opt-in-1/g) || []).length, 1);
  }
});

test("article signups follow the article content and related reading before the reader community", () => {
  assert.ok(client.includes('document.querySelector(".article-content")'));
  assert.ok(client.includes('document.querySelector(".insights-community")'));
  assert.match(client, /community\.parentNode\.insertBefore\(section, community\)/);
  assert.match(client, /data-source="article"/);
  assert.match(client, /articleForm\.dataset\.sourcePath = window\.location\.pathname/);
  assert.match(client, /https:\/\/swayphics\.co\.za\/privacy-policy\//);
});

test("article signup copy states the weekly email cadence", () => {
  assert.match(client, /Receive a thoughtful weekly selection of practical business guidance/);
  assert.match(client, /Free to join\. Sent weekly\./);
  assert.doesNotMatch(client, /monthly/i);
  assert.match(home, /Delivered every Monday/);
});

test("the client supports explicit confirmation, unsubscribe and retry-after feedback", () => {
  assert.match(client, /newsletter_action/);
  assert.match(client, /showConfirmation\(\)/);
  assert.match(client, /call\(\{ action: "confirm", token: token \}\)/);
  assert.match(client, /button\.addEventListener\("click"/);
  assert.match(client, /showUnsubscribe\(\)/);
  assert.match(client, /call\(\{ action: "unsubscribe", token: token \}\)/);
  assert.match(client, /error\.retryAfter/);
  assert.match(client, /Please check your inbox and confirm your subscription/);
  assert.match(client, /https:\/\/insights\.swayphics\.co\.za\/#newsletter/);
});

test("the early URL guard removes one-time tokens before analytics can observe the page URL", () => {
  assert.match(linkGuard, /new URLSearchParams\(window\.location\.search\)/);
  assert.match(linkGuard, /#newsletter-\(confirm\|unsubscribe\)/);
  assert.match(linkGuard, /var fragmentMatch = hash\.match/);
  assert.match(linkGuard, /var cleanHash = fragmentMatch \? "" : hash/);
  assert.match(linkGuard, /window\.swayphicsNewsletterLink = Object\.freeze/);
  assert.match(linkGuard, /params\.delete\("newsletter_action"\)/);
  assert.match(linkGuard, /params\.delete\("token"\)/);
  assert.match(linkGuard, /window\.history\.replaceState/);
  assert.match(client, /window\.swayphicsNewsletterLink \|\| \{\}/);
});

test("newsletter form colours meet WCAG AA normal-text contrast on their actual surfaces", () => {
  assert.ok(contrastRatio("#626B78", "#FFFFFF") >= 4.5, "placeholder text must meet 4.5:1");
  assert.ok(contrastRatio("#646C78", "#F7F8FA") >= 4.5, "supporting note must meet 4.5:1");
  assert.ok(contrastRatio("#555D69", "#F7F8FA") >= 4.5, "intro copy must meet 4.5:1");
  assert.ok(contrastRatio("#515966", "#F7F8FA") >= 4.5, "consent text must meet 4.5:1");
  assert.ok(contrastRatio("#244A9C", "#F7F8FA") >= 4.5, "privacy link must meet 4.5:1");
  assert.ok(contrastRatio("#FFFFFF", "#002096") >= 4.5, "button text must meet 4.5:1");
  assert.ok(css.includes(".newsletter-confirm-button:focus-visible"));
  assert.ok(css.includes(".newsletter-input-row input:focus-visible"));
});

test("the confirmation and unsubscribe panels do not introduce a second page-level heading", () => {
  assert.match(client, /<h2 id="newsletter-confirm-title">Confirm your subscription\.<\/h2>/);
  assert.match(client, /<h2>Manage your subscription\.<\/h2>/);
  assert.match(css, /\.newsletter-confirm-panel h2/);
  assert.match(css, /\.newsletter-unsubscribe-panel h2/);
});

test("the homepage signup follows the complete article list and remains outside article cards", () => {
  const signup = home.indexOf('<section class="newsletter-signup newsletter-home"');
  const mainClose = home.indexOf("</main>", signup);
  const lastArticleClose = home.lastIndexOf("</article>", signup);
  const lastArticleListClose = home.lastIndexOf("</section>", signup);

  assert.ok(signup >= 0, "the homepage newsletter section should exist");
  assert.ok(lastArticleClose >= 0 && lastArticleClose < signup);
  assert.ok(lastArticleListClose > lastArticleClose && lastArticleListClose < signup);
  assert.ok(mainClose > signup, "the signup remains inside the main landmark");
  assert.match(
    home.slice(lastArticleClose, signup),
    /<\/article>[\s\S]*<\/section>\s*$/,
    "the final article and its list wrapper must close before the signup"
  );
});


test("Insights homepage labels, footer text and editorial links meet WCAG AA", () => {
  const insightsCss = fs.readFileSync(path.join(root, "insights.css"), "utf8");
  const brandCss = fs.readFileSync(path.join(root, "brand-gradient.css"), "utf8");

  const luminance = (hex) => {
    const channels = hex.replace("#", "").match(/../g).map((value) => parseInt(value, 16) / 255);
    const linear = channels.map((value) =>
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    );
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const contrast = (foreground, background) => {
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };

  assert.ok(contrast("#6841bd", "#ffffff") >= 4.5, "editorial text links meet 4.5:1");
  assert.ok(contrast("#6d737e", "#ffffff") >= 4.5, "topic labels meet 4.5:1");
  for (const footerBackground of ["#f5efff", "#e8fbfc"]) {
    assert.ok(contrast("#555b66", footerBackground) >= 4.5, "footer supporting copy meets 4.5:1 on the violet and cyan tints");
    assert.ok(contrast("#343944", footerBackground) >= 4.5, "footer links meet 4.5:1 on the violet and cyan tints");
    assert.ok(contrast("#6841bd", footerBackground) >= 4.5, "footer section labels meet 4.5:1 on the violet and cyan tints");
    assert.ok(contrast("#242630", footerBackground) >= 4.5, "footer Studio CTA text meets 4.5:1 on the violet and cyan tints");
  }
  assert.match(insightsCss, /\.topic-label\{color:#6d737e/);
  assert.match(insightsCss, /\.insights-footer\{[^}]*background:var\(--insights-gradient-soft\)/);
  assert.match(insightsCss, /\.insights-footer::before\{[^}]*background:var\(--insights-gradient\)/);
  assert.match(insightsCss, /\.footer-description\{[^}]*color:#555b66/);
  assert.match(insightsCss, /\.footer-link-group h2\{[^}]*color:#6841bd/);
  assert.doesNotMatch(insightsCss, /\.footer-brand::after\s*\{/);
  assert.doesNotMatch(insightsCss, /\.footer-link-group h2\{[^}]*border-left/);
  assert.match(insightsCss, /\.footer-group-note\{[^}]*color:#6841bd/);
  assert.match(insightsCss, /\.footer-studio-link\{[^}]*var\(--insights-gradient\)/);
  assert.match(brandCss, /color: #6841bd !important;/);
  assert.match(brandCss, /linear-gradient\(90deg, #8c52ff 0%, #5ce1e6 100%\)/);

  const pages = [
    path.join(root, "index.html"),
    ...articlePages.map((relativePath) => path.join(root, relativePath))
  ];
  for (const pagePath of pages) {
    const html = fs.readFileSync(pagePath, "utf8");
    const expectedInsightsStylesheet = pagePath === path.join(root, "index.html")
      ? '/insights.css?v=20261221-tool-promo-mobile-spacing-1'
      : '/insights.css?v=20261221-tool-promo-mobile-spacing-1';
    assert.ok(html.includes(expectedInsightsStylesheet), pagePath + " must use the refreshed Insights stylesheet");
    assert.ok(html.includes('/brand-gradient.css?v=20261221-clean-ui-1'), pagePath + " must use the refreshed brand stylesheet");
  }
});
