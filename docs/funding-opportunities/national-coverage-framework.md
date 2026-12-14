# National Funding Opportunity Coverage Framework

**Status:** editorial and operating framework; planning only  
**Scope:** Swayphics Insights funding-opportunity coverage across South Africa  
**Implementation boundary:** documentation only. This document does not create database objects, publish opportunities, contact funders, or change production services.

## 1. Purpose and coverage commitment

Swayphics Insights will provide nationally relevant coverage of funding and business-support opportunities from launch. Coverage is national in scope, but publication is conditional on evidence quality and editorial capacity. National coverage does not mean that every opportunity is available in every province, nor that every programme is continuously open.

The directory should help a business owner answer five questions:

1. What is the opportunity and who provides it?
2. Who is eligible, and which locations or sectors are included?
3. Is it open now, upcoming, rolling, paused, or closed?
4. What must an applicant prepare and how do they apply?
5. Where can the original terms be checked?

Insights is an information publisher, not a funder, lender, grant broker, or application agent. A listing is not an endorsement, guarantee of eligibility, promise of funding, or assurance of success.

## 2. Geographic coverage model

Every opportunity must carry an explicit geographic scope. Use one of these controlled values:

- **National:** applicants from all South African provinces may apply, subject to programme criteria.
- **Multi-province:** eligible applicants are limited to a named set of provinces.
- **Provincial:** one province is explicitly covered.
- **Municipal / district:** a named municipality, metro, district, or local area is covered.
- **Local / site-specific:** a named community, precinct, industrial park, or programme footprint is covered.
- **Cross-border:** South African businesses are eligible for a programme operating across multiple countries; participating countries must be named.
- **Not confirmed:** geography is not clear in the primary source. Do not imply national availability.

Record the exact eligible locations in addition to the controlled scope. Never infer eligibility from a funder's office location, a programme's name, or a previous cohort.

### Coverage principles

- Search and monitor opportunities across all nine provinces.
- Include national programmes and genuinely regional/local opportunities.
- Do not manufacture provincial balance by lowering evidence standards.
- Identify geographic restrictions prominently in each listing.
- Track application location separately from business registration, operating location, and project location where programme rules distinguish them.
- Where a source is unclear, label the geography as unconfirmed and seek clarification before presenting the opportunity as open to applications.

## 3. Opportunity classification and taxonomy

Use the canonical controlled vocabularies maintained in the dedicated taxonomy and source-monitoring specifications. This framework does not define a parallel set of machine values.

### Opportunity class

Assign one canonical primary opportunity class using the list in `source-monitoring-specification.md`, section 5, and the definitions in `opportunity-category-and-filtering-taxonomy.md`, section 2. Use secondary classifications only where the source evidence supports them.

Do not use the broad editorial categories in earlier versions of this framework as database enum values or filter identifiers. In particular, do not infer that every programme described as “business support” is a funding call.

### Financial and non-financial instrument

Classify the actual form of support separately using the canonical instrument vocabulary in `opportunity-category-and-filtering-taxonomy.md`, section 4. Opportunity class and instrument answer different questions and must not be collapsed into one field.

Where a programme combines instruments, record each evidenced component and its terms. Distinguish grants, recoverable or conditional grants, loans, credit or asset finance, blended finance, equity, quasi-equity, guarantees, procurement, tax relief, in-kind support, training/advisory, incubation, market access and commercial partnerships. Do not call repayable finance a grant.

### Applicant and programme filters

Use the taxonomy document as the authority for controlled applicant/entity types, business stages, sectors, focus areas, ownership/target-group descriptors and other filter vocabularies. Preserve source wording and the evidence supporting each assignment. Do not infer a person's identity or eligibility from a broad target-group label.

### Geography

Use the controlled geographic scope and structured eligible-place values in `opportunity-category-and-filtering-taxonomy.md`, section 9, together with the data dictionary's geography model. Record the kind of location rule separately where the programme distinguishes applicant location, business registration, operating location, project location or delivery site.

The geographic coverage model in section 2 of this framework defines the editorial coverage principles; it does not create an alternative geography enum.

### Classification control

- Store one evidence-backed primary opportunity class.
- Store instrument(s) separately from opportunity class.
- Use only canonical taxonomy values for structured filters.
- Preserve source wording and classification rationale in the editorial/evidence record.
- Use “not stated”, “not applicable” or an unknown/unconfirmed state only where the canonical taxonomy explicitly permits it.
- If the source does not support a reliable classification, hold the record for review rather than guessing.

## 4. Source hierarchy and evidence standard

Use the strongest available primary evidence. Record the source URL, source owner, page or document title, publication/update date when shown, and the date Insights checked it.

### Source hierarchy

Use the six-level evidence hierarchy in `opportunity-verification-workflow.md`, section 5, for each material claim. The hierarchy is claim-specific: a general institutional page or announcement does not override the current formal instrument governing a specific call.

1. **Current formal call instrument:** current call document, application pack, regulations or tender notice, including formally issued amendments. This is the controlling source for the specific call's formal terms.
2. **Current official funder/administrator opportunity page:** the official page that explicitly describes the intake. Use it for current programme and application information within the authority of that page.
3. **Official government announcement or press notice:** use where it identifies or links to the current call; it does not replace the call instrument for detailed terms.
4. **Another authoritative public-sector source:** use to corroborate relevant details, not to displace a controlling call document.
5. **Direct written clarification from the official administrator:** use to resolve a defined ambiguity. Retain the date, verified contact role, exact question and response in the private evidence record. Clarification does not silently amend or override a formal call instrument. If it appears to conflict with the instrument, seek a formal amendment or escalate for editorial review.
6. **Reputable third-party reporting:** use for discovery or context only, not as sole proof of current availability, eligibility, terms or an application route where primary evidence should exist.

A previous-year brochure is historical evidence unless the administrator confirms that the relevant terms still apply. Search-result snippets, social posts, informal reposts, reposted PDFs and undated summaries are discovery leads only, not proof of current status or terms. Retain the source title, owner, URL, version/publication date where shown, access/check timestamp and the specific claims it supports. When official sources conflict, compare dates, versions and authority for the affected claim; retain both observations and withhold or qualify the claim until resolved.

### Minimum evidence before publication

A listing may be published only when an editor can verify:

- The programme or funder is real and attributable.
- The source is controlled by the funder or an authorised implementing partner.
- The opportunity type and support offered are accurately described.
- Eligibility and geographic scope are supported by the source.
- The application route is authentic and points to the official destination.
- The current application status and deadline (if any) are supported by current evidence.
- Any material fees, co-funding, repayment, equity, or matching requirements are disclosed where stated.
- The source was checked and the check date is recorded.

If any material fact cannot be confirmed, do not fill the gap with an assumption. Either hold the listing for clarification or publish a clearly labelled limited-information notice only if it remains useful and cannot reasonably mislead.

## 5. Lifecycle, verification and publication controls

Every opportunity must maintain three independent state dimensions. They answer different questions and must not be combined into one status field.

### 5.1 Lifecycle

Lifecycle records the opportunity's real-world intake or programme state. Use exactly the 11 canonical values defined in `source-monitoring-specification.md`, section 6:

- `discovered`
- `needs_verification`
- `verified_upcoming`
- `open`
- `paused`
- `closed`
- `expired`
- `fully_subscribed`
- `cancelled`
- `rejected`
- `archived`

Do not add editorial phrases, display labels or verification outcomes to this lifecycle vocabulary. Do not infer `open` or `verified_upcoming` from the absence of a deadline or from a general programme page.

### 5.2 Verification

Verification records whether the available evidence is sufficient, attributable and current for the material claims being made. Follow `opportunity-verification-workflow.md` and the verification fields and relationships in `opportunity-data-dictionary-and-record-schema.md`.

Verification is not lifecycle. For example, a call may be formally open while its application route or a compulsory prerequisite remains unconfirmed. Record the lifecycle supported by the authority evidence, the separate verification outcome, the unresolved issue and the next review action. Human-readable workflow labels such as “Intake unconfirmed”, “Unverified” or “Open - prerequisite clarification required” are editorial/display descriptions, not additional lifecycle values.

### 5.3 Publication

Publication records editorial approval and public visibility independently of lifecycle and verification. Follow the publication-state model in the data dictionary and logical model. Only an approved, published public projection that passes the verification and public-data controls may appear in public discovery.

A lifecycle value of `open` does not by itself authorise publication or an application action. The evidence, eligibility, prerequisites, route, editorial approval and public projection must also pass their respective gates.

### 5.4 Rolling intake and dates

Do not use “rolling” as a substitute lifecycle value. A public description may say applications are accepted on a rolling basis only when the primary source explicitly confirms continuous intake or intake until funds are exhausted. “No deadline shown” is not the same as rolling. Preserve the source's date wording and timezone; do not invent a closing time or timezone.

### Review intervals

These are editorial service targets, not claims about funder behaviour:

- Open calls with a fixed deadline: recheck at least every 7 calendar days; recheck within 2 business days of a reported change.
- Rolling opportunities: recheck at least every 30 calendar days.
- Upcoming opportunities: recheck at least every 14 calendar days and again near the announced opening.
- Closed / archived listings: no routine active monitoring, but correct them if credible new evidence emerges.
- High-impact changes (deadline, eligibility, funding amount, application portal, pause/withdrawal): update as soon as verified.

If an open listing misses its review date, automatically flag it for review. Do not silently keep presenting it as verified current. If its current intake cannot be reconfirmed, do not invent a lifecycle value such as `status_unconfirmed`. Preserve the last evidence-supported lifecycle value, update the verification state to the applicable canonical value (for example, `verification_expired` or `awaiting_funder_clarification`), and suppress or pause actionable public promotion until the intake is rechecked.

## 6. Required listing record

The editorial record should capture the following fields. This is a content specification, not a database migration.

### Identity and description

- Opportunity title
- Funder / programme owner
- Implementing partner, if applicable
- Primary opportunity type
- Short plain-language summary
- What support is offered
- Official programme reference or call identifier, if available

### Eligibility

- Eligible applicant/entity types
- Business stage
- Sector(s)
- Geographic scope
- Explicit eligible provinces / municipalities / areas
- Ownership or target-group criteria, only as specified by the funder
- Minimum operating history / turnover / employment requirements, if stated
- Exclusions and disqualifiers
- Required registration or compliance status

### Funding and obligations

- Minimum and maximum amount, if published
- Currency
- Support form
- Whether support is repayable
- Interest / fees, if stated
- Equity or ownership implications, if applicable
- Matching contribution / co-funding requirements
- Eligible and ineligible expenditure
- Reporting, procurement, or post-award obligations

### Application

- Application status
- Opening date
- Deadline, with timezone where relevant
- Whether deadline is fixed, rolling, or subject to funds availability
- Official application URL
- Application channel and named authorised intermediary, if any
- Required documents / preparation checklist
- Contact route from the official source

### Editorial provenance

- Primary source URL
- Source title and source owner
- Source publication/update date, if shown
- Date first checked by Insights
- Last verified date
- Verification state
- Next review date
- Editor / reviewer identifiers in private editorial records
- Change history and reason for each material status update
- Public correction note, where appropriate

Never collect applicant identity documents, bank statements, tax records, or other sensitive application documents through the public directory. The first release is an information directory, not an application-processing service.

## 7. Editorial workflow

1. **Discover:** identify a potential opportunity from a monitored primary source, partner, official bulletin, or reputable discovery source.
2. **Capture:** create a private draft record with source URL and discovery date.
3. **Verify:** inspect primary evidence and confirm eligibility, geography, support, status, deadline, and application route.
4. **Classify:** apply the controlled opportunity type, geography, sector, and applicant-stage tags.
5. **Assess usefulness:** explain who the opportunity may suit and what the business should check before applying. Do not offer a personalised eligibility determination.
6. **Review:** a second reviewer checks material facts, source authenticity, deadline, and any repayment/equity/fee disclosures before publication.
7. **Publish:** show the last-verified date, status, source link, geographic scope, and clear limitations.
8. **Monitor:** recheck according to the review interval and record changes.
9. **Close or archive:** update the status promptly when the call closes, is withdrawn, or can no longer be verified.
10. **Correct:** preserve the change history and explain material corrections without exposing private source correspondence.

Where staffing does not permit a second reviewer, label the internal review as single-reviewed and prioritise a second check for high-value, high-risk, or complex financial products before publication.

## 8. Risk and reader-protection rules

- Never guarantee funding, approval, eligibility, investment, or business outcomes.
- Never imply that Insights is affiliated with a funder unless a formal relationship is documented and approved for public disclosure.
- Never charge readers to access public programme information.
- Do not collect an application fee on behalf of a funder.
- Flag advance-fee requests, personal-account payment instructions, suspicious domains, impersonation, and unverifiable intermediaries for investigation. Do not publish a suspicious application route.
- Distinguish grants from loans, equity, guarantees, vouchers, and prizes. Do not describe repayable finance as a grant.
- State material costs, matching contributions, security, collateral, repayment, and equity obligations where the source discloses them.
- Link to official application channels; do not mirror application forms or collect application documents in the initial release.
- Do not publish private individuals' direct contact details unless officially published for programme enquiries and necessary for the reader.
- Avoid unsupported “best”, “easy”, “guaranteed”, “free money”, or “government approved” claims.
- If the funder source is unavailable or contradictory, show the listing as under review or unconfirmed rather than presenting it as actionable.

## 9. Coverage operations and monitoring

Maintain a source register by institution and source type. Each source entry should include:

- Institution / programme owner
- Official website and relevant funding page
- Geographic remit
- Sectors / applicant groups commonly served, if evidenced
- Source type and reliability notes
- Last checked date
- Monitoring method and target review interval
- Known official contact route
- Whether the source is currently active or temporarily unavailable

Monitoring should include national government departments and agencies, development finance institutions, provincial and municipal programmes, public entities, universities and research institutions, sector bodies, and verified private or philanthropic programmes. This is a discovery map, not a claim that every institution currently has an open call.

Do not create automated scraping or bulk outreach until source terms, technical access, and operational capacity have been reviewed. Prefer official mailing lists, published notices, APIs, and permitted feeds where available.

## 10. Launch quality indicators

Track editorial quality and usefulness rather than maximising listing count.

- Share of actionable listings with a primary source
- Share of open listings within their review interval
- Share of listings with explicit geographic scope
- Number and age of overdue verification tasks
- Time from confirmed source change to public correction
- Number of expired opportunities still shown as open (target: zero)
- Number of reader-reported inaccurate or suspicious listings
- Share of material corrections with a recorded reason
- Reader engagement with official source and application links, measured consistently with the site's consent and privacy rules

Do not publish a target number of opportunities until a source inventory and sustainable review capacity have been established.

## 11. First-release boundaries and dependencies

This framework can guide editorial preparation without changing production systems. Before a public directory is implemented:

- Confirm the content fields and controlled vocabularies.
- Design the source register and editorial review queue.
- Define who may draft, verify, approve, publish, close, and correct listings.
- Confirm privacy and retention rules for private editorial notes.
- Complete the existing backup and recovery gates before production database migrations.
- Review the current database schema and migration-history drift before generating any migration.
- Keep all feature work on the dedicated funding feature branch until reviewed.
- Do not merge, run production migrations, or deploy without explicit approval.

## 12. Editorial decision

National coverage begins at launch, but trust takes precedence over volume. Insights will publish fewer well-sourced, geographically accurate and actively maintained opportunities rather than a large directory of stale or weakly verified listings.

## 13. Governing specifications and precedence

This framework establishes national coverage intent and editorial operating principles. It is not the authority for machine enums, physical schema or backend behaviour.

For implementation preparation, use the following governing documents:

- `source-monitoring-specification.md`: canonical lifecycle and opportunity-class vocabularies, source-monitoring controls and review cadence.
- `opportunity-category-and-filtering-taxonomy.md`: canonical opportunity-class definitions, financial/support instruments, applicant and programme filters, and geographic taxonomy.
- `opportunity-data-dictionary-and-record-schema.md`: logical field definitions and data requirements.
- `opportunity-verification-workflow.md`: evidence collection, verification decisions and review gates.
- `opportunity-logical-model-and-relationship-decisions.md`: logical entities, relationships and state-axis separation.
- `public-opportunity-listing-template.md`: reader-facing presentation and caveats.
- `editorial-to-data-traceability-matrix.md`: traceability from source evidence through approval and public projection.

Where older wording in this framework conflicts with those controlled specifications, the canonical vocabulary and state model in the named governing document take precedence. Any normative change must be made in the governing document and its dependent documents, not by silently introducing a local variant here.


## 14. Reconciliation with the public listing and verification standards

Apply the following rules when converting internal records into public-facing listings:

- **Lifecycle is not a public label.** Store only the canonical lifecycle values in section 5.1. Derive reader-facing wording from lifecycle, verification, prerequisites and publication approval. Do not create values such as `intake_unconfirmed`, `status_under_review` or `open_prerequisite_clarification_required` in the lifecycle field.
- **Verification is a separate axis.** Use only the canonical verification values: `unverified`, `in_research`, `awaiting_funder_clarification`, `verified`, `verification_expired` and `rejected`. An expired verification does not itself prove that the real-world intake has closed.
- **Publication is a separate axis.** Use only `draft`, `editorial_review`, `approved`, `published`, `suppressed` and `withdrawn`. A record must not be publicly discoverable merely because its lifecycle is `open`.
- **Programme existence is not intake evidence.** A standing programme page, portal login or generic application link does not establish that applications are currently accepted. Where intake is unconfirmed, present programme information separately from open opportunities and withhold an application CTA.
- **Prerequisite ambiguity is material.** If a mandatory briefing, registration or pre-qualification step has passed and the funder's position is unclear, do not present the call as ordinarily actionable. Record the unresolved point, seek authoritative clarification and apply the publication safeguards in the public listing template.
- **Conflicting terms must remain visible internally.** Preserve each official observation with its source and date. Do not select the more attractive amount or infer which version controls without authoritative resolution.

The public listing template governs page structure and reader-facing caveats. This framework governs coverage and editorial operations. The verification workflow governs evidence decisions. The data dictionary and source-monitoring specification govern the canonical state values. These roles are complementary, not competing.

### Publication readiness cross-check

Before an opportunity is placed in an active public discovery view, confirm all of the following:

1. Current intake is supported by current authoritative evidence.
2. No unresolved prerequisite prevents a reader from acting on the stated route.
3. Eligibility, geographic scope, instrument and material terms are supported and accurately qualified.
4. The official application route has been checked and is appropriate for this intake.
5. Verification is current for the claims being published.
6. Publication is approved and the public projection excludes private editorial or applicant data.
7. The page displays the last-verified date, status caveats and official source links.

If any condition fails, do not classify the listing as actionable/open in public discovery. A programme-information page may still be useful if its unconfirmed intake is stated prominently and it is clearly separated from active calls.


## 12. National source-tranche coverage and classification audit

**Audit basis:** the five validation tranches in `priority-1-national-source-validation.md`, checked against this framework and the canonical opportunity taxonomy. This is a documentation crosswalk, not a fresh source check or a claim of complete national coverage.

### 12.1 Source archetypes represented in the validation evidence

| Source / example in the validation tranches | What the source evidence describes | Correct treatment in Insights | Control |
|---|---|---|---|
| SEDFA / OneSEDFA | Consolidated development-finance institution and a separate application platform | Provider/programme discovery plus programme-specific opportunity records | Keep institution, programme owner and application portal distinct. A live portal does not prove an intake is open. |
| DSBD TREP and Land Bank facilities | Blended support and repayable agricultural finance, respectively | Classify by the actual grant/loan/blended instrument and programme criteria | Do not label all finance as a grant; distinguish general product pages from dated calls. |
| Jobs Fund funding rounds | Competitive rounds that may target experienced intermediaries and require matched funding | Record the actual eligible applicant class, intermediary role and matching obligation | Do not assume an ordinary SMME can apply directly because the fund supports job creation. |
| TIA open calls | A mix of funding opportunities, fund-manager appointments, expressions of interest and other calls | Classify each notice by its transaction and eligible applicant; use procurement class only where the notice is genuinely a procurement process | Do not route every notice to TIA's general funding portal or classify every EOI as an SMME grant. |
| DSTI R&D Tax Incentive and the dtic / SEZ incentive material | Statutory tax or customs relief subject to legislation and eligibility | `tax_or_customs_incentive` opportunity class and `tax_or_customs_relief` instrument where applicable; SEZ site/investment opportunities remain separately classified | Explain that relief is conditional and not equivalent to a cash grant. Confirm legal criteria with the responsible authority. |
| National Treasury eTenders and municipal tender portals | Tender notices, RFQs, addenda, awards and cancellations | Separate procurement stream using `public_tender` or `public_quotation` as appropriate | Capture buyer, tender/quotation reference, briefing, closing timestamp, submission route, addenda and outcome. Do not mix with funding calls. |
| Municipal vendor portals, including Tshwane and Ekurhuleni | Supplier onboarding and access to procurement notices | `supplier_registration` where registration is the actual offer | Registration is not a tender award, contract, funding allocation or guarantee of work. |
| Northern Cape DEDAT / Finfind | Funding navigation or matching/referral route | `funding_referral_service` | Identify the actual funder separately. Explain any intermediary role and verify destination, privacy terms and data-sharing before referral. |
| Gauteng SMME Digital Portal | A gateway to potential funding, procurement and business-support services | Treat the gateway as a discovery/referral source; create distinct downstream records for each verified funding, procurement or support programme | Do not publish the multi-service portal as if registration itself were a funding award. |
| Provincial development agencies and SEZ operators | Mixed finance, enterprise support, investment facilitation, site/tenant opportunities and supplier channels | Classify each product or notice independently; use `sez_investment_opportunity` only for a genuine zone investment/site opportunity | Do not infer a grant from an agency mandate or an incentive from proximity to a zone. Confirm the actual operator and application route. |

### 12.2 Coverage conclusions

The existing canonical taxonomy already contains distinct classes for grants, repayable finance, blended finance, tax/customs incentives, tenders, quotations, supplier registration, business support, funding referrals, SEZ investment opportunities, corporate/private programmes and research/innovation calls. No new canonical class is justified by these five tranches.

The validation evidence demonstrates why a single undifferentiated “funding opportunities” feed would be misleading. The public product should preserve separate discovery paths or clearly labelled filters for:

- Funding awards and finance (grants, loans/credit, blended finance, equity/investment).
- Tax and customs incentives.
- Public procurement (tenders and quotations).
- Supplier registration and procurement-readiness gateways.
- Business support, training, incubation and market access.
- Funding navigation and referral services.
- SEZ investment, site and tenant opportunities.
- Research, innovation, corporate and other defined calls.

These are reader-facing groupings, not new machine values. The canonical primary class and instrument remain separate fields.

### 12.3 Specific gaps and safeguards

1. **Corporate and philanthropic coverage is not yet validated.** Their mention in the national source inventory is not evidence of a checked source, current programme or open call. Keep them as discovery work until primary sources, administrator identity and application routes are verified.
2. **Municipal coverage is selective, not comprehensive.** The validation tranches include selected Gauteng municipal portals and procurement routes. Do not describe them as a complete national municipal inventory. Expand municipality-by-municipality using official portals and the same evidence standard.
3. **Provincial coverage is uneven.** Some agencies have programme/service evidence while others remain watch or unresolved. National reach is a coverage commitment, not a claim that all nine provinces have equal source depth or a verified open opportunity.
4. **Multi-service gateways require decomposition.** A portal that links funding, supplier registration, tenders and business support is a discovery source. Each downstream opportunity must have its own owner, class, instrument, applicant type, geography, evidence and application route.
5. **EOI and intermediary calls require applicant-level classification.** Record whether the eligible applicant is an SMME, research institution, public entity, fund manager, consortium, service provider or intermediary. The word “funding” in a call title does not establish that an ordinary business is eligible to apply.
6. **Procurement has distinct operational fields.** The opportunity record must retain the tender/quotation reference, buyer, submission method, briefing requirements, addenda, closing date/time and award/cancellation state. A general supplier portal cannot substitute for the live tender documents.
7. **Tax and SEZ claims require legal-source control.** Record the specific statutory incentive, qualifying activity, location/designation condition and responsible authority. Do not convert tax relief into a cash-value grant or imply automatic eligibility.

### 12.4 Audit outcome and remaining work

**Outcome:** taxonomy coverage is adequate for the source archetypes evidenced in the five tranches. The principal issue is not a missing canonical category; it is consistent implementation of separate streams, record decomposition and applicant-level classification.

**Not established by this audit:** complete source coverage across all provinces and municipalities; validated corporate or philanthropic funder coverage; current availability of any specific call; or a staffed monitoring operation.

Before expanding public listings, maintain separate coverage backlogs for (a) corporate and philanthropic sources, (b) the remaining municipal portals, (c) provincial agency gaps, and (d) research/innovation and SEZ operator notices. Prioritise each source by reader usefulness, evidence quality and sustainable review capacity. Do not lower the verification threshold to make geographic or category coverage appear balanced.
