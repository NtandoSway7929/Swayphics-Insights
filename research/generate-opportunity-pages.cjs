#!/usr/bin/env node
/**
 * Generate static opportunity detail pages from the approved public feed.
 * Only explicitly published, publicly publishable records are eligible.
 */
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const feedPath = path.resolve(process.argv[2] || path.join(root, "data/funding-opportunities.json"));
const templatePath = path.join(__dirname, "templates/opportunity-detail.html");
const outputRoot = path.resolve(process.argv[3] || path.join(root, "funding-business-opportunities/opportunities"));
const feed = JSON.parse(fs.readFileSync(feedPath, "utf8"));
const records = Array.isArray(feed) ? feed : feed.records;
if (!Array.isArray(records)) throw new Error("Public feed must contain a records array.");
const template = fs.readFileSync(templatePath, "utf8");
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeSlug = value => typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeUrl = value => { try { const u = new URL(value); return u.protocol === "https:" && !!u.hostname ? u.href : ""; } catch { return ""; } };
const fmt = value => value ? new Date(value.length === 10 ? value + "T00:00:00Z" : value).toLocaleDateString("en-ZA",{day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Johannesburg"}) : "Not stated";
const statusNames = {"INTAKE-OPEN":"Open","INTAKE-UPCOMING":"Upcoming","INTAKE-ROLLING":"Rolling intake","INTAKE-REGISTRATION":"Registration only","INTAKE-CLOSED":"Closed","INTAKE-PAUSED":"Paused","INTAKE-UNKNOWN":"Status unconfirmed","INTAKE-RESTRICTED":"Restricted"};
const list = (items, empty) => items.length ? "<ul>" + items.map(x=>"<li>"+x+"</li>").join("") + "</ul>" : "<p>"+empty+"</p>";
const outputs = [];
const seen = new Set();
for (const record of records) {
  if (!record || record.publication_status !== "PUB-PUBLISHED" || record.publicly_publishable !== true) continue;
  if (!safeSlug(record.slug) || seen.has(record.slug)) throw new Error("Invalid or duplicate published slug: " + record.slug);
  seen.add(record.slug);
  if (!record.title || !record.issuer_name || !record.summary || !Array.isArray(record.official_links) || !record.official_links.some(x=>safeUrl(x.url))) throw new Error("Published record missing required public detail fields: " + record.slug);
  const gates = (record.mandatory_gates || []).map(g=>"<li><strong>"+escapeHtml(g.label)+"</strong>"+(g.gate_type ? " <span>("+escapeHtml(g.gate_type.replaceAll("_"," "))+")</span>" : "")+(g.due_at ? "<p>Deadline: "+escapeHtml(fmt(g.due_at))+"</p>" : "")+"</li>");
  const applicants = list((record.applicant_types || []).map(escapeHtml), "Applicant types have not been specified. Confirm directly with the issuer.");
  const steps = list((record.application_steps || []).slice().sort((a,b)=>(a.step||0)-(b.step||0)).map(x=>escapeHtml(x.description)), "Follow the current instructions in the official opportunity documents.");
  const preparation = list((record.preparation_checklist || []).map(escapeHtml), "Use the issuer's latest application or tender pack to confirm the complete document checklist.");
  const links = list(record.official_links.map(x=>{const url=safeUrl(x.url);return url ? '<a href="'+escapeHtml(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(x.label || "Official source")+'</a>' : "";}).filter(Boolean), "No usable official documents are currently linked.");
  const evidence = list((record.evidence_items || []).map(x=>escapeHtml(x.source_title)+" — checked "+escapeHtml(fmt(x.accessed_at))), "Evidence details are being updated.");
  const glance = [
    ["Opportunity type",record.opportunity_type_label || record.opportunity_type],
    ["Instrument",record.primary_instrument_label || record.primary_instrument],
    ["Geography",record.geographic_labels ? record.geographic_labels.join(", ") : record.geography_scope],
    ["Sector",(record.sector_labels || record.sectors || []).join(", ")],
    ["Applicant type",(record.applicant_labels || record.applicant_types || []).join(", ")],
    ["Closing date",record.no_fixed_deadline ? "No fixed deadline stated" : fmt(record.closing_date)],
    ["Amount",record.amount_description || (record.amount_max ? "Up to "+record.amount_currency+" "+record.amount_max : "Not stated")]
  ].map(([k,v])=>"<div><dt>"+escapeHtml(k)+"</dt><dd>"+escapeHtml(v || "Not stated")+"</dd></div>").join("");
  const replacements = {
    "__META_DESCRIPTION__":escapeHtml(record.summary.slice(0,155)),
    "__TITLE__":escapeHtml(record.title),
    "__SLUG__":record.slug,
    "__ISSUER__":escapeHtml(record.issuer_name),
    "__SUMMARY__":escapeHtml(record.summary),
    "__STATUS__":escapeHtml(statusNames[record.intake_status] || "Status unconfirmed"),
    "__VERIFIED_DATE__":escapeHtml(fmt(record.verified_at)),
    "__REVIEW_DATE__":escapeHtml(fmt(record.next_review_at)),
    "__AT_A_GLANCE__":glance,
    "__OFFERING__":escapeHtml(record.offering_description || record.summary),
    "__APPLICANTS__":applicants,
    "__GATES__":list(gates,"No mandatory gates are recorded in the reviewed source. Confirm the latest issuer documents before proceeding."),
    "__PREPARATION__":preparation,
    "__STEPS__":steps,
    "__OFFICIAL_LINKS__":links,
    "__EVIDENCE__":evidence
  };
  let html = template;
  for (const [token,value] of Object.entries(replacements)) html = html.split(token).join(value);
  if (/__[A-Z_]+__/.test(html)) throw new Error("Unresolved template token for " + record.slug);
  const dir = path.join(outputRoot,record.slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,"index.html"),html);
  outputs.push(record.slug);
}
console.log("Generated " + outputs.length + " approved opportunity detail page(s).");
