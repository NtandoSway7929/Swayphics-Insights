#!/usr/bin/env node
/**
 * Build the public opportunity feed from the internal canonical registry.
 * Fail closed: stale, expired, withdrawn, superseded and unreviewed records
 * are never emitted to the public feed.
 */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const args = process.argv.slice(2);
const arg = name => { const i=args.indexOf(name); return i>=0 ? args[i+1] : null; };
const has = name => args.includes(name);
const root = path.resolve(__dirname, "..");
const input = path.resolve(arg("--input") || path.join(root,"research/opportunities/records.json"));
const output = path.resolve(arg("--output") || path.join(root,"data/funding-opportunities.json"));
const now = new Date();
const localParts = new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Johannesburg",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now);
const part = type => localParts.find(x=>x.type===type)?.value;
const asOf = arg("--as-of") || [part("year"),part("month"),part("day")].join("-");
const asOfTime = arg("--as-of-time") || [part("hour"),part("minute")].join(":");
if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || Number.isNaN(Date.parse(asOf+"T00:00:00Z"))) {
  throw new Error("--as-of must be a valid YYYY-MM-DD date.");
}
const payload = JSON.parse(fs.readFileSync(input,"utf8"));
const records = Array.isArray(payload) ? payload : payload.records;
if (!Array.isArray(records)) throw new Error("Canonical registry must be an array or contain a records array.");
const report = { as_of: asOf, source_records: records.length, published: 0, excluded: [], blockers: [], warnings: [] };
const publicRecords = [];
const publicFields = [
  "id","slug","title","issuer_name","issuer_aliases","opportunity_identifier",
  "opportunity_type","primary_instrument","secondary_instruments","support_modalities","summary",
  "amount_min","amount_max","amount_currency","amount_description","amount_conditions","funding_purpose",
  "intake_status","opening_date","closing_date","closing_time","no_fixed_deadline",
  "applicant_types","business_stages","geography_scope","provinces","locations","sectors","target_groups",
  "mandatory_gates","scored_criteria","preferences","exclusions","preparation_checklist","compulsory_returnables",
  "application_steps","submission_method","official_links","evidence_items","verification_level",
  "verified_at","next_review_at","published_at","updated_at","correction_note"
];
const projectArray = (items, fields) => Array.isArray(items) ? items.map(item =>
  item && typeof item === "object" ? Object.fromEntries(fields.filter(key=>item[key]!==undefined).map(key=>[key,item[key]])) : item
) : items;
const ids = new Set(), slugs = new Set();
const https = value => { try { const u=new URL(value); return u.protocol==="https:" && !!u.hostname; } catch { return false; } };
for (const r of records) {
  const id = r?.id || "(missing id)";
  if (!r || typeof r!=="object" || Array.isArray(r)) { report.blockers.push({id,message:"Record must be an object."}); continue; }
  if (!r.id || ids.has(r.id)) report.blockers.push({id,message:"Missing or duplicate record id."}); else ids.add(r.id);
  if (!r.slug || slugs.has(r.slug)) report.blockers.push({id,message:"Missing or duplicate slug."}); else slugs.add(r.slug);
  const published = r.publication_status === "PUB-PUBLISHED";
  const flagged = r.publicly_publishable === true;
  if (published !== flagged) {
    report.blockers.push({id,message:"PUB-PUBLISHED and publicly_publishable must agree."});
    continue;
  }
  if (!published) {
    report.excluded.push({id,reason:"Not approved for publication."});
    continue;
  }
  const checks = [];
  if (r.submission_method === "email") checks.push("Email-only submission routes are excluded by the no-email source rule.");
  if (r.sample_fixture === true) checks.push("Internal sample fixture cannot be published.");
  if (r.verification_level !== "VER-SECOND-REVIEWED") checks.push("Second independent review is required.");
  if (!r.verified_at || Number.isNaN(Date.parse(r.verified_at))) checks.push("Missing or invalid verification timestamp.");
  if (!r.next_review_at || !/^\d{4}-\d{2}-\d{2}$/.test(r.next_review_at)) checks.push("Missing or invalid next review date.");
  else if (r.next_review_at < asOf) checks.push("Verification review is overdue.");
  if (r.closing_date && r.closing_date < asOf) checks.push("Closing date has passed; update intake and publication status.");
  if (r.closing_date === asOf && r.closing_time) {
    const closeText = String(r.closing_time).trim();
    const hasKnownZone = ["SAST","+02:00"].some(zone=>closeText.toUpperCase().includes(zone));
    const closeMatch = /^([0-9]{1,2}):([0-9]{2})/.exec(closeText);
    if (!closeMatch || !hasKnownZone) checks.push("Closing time is missing a recognised timezone or is ambiguous; confirm the issuer deadline.");
    if (closeMatch && hasKnownZone) {
      const closeMinutes = Number(closeMatch[1])*60+Number(closeMatch[2]);
      const nowMinutes = Number(asOfTime.slice(0,2))*60+Number(asOfTime.slice(3,5));
      if (closeMinutes < nowMinutes) checks.push("Closing time has passed today; update intake and publication status.");
    }
  }
  if (r.intake_status === "INTAKE-CLOSED") checks.push("Closed intake cannot remain published in the active feed.");
  if (["PUB-WITHDRAWN","PUB-SUPERSEDED","PUB-ARCHIVED"].includes(r.publication_status)) checks.push("Withdrawn, superseded or archived records cannot be in the active feed.");
  if (!Array.isArray(r.official_links) || !r.official_links.some(x=>x?.label && https(x.url))) checks.push("At least one labelled official HTTPS opportunity link is required.");
  if (!Array.isArray(r.evidence_items) || !r.evidence_items.some(x=>x?.source_title && x?.source_issuer && https(x.url))) checks.push("At least one primary-source HTTPS evidence item is required.");
  if (!r.title || !r.issuer_name || !r.summary || !r.slug) checks.push("Required public display fields are missing.");
  if (checks.length) {
    for (const message of checks) report.blockers.push({id,message});
    report.excluded.push({id,reason:"Publication checks failed."});
    continue;
  }
  const copy = Object.fromEntries(publicFields.filter(key=>r[key]!==undefined).map(key=>[key,r[key]]));
  for (const field of ["official_links"]) copy[field]=projectArray(r[field],["label","url","source_type"]);
  for (const field of ["evidence_items"]) copy[field]=projectArray(r[field],["id","source_title","source_issuer","source_type","url","published_date","accessed_at","supports_fields","evidence_note"]);
  for (const field of ["mandatory_gates","scored_criteria","preferences"]) copy[field]=projectArray(r[field],["id","label","description","gate_type","applies_to","status","source_evidence_id","due_at"]);
  for (const field of ["target_groups"]) copy[field]=projectArray(r[field],["group","condition_type","threshold","description","source_evidence_id"]);
  for (const field of ["application_steps"]) copy[field]=projectArray(r[field],["step","description","label"]);
  publicRecords.push(copy);
}
publicRecords.sort((a,b)=>String(b.verified_at).localeCompare(String(a.verified_at)) || a.title.localeCompare(b.title));
report.published = publicRecords.length;
const generated = JSON.stringify({schema_version:"1.0.0",records:publicRecords},null,2)+"\n";
if (has("--check")) {
  if (!fs.existsSync(output)) report.blockers.push({id:"PUBLIC_FEED",message:"Generated public feed is missing."});
  else if (fs.readFileSync(output,"utf8") !== generated) report.blockers.push({id:"PUBLIC_FEED",message:"Committed public feed is out of date. Rebuild it from the canonical registry."});
} else {
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,generated);
}
report.result = report.blockers.length ? "FAIL" : "PASS";
report.feed_sha256 = crypto.createHash("sha256").update(generated).digest("hex");
console.log(JSON.stringify(report,null,2));
if (report.blockers.length) process.exitCode=1;
