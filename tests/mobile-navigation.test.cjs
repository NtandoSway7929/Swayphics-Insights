const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const navigationSource = fs.readFileSync(path.join(root, "navigation.js"), "utf8");
const css = fs.readFileSync(path.join(root, "insights.css"), "utf8");
const stylesheetUrl = "/insights.css?v=20261221-tool-promo-mobile-spacing-1";
const homepageStylesheetUrl = "/insights.css?v=20261221-tool-promo-mobile-spacing-1";
const navigationUrl = "/navigation.js?v=20261221-mobile-nav-fix-1";

function listHtmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === ".git" || entry.name === "node_modules") return [];
      return listHtmlFiles(fullPath);
    }
    return entry.isFile() && entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

class FakeClassList {
  constructor() { this.values = new Set(); }
  add(name) { this.values.add(name); }
  remove(name) { this.values.delete(name); }
  contains(name) { return this.values.has(name); }
  toggle(name, force) {
    const shouldAdd = force === undefined ? !this.values.has(name) : Boolean(force);
    if (shouldAdd) this.values.add(name);
    else this.values.delete(name);
    return shouldAdd;
  }
}

class FakeElement {
  constructor() {
    this.classList = new FakeClassList();
    this.attributes = new Map();
    this.listeners = new Map();
    this.links = [];
    this.focused = false;
  }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  getAttribute(name) { return this.attributes.has(name) ? this.attributes.get(name) : null; }
  addEventListener(name, callback) {
    if (!this.listeners.has(name)) this.listeners.set(name, []);
    this.listeners.get(name).push(callback);
  }
  dispatch(name, extra = {}) {
    const event = {
      target: this,
      key: undefined,
      preventDefault() { this.defaultPrevented = true; },
      stopPropagation() { this.propagationStopped = true; },
      ...extra,
    };
    for (const callback of this.listeners.get(name) || []) callback(event);
    return event;
  }
  querySelector(selector) {
    if (selector === ".menu-toggle") return this.toggle || null;
    if (selector === ".primary-navigation") return this.navigation || null;
    return null;
  }
  querySelectorAll(selector) { return selector === "a" ? this.links : []; }
  contains(target) {
    return target === this || target === this.toggle || target === this.navigation || this.links.includes(target);
  }
  focus() { this.focused = true; }
}

function createNavigationHarness() {
  const header = new FakeElement();
  const toggle = new FakeElement();
  const navigation = new FakeElement();
  const linkOne = new FakeElement();
  const linkTwo = new FakeElement();
  navigation.links = [linkOne, linkTwo];
  header.toggle = toggle;
  header.navigation = navigation;
  toggle.setAttribute("aria-expanded", "false");
  const documentListeners = new Map();
  const document = {
    readyState: "complete",
    querySelector(selector) {
      return selector === ".insights-header" ? header : null;
    },
    addEventListener(name, callback) {
      if (!documentListeners.has(name)) documentListeners.set(name, []);
      documentListeners.get(name).push(callback);
    },
    dispatch(name, extra = {}) {
      const event = {
        target: new FakeElement(),
        key: undefined,
        ...extra,
      };
      for (const callback of documentListeners.get(name) || []) callback(event);
      return event;
    },
  };
  const mediaListeners = [];
  const desktopQuery = {
    matches: false,
    addEventListener(name, callback) {
      if (name === "change") mediaListeners.push(callback);
    },
  };
  const window = { matchMedia: () => desktopQuery };
  vm.runInNewContext(navigationSource, { document, window });
  return { header, toggle, navigation, linkOne, document, desktopQuery, mediaListeners };
}

test("every Insights page uses a versioned stylesheet and the shared navigation script", () => {
  const htmlFiles = listHtmlFiles(root);
  const navPages = htmlFiles.filter((file) =>
    fs.readFileSync(file, "utf8").includes('class="insights-header"')
  );
  assert.ok(navPages.length >= 30, "expected all public article pages to be included");

  for (const file of navPages) {
    const html = fs.readFileSync(file, "utf8");
    const relative = path.relative(root, file);
    const expectedStylesheetUrl = relative === "index.html" ? homepageStylesheetUrl : stylesheetUrl;
    assert.ok(html.includes('href="' + expectedStylesheetUrl + '"'), relative + " must use its current CSS cache key");
    assert.ok(html.includes('<script src="' + navigationUrl + '" defer></script>'), relative + " must use shared navigation.js");
    assert.match(html, /<button class="menu-toggle"[^>]*aria-expanded="false"[^>]*aria-controls="primary-navigation"/, relative + " must expose an accessible toggle");
    assert.match(html, /<nav class="primary-navigation" id="primary-navigation"/, relative + " must provide the controlled navigation");
    assert.doesNotMatch(html, /querySelector\(["']\.insights-header["']\)/, relative + " must not carry a duplicate inline navigation controller");
  }
});

test("menu opens and closes through the actual shared click handler", () => {
  const h = createNavigationHarness();
  const click = h.toggle.dispatch("click");
  assert.equal(click.defaultPrevented, true);
  assert.equal(click.propagationStopped, true);
  assert.equal(h.header.classList.contains("menu-open"), true);
  assert.equal(h.toggle.getAttribute("aria-expanded"), "true");
  assert.equal(h.toggle.getAttribute("aria-label"), "Close navigation");

  h.toggle.dispatch("click");
  assert.equal(h.header.classList.contains("menu-open"), false);
  assert.equal(h.toggle.getAttribute("aria-expanded"), "false");
  assert.equal(h.toggle.getAttribute("aria-label"), "Open navigation");
});

test("selecting a navigation link and clicking outside close the menu", () => {
  const h = createNavigationHarness();
  h.toggle.dispatch("click");
  h.linkOne.dispatch("click");
  assert.equal(h.header.classList.contains("menu-open"), false);
  assert.equal(h.toggle.getAttribute("aria-expanded"), "false");

  h.toggle.dispatch("click");
  h.document.dispatch("click");
  assert.equal(h.header.classList.contains("menu-open"), false);
});

test("Escape closes the menu and restores focus to the toggle", () => {
  const h = createNavigationHarness();
  h.toggle.dispatch("click");
  h.document.dispatch("keydown", { key: "Escape" });
  assert.equal(h.header.classList.contains("menu-open"), false);
  assert.equal(h.toggle.getAttribute("aria-expanded"), "false");
  assert.equal(h.toggle.focused, true);
});

test("desktop breakpoint resets an open mobile menu", () => {
  const h = createNavigationHarness();
  h.toggle.dispatch("click");
  for (const callback of h.mediaListeners) callback({ matches: true });
  assert.equal(h.header.classList.contains("menu-open"), false);
  assert.equal(h.toggle.getAttribute("aria-expanded"), "false");
});

test("mobile and small-tablet CSS gives the toggle a visible icon and layered dropdown", () => {
  assert.match(css, /@media\s*\(max-width:\s*900px\)/);
  assert.match(css, /\.menu-toggle\s*\{[^}]*min-width:\s*44px/);
  assert.match(css, /\.menu-toggle\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.menu-toggle span\s*\{[^}]*height:\s*2px/);
  assert.match(css, /\.menu-toggle::before\s*\{[^}]*content:\s*""/);
  assert.match(css, /\.insights-header\.menu-open \.menu-toggle::before\s*\{[^}]*rotate\(45deg\)/);
  assert.match(css, /\.insights-header\.menu-open \.menu-toggle span:first-child\s*\{[^}]*opacity:\s*0/);
  assert.match(css, /\.insights-header\s*\{[^}]*z-index:\s*40/);
  assert.match(css, /\.insights-header \.primary-navigation\s*\{[^}]*z-index:\s*41/);
  assert.match(css, /\.insights-header\.menu-open \.primary-navigation\s*\{\s*display:flex\s*\}/);
  assert.match(css, /\.primary-navigation a\s*\{[^}]*min-height:\s*48px/);
});
