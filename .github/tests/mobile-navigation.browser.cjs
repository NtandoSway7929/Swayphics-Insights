"use strict";

const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const baseURL = "http://127.0.0.1:4173";
const pages = [
  "/",
  "/manage-late-customer-payments-small-business-south-africa/",
  "/funding-business-opportunities/",
  "/funding-business-opportunities/verification-method/",
  "/funding-business-opportunities/opportunity/",
  "/business-presence-check/"
];
const widths = [320, 375, 768, 900];
let passed = 0;

async function check(label, action) {
  await action();
  passed += 1;
  console.log("PASS " + passed + ": " + label);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 375, height: 800 },
    reducedMotion: "reduce"
  });
  const pageErrors = [];
  const failedLocalRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("response", response => {
    if (response.url().startsWith(baseURL) && response.status() >= 400) {
      failedLocalRequests.push(response.status() + " " + response.url());
    }
  });

  try {
    for (const path of pages) {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(baseURL + path, { waitUntil: "domcontentloaded" });
        await page.waitForFunction(() => {
          const toggle = document.querySelector(".menu-toggle");
          const navigation = document.querySelector(".primary-navigation");
          return document.readyState !== "loading" && toggle && navigation;
        });

        if (path === "/" && width <= 680) {
          await check("homepage tool callouts have comfortable mobile spacing at " + width + "px", async () => {
            const layout = await page.locator(".insights-tool-promo").evaluateAll(sections => sections.map(section => {
              const sectionRect = section.getBoundingClientRect();
              const style = getComputedStyle(section);
              const paddingLeft = Number.parseFloat(style.paddingLeft);
              const paddingRight = Number.parseFloat(style.paddingRight);
              const textPanel = section.querySelector(":scope > div");
              const heading = section.querySelector("h2");
              const paragraph = section.querySelector("p");
              const link = section.querySelector(":scope > a");
              const rect = node => {
                const value = node.getBoundingClientRect();
                return { left: value.left, right: value.right, top: value.top, bottom: value.bottom, width: value.width };
              };
              return {
                section: rect(section),
                paddingLeft,
                paddingRight,
                panel: rect(textPanel),
                heading: rect(heading),
                paragraph: rect(paragraph),
                link: rect(link)
              };
            }));
            assert.equal(layout.length, 2, "both homepage callouts must be present");
            for (const card of layout) {
              const contentLeft = card.section.left + card.paddingLeft;
              const contentRight = card.section.right - card.paddingRight;
              const contentWidth = card.section.width - card.paddingLeft - card.paddingRight;
              assert.ok(card.paddingLeft >= 16, "callout needs at least 16px left padding");
              assert.ok(card.paddingRight >= 16, "callout needs at least 16px right padding");
              assert.ok(card.panel.width >= contentWidth - 1, "callout text must use the available inner width");
              for (const item of [card.heading, card.paragraph, card.link]) {
                assert.ok(item.width > 0, "callout content must have a measurable width");
                assert.ok(item.left >= contentLeft - 1, "callout content must clear the left inner edge");
                assert.ok(item.right <= contentRight + 1, "callout content must clear the right inner edge");
              }
              assert.ok(card.link.top - card.paragraph.bottom >= 8, "callout link must have breathing room after the description");
            }
            const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
            assert.ok(documentWidth <= width, `Homepage overflows horizontally at ${width}px: ${documentWidth}px.`);
          });
        }

        const toggle = page.locator(".menu-toggle");
        const navigation = page.locator(".primary-navigation");

        if (width <= 900) {
          await check(path + " at " + width + "px shows a visible 44px menu toggle", async () => {
            assert.equal(await toggle.isVisible(), true);
            const dimensions = await toggle.evaluate(node => {
              const rect = node.getBoundingClientRect();
              const style = getComputedStyle(node);
              const bar = node.querySelector("span");
              const barStyle = getComputedStyle(bar);
              const topBarStyle = getComputedStyle(node, "::before");
              const spans = node.querySelectorAll("span");
              return {
                width: rect.width,
                height: rect.height,
                barWidth: Number.parseFloat(barStyle.width),
                barHeight: Number.parseFloat(barStyle.height),
                barCount: spans.length + Number(topBarStyle.content !== "none" && topBarStyle.display !== "none"),
                topBarHeight: Number.parseFloat(topBarStyle.height),
                barColor: barStyle.backgroundColor,
                border: style.borderTopWidth
              };
            });
            assert.equal(dimensions.width, 44);
            assert.equal(dimensions.height, 44);
            assert.equal(dimensions.barWidth, 18);
            assert.equal(dimensions.barHeight, 2);
            assert.equal(dimensions.barCount, 3);
            assert.equal(dimensions.topBarHeight, 2);
            assert.notEqual(dimensions.barColor, "rgba(0, 0, 0, 0)");
            assert.equal(dimensions.border, "1px");
          });

          await check(path + " at " + width + "px opens and exposes its navigation", async () => {
            assert.equal(await navigation.isVisible(), false);
            await toggle.click();
            await navigation.waitFor({ state: "visible" });
            assert.equal(await toggle.getAttribute("aria-expanded"), "true");
            assert.equal(await toggle.getAttribute("aria-label"), "Close navigation");
            const iconState = await toggle.evaluate(node => ({
              top: getComputedStyle(node, "::before").transform,
              middleOpacity: getComputedStyle(node.querySelector("span")).opacity,
              bottom: getComputedStyle(node.querySelectorAll("span")[1]).transform
            }));
            assert.notEqual(iconState.top, "none");
            assert.equal(iconState.middleOpacity, "0");
            assert.notEqual(iconState.bottom, "none");
            assert.equal(await page.locator(".insights-header").evaluate(node => node.classList.contains("menu-open")), true);
            assert.equal(await navigation.evaluate(node => node.classList.contains("is-open")), false);
            const zIndexes = await page.evaluate(() => ({
              header: getComputedStyle(document.querySelector(".insights-header")).zIndex,
              navigation: getComputedStyle(document.querySelector(".primary-navigation")).zIndex
            }));
            assert.ok(Number(zIndexes.header) > 0);
            assert.ok(Number(zIndexes.navigation) > 0);
          });

          await check(path + " at " + width + "px closes on Escape and restores focus", async () => {
            await page.keyboard.press("Escape");
            await navigation.waitFor({ state: "hidden" });
            assert.equal(await toggle.getAttribute("aria-expanded"), "false");
            assert.equal(await toggle.getAttribute("aria-label"), "Open navigation");
            assert.equal(await toggle.evaluate(node => document.activeElement === node), true);
          });

          await check(path + " at " + width + "px closes after an outside click", async () => {
            await toggle.click();
            await navigation.waitFor({ state: "visible" });
            await page.evaluate(() => {
              document.body.dispatchEvent(new MouseEvent("click", { bubbles: true }));
            });
            await navigation.waitFor({ state: "hidden" });
            assert.equal(await toggle.getAttribute("aria-expanded"), "false");
          });
        } else {
          await check(path + " at " + width + "px uses desktop navigation", async () => {
            assert.equal(await toggle.isVisible(), false);
            assert.equal(await navigation.isVisible(), true);
            assert.equal(await page.locator(".insights-header").evaluate(node => node.classList.contains("menu-open")), false);
          });
        }
      }
    }

    await check("all tested pages load the cache-busted shared navigation assets without local errors", async () => {
      assert.deepEqual(pageErrors, []);
      assert.deepEqual(failedLocalRequests, []);
      const assets = await page.evaluate(() => ({
        stylesheet: document.querySelector('link[href*="/insights.css"]')?.getAttribute("href"),
        navigation: document.querySelector('script[src*="/navigation.js"]')?.getAttribute("src")
      }));
      assert.match(assets.stylesheet || "", /20261221-tool-promo-mobile-spacing-1/);
      assert.match(assets.navigation || "", /20261221-mobile-nav-fix-1/);
    });
  } finally {
    await browser.close();
  }

  console.log("Mobile navigation browser checks passed: " + passed);
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
