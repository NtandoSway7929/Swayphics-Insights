const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const temp = fs.mkdtempSync(path.join(os.tmpdir(),"swayphics-detail-"));
try {
  const feedPath = path.join(temp,"feed.json");
  const outputPath = path.join(temp,"pages");
  const base = {
    id:"OPP-TEST-0001",slug:"test-funding-opportunity",title:"Test <Funding> Opportunity",
    issuer_name:"Example Issuer",summary:"A test summary with <script>alert(1)</script>.",
    opportunity_type:"TYPE-FUNDING-PROGRAMME",opportunity_type_label:"Funding programme",
    primary_instrument:"FIN-GRANT",primary_instrument_label:"Grant",
    support_modalities:["SUP-CASH"],intake_status:"INTAKE-OPEN",
    publication_status:"PUB-PUBLISHED",publicly_publishable:true,
    no_fixed_deadline:false,closing_date:"2027-03-31",geography_scope:"GEO-NATIONAL",
    geographic_labels:["National"],sectors:["SEC-ICT"],sector_labels:["ICT"],
    applicant_types:["APP-PRIVATE-COMPANY"],applicant_labels:["Private company"],
    amount_description:"Up to R100,000",verified_at:"2026-12-14T10:00:00+02:00",
    next_review_at:"2026-12-21",
    mandatory_gates:[{id:"GATE-1",label:"Must be registered",gate_type:"mandatory_pass_fail"}],
    application_steps:[{step:1,description:"Submit the application."}],
    preparation_checklist:["Company registration documents"],
    official_links:[
      {label:"Official issuer page",url:"https://example.gov.za/opportunity"},
      {label:"Unsafe URL",url:"javascript:alert(1)"}
    ],
    evidence_items:[{id:"SRC-1",source_title:"Official programme guide",accessed_at:"2026-12-14T10:00:00+02:00"}]
  };
  const internal = {...base,id:"OPP-TEST-0002",slug:"must-not-publish",publication_status:"PUB-VERIFICATION-REQUIRED",publicly_publishable:false};
  fs.writeFileSync(feedPath,JSON.stringify({records:[base,internal]}));
  const result = spawnSync(process.execPath,[path.join(root,"research/generate-opportunity-pages.cjs"),feedPath,outputPath],{encoding:"utf8"});
  assert.equal(result.status,0,result.stderr);
  assert.match(result.stdout,/Generated 1 approved opportunity detail page/);
  const pagePath = path.join(outputPath,"test-funding-opportunity","index.html");
  assert.ok(fs.existsSync(pagePath));
  const html = fs.readFileSync(pagePath,"utf8");
  assert.match(html,/Test &lt;Funding&gt; Opportunity/);
  assert.match(html,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html,/<script>alert\(1\)<\/script>/);
  assert.match(html,/https:\/\/example\.gov\.za\/opportunity/);
  assert.doesNotMatch(html,/javascript:alert/);
  assert.match(html,/Must be registered/);
  assert.match(html,/Company registration documents/);
  assert.match(html,/Last checked:/);
  assert.ok(!fs.existsSync(path.join(outputPath,"must-not-publish","index.html")));
  const bad = {...base,slug:"bad slug"};
  fs.writeFileSync(feedPath,JSON.stringify({records:[bad]}));
  const invalid = spawnSync(process.execPath,[path.join(root,"research/generate-opportunity-pages.cjs"),feedPath,path.join(temp,"bad-pages")],{encoding:"utf8"});
  assert.notEqual(invalid.status,0);
  console.log("Opportunity detail generator tests: 12 passed.");
} finally {
  fs.rmSync(temp,{recursive:true,force:true});
}
