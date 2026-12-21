# Funding & Business Opportunities — Verification Refresh

**Audit date:** 21 December 2026 (SAST)  
**Repository baseline:** `main` at `5b00aae86e8597c4ac772a34bf3203928db0aee6`  
**Scope:** Recheck the six internal opportunity records against current official issuer pages and tender documents; correct intake-state errors; preserve publication controls.

## Outcome

The six internal candidates were refreshed against their linked official sources. Three intake classifications were corrected from `INTAKE-UPCOMING` to `INTAKE-OPEN` (DBSA RFP225/2026, Nkomazi NKO 61/2026 and Mpumalanga PWRT/2046/26/MP). CETA's intake was changed to `INTAKE-UNKNOWN` because two official documents state conflicting application periods.

**No record has been approved or published by this refresh.** All six records remain `publicly_publishable: false`; their existing internal publication statuses were retained. The public feed at `data/funding-opportunities.json` remains empty. The work recorded here is a source refresh and data correction, not the independent second-person review and editorial approval required by the publication standard.

## Candidate register

| Internal record | Current issuer-backed state | Important date / gate | Editorial state |
|---|---|---|---|
| TIA Mechanical Expander Technology commercialisation EOI | Open; specialist strategic-partner/commercialisation EOI, not a general grant | Closes 13 January 2027; no grant amount is offered | Full-pack checked; awaiting independent second review and editorial approval |
| CETA 2026/27 Special Discretionary Grant EOI | **Unknown / on hold** due to conflicting official application windows | Specific EOI says 3 December 2026–17 January 2027; linked criteria say 1–15 December 2026 | Verification required; written issuer clarification needed |
| DBSA RFP225/2026 — Gauteng CoGTA professional secondment | Open | Compulsory Teams briefing 15 January 2027, 11:00; clarification cutoff 19 January; closes 28 January at 23:55 SAST | Full-pack checked; awaiting independent second review and editorial approval |
| Nkomazi NKO 61/2026 — skills-programme provider panel | Open | Compulsory accreditation and other tender gates; physical bid closes 19 January 2027 at **12:00 SAST** | Full-pack checked; still held for independent second review and editorial approval |
| Mpumalanga PWRT/2046/26/MP — Carolina office accommodation | Open | Compulsory briefing 12 January 2027, 10:00; R150 document fee; closes 25 January at 12:00 SAST | Full-pack checked; awaiting independent second review and editorial approval |
| Mogale City CORP CC 03/2027 — website redesign/redevelopment | Open | Compulsory in-person briefing 20 January 2027, 11:00; at least two qualifying recent website-project references; closes 9 February at 11:00 SAST | Full-pack checked; awaiting independent second review and editorial approval |

## Source refresh notes

### 1. Technology Innovation Agency — Mechanical Expander Technology EOI

Official source: https://www.tia.org.za/expression-of-interest-commercialisation-opportunity-mechanical-expander-technology/

The current issuer page was rechecked on 21 December. It continues to seek strategic partners with relevant technical, clinical, regulatory, manufacturing, investment or market-access capabilities for commercialisation of the patented catheter-based heart-valve delivery technology. The page confirms the EOI content, submission route and 13 January 2027 deadline.

Editorial classification must remain precise: this is a specialist commercialisation/strategic-partnership EOI, not an ordinary grant or general supplier tender. No grant value is stated and an EOI does not commit TIA to a transaction.

### 2. CETA — 2026/27 Special Discretionary Grant EOI

Specific EOI: https://www.ceta.org.za/files/files/CETA-26-27-SPECIAL-DISCRETIONARY-GRANT-EXPRESSION-OF-INTEREST-1.pdf  
Linked evaluation criteria: https://www.ceta.org.za/files/files/Strategic-Projects-Evaluation-Criteria.pdf

The specific Special DG EOI states the application period is 3 December 2026 to 17 January 2027. The linked Special Projects and Partnerships Evaluation Criteria document, however, states in section 5.5 that applications open 1 December 2026 and close 15 December 2026.

It is not confirmed whether the linked evaluation criteria and associated requirements govern this specific Special DG EOI. The documents must not be silently reconciled by choosing the later date or assuming that the criteria apply. Intake is therefore set to `INTAKE-UNKNOWN`; publication remains blocked. Obtain written confirmation from CETA on the applicable evaluation pack, closing date and mandatory documents before changing the record.

No written issuer clarification was obtained as part of this audit. Do not infer a funding amount from the linked criteria or related programme material.

### 3. DBSA — RFP225/2026, Gauteng CoGTA professional secondment services

Official procurement index: https://www.dbsa.org/procurement  
Official tender pack: https://www.dbsa.org/sites/default/files/media/documents/2026-12/RFP225-2026%20Tender%20Document.pdf

DBSA's current open-tender listing continues to list RFP225/2026. The tender pack confirms:
- compulsory Microsoft Teams briefing on 15 January 2027 at 11:00, with advance registration;
- bidder clarification deadline of 19 January 2027;
- closing on 28 January 2027 at 23:55;
- electronic tender submission via the submission link requested in the manner prescribed by DBSA; and
- a three-year professional-secondment services requirement.

The record's intake state has been corrected from `INTAKE-UPCOMING` to `INTAKE-OPEN`. This is a service-provider procurement, not an individual employment vacancy. The compulsory briefing is a material bid gate.

### 4. Nkomazi Local Municipality — NKO 61/2026 skills-programme provider panel

Official eTender pack: https://www.etenders.gov.za/home/Download/?blobName=c27d7d3f-183e-444a-9f48-8eb21da721ae.pdf&downloadedFileName=SKILLS-PROGRAMME-TRAINING-LEARNERSHIPS-AND-APPRENTICESHIP.pdf

The full tender pack was rechecked. The specific MBD1 invitation to bid states a closing time of **12:00 PM on 19 January 2027**. A generic boilerplate clause elsewhere in the pack refers to 12:00 AM; the specific invitation-to-bid time is retained in the record and the inconsistency is explicitly noted. Do not replace the MBD1 deadline with third-party summaries that state 10:00.

The tender requires relevant QCTO/Quality Assurance Partner accreditation, prescribed compliance and experience evidence, and sealed physical bid submission at the Civic Centre, 9 Park Street, Malalane. The panel is for up to ten providers over 36 months on an as-and-when-required basis; it does not guarantee assignments or a minimum volume of work. The intake state has been corrected from `INTAKE-UPCOMING` to `INTAKE-OPEN`.

### 5. Mpumalanga Department of Public Works, Roads and Transport — PWRT/2046/26/MP

Official provincial SCM bulletin (December 2026, Volume 366): https://treasury.mpg.gov.za/assets/files/DECEMBER-BULLETIN366Finaldraft.pdf  
Official eTender tender pack: https://www.etenders.gov.za/home/Download?blobName=a9203ca4-be4d-4758-9ba0-7ff46e5dd41a.pdf&downloadedFileName=PWRT2046+%283%29.pdf

The official provincial bulletin confirms the compulsory briefing at Carolina Cost Centre on 12 January 2027 at 10:00, the R150 non-refundable document fee and closing on 25 January 2027 at 12:00. The opportunity concerns a defined office property in Carolina and is intended for a property owner or properly authorised representative. It should not be labelled as a generic facilities-services tender.

The intake state has been corrected from `INTAKE-UPCOMING` to `INTAKE-OPEN`.

### 6. Mogale City — CORP CC 03/2027 website redesign and redevelopment

Official eTender tender pack: https://www.etenders.gov.za/home/Download/?blobName=51d4139c-ff0a-45bc-9db9-1af90da2e004.pdf&downloadedFileName=TENDER+DOCUMENT+CORP+%28CC%29+03-2027.pdf

The full official pack confirms:
- compulsory **in-person** briefing on 20 January 2027 at 11:00 at the Mayoral Chamber, Mogale City Civic Centre, Krugersdorp;
- closing on 9 February 2027 at 11:00;
- sealed original physical bid submission; emailed and faxed bids are not accepted; and
- at least two signed, dated, contactable reference letters for qualifying website design/redesign and development/redevelopment projects completed within the two years before closing. One qualifying reference scores zero and is disqualifying.

This is a substantial municipal website redevelopment contract, not a small website-design assignment. Hosting is excluded. A supplier should assess the full delivery scope and mandatory reference requirement before deciding whether to bid.

## Publication and quality controls

1. The records were rechecked against official sources as at 21 December 2026. The refreshed evidence entries and review timestamps are recorded in `research/opportunities/records.json`.
2. Open opportunities with more than seven days remaining have a next review date of 28 December 2026. CETA's unresolved record is due for another check on 23 December 2026.
3. Existing internal publication statuses were retained. The refresh does not represent the independent second-person review required by `research/opportunity-publication-standard.md`.
4. A designated second reviewer must independently check the operative source documents, material claims, intake status, deadlines, eligibility and mandatory gates. Record the reviewer and timestamp in the internal review metadata.
5. Only after that review and editorial approval may an editor set all three publication controls together: `verification_level: VER-SECOND-REVIEWED`, `publication_status: PUB-PUBLISHED` and `publicly_publishable: true`.
6. No listing should be added to the public feed until it passes the validator and publication pipeline. No issuer was contacted, no written clarification was received, and no application or supplier information was collected during this audit.

## Scope limitation

This refresh records the issuer material rechecked on 21 December 2026. It does not guarantee that an issuer will not publish a later addendum, cancellation or deadline change. Recheck the official source again immediately before any public release and continue the review cadence in the publication standard.
