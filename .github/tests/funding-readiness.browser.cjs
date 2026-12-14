"use strict";

const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const baseURL = "http://127.0.0.1:4173";
const pageURL = `${baseURL}/funding-procurement-readiness-check/`;
let passed = 0;

async function check(label, fn) {
  await fn();
  passed += 1;
  console.log(`PASS ${passed}: ${label}`);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: "reduce"
  });
  await context.grantPermissions(
    ["clipboard-read", "clipboard-write"],
    { origin: baseURL }
  );

  const page = await context.newPage();
  const pageErrors = [];
  const localFailures = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("response", response => {
    if (response.url().startsWith(baseURL) && response.status() >= 400) {
      localFailures.push(`${response.status()} ${response.url()}`);
    }
  });

  try {
    await page.goto(pageURL, { waitUntil: "domcontentloaded" });
    await page.locator("[data-pathway='funding']").waitFor();

    await check("Page title and main heading render", async () => {
      assert.match(await page.title(), /Funding & Procurement Readiness Check/);
      assert.match(await page.locator("h1").innerText(), /funding or procurement opportunities/i);
    });

    await check("Publication assets and page scripts load", async () => {
      await page.waitForFunction(() => {
        const required = [
          "/insights.css",
          "/funding-readiness.css",
          "/brand-gradient.css",
          "/analytics.js",
          "/experience.js",
          "/funding-readiness.js"
        ];
        return required.every(path => Array.from(document.querySelectorAll("link[rel=stylesheet],script[src]"))
          .some(node => (node.href || node.src || "").includes(path)));
      });
      assert.deepEqual(localFailures, []);
      const logo = await page.locator(".insights-brand img").evaluate(img => img.complete && img.naturalWidth > 0);
      assert.equal(logo, true);
    });

    await check("Both pathways are available and initially unselected", async () => {
      assert.equal(await page.locator("[data-pathway]").count(), 2);
      assert.equal(await page.locator("[data-pathway='funding']").getAttribute("aria-pressed"), "false");
      assert.equal(await page.locator("[data-pathway='procurement']").getAttribute("aria-pressed"), "false");
    });

    await page.locator("[data-pathway='funding']").click();

    await check("Funding starts on question one with an accessible progress value", async () => {
      assert.equal(await page.locator("#assessment-counter").innerText(), "Question 1 of 10");
      assert.equal(await page.locator(".readiness-progress-track").getAttribute("aria-valuenow"), "1");
      assert.equal(await page.locator("#question-text").evaluate(node => document.activeElement === node), true);
    });

    await check("The question requires an answer before proceeding", async () => {
      await page.locator("#next-question").click();
      assert.match(await page.locator("#readiness-validation").innerText(), /choose an answer/i);
      assert.equal(await page.locator("#assessment-counter").innerText(), "Question 1 of 10");
    });

    await page.getByLabel("In place").check();
    await page.locator("#next-question").click();

    await check("Forward navigation advances and announces the next question", async () => {
      assert.equal(await page.locator("#assessment-counter").innerText(), "Question 2 of 10");
      assert.equal(await page.locator(".readiness-progress-track").getAttribute("aria-valuenow"), "2");
      assert.equal(await page.locator("#question-text").evaluate(node => document.activeElement === node), true);
    });

    await page.getByLabel("In progress").check();
    await page.locator("#previous-question").click();

    await check("Back navigation restores the previous answer", async () => {
      assert.equal(await page.getByLabel("In place").isChecked(), true);
      assert.equal(await page.locator("#assessment-counter").innerText(), "Question 1 of 10");
    });

    await page.locator("#next-question").click();
    await check("The second answer is retained when navigating forward again", async () => {
      assert.equal(await page.getByLabel("In progress").isChecked(), true);
    });
    await page.locator("#next-question").click();
    assert.equal(await page.locator("#assessment-counter").innerText(), "Question 3 of 10");

    for (let questionNumber = 3; questionNumber <= 10; questionNumber += 1) {
      assert.equal(await page.locator("#assessment-counter").innerText(), `Question ${questionNumber} of 10`);
      await page.getByLabel("Not yet").check();
      await page.locator("#next-question").click();
    }

    await check("Funding result calculates partial credit correctly", async () => {
      assert.equal(await page.locator("#readiness-results").isVisible(), true);
      assert.equal(await page.locator("#results-score").innerText(), "3 / 20");
      assert.equal(await page.locator("#results-band").innerText(), "Foundations to build");
      assert.equal(await page.locator("#results-actions li").count(), 9);
      assert.equal(await page.locator("#results-strengths li").count(), 1);
      assert.equal(await page.locator("#results-title").evaluate(node => document.activeElement === node), true);
    });

    await check("Funding guidance links point to the expected resources", async () => {
      const links = await page.locator("#results-guides a").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")));
      assert.deepEqual(links, [
        "/prepare-small-business-for-funding-south-africa/",
        "/assess-business-funding-opportunity-south-africa/",
        "/funding-documents-small-business-south-africa/"
      ]);
    });

    await page.locator("#copy-results").click();
    await check("The action plan copies through the browser clipboard", async () => {
      assert.match(await page.locator("#results-status").innerText(), /copied/i);
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      assert.match(copied, /Preparation indicator: 3 \/ 20/);
      assert.match(copied, /Priority actions:/);
    });

    await page.locator("#restart-assessment").click();
    await check("Restart returns focus to pathway selection and resets state", async () => {
      assert.equal(await page.locator("#readiness-results").isHidden(), true);
      assert.equal(await page.locator("#readiness-assessment").isHidden(), true);
      assert.equal(await page.locator("#pathway-title").evaluate(node => document.activeElement === node), true);
      assert.equal(await page.locator("[data-pathway='funding']").getAttribute("aria-pressed"), "false");
    });

    await page.locator("[data-pathway='procurement']").click();
    for (let i = 0; i < 10; i += 1) {
      await page.getByLabel("Not sure").check();
      await page.locator("#next-question").click();
    }

    await check("Procurement result handles all 'Not sure' answers as zero", async () => {
      assert.equal(await page.locator("#results-score").innerText(), "0 / 20");
      assert.equal(await page.locator("#results-band").innerText(), "Foundations to build");
      assert.equal(await page.locator("#results-actions li").count(), 10);
      assert.equal(await page.locator("#results-strengths li").count(), 1);
    });

    await check("Procurement guidance includes the official CSD and City of Johannesburg RFQ links", async () => {
      const links = await page.locator("#results-guides a").evaluateAll(nodes => nodes.map(node => node.href));
      assert.equal(links.some(link => link === "https://secure.csd.gov.za/"), true);
      assert.equal(links.some(link => link === "https://www.joburg.org.za/joburg-for-business/tenders-and-quotations/request-for-quotations/"), true);
    });

    await page.setViewportSize({ width: 375, height: 812 });
    await page.locator("#restart-assessment").click();

    await check("Mobile pathway cards and answer options use a single column", async () => {
      await page.locator("[data-pathway='funding']").click();
      const columns = await page.locator(".readiness-options").evaluate(node => getComputedStyle(node).gridTemplateColumns.trim().split(/\s+/).length);
      assert.equal(columns, 1);
      const cards = await page.locator(".readiness-pathways").evaluate(node => getComputedStyle(node).gridTemplateColumns.trim().split(/\s+/).length);
      assert.equal(cards, 1);
      assert.equal(await page.locator("#question-text").isVisible(), true);
    });

    await page.reload({ waitUntil: "domcontentloaded" });
    await check("Keyboard activation starts the assessment and transfers focus to its question", async () => {
      await page.locator("[data-pathway='procurement']").focus();
      await page.keyboard.press("Enter");
      assert.equal(await page.locator("#question-text").evaluate(node => document.activeElement === node), true);
    });

    await check("No uncaught page errors or failed local requests occurred", async () => {
      assert.deepEqual(pageErrors, []);
      assert.deepEqual(localFailures, []);
    });

    console.log(`\nRESULT: ${passed} browser checks passed.`);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
