#!/usr/bin/env node
const assert=require("node:assert/strict");
const fs=require("node:fs");
const os=require("node:os");
const path=require("node:path");
const {spawnSync}=require("node:child_process");
const script=path.join(__dirname,"build-public-funding-feed.cjs");
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"swayphics-publication-"));
const input=path.join(temp,"records.json"),output=path.join(temp,"feed.json");
const base={
 id:"OPP-TEST-0001",slug:"test-open-call",title:"Test open call",issuer_name:"Test issuer",summary:"Verified test opportunity.",
 opportunity_type:"TYPE-FUNDING-CALL",primary_instrument:"FIN-GRANT",intake_status:"INTAKE-OPEN",
 publication_status:"PUB-PUBLISHED",publicly_publishable:true,verification_level:"VER-SECOND-REVIEWED",
 verified_at:"2026-12-14T09:00:00+02:00",next_review_at:"2026-12-20",closing_date:"2027-01-15",
 official_links:[{label:"Official call",url:"https://issuer.example/call"}],
 evidence_items:[{id:"SRC-1",source_title:"Official call notice",source_issuer:"Test issuer",url:"https://issuer.example/notice"}],
 sample_fixture:false,submission_method:"online_portal",internal_notes:"Do not publish this note.",unknown_private_field:"Never expose this."
};
const run=(records,extra=[])=>{
 fs.writeFileSync(input,JSON.stringify({records}));
 return spawnSync(process.execPath,[script,"--input",input,"--output",output,"--as-of","2026-12-14","--as-of-time","10:00",...extra],{encoding:"utf8"});
};
try {
 let r=run([base]);assert.equal(r.status,0,r.stderr);let feed=JSON.parse(fs.readFileSync(output,"utf8"));
 assert.equal(feed.records.length,1);assert.equal(feed.records[0].slug,"test-open-call");assert.equal("internal_notes" in feed.records[0],false);assert.equal("unknown_private_field" in feed.records[0],false);
 r=run([{...base,id:"OPP-TEST-0011",slug:"email-only-call",submission_method:"email"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/Email-only submission routes/);assert.equal(JSON.parse(fs.readFileSync(output,"utf8")).records.length,0);
 const canonical = JSON.parse(fs.readFileSync(path.join(__dirname,"opportunities","records.json"),"utf8"));
 const canonicalRecords = Array.isArray(canonical) ? canonical : canonical.records;
 const emailRecord = canonicalRecords.find(record => record.submission_method === "email");
 assert.ok(emailRecord,"canonical registry must retain an email-submission example for this guard test");
 const invalidPublishedEmailRecord = {...emailRecord,id:"OPP-TEST-0012",slug:"published-email-only",publication_status:"PUB-PUBLISHED",publicly_publishable:true,verification_level:"VER-SECOND-REVIEWED"};
 fs.writeFileSync(input,JSON.stringify({records:[invalidPublishedEmailRecord]}));
 const validator = path.join(__dirname,"validate-funding-opportunities.cjs");
 const validatorResult = spawnSync(process.execPath,[validator,input,"--require-publishable"],{encoding:"utf8"});
 assert.equal(validatorResult.status,1);assert.match(validatorResult.stdout,/Email-only submission routes cannot be published/);
 r=run([{...base,id:"OPP-TEST-0002",slug:"expired-call",closing_date:"2026-12-13"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/Closing date has passed/);assert.equal(JSON.parse(fs.readFileSync(output,"utf8")).records.length,0);
 r=run([{...base,id:"OPP-TEST-0003",slug:"overdue-review",next_review_at:"2026-12-13"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/Verification review is overdue/);
 r=run([{...base,id:"OPP-TEST-0004",slug:"withdrawn-call",publication_status:"PUB-WITHDRAWN"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/must agree/);
 r=run([{...base,id:"OPP-TEST-0005",slug:"unreviewed-call",verification_level:"VER-FULL-PACK-CHECKED"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/Second independent review is required/);
 r=run([{...base,id:"OPP-TEST-0006",slug:"unsafe-link",official_links:[{label:"bad",url:"http://issuer.example"}]}]);
 assert.equal(r.status,1);assert.match(r.stdout,/official HTTPS opportunity link/);
 r=run([{...base,id:"OPP-TEST-0007",slug:"same-day-expired",closing_date:"2026-12-14",closing_time:"09:00 SAST"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/Closing time has passed today/);
 r=run([{...base,id:"OPP-TEST-0009",slug:"same-day-future",closing_date:"2026-12-14",closing_time:"11:00 SAST"}]);
 assert.equal(r.status,0);
 r=run([{...base,id:"OPP-TEST-0010",slug:"same-day-ambiguous",closing_date:"2026-12-14",closing_time:"12:00 AM"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/missing a recognised timezone/);
 r=run([{...base,id:"OPP-TEST-0007",slug:"closed-intake",intake_status:"INTAKE-CLOSED"}]);
 assert.equal(r.status,1);assert.match(r.stdout,/Closed intake cannot remain published/);
 r=run([{...base,id:"OPP-TEST-0008",slug:"withdrawn-record",publication_status:"PUB-WITHDRAWN",publicly_publishable:false}]);
 assert.equal(r.status,0);assert.equal(JSON.parse(fs.readFileSync(output,"utf8")).records.length,0);
 r=run([base]);assert.equal(r.status,0);
 const check=spawnSync(process.execPath,[script,"--input",input,"--output",output,"--as-of","2026-12-14","--check"],{encoding:"utf8"});
 assert.equal(check.status,0,check.stderr);
 fs.writeFileSync(output,"{}\n");
 const mismatch=spawnSync(process.execPath,[script,"--input",input,"--output",output,"--as-of","2026-12-14","--check"],{encoding:"utf8"});
 assert.equal(mismatch.status,1);assert.match(mismatch.stdout,/out of date/);
 console.log("Publication pipeline tests: 17 passed.");
} finally { fs.rmSync(temp,{recursive:true,force:true}); }
