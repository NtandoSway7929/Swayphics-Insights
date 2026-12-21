const fs = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const html = fs.readFileSync("funding-business-opportunities/index.html","utf8");
const method = fs.readFileSync("funding-business-opportunities/verification-method/index.html","utf8");
const detail = fs.readFileSync("funding-business-opportunities/opportunity/index.html","utf8");
const detailJs = fs.readFileSync("funding-opportunity-detail.js","utf8");
const detailCss = fs.readFileSync("funding-opportunity-detail.css","utf8");
const css = fs.readFileSync("funding-directory.css","utf8");
const js = fs.readFileSync("funding-directory.js","utf8");
const navigation = fs.readFileSync("navigation.js","utf8");
const data = JSON.parse(fs.readFileSync("data/funding-opportunities.json","utf8"));
assert.match(html, /<html lang="en-ZA">/);
assert.match(html, /<main id="main-content">/);
assert.match(html, /aria-label="Main navigation"/);
assert.match(html, /id="directory-search"/);
assert.match(html, /id="filter-type"/);
assert.match(html, /id="filter-status"/);
assert.match(html, /id="filter-province"/);
assert.match(html, /id="filter-sector"/);
assert.match(html, /rel="canonical"/);
assert.match(html, /name="robots" content="noindex,follow"/);
assert.match(method, /How we verify opportunities/i);
assert.match(method, /name="robots" content="noindex,follow"/);
assert.match(css, /\.directory-filter-grid/);
assert.match(css, /@media\(max-width:440px\)/);
assert.match(css, /color:#fff/);
assert.match(css, /background:#173c9c/);
assert.match(js, /PUB-PUBLISHED/);
assert.match(js, /publicly_publishable === true/);
assert.match(js, /safeDetailPath/);
assert.match(detail, /id="opportunity-detail"/);
assert.match(detail, /name="robots" content="noindex,follow"/);
assert.match(detailJs, /PUB-PUBLISHED/);
assert.match(detailJs, /publicly_publishable===true/);
assert.match(detailJs, /u.protocol==="https:"/);
assert.match(detailJs, /mandatory_gates/);
assert.match(detailJs, /scored_criteria/);
assert.match(detailJs, /preparation_checklist/);
assert.match(detailJs, /noopener noreferrer/);
assert.doesNotMatch(detailJs, /menu-toggle|primary-navigation|is-open/);
assert.match(detailCss, /\.detail-facts/);
assert.match(detailCss, /@media\(max-width:680px\)/);
assert.doesNotMatch(js, /menu-toggle|primary-navigation|is-open/);
assert.match(navigation, /event\.key === "Escape"/);
assert.match(navigation, /closeMenu\(true\)/);
assert.equal(data.schema_version,"1.0.0");
assert.deepEqual(data.records,[]);

async function runDetail(record, query = "?slug=safe-test-record") {
  const mount = { innerHTML: "", attributes: {}, setAttribute(name, value) { this.attributes[name] = value; } };
  let fetchCalls = 0;
  const document = {
    title: "",
    querySelector(selector) { return selector === ".opportunity-detail-page" ? {} : null; },
    getElementById() { return mount; },
    addEventListener() {}
  };
  const context = {
    document,
    window: { location: { search: query } },
    URL,
    URLSearchParams,
    fetch() {
      fetchCalls += 1;
      return Promise.resolve({ ok: true, json: () => Promise.resolve({ records: [record] }) });
    }
  };
  vm.runInNewContext(detailJs, context, { filename: "funding-opportunity-detail.js" });
  await new Promise(resolve => setImmediate(resolve));
  return { html: mount.innerHTML, title: document.title, fetchCalls };
}

const publishedRecord = {
  slug: "safe-test-record",
  publication_status: "PUB-PUBLISHED",
  publicly_publishable: true,
  title: "Test <script>alert(1)</script> opportunity",
  issuer_name: "Test Issuer",
  summary: "Summary <img src=x onerror=alert(1)>",
  opportunity_type: "TYPE-PUBLIC-PROCUREMENT",
  primary_instrument: "FIN-NONE",
  geography_scope: "GEO-NATIONAL",
  sectors: ["SEC-CONSTRUCTION"],
  applicant_types: ["APP-PRIVATE-COMPANY"],
  business_stages: ["STG-ESTABLISHED"],
  intake_status: "INTAKE-OPEN",
  mandatory_gates: [{ label: "Mandatory briefing", description: "Attend the issuer briefing.", gate_type: "mandatory_pass_fail", status: "confirmed" }],
  scored_criteria: [{ label: "Technical capacity", description: "Relevant experience.", gate_type: "scored", status: "confirmed" }],
  preferences: [],
  exclusions: [],
  preparation_checklist: ["Company registration documents"],
  application_steps: [{ step: 1, description: "Submit through the issuer portal." }],
  official_links: [
    { label: "Official document", url: "https://issuer.example/document.pdf" },
    { label: "Unsafe HTTP link", url: "http://untrusted.example/file.pdf" },
    { label: "Unsafe script link", url: "javascript:alert(1)" }
  ],
  evidence_items: [{ source_title: "Issuer notice", url: "https://issuer.example/notice", evidence_note: "Official notice." }],
  verification_level: "VER-FULL-PACK-CHECKED",
  verified_at: "2026-12-14T10:00:00+02:00",
  next_review_at: "2026-12-21",
  submission_method: "procurement_portal"
};
(async () => {
  const rendered = await runDetail(publishedRecord);
  assert.match(rendered.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(rendered.html, /Mandatory briefing/);
  assert.match(rendered.html, /Technical capacity/);
  assert.match(rendered.html, /https:\/\/issuer\.example\/document\.pdf/);
  assert.doesNotMatch(rendered.html, /http:\/\/untrusted\.example/);
  assert.doesNotMatch(rendered.html, /javascript:alert/);
  assert.equal(rendered.title, "Test <script>alert(1)</script> opportunity | Funding & Business Opportunities | Swayphics Insights");
  const unpublished = await runDetail({ ...publishedRecord, publication_status: "PUB-SECOND-REVIEW" });
  assert.match(unpublished.html, /not currently published/i);
  assert.doesNotMatch(unpublished.html, /Mandatory briefing/);
  const invalid = await runDetail(publishedRecord, "?slug=..%2Fprivate");
  assert.equal(invalid.fetchCalls, 0);
  assert.match(invalid.html, /reference is missing or invalid/i);
  console.log("Funding directory UI and detail-page tests: 44 passed.");
})().catch(error => { console.error(error); process.exitCode = 1; });

