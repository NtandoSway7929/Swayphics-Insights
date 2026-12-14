import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = "http://127.0.0.1:4173";
const pagePath = "/funding-procurement-readiness-check/";
const browser = await chromium.launch({ headless: true });
let checks = 0;
const check = (condition, message) => {
  assert.ok(condition, message);
  checks += 1;
};
const contrast = (foreground, background) => {
  const luminance = (hex) => {
    const channels = hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16) / 255);
    const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
};
const hexFromRGB = (rgb) => {
  const values = rgb.match(/\d+/g).slice(0, 3).map((value) => Number(value).toString(16).padStart(2, "0"));
  return "#" + values.join("");
};

try {
  const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: baseURL });
  const page = await context.newPage();
  const externalRequests = [];
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("request", (request) => {
    if (new URL(request.url()).hostname.endsWith("supabase.co")) externalRequests.push(request.url());
  });
  await page.route("**/*", async (route) => {
    if (new URL(route.request().url()).origin !== baseURL) return route.abort();
    return route.continue();
  });

  const response = await page.goto(baseURL + pagePath, { waitUntil: "domcontentloaded" });
  check(response?.ok(), "The readiness page responds successfully from the local preview.");
  check(await page.title().then((title) => title.includes("Funding & Procurement Readiness Check")), "The document title is present.");
  check(await page.locator(".readiness-privacy").innerText().then((text) => text.includes("not sent to Swayphics")), "The browser-only privacy explanation is present.");
  check(await page.locator("#insights-cookie-banner").isVisible(), "The cookie notice is available without pre-selecting consent.");

  const cardBackground = await page.locator(".readiness-pathway").first().evaluate((node) => getComputedStyle(node).backgroundColor);
  const cardText = await page.locator(".readiness-pathway .pathway-title").first().evaluate((node) => getComputedStyle(node).color);
  check(cardBackground === "rgb(255, 255, 255)", "Readiness pathway cards retain their white background after shared brand CSS.");
  check(contrast(hexFromRGB(cardText), "#ffffff") >= 4.5, "Readiness pathway title meets WCAG AA normal-text contrast on white.");

  await page.getByRole("button", { name: /Start funding check/i }).click();
  check(await page.locator("#readiness-assessment").isVisible(), "Funding assessment starts.");
  check(await page.locator("#question-text").evaluate((node) => node === document.activeElement), "Focus moves to the first question.");
  check(await page.locator(".readiness-progress-track").getAttribute("aria-valuenow") === "1", "Progress exposes the current question to assistive technology.");
  check(await page.locator("#question-text").evaluate((node) => getComputedStyle(node).outlineStyle !== "none"), "The focused question has a visible focus outline.");

  await page.locator("#next-question").click();
  check(await page.locator("#readiness-validation").innerText().then((text) => text.includes("Choose an answer")), "Required-answer validation prevents unanswered progression.");

  await page.locator('input[name="readiness-answer"][value="1"]').check();
  const primaryBackground = await page.locator("#next-question").evaluate((node) => getComputedStyle(node).backgroundColor);
  const primaryForeground = await page.locator("#next-question").evaluate((node) => getComputedStyle(node).color);
  check(contrast(hexFromRGB(primaryForeground), hexFromRGB(primaryBackground)) >= 4.5, "Primary action text meets WCAG AA normal-text contrast.");
  await page.locator("#next-question").click();
  check(await page.locator("#assessment-counter").innerText() === "Question 2 of 10", "Next advances the question.");
  check(await page.locator(".readiness-progress-track").getAttribute("aria-valuenow") === "2", "Progress value updates on the next question.");

  await page.locator("#previous-question").click();
  check(await page.locator('input[name="readiness-answer"][value="1"]').isChecked(), "Back navigation retains the previous answer.");
  check(await page.locator("#question-text").evaluate((node) => node === document.activeElement), "Back navigation returns focus to the question.");
  await page.locator("#next-question").click();

  for (let index = 1; index < 10; index += 1) {
    await page.locator('input[name="readiness-answer"][value="0"]').check();
    await page.locator("#next-question").click();
  }
  check(await page.locator("#readiness-results").isVisible(), "Funding pathway reaches the results.");
  check(await page.locator("#results-score").innerText() === "1 / 20", "Partial-credit scoring is applied accurately.");
  check(await page.locator("#results-band").innerText() === "Foundations to build", "The lowest score band is displayed.");
  check(await page.locator("#results-actions li").count() === 10, "The action plan includes every area not fully in place.");
  check(await page.locator("#results-guides a").count() === 3, "Funding guidance links are displayed.");
  check(await page.locator("#results-title").evaluate((node) => node === document.activeElement), "Completion moves focus to the results heading.");
  check(await page.locator("#results-title").evaluate((node) => getComputedStyle(node).outlineStyle !== "none"), "The results heading has a visible focus outline.");

  await page.locator("#copy-results").click();
  check((await page.locator("#results-status").innerText()).includes("copied"), "The action plan is copied using the real browser clipboard.");
  const copiedPlan = await page.evaluate(() => navigator.clipboard.readText());
  check(copiedPlan.includes("Preparation indicator: 1 / 20"), "Clipboard contains the generated preparation result.");
  check(copiedPlan.includes("Priority actions:"), "Clipboard contains the prioritised action plan.");

  await page.locator("#restart-assessment").click();
  check(await page.locator(".readiness-start").isVisible(), "Restart returns to pathway selection.");
  check(await page.locator("#pathway-title").evaluate((node) => node === document.activeElement), "Restart returns keyboard focus to pathway selection.");
  await page.getByRole("button", { name: /Start procurement check/i }).click();
  for (let index = 0; index < 10; index += 1) {
    await page.locator('input[name="readiness-answer"][value="2"]').check();
    await page.locator("#next-question").click();
  }
  check(await page.locator("#results-score").innerText() === "20 / 20", "All fully completed procurement answers produce the maximum score.");
  check(await page.locator("#results-band").innerText() === "Preparation indicators in place", "The highest score band is displayed.");
  check(await page.locator("#results-guides a").count() === 3, "Procurement guidance links are displayed.");
  check(externalRequests.length === 0, "Assessment activity makes no Supabase requests.");
  check(pageErrors.length === 0, "No uncaught page JavaScript errors occur.");

  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator("#restart-assessment").click();
  const mobileWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  check(mobileWidth <= 375, "The page has no horizontal overflow at a 375px viewport.");
  const menu = page.locator(".menu-toggle");
  await menu.click();
  check(await menu.getAttribute("aria-expanded") === "true", "Mobile navigation opens and updates its expanded state.");
  await page.keyboard.press("Escape");
  check(await menu.getAttribute("aria-expanded") === "false", "Escape closes the mobile navigation.");

  console.log(`PASS: ${checks} full-page checks passed.`);
  await context.close();
} finally {
  await browser.close();
}
