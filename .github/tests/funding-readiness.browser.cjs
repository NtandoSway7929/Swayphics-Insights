"use strict";

const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const baseURL = "http://127.0.0.1:4173";
const pageURL = `${baseURL}/funding-procurement-readiness-check/`;
let passed = 0;


function getRgbChannels(color) {
  const open = color.indexOf("(");
  const close = color.lastIndexOf(")");
  const values = open >= 0 && close > open
    ? color.slice(open + 1, close).split(",").map(value => Number(value.trim()))
    : [];
  assert.ok(values.length >= 3 && values.slice(0, 3).every(Number.isFinite), `Unable to parse computed colour: ${color}`);
  return values.slice(0, 3).map(value => value / 255);
}

function relativeLuminance(color) {
  const channels = getRgbChannels(color).map(value =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foreground, background) {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

async function accessibilityCheck(page, label) {
  await check(label, async () => {
    const result = await page.evaluate(async () => {
      const audit = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]
        }
      });
      return {
        violations: audit.violations.map(item => ({
          id: item.id,
          impact: item.impact,
          description: item.description,
          nodes: item.nodes.map(node => ({
            target: node.target,
            summary: node.failureSummary
          }))
        })),
        incomplete: audit.incomplete.map(item => ({
          id: item.id,
          nodes: item.nodes.map(node => ({
            target: node.target,
            summary: node.failureSummary,
            checks: [...node.any, ...node.all, ...node.none].map(check => check.message)
          }))
        }))
      };
    });
    assert.deepEqual(result.violations, [], JSON.stringify(result.violations, null, 2));
    if (result.incomplete.length) {
      console.log("Axe items requiring manual review: " + JSON.stringify(result.incomplete));
    } else {
      console.log("Axe manual-review candidates: none");
    }
  });
}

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
  const supabaseRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (request.url().includes(".supabase.co/")) supabaseRequests.push(request.url());
  });
  page.on("response", response => {
    if (response.url().startsWith(baseURL) && response.status() >= 400) {
      localFailures.push(`${response.status()} ${response.url()}`);
    }
  });

  try {
    await page.goto(pageURL, { waitUntil: "domcontentloaded" });
    await page.locator("[data-pathway='funding']").waitFor();
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });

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

    await check("Readiness cards and primary actions retain WCAG AA contrast after shared branding loads", async () => {
      const card = await page.locator(".readiness-pathway").first().evaluate(node => ({
        background: getComputedStyle(node).backgroundColor,
        foreground: getComputedStyle(node.querySelector(".pathway-title")).color
      }));
      assert.equal(card.background, "rgb(255, 255, 255)");
      assert.ok(contrastRatio(card.foreground, card.background) >= 4.5, "Pathway card title must meet 4.5:1 contrast.");

      const action = await page.locator("#next-question").evaluate(node => ({
        background: getComputedStyle(node).backgroundColor,
        foreground: getComputedStyle(node).color
      }));
      assert.ok(contrastRatio(action.foreground, action.background) >= 4.5, "Primary action text must meet 4.5:1 contrast.");

      const consentAction = await page.locator("#insights-cookie-accept").evaluate(node => ({
        background: getComputedStyle(node).backgroundColor,
        foreground: getComputedStyle(node).color
      }));
      assert.ok(contrastRatio(consentAction.foreground, consentAction.background) >= 4.5, "Cookie consent action text must meet 4.5:1 contrast.");

      const consentSecondary = await page.locator("#insights-cookie-reject").evaluate(node => {
        const style = getComputedStyle(node);
        const layeredWhiteFill = style.backgroundImage.startsWith("linear-gradient(rgb(255, 255, 255), rgb(255, 255, 255))");
        return {
          background: layeredWhiteFill ? "rgb(255, 255, 255)" : style.backgroundColor,
          foreground: style.webkitTextFillColor && style.webkitTextFillColor !== "currentcolor"
            ? style.webkitTextFillColor
            : style.color,
          backgroundImage: style.backgroundImage
        };
      });
      assert.ok(
        contrastRatio(consentSecondary.foreground, consentSecondary.background) >= 4.5,
        `Cookie preference secondary action text must meet 4.5:1 contrast. Rendered colours: ${JSON.stringify(consentSecondary)}`
      );

      const navigationLinks = await page.locator(".primary-navigation a").evaluateAll(nodes => nodes.map(node => {
        const style = getComputedStyle(node);
        return {
          label: node.textContent.trim(),
          foreground: style.webkitTextFillColor && style.webkitTextFillColor !== "currentcolor" ? style.webkitTextFillColor : style.color,
          background: "rgb(255, 255, 255)"
        };
      }));
      navigationLinks.forEach(link => {
        assert.ok(contrastRatio(link.foreground, link.background) >= 4.5, `Navigation link "${link.label}" must meet 4.5:1 contrast. Colours: ${JSON.stringify(link)}`);
      });

      const activeNavigation = page.locator(".primary-navigation a[aria-current='page']");
      await activeNavigation.hover();
      const activeColors = await activeNavigation.evaluate(node => {
        const style = getComputedStyle(node);
        return {
          foreground: style.webkitTextFillColor && style.webkitTextFillColor !== "currentcolor" ? style.webkitTextFillColor : style.color,
          background: "rgb(255, 255, 255)"
        };
      });
      assert.ok(contrastRatio(activeColors.foreground, activeColors.background) >= 4.5, `Active/hovered navigation link must meet 4.5:1 contrast. Colours: ${JSON.stringify(activeColors)}`);
    });

    await accessibilityCheck(page, "Initial publication and cookie-consent state pass automated WCAG A/AA checks");

    await page.locator("[data-pathway='funding']").click();

    await check("Funding starts on question one with an accessible progress value", async () => {
      assert.equal(await page.locator("#assessment-counter").innerText(), "Question 1 of 10");
      assert.equal(await page.locator(".readiness-progress-track").getAttribute("aria-valuenow"), "1");
      assert.equal(await page.locator("#question-text").evaluate(node => document.activeElement === node), true);
    });

    await check("Disabled Back control remains readable and visibly disabled", async () => {
      const back = await page.locator("#previous-question").evaluate(node => {
        const style = getComputedStyle(node);
        return { disabled: node.disabled, opacity: style.opacity, background: style.backgroundColor, foreground: style.color };
      });
      assert.equal(back.disabled, true);
      assert.equal(back.opacity, "1");
      assert.equal(back.background, "rgb(244, 246, 249)");
      assert.ok(contrastRatio(back.foreground, back.background) >= 4.5);
    });

    await accessibilityCheck(page, "Funding question state passes automated WCAG A/AA checks");

    await check("The focused question has a visible focus indicator", async () => {
      const outline = await page.locator("#question-text").evaluate(node => getComputedStyle(node).outlineStyle);
      assert.notEqual(outline, "none");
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

    await check("Enabled Back button retains solid WCAG AA contrast", async () => {
      const back = await page.locator("#previous-question").evaluate(node => ({
        background: getComputedStyle(node).backgroundColor,
        foreground: getComputedStyle(node).color,
        backgroundImage: getComputedStyle(node).backgroundImage,
        opacity: getComputedStyle(node).opacity,
        disabled: node.disabled
      }));
      assert.equal(back.disabled, false);
      assert.equal(back.background, "rgb(255, 255, 255)");
      assert.equal(back.backgroundImage, "none");
      assert.equal(back.opacity, "1");
      assert.ok(contrastRatio(back.foreground, back.background) >= 4.5);
    });

    await accessibilityCheck(page, "Funding question state with enabled Back button passes automated WCAG A/AA checks");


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

    await accessibilityCheck(page, "Funding results state passes automated WCAG A/AA checks");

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
      await page.waitForFunction(() => /copied/i.test(document.getElementById("results-status")?.innerText || ""), null, { timeout: 5000 });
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
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator("[data-pathway='funding']").waitFor();
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });

    await check("Mobile layout has no horizontal overflow at 375px", async () => {
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(width <= 375, `Document width ${width}px exceeds the 375px viewport.`);
      const headerPadding = await page.locator(".insights-header").evaluate(node => getComputedStyle(node).paddingLeft);
      assert.equal(headerPadding, "22px");
      const logoWidth = await page.locator(".insights-brand img").evaluate(node => Math.round(node.getBoundingClientRect().width));
      assert.equal(logoWidth, 168);
    });

    await accessibilityCheck(page, "Mobile page with collapsed navigation passes automated WCAG A/AA checks");
    const mobileMenu = page.locator(".menu-toggle");
    await mobileMenu.click();
    await check("Mobile navigation opens and announces its expanded state", async () => {
      assert.equal(await mobileMenu.getAttribute("aria-expanded"), "true");
    });
    await accessibilityCheck(page, "Expanded mobile navigation passes automated WCAG A/AA checks");
    await page.locator(".primary-navigation a").first().focus();
    await page.keyboard.press("Escape");
    await check("Escape closes the mobile navigation and returns focus to its toggle", async () => {
      assert.equal(await mobileMenu.getAttribute("aria-expanded"), "false");
      assert.equal(await mobileMenu.evaluate(node => document.activeElement === node), true);
    });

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

    await check("Assessment answers are not sent to Supabase", async () => {
      assert.deepEqual(supabaseRequests, []);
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
