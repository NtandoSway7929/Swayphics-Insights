# Directory Schema Validation — 15-Record Sample Dataset

**Snapshot date:** 14 December 2026 (SAST)  
**Status:** Internal schema test fixtures; not approved public listings.  
**Purpose:** Test whether the proposed directory model can represent materially different opportunity mechanisms, eligibility gates, intake states and geographic scopes without flattening important distinctions.

> These records are deliberately a mixed test set. Some are actionable candidates, some are programme routes with intake uncertainty, and some are closed or restricted. Their inclusion here is not a recommendation to apply. Recheck issuer sources before any public publication.

## 1. Test dataset

| Test ID | Record / issuer | Type | Instrument / support | Geography | Applicant / key gate | Intake state at snapshot | What the schema must preserve |
|---|---|---|---|---|---|---|---|
| FBO-T01 | Mechanical Expander Technology commercialisation EOI — TIA | Specialist EOI / commercialisation partnership | Commercialisation, licensing, R&D and market access; no general grant amount stated | National / international partner capability | Medtech, cardiovascular technology, clinical, manufacturing, investment and R&D organisations | Open; closes 13 Jan 2027 | Specialist respondent types, technology stage, EOI route, exact deadline and non-grant nature |
| FBO-T02 | DBSA RFP225/2026 — Gauteng CoGTA secondment services | Public RFP | Procurement contract | Gauteng | Capable professional-service provider(s); compulsory online briefing 15 Jan 2027 | Open; closes 28 Jan 2027 23:55 | Tender number, briefing gate, clarification deadline, electronic submission route and three-year term |
| FBO-T03 | DBSA RFP233/2026 — national CoGTA secondment services | Public RFP | Procurement contract | National | Capable professional-service provider(s); compulsory online briefing 18 Jan 2027 | Open; closes 1 Feb 2027 23:55 | Same tender-specific fields as T02, with national delivery scope and distinct submission dates |
| FBO-T04 | DWS WP11579 — Upper Orange River water-resources pre-feasibility study | Public RFB | Procurement contract | Upper Orange River / South Africa | Specialist water-resources professional service provider; briefing was non-compulsory | Open at snapshot; closes 15 Dec 2026 11:00 | Imminent deadline, exact time, e-submission only, specialist capability, subsequent closure |
| FBO-T05 | IDC Khoebo Innovation Promotion Programme (KIPP) | Funding programme | Commercialisation finance and support; current page states application window open; maximum transaction R7m in later review | National, township/rural emphasis | Locally developed, fully developed, market-ready innovation | Intake to reconfirm at portal; programme page states window open | Programme vs dated call, innovation maturity, amount ceiling and source date |
| FBO-T06 | SEDFA Peo Pele Youth Fund | Funding programme | Funding plus business-development support; stated range R250k–R5m | National | Youth 18–35; 100% SA ownership; CIPC; owner involvement; viability and mentorship | Availability to confirm in OneSEDFA; no confirmed deadline/rolling claim | Youth target group, ownership threshold, legal entity, amount range and uncertain intake |
| FBO-T07 | GEP Township Economy Partnership Fund | Funding programme | Finance route; current product terms require confirmation | Gauteng | Gauteng operation/head office; 100% SA ownership; trading over one year; CIPC and SARS; sector restrictions | Intake/terms to confirm | Province-specific eligibility, years trading, sector restrictions and no unsupported rolling label |
| FBO-T08 | SEDFA Township and Rural Entrepreneurship Programme (TREP) | Funding programme | Blended finance; terms conflict on official page | National, township/rural focus | Programme-specific township/rural business criteria; detailed current gates require confirmation | Verification required / paused from public listing | Conflicting amount and grant/loan terms; schema must allow evidence conflict and suppress unconfirmed amount |
| FBO-T09 | CETA 2026/27 Special Discretionary Grant EOI | Skills-development funding EOI | Skills-development intervention funding; not unrestricted business capital | National | Eligible institutions and entities include TVET/CET colleges, public institutions, trade unions, co-operatives, small construction businesses and qualifying civil-society organisations | Open; closes 17 Jan 2027 | Applicant legal forms, sector limitation, support modality and deadline |
| FBO-T10 | Mpumalanga PWRT/2046/26/MP — office accommodation in Carolina | Public tender | Five-year accommodation contract | Carolina, Mpumalanga | Property/landlord capability; compulsory briefing 12 Jan 2027 10:00; R150 document fee | Open at snapshot; closes 25 Jan 2027 12:00 | Property procurement subtype, location, briefing, document fee, contract duration and time |
| FBO-T11 | Nkomazi NKO 61/2026 — accredited skills programmes, learnerships and apprenticeships panel | Supplier panel / procurement | Panel appointment for services as and when required | Nkomazi, Mpumalanga | Accredited training providers; 36-month panel; briefing non-compulsory and already held | Open at snapshot; closes 19 Jan 2027 12:00 | Accreditation as mandatory gate, panel vs guaranteed work, duration and briefing status |
| FBO-T12 | Nkomazi SEZ NSEZ/2026/10 — civil engineering contractor vendor database | Supplier registration / EOI | Vendor database registration / prequalification | Nkomazi SEZ, Mpumalanga | CIDB 4CE+ | Open candidate; closing date 27 Jan 2027; closing time ambiguous in bulletin | Registration-only classification, CIDB gate, no contract guarantee, deadline-time clarification hold |
| FBO-T13 | NYDA Grant Programme | Funding programme | Grant plus non-financial support | National | South African citizens/residents aged 18–35; programme assessment, training and due diligence | Ongoing programme route; confirm portal availability; no dated closing date | Youth eligibility, cumulative grant ceiling distinction, support conditions and no unsupported rolling claim |
| FBO-T14 | NYDA Voucher Programme | Business-development support / voucher | Non-cash services voucher, stated value R6,600–R19,800 | National | Eligible youth-owned businesses; service through NYDA-accredited providers | Programme route; confirm portal/provider availability | Non-cash modality, accredited-provider condition and separation from cash grant |
| FBO-T15 | Jobs Fund 13th Funding Round | Funding call | Grant / co-funding model as defined by round documents | National | Round-specific eligible organisations and partnership conditions | Closed; deadline 30 Jun 2026 15:00 | Closed/archive behaviour, historical round identity and no accidental active status |

## 2. Source evidence map

The following official links were present in the research record at the snapshot date. The evidence map is a pointer for subsequent re-verification, not proof that every field remains current.

| Test ID | Official source / evidence pointer |
|---|---|
| FBO-T01 | TIA opportunity page: https://www.tia.org.za/expression-of-interest-commercialisation-opportunity-mechanical-expander-technology/ |
| FBO-T02 | DBSA RFP225/2026 pack: https://www.dbsa.org/sites/default/files/media/documents/2026-12/RFP225-2026%20Tender%20Document.pdf |
| FBO-T03 | DBSA RFP233/2026 pack: https://www.dbsa.org/sites/default/files/media/documents/2026-12/RFP233-2026%20Tender%20Document.pdf |
| FBO-T04 | DWS WP11579 pack: https://www.etenders.gov.za/home/Download/?blobName=262a0365-c343-475d-b982-09ea22725f12.pdf&downloadedFileName=Bid+WP11579.pdf |
| FBO-T05 | IDC KIPP: https://www.idc.co.za/kipp/ |
| FBO-T06 | SEDFA Peo Pele: https://www.sedfa.org.za/peo-pele/ |
| FBO-T07 | GEP financial support: https://www.gep.co.za/what-we-do/financial-support/ ; TEPF: https://www.gep.co.za/public-notices/township-economy-partnership-fund/ |
| FBO-T08 | SEDFA TREP: https://www.sedfa.org.za/trep/ |
| FBO-T09 | CETA EOI notice and pack: source pointer in the initial research register; re-fetch current issuer notice before publication |
| FBO-T10 | Mpumalanga provincial SCM bulletin: source pointer in the initial research register; obtain the full tender pack before publication |
| FBO-T11 | Nkomazi Local Municipality tender notice / bid pack: source pointer in the initial research register; obtain the full pack before publication |
| FBO-T12 | Nkomazi SEZ EOI notice: source pointer in the initial research register; obtain the full pack and clarify the closing time |
| FBO-T13 | NYDA Grant Programme: https://www.nyda.gov.za/Products-Services/NYDA-Grant-Programme.html |
| FBO-T14 | NYDA Voucher Programme: https://www.nyda.gov.za/Products-Services/NYDA-Voucher-Programme.html |
| FBO-T15 | Jobs Fund 13th Funding Round notice: source pointer in the initial research register; retain as closed historical record only |

## 3. Schema validation findings

### 3.1 Fields that are essential

The sample confirms that the shared core needs:
- opportunity type distinct from primary financial instrument;
- support modality independent of whether cash is involved;
- applicant legal form and target group as separate dimensions;
- geography separate from delivery location;
- mandatory gates separate from preferences and scored criteria;
- public intake status separate from internal publication workflow;
- source evidence attached to individual material claims;
- exact deadline date, time and timezone as separate values;
- explicit uncertainty / clarification state;
- record lineage for extensions, cancellations and re-advertisements.

### 3.2 Additional fields required before implementation

Add these fields to the implementation model:

| Field | Type | Reason |
|---|---|---|
| opportunity_reference | string/null | Official tender, call or programme reference distinct from internal ID |
| intake_status_reason | string | Public explanation for Restricted, Paused, Unknown or registration-only status |
| deadline_precision | enum | date_and_time, date_only, no_deadline_stated, rolling_confirmed, unknown |
| deadline_timezone | string/null | Prevents local-time ambiguity; use Africa/Johannesburg where issuer time is confirmed as SAST |
| briefing_events | object[] | Multiple briefing dates, links, locations, registration cut-offs and attendance gates |
| eligibility_confidence | enum | confirmed_from_primary_source, partially_confirmed, clarification_required |
| evidence_conflicts | object[] | Records contradictions without silently selecting one version |
| public_caveats | string[] | Material warnings visible on listing/detail page |
| programme_round | string/null | Distinguishes evergreen programme from a numbered funding round |
| contract_duration | string/null | Procurement duration where relevant |
| registration_outcome | enum/null | database_inclusion_only, prequalification, panel_appointment, contract_award, unknown |
| source_last_modified | datetime/null | Captures issuer document/notice update where available |
| previous_deadlines | object[] | Preserves deadline changes and supporting amendment evidence |

### 3.3 Enum refinements

- Keep `opportunity_type` and `primary_instrument` independent. A tender is a procurement type, not a financial instrument.
- Add `expression_of_interest` as a subtype / process type, not a financial instrument.
- Add a `process_type` field: application, EOI, RFP, RFB, RFQ, tender, supplier_registration, panel_application, voucher_redemption, programme_enquiry.
- Add `registration_only` and `restricted` as public intake statuses if not already included in the authoritative enum list.
- Keep `unknown` distinct from `verification_required`: the former is a public-facing intake uncertainty; the latter is an internal publication hold.
- Add `cancelled` and `superseded` to internal lifecycle, not as synonyms for closed.
- Use a nullable amount structure; no amount should be represented as zero simply because the issuer does not state one.

## 4. Edge cases tested

| Edge case | Test record | Expected behaviour |
|---|---|---|
| Specialist EOI is not a grant | FBO-T01 | Show as commercialisation partnership; do not add to general grants filter |
| Briefing is a mandatory gate | FBO-T02 / T03 | Prominently display briefing date and attendance requirement |
| Closing date is imminent | FBO-T04 | Sort by confirmed closing time; automatically move to Closed after deadline pending recheck |
| Programme page says applications open but portal availability uncertain | FBO-T05 | Separate issuer programme claim from current submission availability |
| Youth grant has eligibility gates and due diligence | FBO-T06 / T13 | Do not imply age alone qualifies an applicant |
| Province-restricted programme | FBO-T07 | Filter by Gauteng, not national |
| Official page contains contradictory financial terms | FBO-T08 | Suppress disputed amounts and hold from active public listing |
| Sector-specific skills grant accepts multiple entity types | FBO-T09 | Model applicant types and sector separately |
| Tender has a document fee and compulsory briefing | FBO-T10 | Display both as separate requirements |
| Panel appointment does not guarantee assignments | FBO-T11 | Display panel status and explicit no-guaranteed-work caveat |
| Vendor database closing time is ambiguous | FBO-T12 | Hold or show Unknown; do not invent time |
| Voucher is not cash | FBO-T14 | Keep service voucher distinct from grant |
| Funding round has expired | FBO-T15 | Archive and exclude from active results |

## 5. Decision and implementation implications

The schema is sufficiently expressive for a first static directory model, subject to the refinements in section 3.2 and enum alignment in section 3.3.

Recommended next sequence:
1. Update the architecture specification with the additional fields and enum refinements.
2. Create a machine-readable JSON Schema and validate these 15 fixtures against it.
3. Convert only fully sourced, current and second-reviewed records into the public dataset.
4. Build the static directory UI against the validated fixture data.
5. Add an automated check that blocks publication when required evidence, review dates or mandatory status fields are missing.

**No public listing approval:** This dataset is a schema test. Records with incomplete source packs, unresolved intake status, expired deadlines or restricted eligibility must not be promoted to the public active directory without fresh verification.
