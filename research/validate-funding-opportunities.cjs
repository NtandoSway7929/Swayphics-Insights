#!/usr/bin/env node
/**
 * Validate Swayphics Funding & Business Opportunities records.
 * Structural validation is separate from publication-readiness validation.
 * Node.js built-ins only; no dependencies.
 */
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname);
const taxonomy = JSON.parse(fs.readFileSync(path.join(root, "funding-directory-taxonomy-v1.json"), "utf8"));
const file = process.argv[2] || path.join(root, "fixtures/funding-opportunities-sample-v0.1.json");
const requirePublishable = process.argv.includes("--require-publishable");
const payload = JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
const records = Array.isArray(payload) ? payload : payload.records;
if (!Array.isArray(records)) throw new Error("Input must be an array or an object with a records array.");

const errors = [];
const blockers = [];
const warnings = [];
const required = [
  "id","slug","title","issuer_name","opportunity_type","primary_instrument",
  "support_modalities","summary","intake_status","publication_status","no_fixed_deadline",
  "applicant_types","business_stages","geography_scope","sectors","mandatory_gates",
  "official_links","evidence_items","verification_level","verified_at","next_review_at"
];
const enumFields = {
  opportunity_type: "opportunity_type",
  primary_instrument: "financial_instrument",
  support_modalities: "support_modality",
  applicant_types: "applicant_type",
  business_stages: "business_stage",
  geography_scope: "geography_scope",
  sectors: "sector",
  intake_status: "intake_status",
  publication_status: "publication_status",
  verification_level: "verification_level",
  submission_method: "submission_method"
};
const allowed = Object.fromEntries(Object.entries(enumFields).map(([field, group]) => [field, new Set(taxonomy[group])]));
const isDate = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value + "T00:00:00Z"));
const isHttps = value => {
  try { const u = new URL(value); return u.protocol === "https:" && !!u.hostname; }
  catch { return false; }
};
const add = (arr, id, message) => arr.push({ id, message });

const ids = new Set(), slugs = new Set();
for (const r of records) {
  const id = r && r.id || "(record without id)";
  if (!r || typeof r !== "object" || Array.isArray(r)) { add(errors,id,"Record must be an object."); continue; }
  for (const key of required) if (!(key in r)) add(errors,id,`Missing required field: ${key}`);
  if (typeof r.id !== "string" || !r.id.trim()) add(errors,id,"id must be a non-empty string.");
  else if (ids.has(r.id)) add(errors,id,"Duplicate id."); else ids.add(r.id);
  if (typeof r.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)) add(errors,id,"slug must be lowercase kebab-case.");
  else if (slugs.has(r.slug)) add(errors,id,"Duplicate slug."); else slugs.add(r.slug);
  for (const [field,set] of Object.entries(allowed)) {
    const values = Array.isArray(r[field]) ? r[field] : [r[field]];
    if (r[field] === undefined && field === "submission_method") continue;
    for (const value of values) if (value != null && !set.has(value)) add(errors,id,`Invalid ${field} code: ${value}`);
  }
  for (const field of ["support_modalities","applicant_types","business_stages","sectors","mandatory_gates","official_links","evidence_items"]) {
    if (!Array.isArray(r[field])) add(errors,id,`${field} must be an array.`);
  }
  if (typeof r.no_fixed_deadline !== "boolean") add(errors,id,"no_fixed_deadline must be boolean.");
  if (!isDate(r.next_review_at)) add(errors,id,"next_review_at must be YYYY-MM-DD.");
  if (!r.verified_at || Number.isNaN(Date.parse(r.verified_at))) add(errors,id,"verified_at must be a valid datetime.");
  if (r.closing_date && !isDate(r.closing_date)) add(errors,id,"closing_date must be YYYY-MM-DD.");
  if (r.opening_date && !isDate(r.opening_date)) add(errors,id,"opening_date must be YYYY-MM-DD.");
  if (r.opening_date && r.closing_date && r.opening_date > r.closing_date) add(errors,id,"opening_date is later than closing_date.");
  if (r.no_fixed_deadline && r.closing_date) add(errors,id,"no_fixed_deadline cannot be true when closing_date is set.");
  if (!r.no_fixed_deadline && !r.closing_date && r.intake_status === "INTAKE-UPCOMING") add(errors,id,"Upcoming intake requires a closing or opening date; use an explicit opening_date.");
  const sourceIds = new Set((r.evidence_items || []).map(e => e.id));
  for (const gate of r.mandatory_gates || []) {
    if (!gate.id || !gate.label || !taxonomy.gate_type.includes(gate.gate_type)) add(errors,id,"Mandatory gate has missing id/label or invalid gate_type.");
    if (!taxonomy.gate_evidence_status.includes(gate.status)) add(errors,id,`Gate ${gate.id || "(unknown)"} has invalid evidence status.`);
    if (gate.source_evidence_id && !sourceIds.has(gate.source_evidence_id)) add(errors,id,`Gate ${gate.id} references missing source evidence ${gate.source_evidence_id}.`);
    if (gate.status === "clarification_required") add(blockers,id,`Gate ${gate.id} needs issuer clarification.`);
  }
  for (const link of r.official_links || []) {
    if (!link.label || !isHttps(link.url)) add(blockers,id,"Official link missing label or valid HTTPS URL.");
  }
  if (!(r.official_links || []).some(link => isHttps(link.url))) add(blockers,id,"No usable official HTTPS opportunity link.");
  for (const evidence of r.evidence_items || []) {
    if (!evidence.id || !evidence.source_title || !evidence.source_issuer || !evidence.source_type) add(errors,id,"Evidence item is missing its identity fields.");
    if (evidence.url && !isHttps(evidence.url)) add(errors,id,`Evidence ${evidence.id} URL must use HTTPS.`);
    if (!evidence.url) add(blockers,id,`Evidence ${evidence.id || "(unknown)"} has no primary-source URL.`);
  }
  if (!(r.evidence_items || []).length) add(blockers,id,"No source evidence attached.");
  if (r.intake_status === "INTAKE-OPEN" && !r.closing_date && !r.no_fixed_deadline) add(warnings,id,"Open status has no closing date; verify that the issuer confirms rolling intake.");
  if (r.intake_status === "INTAKE-RESTRICTED" && !(r.mandatory_gates || []).length) add(errors,id,"Restricted intake must identify at least one material gate.");
  if (r.opportunity_type === "TYPE-PUBLIC-PROCUREMENT") {
    for (const field of ["briefing_required","attendance_prequalification"]) if (typeof r[field] !== "boolean") add(errors,id,`Tender record requires boolean ${field}.`);
    if (r.briefing_required && !r.briefing_datetime) add(blockers,id,"Compulsory briefing has no recorded date/time; confirm and populate it before publication.");
  }
  if (r.sample_fixture === true || r.publicly_publishable === false) add(blockers,id,"Record is marked internal-only / non-publishable.");
  if (r.publicly_publishable === true && r.publication_status !== "PUB-PUBLISHED") add(errors,id,"Publicly publishable record must have PUB-PUBLISHED status.");
  if (r.submission_method === "email" && (r.publicly_publishable === true || r.publication_status === "PUB-PUBLISHED")) add(errors,id,"Email-only submission routes cannot be published under the no-email source rule.");
  if (r.publication_status === "PUB-PUBLISHED" && r.verification_level !== "VER-SECOND-REVIEWED") add(blockers,id,"Published record has not reached second-reviewed verification.");
  if (r.publication_status === "PUB-PUBLISHED" && r.intake_status === "INTAKE-UNKNOWN") add(warnings,id,"Published record has unknown intake; public display must state this clearly.");
}
const report = {
  file: path.relative(process.cwd(), path.resolve(file)),
  record_count: records.length,
  structural_errors: errors.length,
  publication_blockers: blockers.length,
  warnings: warnings.length,
  result: errors.length ? "FAIL" : (requirePublishable && blockers.length ? "NOT_PUBLISHABLE" : "PASS"),
  errors, blockers, warnings
};
console.log(JSON.stringify(report, null, 2));
if (errors.length || (requirePublishable && blockers.length)) process.exitCode = 1;
