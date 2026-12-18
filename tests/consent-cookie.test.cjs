"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const analyticsSource = fs.readFileSync(
  require.resolve("../analytics.js"),
  "utf8"
);

function createStorage(initialValues) {
  const values = new Map(Object.entries(initialValues || {}));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); }
  };
}

function createBrowser(options) {
  const settings = options || {};
  const appendedScripts = [];
  const fetchCalls = [];
  const cookieWrites = [];
  const cookieJar = new Map(Object.entries(settings.cookies || {}));
  const localStorage = createStorage(
    settings.legacyConsent
      ? { swayphics_cookie_consent: settings.legacyConsent }
      : {}
  );
  const sessionStorage = createStorage();
  const banner = {
    hidden: true,
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = String(value); }
  };
  const accept = { handler: null, addEventListener(type, handler) { if (type === "click") this.handler = handler; }, click() { this.handler(); } };
  const reject = { handler: null, addEventListener(type, handler) { if (type === "click") this.handler = handler; }, click() { this.handler(); } };
  const preferences = { handler: null, addEventListener(type, handler) { if (type === "click") this.handler = handler; }, click() { this.handler({ preventDefault() {} }); } };

  const document = {
    getElementById(id) {
      return {
        "insights-cookie-banner": banner,
        "insights-cookie-accept": accept,
        "insights-cookie-reject": reject,
        "insights-cookie-preferences": preferences
      }[id] || null;
    },
    createElement(name) { return { tagName: String(name).toUpperCase() }; },
    head: { appendChild(script) { appendedScripts.push(script); } },
    get cookie() {
      return Array.from(cookieJar.entries()).map(([key, value]) => key + "=" + value).join("; ");
    },
    set cookie(input) {
      const write = String(input);
      cookieWrites.push(write);
      const pair = write.split(";")[0].trim();
      const separator = pair.indexOf("=");
      if (separator < 1) return;
      const name = pair.slice(0, separator);
      const value = pair.slice(separator + 1);
      if (/;\\s*Max-Age=0(?:;|$)/i.test(write)) cookieJar.delete(name);
      else cookieJar.set(name, value);
    }
  };

  const window = {
    localStorage,
    sessionStorage,
    location: {
      hostname: settings.hostname || "insights.swayphics.co.za",
      protocol: settings.protocol || "https:",
      pathname: "/"
    },
    crypto: { randomUUID() { return "11111111-1111-4111-8111-111111111111"; } },
    fetch(url, init) {
      fetchCalls.push({ url: String(url), init });
      return Promise.resolve({ ok: true, status: 201 });
    }
  };

  vm.runInNewContext(analyticsSource, { window, document, console });
  return {
    window, document, banner, accept, reject, preferences,
    appendedScripts, fetchCalls, cookieWrites, cookieJar, localStorage
  };
}

function assertSharedCookie(browser, value) {
  assert.equal(browser.document.cookie.includes("swayphics_cookie_consent=" + value), true);
  assert.equal(browser.localStorage.getItem("swayphics_cookie_consent"), null);
  assert.ok(browser.cookieWrites.some(write =>
    write.startsWith("swayphics_cookie_consent=" + value) &&
    /Domain=swayphics\\.co\\.za/i.test(write) &&
    /; Secure/i.test(write) &&
    /SameSite=Lax/i.test(write) &&
    /Path=\\//i.test(write) &&
    /Max-Age=31536000/i.test(write)
  ), "The consent cookie must be shared across Swayphics subdomains and protected by the expected attributes.");
}

// 1. No prior preference: analytics remains blocked until the visitor opts in.
{
  const browser = createBrowser();
  assert.equal(browser.banner.hidden, false);
  assert.equal(browser.appendedScripts.length, 0);
  assert.equal(browser.window.swayphicsInsightsTrack("consent_test_event"), false);

  browser.accept.click();
  assertSharedCookie(browser, "accepted");
  assert.equal(browser.banner.hidden, true);
  assert.equal(browser.appendedScripts.length, 1);
  assert.match(browser.appendedScripts[0].src, /googletagmanager\\.com\\/gtag\\/js/);
  assert.equal(browser.window.swayphicsInsightsTrack("consent_test_event"), true);

  const event = JSON.parse(browser.fetchCalls[0].init.body);
  assert.equal(event.event_type, "accepted");
  assert.equal(event.analytics_consent, true);
  assert.equal(event.policy_version, "2026-12-18");
}

// 2. Rejecting after acceptance withdraws analytics consent and expires analytics cookies.
{
  const browser = createBrowser({ cookies: { swayphics_cookie_consent: "accepted", _ga: "GA1.2.1.2" } });
  assert.equal(browser.banner.hidden, true);
  assert.equal(browser.appendedScripts.length, 1);

  browser.preferences.click();
  assert.equal(browser.banner.hidden, false);
  browser.reject.click();

  assertSharedCookie(browser, "rejected");
  assert.equal(browser.window["ga-disable-G-YNVEVHGFTZ"], true);
  assert.equal(browser.window.swayphicsInsightsTrack("consent_test_event"), false);
  assert.equal(browser.cookieJar.has("_ga"), false);
}

// 3. A consent decision made on the main domain is recognised on the Insights subdomain.
{
  const browser = createBrowser({ cookies: { swayphics_cookie_consent: "accepted" } });
  assert.equal(browser.banner.hidden, true);
  assert.equal(browser.appendedScripts.length, 1);
  assert.equal(browser.fetchCalls.length, 0);
}

// 4. An older localStorage decision is migrated to the shared cookie.
{
  const browser = createBrowser({ legacyConsent: "rejected" });
  assertSharedCookie(browser, "rejected");
  assert.equal(browser.banner.hidden, true);
  assert.equal(browser.appendedScripts.length, 0);
}

// 5. An invalid cookie value is ignored rather than enabling analytics.
{
  const browser = createBrowser({ cookies: { swayphics_cookie_consent: "yes" } });
  assert.equal(browser.banner.hidden, false);
  assert.equal(browser.appendedScripts.length, 0);
}

// 6. A non-Swayphics preview host receives a host-only cookie, never a parent-domain cookie.
{
  const browser = createBrowser({ hostname: "preview.example.test" });
  browser.accept.click();
  assert.ok(browser.cookieWrites.some(write => write.startsWith("swayphics_cookie_consent=accepted")));
  assert.ok(!browser.cookieWrites.some(write => /Domain=swayphics\\.co\\.za/i.test(write)));
}

console.log("Insights shared cookie-consent tests passed (6 scenarios).");
