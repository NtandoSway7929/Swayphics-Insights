# Funding & Business Opportunities Directory — Information Architecture and Record Schema

**Version:** 1.0  
**Prepared:** 14 December 2026  
**Repository:** Swayphics Insights  
**Status:** Internal architecture proposal; not implemented or deployed.

## 1. Product purpose

Create a national, source-led directory that helps South African businesses discover funding programmes, funding calls, public procurement opportunities, supplier registrations and business-development support.

The directory is an information and discovery product. The first release does not accept applications, assess legal eligibility, collect business profiles, introduce suppliers or promise funding/contract outcomes.

### Product principles

1. **National discovery from launch.** Do not limit funding records to Gauteng or Mpumalanga.
2. **Separate opportunity types.** A loan, grant, voucher, tender, supplier registration and training programme are not interchangeable.
3. **Evidence before publication.** Material claims must trace to current issuer documents or official portals.
4. **Intake accuracy over volume.** An uncertain or restricted record is less useful than no listing.
5. **Plain-language eligibility.** Show mandatory gates and exclusions before the user invests time.
6. **No false qualification verdicts.** Filters narrow results; they do not certify eligibility.
7. **No sensitive application data.** No IDs, bank statements, tax certificates, business plans or uploads in the first release.
8. **Editorial independence.** No paid ranking, hidden placement, fabricated endorsements or guaranteed outcomes.

## 2. Public information architecture

### 2.1 Main navigation

The directory should sit under Swayphics Insights as a distinct resource area, not be merged into the article feed.

Recommended primary navigation:
- Insights
- Funding & Business Opportunities
- Business tools
- About / Editorial standards

The Funding & Business Opportunities section landing page should have a clear title and a short explanation that it is a research directory, not a funder or tender issuer.

### 2.2 Directory landing page

Recommended route: `/funding-business-opportunities/`

Page order:

1. **Introductory header**
   - Title: Funding & Business Opportunities
   - One-sentence purpose: discover funding programmes, current calls, tenders and supplier-development routes across South Africa.
   - Last-updated date and link to verification methodology.
2. **Opportunity type navigation**
   - Funding calls
   - Funding programmes
   - Public tenders and RFQs
   - Supplier registration and prequalification
   - Business-development support
3. **Search**
   - Search title, issuer, sector, location and plain-language summary.
   - Do not transmit raw search text to analytics.
   - Search only published public records.
4. **Filters**
   - Opportunity type
   - Instrument (grant, loan, blended finance, equity, incentive, voucher, no direct funding)
   - Intake status
   - Province / national
   - Sector
   - Applicant type
   - Business stage
   - Target group, only where issuer-defined
   - Closing date range
5. **Result summary**
   - Result count
   - Active / upcoming / closed tabs or equivalent status filter
   - Clear “filters applied” text and reset action
6. **Opportunity results**
   - Consistent cards; newest verification date and urgency must not be confused.
7. **No-results state**
   - Explain that no records match the selected filters.
   - Offer filter reset and links to the full directory.
8. **Editorial and safety footer**
   - Verification method
   - Fraud warning
   - Corrections/contact route
   - Disclaimer and privacy notice

### 2.3 Opportunity detail page

Recommended route: `/funding-business-opportunities/opportunities/{slug}/`

Use a stable slug based on issuer + programme/tender identifier where available. Never reuse a slug for a materially different opportunity.

Required page sections, in order:

1. Opportunity title and issuer.
2. Status and closing date / intake note.
3. At-a-glance facts:
   - Opportunity type
   - Instrument
   - Geographic scope
   - Sector
   - Applicant type
   - Business stage
   - Closing date / no fixed deadline
4. **What is being offered** — explain the actual financial or commercial mechanism.
5. **Who may apply / participate** — legal forms, ownership and target-group criteria.
6. **Eligibility and mandatory requirements** — pass/fail gates separated from scored criteria and preferences.
7. **What to prepare** — checklist derived from the issuer's current documents; clearly label it as a preparation aid, not a complete application checklist.
8. **How to apply / submit** — issuer's official steps, portal or physical submission route.
9. **Official documents and links** — issuer page, tender pack, guidelines, forms, amendments and briefing notices.
10. **Verification record** — last checked date, evidence source, important caveats and next review date.
11. **Related opportunities** — only records with a meaningful shared sector, instrument or applicant profile.
12. **Disclaimer** — issuer controls final eligibility and decisions; Swayphics is not the funder or procuring entity.

Do not place Swayphics sales copy or a lead-generation form inside the issuer's application instructions. Any Swayphics service offer must be clearly separate and must not imply privileged access or influence.

### 2.4 Category and filter landing pages

Avoid generating dozens of thin SEO pages at launch. Use query parameters for user-selected filters and create indexable category pages only where there is sufficient reviewed content.

Potential future routes:
- `/funding-business-opportunities/funding/`
- `/funding-business-opportunities/tenders/`
- `/funding-business-opportunities/supplier-registration/`
- `/funding-business-opportunities/business-support/`
- `/funding-business-opportunities/provinces/{province}/`
- `/funding-business-opportunities/sectors/{sector}/`

A category page should be indexable only if it has a distinct introduction, meaningful current inventory and editorial value. Filter combinations should generally be canonicalised or noindexed to avoid duplicate thin pages.

## 3. Opportunity card specification

Every result card should display only the fields needed to decide whether to open the record:

- Title
- Issuer
- Primary type
- Instrument, if applicable
- Intake status
- Closing date or “No fixed closing date stated”
- Geographic scope
- One or two sector tags
- One-line applicant restriction / key gate
- Last verified date

### Card rules

- Use exact status text; do not rely on colour alone.
- “Open” only when official evidence confirms submissions are currently accepted.
- “Registration only” must never look like a live tender award.
- “Restricted” should show the material restriction, e.g. compulsory briefing attendance already passed.
- Closed records should be hidden from the default active results but discoverable via an explicit archive filter.
- No unverified funding amount on the card. If the amount is a ceiling, label it “up to”; if a loan range, label it as finance and not grant funding.
- Avoid displaying a generic “Apply now” CTA where the route is an information page or registration portal. Use “View official opportunity” or “Read requirements”.

## 4. Search, filtering and sorting behaviour

### Search fields

Search across:
- title
- issuer name and aliases
- opportunity identifier
- summary
- sector names and tags
- province / municipality / town
- instrument and opportunity type
- applicant entity type

Search must not include internal reviewer notes, unpublished sources, private contacts or internal risk comments.

### Filter behaviour

- Filters combine with AND across dimensions; multiple selected values within a dimension use OR.
- Show active filter chips or an equivalent accessible summary.
- Preserve filter state in URL query parameters so results can be shared.
- Reset all filters in one action.
- Do not silently change selected filters when a result set is empty.
- Mobile filters should use a clear disclosure panel or drawer with keyboard and screen-reader support.

### Sorting

Default: **Recently verified**, newest first.  
Other sort options:
- Closing soon (only records with confirmed future deadlines)
- Recently added
- Alphabetical by issuer
- Alphabetical by opportunity title

Do not sort by funding amount by default; headline ceilings are not comparable across grants, loans and blended finance.

## 5. Canonical opportunity record schema

The first release should store a canonical record as structured JSON (or an equivalent typed object) in version control. It should be portable to a future database without changing the public field meanings.

### 5.1 Core fields

| Field | Type | Required | Notes |
|---|---|---:|---|
| id | string | Yes | Stable internal identifier, e.g. `OPP-2026-1214-0001` |
| slug | string | Yes | Unique URL slug |
| title | string | Yes | Issuer's official title, lightly clarified only where necessary |
| issuer_name | string | Yes | Legal/official issuing body |
| issuer_aliases | string[] | No | Common abbreviations |
| opportunity_type | enum | Yes | Funding call, programme, tender/RFQ, supplier registration, business support |
| primary_instrument | enum | Yes | Use taxonomy in publication standard |
| secondary_instruments | enum[] | No | Where blended or multiple instruments apply |
| support_modalities | enum[] | Yes | What the applicant receives |
| summary | string | Yes | Plain-language summary, no unsupported promises |
| amount_min | number/null | No | Numeric value only if official source supports it |
| amount_max | number/null | No | Numeric value only if official source supports it |
| amount_currency | string/null | No | ISO currency code, normally ZAR |
| amount_description | string/null | No | e.g. “up to”, “loan range”, “per project”, “voucher value” |
| amount_conditions | string/null | No | Material caveats and matching/repayment conditions |
| intake_status | enum | Yes | Controlled lifecycle values |
| publication_status | enum | Yes | Draft, verification_required, approved, published, archived, withdrawn |
| opening_date | date/null | No | Only when issuer states it |
| closing_date | date/null | No | Only when issuer states it |
| closing_time | string/null | No | Include timezone; do not guess |
| no_fixed_deadline | boolean | Yes | True only where source supports ongoing/rolling route |
| applicant_types | enum[] | Yes | Exact entity classes accepted |
| business_stages | enum[] | Yes | Use stage taxonomy |
| geography_scope | enum | Yes | National, province, district, municipality, site-specific, cross-border |
| provinces | string[] | No | Controlled South African province names |
| locations | string[] | No | District, municipality, town or delivery site |
| sectors | enum[] | Yes | Controlled sector taxonomy |
| target_groups | object[] | No | Group, threshold, condition type and source |
| mandatory_gates | object[] | Yes | Separate pass/fail criteria |
| scored_criteria | object[] | No | Criteria and points where published |
| preferences | object[] | No | Non-mandatory preferences |
| exclusions | string[] | No | Explicit disqualifiers or excluded activities |
| application_steps | object[] | No | Ordered issuer-defined steps |
| submission_method | enum | No | Online portal, email, physical, procurement portal, other |
| official_links | object[] | Yes | URL, label, source type and accessed date |
| evidence_items | object[] | Yes | Source title, issuer, publication date, URL, checked date, evidence note |
| verification_level | enum | Yes | Discovery, primary_source_checked, full_pack_checked, second_reviewed |
| verified_at | datetime | Yes | Timestamp of latest verification |
| next_review_at | date | Yes | Editorial recheck date |
| created_at | datetime | Yes | Internal record creation |
| updated_at | datetime | Yes | Last record edit |
| published_at | datetime/null | No | First publication |
| archived_at | datetime/null | No | Archive timestamp |
| supersedes_id | string/null | No | Prior record ID for re-advertisement or replacement |
| correction_note | string/null | No | Public correction/clarification note |

### 5.2 Mandatory gate object

Each mandatory/scored/preference condition should use a consistent object:

```json
{
  "id": "GATE-001",
  "label": "Compulsory briefing attendance",
  "description": "Only bidders recorded on the compulsory briefing attendance register may submit.",
  "gate_type": "mandatory_pass_fail",
  "applies_to": "applicant",
  "status": "confirmed",
  "source_evidence_id": "SRC-001",
  "source_location": "Tender document, section 3.2, page 8"
}
```

Allowed gate types:
- mandatory_pass_fail
- scored
- preference
- post_award
- recommended
- unclear

Allowed evidence statuses:
- confirmed
- not_applicable
- clarification_required

### 5.3 Source evidence object

```json
{
  "id": "SRC-001",
  "source_title": "Official tender document",
  "source_issuer": "Issuing authority",
  "source_type": "official_tender_pack",
  "url": "https://issuer.example/official-document.pdf",
  "published_date": "2026-12-01",
  "accessed_at": "2026-12-14T10:00:00+02:00",
  "supports_fields": ["closing_date", "mandatory_gates", "submission_method"],
  "evidence_note": "Confirms the closing date and compulsory briefing requirement."
}
```

Use actual official URLs in records. The example domain above is illustrative only and must never be published as a source.

### 5.4 Controlled enums

The authoritative enum values are those in `research/opportunity-publication-standard.md`, section 13. The data file must use stable machine codes, not display labels. Display labels may be revised without changing the underlying code.

Do not create free-text variants such as “open-ish”, “almost closed” or “ongoing maybe”. Uncertainty is represented by the controlled unknown/review states.

## 6. Separate record types

Do not force every listing into one generic “opportunity” object without a type discriminator. Use a shared core plus type-specific fields.

### 6.1 Funding call / funding programme

Additional fields:
- funding_purpose
- eligible_costs
- ineligible_costs
- repayment_terms
- interest_rate_description
- owner_contribution
- security_requirements
- disbursement_method
- milestones_and_reporting
- programme_guidelines_url

### 6.2 Tender / RFQ

Additional fields:
- tender_number
- procurement_entity
- briefing_required (boolean/unknown)
- briefing_datetime
- briefing_location_or_link
- attendance_prequalification (boolean/unknown)
- cidb_class_and_grade
- minimum_turnover_or_experience
- bid_document_fee
- submission_address_or_portal
- validity_period
- contract_duration
- compulsory_returnables
- clarification_contact_from_official_pack

Do not expose a personal official's contact details beyond what is already intentionally published in the tender pack. Do not send outreach to issuers from the directory.

### 6.3 Supplier registration / vendor database

Additional fields:
- registration_scope
- commodity_or_service_categories
- geography
- minimum_credential
- registration_deadline_or_rolling_status
- registration_consequence (e.g. database inclusion only)
- explicit_no_contract_guarantee (true by default)

### 6.4 Business-development support / voucher

Additional fields:
- service_categories
- approved_provider_requirement
- voucher_value
- beneficiary_contribution
- service_delivery_process
- provider_payment_process

## 7. Public display statuses versus internal workflow

Keep internal editorial workflow separate from the status displayed to visitors.

### Internal publication workflow

`draft → verification_required → second_review → approved → published → archived`

Additional terminal/exception states:
- rejected
- withdrawn
- superseded

### Public intake status

Use the controlled intake statuses in the publication standard:
- Open
- Upcoming
- Rolling
- Registration only
- Closed
- Paused
- Unknown
- Restricted

A record can be internally published while its intake status is Closed or Unknown, for historical reference, but the default directory view should prioritise current actionable records. Public publication status is not a claim that an application is open.

## 8. Data relationships and future database mapping

The canonical data model should support these logical entities:

- **Opportunity** — one record per distinct programme call, tender, supplier registration or support route.
- **Issuer** — one organisation may issue many opportunities.
- **Source evidence** — one opportunity may cite multiple documents and amendments.
- **Eligibility condition** — one opportunity may have multiple gates.
- **Location** — structured province/district/municipality/site metadata.
- **Category taxonomy** — controlled sector, instrument and opportunity-type values.
- **Change log** — immutable record of material edits, status changes and corrections.

A re-advertisement is a new opportunity record linked through `supersedes_id`; it must not silently overwrite the prior cancelled/closed record. An extension notice updates the same opportunity's deadline with an evidence item and change-log entry, preserving the previous deadline in the audit history.

### Future relational tables (proposal only)

- `fbo_opportunities`
- `fbo_issuers`
- `fbo_sources`
- `fbo_conditions`
- `fbo_opportunity_locations`
- `fbo_opportunity_categories`
- `fbo_change_log`

This is a logical proposal, not authorisation to create tables in the existing shared Supabase project. Database implementation requires a separate review of isolation, RLS, roles, data residency, migrations and operational ownership.

## 9. First-release technical approach

The current Insights site is static HTML/CSS/JavaScript. The safest MVP is:

1. Keep the opportunity records as structured, reviewed JSON in the repository.
2. Generate or maintain a public JSON index containing published fields only.
3. Keep unpublished research, reviewer notes and internal risk comments outside the public asset path.
4. Load the published index in the browser and filter client-side for the initial inventory size.
5. Use static detail pages or a controlled build step to generate detail pages with stable URLs.
6. Do not introduce authentication, forms, database writes, file uploads or supplier matching.
7. Do not use browser storage for sensitive information; no sensitive information should be requested.
8. If the record count or update frequency later makes client-side filtering inefficient, assess a read-only API or database in a separate technical decision.

### Public JSON exposure rule

Anything placed in a public static JSON file is public and may be copied or indexed. Only include fields intentionally approved for publication. Never put private applicant information, reviewer names, internal notes, source credentials, draft records or personal contact data into the public index.

## 10. Freshness, expiry and amendment rules

- Every published record must have `verified_at` and `next_review_at`.
- Time-bound calls should be rechecked before the closing date, with higher frequency in the final 7 days.
- If an issuer changes a deadline, add the official amendment as new evidence and log the old and new values.
- On the closing date, mark Closed only after confirming the applicable time and timezone.
- If no closing time is supplied, do not invent one; show “Closing date stated; time not specified”.
- If an official portal is unavailable, do not infer that intake remains open. Set Unknown or Verification required.
- If a call is cancelled, mark Withdrawn and explain the issuer's notice.
- If a programme has no fixed deadline, mark Rolling only when the issuer expressly describes rolling/continuous intake or the live portal confirms it.
- Recheck evergreen programme pages at least every 30 days, or sooner where the issuer changes guidelines.
- Do not delete closed records; archive them for audit and historical reference.
- An extension does not waive briefing attendance, qualification or other gates unless the issuer explicitly says so.

## 11. Accessibility, usability and design acceptance criteria

- Every filter and control has a visible accessible label.
- Full keyboard operation, visible focus and logical focus order.
- Search results announce result-count changes accessibly.
- Status is communicated in text, not colour alone.
- Text/background pairs meet WCAG 2.2 AA contrast: 4.5:1 for normal text and 3:1 for large text and relevant UI components.
- No white text on white or similarly light backgrounds.
- No information conveyed only by icons, colour or hover.
- Mobile filters are usable without horizontal page overflow.
- Detail pages use descriptive headings and clear source links.
- Date values use an unambiguous format and include timezone where a time is stated.
- Reduced-motion preferences are respected.
- Test at narrow mobile widths, keyboard-only, and with an automated accessibility checker; automated results do not replace manual assistive-technology review.

## 12. Analytics and privacy boundaries

For the first release:
- Do not capture search query text.
- Do not capture filter combinations that could reveal sensitive personal attributes.
- Do not capture application intent tied to an identifiable individual.
- Aggregate, consent-compliant page-view metrics may be considered under the site's existing analytics and cookie-consent rules.
- No contact form, application form, profile, upload or account is required.
- Any future enquiry or matching functionality requires a separate privacy impact assessment, purpose/consent design, retention schedule, access model and legal review before implementation.

## 13. Acceptance criteria before development

The architecture is ready for implementation planning only when:

1. The business owner approves the page structure and filter set.
2. The source/publication standard and this schema use the same enum definitions.
3. At least 15 sample records from different opportunity types can be represented without inventing fields or losing eligibility nuance.
4. The public JSON schema excludes all internal/private fields.
5. Status and expiry rules are testable.
6. Mobile and accessibility acceptance criteria are included in the implementation task.
7. The static-site implementation path is agreed.
8. No Supabase schema changes or user-data collection are included in the first release.

**Implementation status:** Not started. This document is a design specification only; no website, database or production configuration has been changed.


## 13. Controlled codes and automated validation

The machine-readable code registry is `research/funding-directory-taxonomy-v1.json`. Public display labels are maintained separately from stable codes. Do not introduce new codes in records without updating the registry and documenting the change.

Run the dependency-free validator from the repository root:

```sh
node research/validate-funding-opportunities.cjs research/fixtures/funding-opportunities-sample-v0.1.json
```

Structural validation checks required fields, controlled codes, unique IDs/slugs, dates, source references, gate types, HTTPS evidence and tender-specific briefing fields. Publication-readiness blockers are reported separately so a structurally valid internal fixture can remain non-publishable. Use `--require-publishable` when a release process must fail if any record is not ready for public publication.

The GitHub Actions workflow `.github/workflows/funding-directory-data-validation.yml` runs the structural check on relevant pushes and pull requests. This workflow does not publish records or deploy the website.

### Tender-specific briefing fields

Every public-procurement record must explicitly carry:
- `briefing_required`: boolean.
- `briefing_datetime`: ISO 8601 datetime or null when not required / not stated.
- `attendance_prequalification`: boolean.

The closing date and briefing date are separate fields. A deadline extension does not change briefing attendance eligibility unless the issuer explicitly says so.


## 11. Publication pipeline and public-feed boundary

The canonical registry is `research/opportunities/records.json`. It is the internal source of truth; the public website must never read the research fixtures or draft research notes directly.

The generated public feed is `data/funding-opportunities.json`, consumed by the directory interface. Build it with:

```sh
node research/build-public-funding-feed.cjs
```

The builder is deliberately fail-closed. A record is eligible for the feed only when all of the following hold:
- `publication_status` is `PUB-PUBLISHED` and `publicly_publishable` is exactly `true`;
- verification level is `VER-SECOND-REVIEWED`;
- the record is not an internal sample fixture;
- a valid verification timestamp and future next-review date exist;
- any closing date has not passed;
- intake is not marked closed;
- at least one labelled official HTTPS opportunity link and one primary-source HTTPS evidence item exist;
- public display fields are present.

The builder excludes all non-published records. If a record is marked published but fails any publication gate, the build exits unsuccessfully and lists the blockers. It never silently repairs, promotes, archives or changes a canonical record.

Use `--as-of YYYY-MM-DD` for reproducible checks and `--check` in CI to confirm the committed public feed exactly matches the canonical registry. The CI pipeline also runs the structural validator and publication-pipeline regression tests. A daily scheduled workflow on the default branch repeats the freshness and feed-consistency checks at 06:00 UTC (08:00 South African time).

### Review and status handling

- **Deadline passed:** the public-feed build fails until an editor checks the issuer notice and corrects the intake/publication state. Do not assume a deadline extension.
- **Issuer withdrawal/cancellation:** change the canonical record to `PUB-WITHDRAWN`, set `publicly_publishable: false`, record the issuer evidence and correction note, then rebuild. A published flag that conflicts with a withdrawn status is a CI failure.
- **Replacement notice:** create a new record with its own ID and slug; link the predecessor with `supersedes_id`. Do not overwrite a materially different procurement or funding call.
- **Review overdue:** update the evidence and next review date after checking the issuer source. An overdue published record blocks the feed build.
- **Paused/restricted/unknown:** these are not equivalent to open. Publish only with explicit status wording and a visible material restriction.
- **No automatic status inference:** dates and status codes are checked, not rewritten. Human review is required before changing a record's status or publication state.

The first canonical registry and public feed are intentionally empty. Internal sample fixtures remain separate and cannot leak into the public directory.
