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


## Second-pass source audit — 21 December 2026

This separate source-level QA pass compared the six records against the linked official notices and complete tender documents. It found two additional material matters and corrected them in the internal registry. This is not a second-person review: it was performed within the same assistant session and does not satisfy the publication standard's requirement for a designated independent human reviewer.

### Confirmed points

- **TIA Mechanical Expander EOI:** The current TIA opportunity page confirms the specialist strategic-partner purpose, respondent capability requirements, EOI contents, submission email and 13 January 2027 closing date. It explicitly states that submitting an EOI does not commit TIA to a transaction. This is not a general-purpose grant.
- **DBSA RFP225/2026:** DBSA's live official procurement page currently lists RFP225/2026 as an open RFP. It confirms the compulsory online briefing on 15 January 2027 at 11:00 and closing on 28 January 2027 at 23:55. The complete tender pack also requires CSD registration and sets the electronic submission process.
- **Mpumalanga PWRT/2046/26/MP:** The official eTender bid form confirms the 25 January 2027, 12:00 closing. The official Provincial Treasury bulletin confirms the compulsory briefing on 12 January 2027 at 10:00 and R150 non-refundable document fee.
- **Mogale City CORP CC 03/2027:** The complete official pack confirms the 20 January 2027, 11:00 compulsory in-person briefing and the 9 February 2027, 11:00 bid-box closing. It requires at least two signed, dated and contactable qualifying website-project reference letters issued within the two years before closing; a bidder with only one letter receives zero for the criterion. The tender also applies a 2% Corporate Social Responsibility contribution to successful providers not based within Mogale City, deducted from payments. Its 80/20 specific-goal allocation includes location (10/6/4/0), women-owned enterprise (5) and youth enterprise (5).

### Additional blockers recorded

#### Nkomazi NKO 61/2026 — closing-time contradiction

The official tender pack itself contains conflicting instructions:
- The specific MBD1 invitation to bid states **19 January 2027 at 12:00 PM**.
- General Conditions clause 4.1 states that bids close at **12:00 AM** on the closing date.

Because both provisions appear in the same issuer-issued tender pack, the registry now sets the public intake state to `INTAKE-UNKNOWN`. The record must not state a definitive closing time or be released as an actionable listing until Nkomazi confirms the controlling time in writing. The pack also confirms QCTO/QAP accreditation and a minimum technical threshold of 70/100.

#### CETA 2026/27 Special DG EOI — conflicting application window

The specific EOI states 3 December 2026 to 17 January 2027. The linked Evaluation Criteria state 1 December 2026 to 15 December 2026 and the EOI instructs applicants to read it with those criteria. No written clarification was obtained. Intake remains `INTAKE-UNKNOWN`; no assumption is made about which application deadline or evaluation requirements control.

### Independent review still outstanding

The registry is now more accurate, but publication remains blocked. A separate designated reviewer must independently examine:
1. each controlling official source and any subsequent addendum/corrigendum;
2. all material claims, dates and time zones;
3. eligibility, accreditation, mandatory briefings and required returnables;
4. unresolved source conflicts; and
5. the commercial and public-facing caveats.

Only after that review and separate editorial approval may any editor set `verification_level: VER-SECOND-REVIEWED`, `publication_status: PUB-PUBLISHED` and `publicly_publishable: true` together. No record was promoted in this pass.


## Issuer clarification channels and tracking — 21 December 2026

The official source documents identify the following enquiry channels. The questions are tracked in [GitHub issue #56](https://github.com/NtandoSway7929/Swayphics-Insights/issues/56). No email has been sent and no issuer response has been received.

### CETA — Special DG EOI

The specific EOI itself identifies:
- Enquiries: `StakeholderRelations@ceta.co.za`
- Telephone: `+27 11 265 5901`
- Application submission (not the general enquiry channel): `ssp@ceta.co.za`

Ask CETA whether the linked Special Projects and Partnerships Evaluation Criteria applies to this specific Special DG EOI, whether 17 January 2027 is a formal extension of the 15 December 2026 criteria deadline, and which applicant classes/templates/mandatory documents control.

Source: https://www.ceta.org.za/files/files/CETA-26-27-SPECIAL-DISCRETIONARY-GRANT-EXPRESSION-OF-INTEREST-1.pdf

### Nkomazi Local Municipality — NKO 61/2026

The official tender pack lists:
- Department SCM procedural contact: Mr A Rana, `aziz.rana@nkomazi.gov.za`, telephone `013 790 0286`.
- Technical information contact: Hendry Ngomane, `hendry.ngomane@nkomazi.gov.za`, telephone `013 790 0245`.

The controlling question for SCM is whether MBD1's 12:00 PM on 19 January 2027 or the standard terms' 12:00 AM on the same date is the authoritative closing time, and whether a corrigendum/addendum/briefing note resolves it.

Source: https://www.etenders.gov.za/home/Download/?blobName=c27d7d3f-183e-444a-9f48-8eb21da721ae.pdf&downloadedFileName=SKILLS-PROGRAMME-TRAINING-LEARNERSHIPS-AND-APPRENTICESHIP.pdf (MBD1, page 7; standard terms, page 32).

### Handoff issue

[Issue #56 — Resolve FBO issuer clarifications and complete independent review](https://github.com/NtandoSway7929/Swayphics-Insights/issues/56) contains the exact questions, official contact details, review pack and release controls.
