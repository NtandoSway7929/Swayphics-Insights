# Opportunity Schema Gap Assessment

**Assessment status:** Read-only repository and documented-schema review  
**Assessment date:** 14 December 2026  
**Repository reviewed:** `NtandoSway7929/Swayphics-Insights`  
**Branch reviewed:** `feat/funding-business-opportunities`  
**Scope:** Insights repository, its tracked frontend, and database facts already recorded in the Insights local-development runbook  
**Out of scope:** Editing the separate `SWA` backend repository, connecting to the production database, querying live database objects, applying migrations, or changing deployment configuration

## 1. Executive finding

The funding-opportunity work is currently at the specification stage. The Insights repository contains a static HTML/CSS/vanilla JavaScript site and its existing community client integration. It does not contain a funding-opportunity application, a tracked Supabase migration directory, a Supabase CLI configuration, or a package manifest on the reviewed branch.

The existing Insights local-development runbook records a prior schema-only export of the hosted Supabase project. That documented snapshot reports that no funding-opportunity or dedicated supplier-network tables existed at the time of export. It also documents existing community tables and security boundaries that the feature must preserve.

**Conclusion:** the proposed opportunity model is a new additive data domain, not an extension of the existing community tables. The current documents are not yet migration-ready because their lifecycle and instrument vocabularies are not fully aligned. Resolve the specification conflicts and inspect the authoritative backend schema/migration history under a separately approved scope before writing SQL.

No live database was queried during this assessment. Database facts below are attributed to the prior export findings documented in the runbook, not represented as a fresh live inspection.

## 2. Repository baseline

The reviewed feature branch contains 38 tracked files. The root contains static site assets, article pages, community scripts/styles and documentation. The reviewed tree contains no `package.json`, `supabase/config.toml`, or tracked `supabase/migrations` directory.

| Area | Observed state | Implication |
|---|---|---|
| Hosting model | GitHub Pages, root-hosted static site, custom Insights domain | Public UI can remain static; private operations need a server-side service |
| Frontend | HTML, CSS and vanilla JavaScript | No existing application framework or typed ORM to extend |
| Existing community client | `community.js` initialises Supabase and uses the existing community tables | Preserve its auth and data paths; do not reuse community tables for opportunities |
| Funding feature UI | No funding-opportunities page or feature-specific JS/CSS in the reviewed tree | No feature implementation has begun in this branch |
| Supabase project config | No project config tracked in this repository | This repository alone cannot generate or apply Supabase migrations |
| Migration history | Not present in this repository | Must not infer a safe migration sequence from this frontend branch |

The existing `community.js` references these tables:

- `insights_profiles`
- `insights_article_reviews`
- `insights_comments`
- `insights_comment_likes`
- `insights_comment_reports`

The existing community code also handles authentication, profile updates, reviews, comments, replies, likes and reports. These are established product functions, not candidate opportunity tables.

## 3. Existing database baseline from the documented export

The Insights local-development runbook records the results of a previous schema-only export of the hosted Swayphics Web Supabase project. It reports:

| Metric | Recorded snapshot |
|---|---:|
| Tables across included schemas | 182 |
| Tables in `public` | 128 |
| Functions | 301 |
| Triggers | 102 |
| Indexes | 373 |
| RLS policies | 174 |
| RLS-enabled tables | 158 |
| RLS-enabled `public` tables | 128 |

The runbook explicitly records that the export contained **no Funding & Business Opportunities tables and no dedicated supplier-network tables**. It also records the five existing Insights community tables listed above.

This is a historical schema snapshot, not a current live query. Before implementation, confirm whether the hosted schema has changed since that export. Do not create duplicate tables based solely on a historical report.

### 3.1 Security implications recorded in the runbook

The same documented export records:

- Existing community RLS policies support public reads of approved community content and authenticated members' own contributions, with report review restricted to administrators.
- Some internal operational tables intentionally have RLS enabled without client-facing policies.
- The database contains RLS automation and owner-dependent default ACL behaviour. New migrations must explicitly enable RLS, revoke unwanted privileges and grant only the required operations.
- Existing server-side token RPCs and other SECURITY DEFINER functions are unrelated to this feature and must not be changed as part of the opportunity implementation.
- The new business-enquiry flow is intended to use a dedicated server-side Edge Function rather than broad public table writes.

These are design constraints from the documented export review. They are not a fresh security audit or certification.

## 4. Proposed model versus existing application

| Proposed entity | Existing equivalent identified? | Assessment |
|---|---|---|
| Opportunities | No dedicated table recorded | New entity required |
| Organisations / funders | No confirmed reusable opportunity-organisation model | Inspect backend before deciding whether to create or reuse |
| Sources | No dedicated opportunity source registry table recorded | New entity or approved source registry structure required |
| Evidence items | No dedicated opportunity evidence table recorded | New entity required; private by default |
| Opportunity dates | No dedicated entity recorded | New child table or equivalent structured model required |
| Financial terms | No dedicated entity recorded | New child table or equivalent structured model required |
| Eligibility criteria | No dedicated entity recorded | New child table or equivalent structured model required |
| Application routes | No dedicated entity recorded | New child table or equivalent structured model required |
| Taxonomy assignments | No dedicated opportunity taxonomy structure recorded | Controlled lookup and join model required |
| Geographic scope | No dedicated opportunity geography structure recorded | Structured model required |
| Reviews and approvals | No confirmed reusable opportunity review model | Do not repurpose community reviews; design feature-specific approvals |
| Status/change history | No dedicated opportunity audit model recorded | New append-only event history required |
| Public listing | No opportunity read model recorded | Add a constrained public read model after access design |

The existing community reviews are user-generated article ratings and comments. They are not editorial verification approvals and must remain separate.

## 5. Specification conflicts that must be resolved

The data dictionary correctly states that canonical taxonomy values must remain stable, but several of its proposed values conflict with the already-approved source-monitoring specification and category taxonomy.

### 5.1 Lifecycle status conflict

The source-monitoring specification defines these lifecycle values:

`discovered`, `needs_verification`, `verified_upcoming`, `open`, `paused`, `closed`, `expired`, `fully_subscribed`, `cancelled`, `rejected`, `archived`.

The data dictionary currently proposes:

`upcoming`, `open`, `open_date_not_stated`, `closed`, `paused`, `cancelled`, `intake_unconfirmed`, `status_under_review`, `fully_allocated`.

These are not interchangeable. In particular:

- `discovered` and `needs_verification` are internal lifecycle stages and must not disappear.
- `verified_upcoming` is the canonical future-call state; `upcoming` should not silently replace it.
- `expired`, `fully_subscribed`, `rejected` and `archived` are missing from the data dictionary list.
- `open_date_not_stated` describes a date-quality condition, not necessarily a distinct lifecycle state. Model it as a date/verification attribute or an explicit public display qualifier.
- `intake_unconfirmed` and `status_under_review` overlap with `needs_verification` unless a distinct operational meaning is approved.
- `fully_allocated` should not replace `fully_subscribed` without an explicit vocabulary change.

**Required resolution:** retain the source-monitoring lifecycle values as the canonical lifecycle enum. Keep verification workflow and publication state as separate dimensions. Add public display qualifiers only where editorially necessary, without creating a competing lifecycle.

### 5.2 Opportunity class

The source-monitoring specification and category taxonomy agree on the canonical primary classes, including `grant_call`, `loan_or_credit`, `blended_finance`, `equity_or_investment`, `tax_or_customs_incentive`, `public_tender`, `public_quotation`, `supplier_registration`, `business_support`, `funding_referral_service`, `sez_investment_opportunity`, `private_or_corporate_call`, `research_or_innovation_call` and `other_verified_opportunity`.

The data dictionary refers to a primary class but does not reproduce and explicitly bind its enum to this complete canonical list. Add a direct reference and validation rule; do not introduce a second class enum.

### 5.3 Instrument vocabulary

The category taxonomy uses values such as `grant_non_repayable`, `blended_grant_and_loan`, `guarantee_or_risk_share`, `procurement_contract`, `training_or_advisory` and `licensing_or_commercial_partnership`.

The data dictionary instead proposes values including `blended_grant_component`, `advisory_support`, `procurement_value` and `other`. Some are useful financial-component labels, but the lists are not equivalent.

**Required resolution:** make the category taxonomy's instrument values canonical. If financial terms need to distinguish a component within a blended facility, represent that as a separate component role or subtype, not as a competing top-level instrument vocabulary.

### 5.4 Applicant, stage, sector and focus values

The data dictionary gives its own examples and field types, but does not explicitly bind the allowed values to the controlled applicant, business-stage, sector and programme-focus lists in the taxonomy.

**Required resolution:** use the taxonomy as the single source of truth for controlled filter values. Keep source wording, thresholds and eligibility logic in criterion records. Do not treat a target-group tag as proof of applicant eligibility.

### 5.5 Geography

The taxonomy already defines South African geographic scope values and requires the applicant/project/site basis to be captured. The data dictionary proposes a second set of scope values and code fields.

**Required resolution:** retain one canonical scope enum and attach official geographic codes and place identifiers as structured attributes. Distinguish applicant registered address, operating location, project location, beneficiary location and site location.

## 6. Data dictionary corrections required before implementation

| Priority | Correction | Reason |
|---|---|---|
| P0 | Replace the data dictionary lifecycle list with the source-monitoring lifecycle enum | Avoids incompatible statuses and broken transitions |
| P0 | Reference the approved opportunity-class enum directly | Prevents duplicate category vocabularies |
| P0 | Reconcile instrument values with the taxonomy | Filters and records must share canonical values |
| P0 | Reconcile applicant, stage, sector and focus enums | Avoids duplicate or unfilterable tags |
| P0 | Reconcile geography scope values | Prevents ambiguous province/municipality eligibility |
| P0 | Define verification-state transitions independently of lifecycle | An opportunity can be open while its verification is expired or incomplete |
| P1 | Decide whether dates, evidence, financial terms, criteria and routes are normalised child tables | Avoids a large JSON/text blob and enables reliable filtering |
| P1 | Define organisation/source identity and deduplication rules | Prevents duplicate funders and source records |
| P1 | Define public read projection and private evidence boundary | Prevents accidental disclosure of internal notes |
| P1 | Define append-only status/change event retention | Supports corrections and accountability |
| P1 | Specify constraints and indexes from real query patterns | Avoid premature or incomplete database design |

## 7. Recommended logical architecture

Subject to backend inspection and design approval, use these logical groups:

1. **Reference data:** organisations, sources and controlled taxonomy values.
2. **Opportunity core:** one root record per identifiable call/intake/opportunity.
3. **Qualification details:** dates, financial components, eligibility criteria, geographic scopes and application routes.
4. **Evidence:** source observations and evidence links, private by default.
5. **Governance:** reviews, approvals, status events and material change history.
6. **Publication:** a constrained public read model exposing only approved fields.
7. **Supplier network:** a separate bounded domain; do not merge supplier verification, private contact details or enquiries into opportunity records.

A public page should read only published records whose verification is still current. All writes and privileged actions should remain server-side and be authorised independently of client-supplied flags.

## 8. Backend and migration blockers

The Insights frontend repository does not contain the backend migration source. The local-development runbook identifies the backend repository separately and documents material divergence between its migration files and the hosted migration ledger.

This assessment deliberately does not inspect or modify that separate repository. Before a migration proposal can be considered ready, the following are required under an explicitly approved backend-inspection scope:

- Confirm the current hosted schema snapshot is still accurate.
- Inspect the exact backend migration tree and migration ledger reconciliation.
- Identify current organisation, geographic reference and audit tables that may be safely reusable.
- Confirm database extensions, roles, grants, RLS defaults and Edge Function conventions.
- Decide where migrations will be maintained and how they will be tested without replaying a known-divergent migration history.
- Confirm backup and isolated restore assurance.
- Produce an additive SQL proposal, policy matrix, rollback plan and test plan for review.

Do not run `db push`, `db reset`, migration repair or production SQL as part of this assessment.

## 9. Recommended sequence

1. Correct the data dictionary to point to the approved taxonomy and lifecycle specification.
2. Confirm the logical model and resolve the open decisions listed in the data dictionary.
3. Obtain approval to inspect the separate backend repository and current database architecture.
4. Complete the backend object-reuse and migration-history review.
5. Prepare a migration proposal with explicit RLS, grants, constraints, indexes and rollback.
6. Review the proposal before any database execution.
7. Implement the public read model and static directory only after the data contract is stable.

## 10. Acceptance checklist

- [x] Insights repository branch and tracked files inspected.
- [x] Existing community frontend table references identified.
- [x] Existing funding feature files checked for presence.
- [x] Existing schema findings in the Insights runbook reviewed.
- [x] Absence of opportunity and supplier tables in the documented schema snapshot recorded.
- [x] Canonical lifecycle and taxonomy conflicts identified.
- [ ] Data dictionary corrected and reconciled with canonical vocabularies.
- [ ] Separate backend repository inspection authorised and completed.
- [ ] Current schema and migration ledger revalidated.
- [ ] Additive migration proposal reviewed and approved.
- [ ] Backup/restore and isolated test plan confirmed.

## 11. Evidence and limitations

This assessment is based on:
- The tracked file tree and source files on `feat/funding-business-opportunities`.
- `docs/funding-opportunities/implementation-plan.md`.
- `docs/funding-opportunities/local-development-runbook.md`, including its recorded schema-only export findings.
- `docs/funding-opportunities/source-monitoring-specification.md`.
- `docs/funding-opportunities/opportunity-category-and-filtering-taxonomy.md`.
- `docs/funding-opportunities/opportunity-data-dictionary-and-record-schema.md`.

This is not a live database introspection, formal security audit, legal opinion or migration approval. Any schema facts derived from the runbook inherit the date and limitations of its underlying export.
