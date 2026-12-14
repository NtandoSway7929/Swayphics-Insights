# Opportunity Logical Model and Relationship Decisions

**Status:** Proposed logical model for review  
**Scope:** Funding & Business Opportunities within Swayphics Insights  
**Branch:** `feat/funding-business-opportunities`  
**Authority:** This document translates the approved source-monitoring, taxonomy and data-dictionary documents into relationship-level decisions. It is not a physical database design.

## 1. Purpose

Define a coherent logical model before inspecting or changing the existing backend. The model must support national opportunity coverage, evidence-led editorial verification, controlled publication and later filtering without coupling the opportunity domain to the supplier-network pilot.

This document does not assert that the entities or tables already exist. Names below are logical names, not approved physical table names.

## 2. Governing documents

Use these documents together:

- `source-monitoring-specification.md` for source admission, opportunity monitoring, canonical lifecycle and verification controls.
- `opportunity-category-and-filtering-taxonomy.md` for canonical opportunity classes, instruments, applicant types, stages, sectors, focus tags and geography.
- `opportunity-data-dictionary-and-record-schema.md` for field definitions, validation, privacy and public-read requirements.
- `opportunity-verification-workflow.md` for evidence requirements, review and publication gates.
- `public-opportunity-listing-template.md` for public-facing presentation.

If implementation reveals a conflict, record it and resolve it through an explicit specification revision. Do not silently invent a third vocabulary.

## 3. Logical entities and cardinalities

| Logical entity | Relationship | Decision |
|---|---|---|
| Opportunity | Root of the opportunity domain | One record represents one identifiable call, intake, facility, tender or partnership opportunity. Separate distinct intakes where dates, eligibility or terms materially differ. |
| Organisation | Opportunity-to-organisation role assignment | Many-to-many. An organisation may fund one opportunity, administer another and issue a third. Store the role on the relationship, not as a single organisation type. |
| Source | Source-to-evidence | One source may support many evidence observations. Keep a stable source identity separate from the time-stamped observation. |
| Evidence item | Opportunity-to-evidence | An opportunity has many evidence items; an evidence item is linked to the opportunity and the source it supports. Evidence can support or contradict individual claims. |
| Application route | Opportunity-to-route | One opportunity may have multiple typed routes, such as application, registration, tender submission or enquiry. Each route has its own confirmation and active state. |
| Eligibility criterion | Opportunity-to-criterion | One opportunity has many structured criteria. Preserve criterion type, exact source wording, interpretation, evidence and whether it is mandatory, preferred or unresolved. |
| Financial term | Opportunity-to-financial-term | One opportunity may have multiple separately evidenced components. Do not collapse grant and repayable portions of blended finance into one amount or one ambiguous instrument. |
| Taxonomy assignment | Opportunity-to-taxonomy value | Many-to-many for multi-valued dimensions. The primary opportunity class remains exactly one value; instruments, applicants, stages, sectors and programme-focus tags may have multiple evidence-backed values. |
| Geographic scope | Opportunity-to-geography | One opportunity may cover multiple provinces/places. Store scope level, eligible place and whether the restriction concerns applicant location, operating location, project location or delivery site. |
| Status event | Opportunity-to-status-event | One opportunity has an append-only sequence of lifecycle transitions, each with actor, timestamp, previous value, new value, reason and supporting evidence where applicable. |
| Review | Opportunity-to-review | One opportunity has one or more review records. Reviews capture reviewer, outcome, timestamp, evidence considered and unresolved issues. |
| Publication version | Opportunity-to-publication-version | One opportunity may have multiple public versions. Keep approval and publication history; do not overwrite the audit trail. |
| Change event | Opportunity-to-change-event | One opportunity has an append-only history of material field changes, actor, timestamp and rationale. |

## 4. Organisation-role model

Do not store only `funder_org_id` if the opportunity may involve multiple organisations or role changes. The logical relationship should support, at minimum:

- `funder`
- `issuer`
- `administrator`
- `delivery_partner`
- `buyer`
- `implementing_partner`

Only assign roles supported by source evidence. A role assignment should retain the evidence reference and, where necessary, validity dates and a display-name snapshot for historical context. The role list is extensible only through documented governance; it is not a user-generated free-text taxonomy.

## 5. Evidence and source model

Keep the source registry distinct from evidence observations:

- **Source:** canonical URL or source identifier, issuing organisation, source type, authority level, monitoring cadence, access notes and current source status.
- **Evidence item:** observed claim or document, capture/verification timestamp, exact URL or document reference, relevant excerpt/locator, claim supported, verification outcome, reviewer and confidence/limitations.

An evidence item must identify the opportunity and source it relates to. It may support or contradict a specific claim, including status, deadline, eligibility, financial terms or application route. Do not treat a URL alone as proof that every field on a listing is verified.

## 6. Taxonomy and geography model

1. Keep the canonical opportunity class separate from financial/support instrument.
2. Keep applicant type separate from beneficiary or programme-focus tags.
3. Use the canonical taxonomy document as the single source for all controlled values.
4. Represent unknown, not stated and not applicable distinctly where the data contract requires it. An empty multi-value assignment must never mean “all”.
5. Store eligible geography independently from the funder's address.
6. Support multiple eligible places and explicit exclusions.
7. Keep applicant-location requirements distinct from project/delivery-location requirements.
8. Preserve the official source wording and evidence for every eligibility-relevant assignment.

## 7. Lifecycle, verification and publication are separate axes

Maintain three independent state dimensions:

- **Lifecycle:** one of the 11 canonical values in the source-monitoring specification.
- **Verification:** whether evidence is unverified, under research, awaiting clarification, verified, expired or rejected.
- **Publication:** whether the record is draft, in editorial review, approved, published, suppressed or withdrawn.

Do not combine these into a single overloaded status. Public discovery must be constrained to records that are published, currently verified and otherwise eligible under the publication gate. A public listing must not become actionable merely because its lifecycle value is `open`.

Every lifecycle transition and publication-version change must be auditable. A closed, expired, cancelled or withdrawn item must not retain an active application action.

## 8. Public read boundary

The public read model is a projection, not a direct exposure of internal records.

It may expose approved fields such as:
- public identifier, slug, title and summary;
- public opportunity class and approved filter labels;
- status and relevant date caveats;
- eligible applicant and geographic summaries;
- verified financial/support terms;
- confirmed public application route;
- last-verified/public-updated dates;
- official source links and public notices.

It must not expose:
- internal editorial notes or unresolved private correspondence;
- private reviewer identities or internal role metadata;
- raw evidence snapshots not approved for publication;
- private contact details, credentials, tokens or internal storage paths;
- unapproved, suppressed or withdrawn content;
- supplier-network private data or enquiry records.

All writes, privileged reads, approval decisions and publication transitions must be authorised server-side. Client-supplied flags, hidden interface controls and public URL obscurity are not access controls.

## 9. Supplier-network boundary

The supplier network remains a separate bounded domain. It may later link to a published opportunity through an explicit, transparent referral relationship, but it must not:

- reuse opportunity eligibility fields as supplier verification;
- place private supplier contact details in public opportunity records;
- imply that a supplier referral improves funding eligibility or approval probability;
- create undisclosed paid placement or ranking;
- store supplier enquiries in the opportunity evidence or status history.

Any referral relationship requires its own consent, disclosure, access, retention and audit rules before implementation.

## 10. Invariants to preserve during physical design

- One immutable internal identifier per opportunity.
- One primary opportunity class and one current lifecycle value per opportunity.
- Separate lifecycle, verification and publication states.
- Evidence-backed claims for status, dates, eligibility, amounts and routes.
- Multiple financial components and multiple application routes where evidenced.
- Append-only status and material-change history.
- No public visibility without current verification and editorial approval.
- No implicit “all sectors”, “all provinces” or universal applicant eligibility from null fields.
- No deletion that destroys evidence, review or publication history.
- No reuse of existing community tables for opportunity records.
- No coupling of opportunity records to supplier private data.

## 11. Decisions that remain blocked on backend inspection

The following cannot be settled from the static Insights repository documentation alone:

1. Whether compatible organisation, source, evidence, review, audit or geography tables already exist.
2. Existing primary-key, foreign-key, enum, timestamp and naming conventions.
3. Current RLS policies, role claims, grants and server-side write paths.
4. Whether any opportunity-related schema or migration exists outside this repository.
5. Existing storage buckets and access policies suitable for private evidence.
6. Whether a public read projection can reuse an existing safe pattern.
7. Migration ordering, backfill, rollback and compatibility requirements.
8. Whether the current deployment architecture supports the proposed server-side operations.

These are inspection questions, not assumptions. No physical table names, migration SQL or production changes are authorised by this document.

## 12. Next implementation gate

Before producing a physical schema or migration proposal:

1. Obtain explicit approval to inspect the separate backend repository and its migration history.
2. Review repository migrations and compare them with the hosted migration ledger using an approved, read-only process.
3. Inspect existing schema objects, policies, grants and server-side functions relevant to the proposed entities.
4. Map each logical entity to an existing object, a proposed new object or a documented reuse decision.
5. Produce a physical schema proposal, RLS/policy matrix, migration sequence, rollback plan and test plan.
6. Obtain separate approval before any migration, production SQL, deployment or data change.

## 13. Acceptance checklist

- [ ] Logical entities and relationship cardinalities are documented.
- [ ] Organisation roles are modelled independently of the organisation itself.
- [ ] Source records are distinct from time-stamped evidence observations.
- [ ] Lifecycle, verification and publication remain separate.
- [ ] Opportunity class and financial instrument remain separate.
- [ ] Applicant type and programme focus remain separate.
- [ ] Geographic eligibility distinguishes applicant and project location.
- [ ] Public read projection excludes internal and private data.
- [ ] Supplier network remains a separate bounded domain.
- [ ] Backend-dependent questions remain explicitly unresolved until inspected.
- [ ] No physical schema or migration is represented as implemented.
