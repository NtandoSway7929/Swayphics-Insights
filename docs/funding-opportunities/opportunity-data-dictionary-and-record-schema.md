# Opportunity Data Dictionary and Record Schema

**Document status:** Logical data specification; implementation review required  
**Applies to:** Swayphics Insights opportunity discovery, verification, publication, filtering and audit history  
**Companion standards:** `national-coverage-framework.md`, `source-monitoring-specification.md`, `opportunity-verification-workflow.md`, `public-opportunity-listing-template.md`, `opportunity-category-and-filtering-taxonomy.md`

## 1. Purpose and design principles

This specification translates the editorial workflow and controlled taxonomy into a consistent record model. It is a logical schema, not a database migration or a claim that the current application already implements these fields.

The model must:

1. Keep a particular opportunity/call separate from the institution and source page that announced it.
2. Separate verified facts, editorial summaries, internal workflow state and public publication state.
3. Preserve original funder wording and source evidence alongside normalised values.
4. Represent unknown values as unknown. Never use zero, false, an empty string or an inferred tag to mean “not known”.
5. Support multiple application routes, geography scopes, applicant types, sectors, instruments and evidence items without comma-separated values in a single database column.
6. Preserve historical changes to status, deadlines, eligibility and material terms.
7. Avoid collecting applicant personal information in the public opportunity catalogue.
8. Keep canonical machine values stable even if public labels or page design change.

## 2. Entity model and relationships

The logical model must distinguish a standing programme or facility from a specific application round or call. A programme may exist without an active intake, and one programme may have multiple historical, current or future rounds. Do not create a new opportunity record for every page update; create a distinct intake/call record when the administrator announces a distinct application window, round, call or materially separate route.

| Entity | Purpose | Relationship |
|---|---|---|
| Programme (logical entity) | Standing fund, facility, scheme or recurring programme description | One-to-many with opportunity/intake records; may exist when no intake is open |
| Opportunity | One identifiable call, intake, tender, EOI, partnership opportunity or other actionable instance | Root record for verification, eligibility, dates, routes and publication |
| Organisation | Funder, administrator, issuer or delivery partner | Many-to-many with programmes/opportunities through explicit organisation-role assignments |
| Organisation-role assignment | Records which organisation performs which role for a programme or opportunity | Many-to-one with organisation and programme/opportunity; role and effective dates are explicit |
| Source | Official page, notice, document or portal record | May support multiple programmes/opportunities through evidence items |
| Evidence item | A dated observation supporting or contradicting one or more claims | Many-to-one with source; linked to the relevant programme/opportunity and claim |
| Application route | A typed application, registration, enquiry or submission route | One-to-many with opportunity; each route has its own status and evidence |
| Opportunity date | Opening, closing, briefing, RSVP, registration or other dated event | One-to-many with opportunity |
| Financial term | One instrument or financial component with its own amount basis and conditions | One-to-many with opportunity |
| Eligibility criterion | A requirement, restriction, preference or unresolved eligibility question | One-to-many with opportunity |
| Classification assignment | Controlled class, instrument, applicant, sector, stage or focus value | Many-to-many through dimension-specific typed joins |
| Geographic scope assignment | Structured country/province/municipality/place scope and its basis | One-to-many or many-to-many according to the scope dimension; no unstructured comma-separated lists |
| Lifecycle event | A time-stamped lifecycle transition and its rationale | One-to-many with opportunity |
| Review | Researcher/reviewer sign-off and verification outcome | One-to-many with opportunity; linked to the evidence reviewed |
| Publication version | Public-facing content snapshot, approval and version metadata | One-to-many with opportunity; distinct from current internal state |
| Change event | Audit record of material field changes | One-to-many with the changed entity and record |

### 2.1 Relationship and integrity rules

1. A programme is not automatically an open opportunity. A programme record may have zero opportunity/intake records or only historical records.
2. Each opportunity/intake belongs to one programme where a standing programme exists; one-off calls may have no programme parent.
3. A distinct round or intake receives its own opportunity identifier, dates, eligibility assessment, application route, evidence trail and lifecycle history. Do not overwrite a previous round when a new round is announced.
4. One source may support several opportunities, and one opportunity may be supported by several sources. Evidence items preserve the source-to-claim relationship and observation date.
5. One organisation may perform multiple roles, and multiple organisations may share a role. Store each assignment separately with role, scope, effective dates and evidence where relevant; do not rely on singular funder/administrator convenience fields as the complete relationship model.
6. Application routes, dates, financial terms, eligibility criteria, classification assignments and geographic scopes must be independently traceable to evidence. Do not assume that evidence for one field validates another.
7. A publication version is an immutable public snapshot. Suppression or withdrawal changes current visibility but must not erase what was previously published.
8. Lifecycle events record only lifecycle transitions. Verification decisions and publication changes must also have their own auditable events or review/publication history; do not overload lifecycle events to represent every workflow change.
9. Programme-level facts and intake-specific facts must be distinguishable. Programme-level ceilings or general eligibility do not automatically prove the terms or eligibility of a particular round.
10. Physical table names, foreign keys, cardinalities and implementation strategy remain subject to inspection of the existing application and database before migration.

## 3. Field conventions

- Field names use `snake_case`.
- IDs are immutable UUIDs or another globally unique opaque identifier. Public URLs use a separate stable slug.
- Dates use ISO 8601 date values (`YYYY-MM-DD`).
- Instants use ISO 8601 timestamps with an explicit offset or UTC (`YYYY-MM-DDTHH:mm:ssZ`).
- Currency amounts use a decimal/numeric type, never floating-point binary arithmetic.
- Currency uses ISO 4217 codes, normally `ZAR` where the source specifies rand.
- URLs must be absolute HTTPS URLs where the official service supports HTTPS. Preserve the exact source URL and separately store a canonical URL if redirects or tracking parameters are resolved.
- Enumerated values must come from controlled vocabularies in this document or their companion taxonomy.
- Optional values are nullable. Do not invent defaults for missing source information.
- Store source excerpts only where legally and operationally appropriate; prefer a concise claim summary, source locator and document reference over copying entire protected documents.

## 4. Opportunity root record

The following fields belong on the root `opportunities` record.

| Field | Type | Required | Validation / meaning |
|---|---|---:|---|
| `id` | UUID | Yes | Immutable internal primary key |
| `public_id` | String | No | Stable human-readable reference; unique if assigned |
| `slug` | String | No | Unique public URL slug; assigned only when publication is approved |
| `official_title` | String | Yes for candidate | Exact title from the issuer where available |
| `display_title` | String | Yes for publication | Clear neutral public title; never promises approval |
| `summary` | Text | No | Editorial summary supported by evidence |
| `description` | Text | No | Public explanation of purpose, support and restrictions |
| `funder_org_id` | UUID | No | Optional derived compatibility/query projection of the authoritative organisation-role assignments; never an independent source of truth |
| `administrator_org_id` | UUID | No | Optional derived compatibility/query projection of the authoritative organisation-role assignments; never an independent source of truth |
| `issuer_org_id` | UUID | No | Optional derived compatibility/query projection of the authoritative organisation-role assignments; never an independent source of truth |
| `delivery_partner_org_id` | UUID | No | Optional derived compatibility/query projection of the authoritative organisation-role assignments; never an independent source of truth |
| `primary_class` | Enum | Yes before verification | Exactly one canonical opportunity class |
| `lifecycle_status` | Enum | Yes | Exactly one current canonical lifecycle value; governed by the source-monitoring specification |
| `verification_state` | Enum | Yes | Internal evidence sufficiency, not public lifecycle |
| `publication_state` | Enum | Yes | Draft/review/published/withdrawn workflow |
| `discovered_at` | Timestamp | Yes | When candidate entered the system |
| `first_published_at` | Timestamp | No | First public publication instant |
| `last_verified_at` | Timestamp | No | Most recent completed verification |
| `next_review_at` | Timestamp | No | Scheduled next check |
| `closed_at` | Timestamp | No | Confirmed closure instant, if applicable |
| `withdrawn_at` | Timestamp | No | Withdrawal instant, if applicable |
| `created_by` | UUID/string | Yes | Internal actor identifier |
| `updated_by` | UUID/string | Yes | Last internal actor identifier |
| `created_at` | Timestamp | Yes | Record creation time |
| `updated_at` | Timestamp | Yes | Last update time |
| `deleted_at` | Timestamp | No | Prefer soft deletion only where justified; never erase audit history |

The opportunity root must not contain a single overloaded `category`, `tags`, `eligibility_text` or `source_url` field as a substitute for the related entities below. The three independent state fields are named `lifecycle_status`, `verification_state` and `publication_state`; do not introduce a generic root `status` field.

## 5. Controlled lifecycle and workflow values

### 5.1 Lifecycle status

Use exactly the canonical lifecycle values in the source-monitoring specification:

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

The meanings and permitted transitions are governed by the source-monitoring specification, section 6. Do not substitute display labels or create parallel lifecycle values such as `upcoming`, `open_date_not_stated`, `intake_unconfirmed`, `status_under_review` or `fully_allocated`.

Editorial qualifiers (for example, “closing date not stated”) belong in a separate qualifier field or structured date/verification metadata. They do not create new lifecycle states. A deadline passing without verified extension or reopening is handled under the canonical `expired` status.

### 5.2 Verification state

- `unverified`
- `in_research`
- `awaiting_funder_clarification`
- `verified`
- `verification_expired`
- `rejected`

Verification state is independent of lifecycle status. A record may have a lifecycle status of `open` while its verification state is not `verified`, but it must not be published as an actionable open opportunity until the required evidence and human review are complete.

### 5.3 Publication state

- `draft`
- `editorial_review`
- `approved`
- `published`
- `suppressed`
- `withdrawn`

Only `published` records are eligible for public discovery, and only while their verification remains current and all public-discovery gates pass. A published record may be suppressed from active public discovery when evidence becomes stale or a material issue arises. An approved but unpublished record remains private.

## 6. Dates, deadlines and application windows

Do not store a single generic `deadline` field. Use explicit fields or a related `opportunity_dates` table.

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `date_id` | UUID | Yes | Primary key |
| `opportunity_id` | UUID | Yes | Parent opportunity |
| `date_type` | Enum | Yes | `opens`, `closes`, `briefing_rsvp`, `briefing`, `pre_registration`, `question_deadline`, `shortlist`, `other` |
| `date_value` | Date/timestamp | Yes | Exact date or instant stated |
| `time_zone` | IANA zone/string | Conditional | Required when source gives a local time or zone; preserve source wording |
| `time_precision` | Enum | Yes | `date_only`, `date_and_time`, `period` |
| `source_wording` | String | No | Exact concise wording, e.g. “by 16:00” |
| `is_mandatory` | Boolean/null | No | Whether prerequisite is mandatory; null if unclear |
| `effect_if_missed` | Enum | No | `ineligible`, `may_be_ineligible`, `not_stated`, `not_applicable` |
| `evidence_item_id` | UUID | Yes | Evidence supporting the date |
| `verified_at` | Timestamp | Yes | When checked |

Rules:
- Preserve date-only deadlines as date-only. Do not fabricate midnight.
- Preserve the stated time zone. If absent, do not silently assume a zone; record the source wording and mark the zone unresolved.
- Store whether the closing boundary is inclusive only when the notice establishes it.
- A briefing RSVP date and briefing date are separate records.
- A prerequisite that has passed requires an explicit assessment of its effect before the ordinary `open` status can be used.
- “Until further notice” is not a date.
- Missing closing date is null, not an arbitrary far-future date.

## 7. Financial terms and support instruments

Use an `opportunity_financial_terms` child table. One opportunity may have multiple components. The `instrument_type` field must use the canonical values from the companion opportunity taxonomy:

- `grant_non_repayable`
- `grant_recoverable_or_conditional`
- `loan`
- `credit_or_asset_finance`
- `blended_grant_and_loan`
- `equity`
- `quasi_equity`
- `guarantee_or_risk_share`
- `tax_or_customs_relief`
- `procurement_contract`
- `in_kind_support`
- `training_or_advisory`
- `incubation_or_acceleration`
- `market_access_or_trade_support`
- `licensing_or_commercial_partnership`
- `not_applicable`
- `not_stated`

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `term_id` | UUID | Yes | Primary key |
| `opportunity_id` | UUID | Yes | Parent opportunity |
| `instrument_type` | Enum | Yes | One canonical instrument value listed above |
| `amount_min` | Decimal | No | Published minimum, if stated |
| `amount_max` | Decimal | No | Published maximum, if stated |
| `amount_currency` | Char(3) | Conditional | Required when an amount is present |
| `amount_basis` | Enum | No | `per_applicant`, `per_project`, `per_transaction`, `programme_total`, `annual`, `not_stated`, `other` |
| `amount_qualifier` | Enum | No | `maximum`, `minimum`, `indicative`, `typical`, `fixed`, `up_to`, `not_stated` |
| `grant_share_percent` | Decimal | No | Grant portion where explicitly stated |
| `loan_share_percent` | Decimal | No | Loan portion where explicitly stated |
| `matching_percent` | Decimal | No | Applicant/private match requirement |
| `repayment_terms` | Text | No | Verified repayment conditions |
| `interest_terms` | Text | No | Verified interest information |
| `security_terms` | Text | No | Collateral/security requirement |
| `equity_terms` | Text | No | Ownership, valuation or equity terms |
| `other_conditions` | Text | No | Material financial conditions |
| `source_evidence_id` | UUID | Yes | Evidence for the component |

Validation:
- Amounts must be non-negative; minimum must not exceed maximum.
- Percentages must be within 0 to 100.
- Do not calculate or publish an implied grant amount unless the source gives a valid base and the calculation is explicitly labelled.
- A programme ceiling is not an individual award amount.
- A blended facility must preserve its separate grant and repayable components as separate, evidence-backed financial-term rows where applicable.
- Unknown financial terms remain null and should display as “not stated in the current notice” where material.
- Preserve the issuer's wording and do not infer whether a grant is repayable, conditional or non-repayable.

## 8. Applicant eligibility and restrictions

Use an `eligibility_criteria` table with one row per criterion. This supports explicit conditions and uncertainty without forcing prose into a single field.

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `criterion_id` | UUID | Yes | Primary key |
| `opportunity_id` | UUID | Yes | Parent opportunity |
| `criterion_type` | Enum | Yes | `legal_form`, `registration`, `ownership`, `age`, `sector`, `geography`, `business_stage`, `revenue`, `employee_count`, `project_use`, `matching_funds`, `financial_standing`, `consortium`, `professional_accreditation`, `prior_participation`, `other` |
| `operator` | Enum | Yes | `must`, `must_not`, `may`, `minimum`, `maximum`, `one_of`, `all_of`, `unclear` |
| `value_text` | Text | No | Human-readable criterion |
| `value_code` | String | No | Controlled value where available |
| `is_mandatory` | Boolean/null | Yes | Null only when source is unclear |
| `criterion_status` | Enum | Yes | `confirmed`, `unclear`, `contradicted`, `not_applicable` |
| `source_wording` | Text | No | Short quotation or faithful extract |
| `evidence_item_id` | UUID | Yes | Supporting evidence |
| `public_display` | Boolean | Yes | Whether criterion is appropriate for public summary |

Do not turn a broad target audience into a mandatory eligibility rule. Distinguish:
- confirmed mandatory criteria;
- programme preferences or priority groups;
- exclusions;
- unresolved questions;
- documents required at application stage.

Do not store personal applicant profiles, identity numbers, bank details or uploaded applicant documents in the opportunity catalogue.

## 9. Geography

Represent geography as structured scope, not free-text tags alone. Use the canonical geographic scope values in the companion opportunity taxonomy:

- `south_africa_national`
- `multi_province`
- `single_province`
- `district_or_metro`
- `municipality`
- `named_local_area`
- `site_specific`
- `cross_border_or_international`
- `not_confirmed`

Recommended fields:
- `geography_scope`: exactly one canonical scope value above.
- `country_code`: ISO 3166-1 alpha-2, e.g. `ZA`.
- `province_code`: canonical South African province value from the companion taxonomy: `eastern_cape`, `free_state`, `gauteng`, `kwazulu_natal`, `limpopo`, `mpumalanga`, `northern_cape`, `north_west`, `western_cape`.
- `district_code`, `municipality_code`: stable official codes where available.
- `place_name_source`: issuer wording.
- `scope_basis`: `applicant_registered_address`, `operating_location`, `project_location`, `beneficiary_location`, `site_location`, `other`, `unclear`.
- `evidence_item_id`: required evidence link.

Use a join table when multiple provinces or municipalities apply. A national programme with a local project restriction must carry both the programme's national source context and the actual eligible project geography. Never infer national eligibility from a national funder's address. Distinguish applicant location from project/delivery location, and preserve exclusions and site-specific conditions.

## 10. Classification and filtering relationships

Store taxonomy values in controlled lookup tables or validated enums. Use typed join tables for multi-value dimensions. The companion `opportunity-category-and-filtering-taxonomy.md` is the authoritative source for the canonical machine values and their definitions. Do not maintain duplicate or divergent lists in this data dictionary.

Required dimensions:
- `primary_class`: exactly one value from taxonomy section 3 (canonical opportunity class).
- `secondary_classes`: zero or more values from the same opportunity-class taxonomy, only when genuinely applicable.
- `instrument_types`: one or more values from taxonomy section 4 (financial and support instrument).
- `applicant_types`: one or more values from taxonomy section 5 (applicant type).
- `business_stages`: zero or more values from taxonomy section 6 (business stage).
- `sectors`: zero or more values from taxonomy section 7 (sector taxonomy).
- `programme_focuses`: zero or more values from taxonomy section 8 (programme focus and beneficiary tags).
- `geographic_scopes`: one canonical scope from taxonomy section 9, with eligible provinces/places represented as structured related values.

Keep applicant type separate from ownership/focus. For example, “youth-focused” does not automatically mean that every applicant must be youth-owned. Do not infer gender, age, disability, race or other personal characteristics from a business name or sector. Apply sensitive classifications only when the official criteria explicitly establish the relevant business or applicant requirement and the field is necessary for the programme filter.

Unknown classification is not the same as “all”. Filters must not include a record in a result set merely because the field is null. Preserve the original source wording and classification rationale in the evidence record.

## 11. Application routes

Use an `application_routes` table.

| Field | Type | Required | Meaning |
|---|---|---:|---|
| `route_id` | UUID | Yes | Primary key |
| `opportunity_id` | UUID | Yes | Parent opportunity |
| `route_type` | Enum | Yes | `online_portal`, `email`, `physical_submission`, `supplier_portal`, `enquiry_only`, `expression_of_interest`, `intermediary`, `other` |
| `url` | URL | No | Direct official route, if confirmed |
| `email_address` | String | No | Official published address, if confirmed |
| `physical_address` | Text | No | Official submission location, if relevant |
| `instructions` | Text | No | Verified submission instructions |
| `route_status` | Enum | Yes | `confirmed`, `unconfirmed`, `inactive`, `superseded` |
| `is_primary` | Boolean | Yes | At most one active primary route per opportunity |
| `evidence_item_id` | UUID | Yes | Source for route |
| `last_checked_at` | Timestamp | Yes | Last route verification |

Do not present an enquiry email as an application submission route unless the source explicitly says applications may be submitted there. Never invent application URLs or use a search-result URL as the official route.

## 12. Sources and evidence

A `sources` record represents an institution's page, notice, document or official portal. An `evidence_items` record represents a specific observation from that source at a specific time.

Minimum source fields:
- `source_id`, `organisation_id`, `source_name`, `source_type`, `canonical_url`, `officiality`, `access_method`, `terms_review_status`, `last_checked_at`, `source_status`.

Minimum evidence fields:
- `evidence_id`, `opportunity_id`, `source_id`, `evidence_type`, `claim_key`, `claim_summary`, `source_locator`, `document_title`, `document_date`, `observed_at`, `retrieved_at`, `content_hash` where permitted, `researcher_id`, `reliability_level`, `supports_or_contradicts`.

Evidence types include `official_call`, `application_pack`, `official_programme_page`, `formal_amendment`, `official_notice`, `written_clarification`, `official_faq`, `third_party_discovery`, `historical_document`.

Rules:
- A material claim must link to at least one evidence item.
- Store the observation date separately from the source's publication date.
- A historical brochure cannot silently override a current call notice.
- Retain conflicting evidence; do not delete the conflict after choosing a resolution.
- Keep access permissions and source terms in the source registry. This schema does not authorise scraping or automated access.

## 13. Reviews, approvals and change history

A `reviews` record should include:
- `review_id`, `opportunity_id`, `review_type` (`initial`, `eligibility`, `financial_terms`, `deadline`, `prepublication`, `routine_recheck`, `correction`);
- `reviewer_id`, `reviewed_at`, `outcome` (`pass`, `pass_with_caveat`, `hold`, `fail`);
- `findings`, `unresolved_items`, `evidence_ids`, `next_action`, `next_review_at`.

A `lifecycle_status_events` record must preserve:
- prior `lifecycle_status` and new `lifecycle_status`;
- event timestamp and actor;
- reason and supporting evidence;
- whether the change affects public visibility;
- whether an update notice/correction is required.

A `change_events` record should preserve the entity, field changed, previous value, new value, actor, timestamp and reason for material fields. Do not rely solely on the latest row values to reconstruct what readers previously saw.

## 14. Public publication fields

Public display fields should be generated from verified structured data plus reviewed editorial copy. Minimum publication fields:
- `opportunity_id`, `slug`, `display_title`, `public_summary`, `primary_class`, `lifecycle_status`;
- confirmed dates and prerequisite caveats;
- applicant types, eligibility criteria and geographic scope;
- financial/support terms with their basis and limitations;
- funder and administrator names;
- confirmed official source and application links;
- `last_verified_at`, `public_updated_at`;
- `editorial_review_id` and `publication_version`.

Internal-only fields include researcher notes, risk flags, private correspondence, internal contact details, reviewer discussion and security metadata. Never expose them through public API responses or page source.

## 15. Validation and integrity constraints

Enforce these rules in the application and, where supported, at database level:

1. Every opportunity has one primary class, one `lifecycle_status`, one `verification_state` and one `publication_state`.
2. Published actionable records must be verified, have current official evidence for every material public claim, have an identifiable issuer/funder where applicable, and pass editorial review. Where a record is retained as programme information with intake unconfirmed, its public wording and route must follow the public listing template and it must be excluded from active/open discovery.
3. `published` cannot coexist with `unverified`, `rejected` or `verification_expired` for an actionable public listing. If verification expires after publication, the public projection must be suppressed until re-verification and editorial approval; preserve publication history and do not erase the prior publication event.
4. A public application action requires a confirmed active route for the current intake, supported by current evidence. An enquiry-only route must be labelled as an enquiry and must not be presented as an application route.
5. A public deadline requires a linked evidence item and explicit time precision.
6. A financial amount requires currency, amount basis and evidence.
7. A percentage must be between 0 and 100; amount minimum cannot exceed maximum.
8. A geography filter value must be evidence-backed.
9. Unknown/null taxonomy values must not be treated as universal eligibility.
10. Every `lifecycle_status` transition must create an immutable lifecycle-status event.
11. Every material correction to a published record must create a change event and increment publication version.
12. A withdrawn or cancelled opportunity must not retain an active application action.
13. Stable IDs and slugs must not be recycled for a different opportunity.
14. Deletion of an opportunity with evidence or publication history must be restricted; prefer a suppressed/withdrawn state.

## 16. Privacy, access and security boundaries

The catalogue is about opportunities, not applicants. Collect only data necessary to verify, publish and maintain opportunity information. Keep personal contact details to official public institutional contacts and restrict internal correspondence to authorised staff. Do not create applicant lead profiles or store identity, banking, health or other sensitive personal information as part of this schema.

Access should be role-based:
- **Reader:** published public records only.
- **Researcher:** candidate records, source/evidence entry and research notes.
- **Reviewer:** evidence review and verification decisions.
- **Editor:** publication copy, approval and withdrawal.
- **Administrator:** taxonomy, access and system configuration.

Use least privilege, audit administrative changes and protect private notes and correspondence. These controls are design requirements, not a legal compliance certification. POPIA's conditions include lawful processing, minimality, information quality, openness and safeguards; implementation must be assessed against the Act and applicable Information Regulator guidance. See the [Protection of Personal Information Act](https://inforegulator.org.za/wp-content/uploads/2025/08/PROTECTION-OF-PERSONAL-INFORMATION-ACT-4-OF-2013.pdf) and the [Information Regulator's privacy principles](https://eservices.inforegulator.org.za/pps/principles.aspx). 

## 17. Suggested API and query behaviour

Public read endpoints and public page generation must return only records where `publication_state = published`, `verification_state = verified`, current authoritative evidence supports the material claims, the lifecycle is appropriate for the requested view, and no unresolved prerequisite or material conflict blocks safe action. Programme-information pages with unconfirmed intakes must be separately classified and must not enter active/open opportunity results. Internal endpoints must enforce role permissions server-side; hiding fields in the interface is not access control.

Recommended query behaviour:
- Filter by canonical class, instrument, applicant type, sector, business stage, geography and `lifecycle_status`.
- Support multi-select within a dimension and AND logic across dimensions, unless product research establishes a different accessible interaction.
- Exclude null/unknown values from positive filter matches.
- Sort by relevance or verified recency, not by undisclosed commercial relationship.
- Provide a clear “last verified” date and visible status.
- Paginate results and preserve selected filters in a shareable URL where practical.
- Never let client-supplied status or publication flags determine public visibility.

## 18. Example logical record

This is illustrative structure only, not a live database payload or a claim that the example opportunity is currently open.

```json
{
  "id": "generated-uuid",
  "public_id": "OPP-2026-0001",
  "slug": "example-innovation-call",
  "official_title": "Example Innovation Call",
  "display_title": "Example Innovation Call",
  "primary_class": "research_or_innovation_call",
  "lifecycle_status": "needs_verification",
  "verification_state": "in_research",
  "publication_state": "draft",
  "discovered_at": "2026-12-14T10:00:00Z",
  "last_verified_at": null,
  "next_review_at": null,
  "dates": [],
  "financial_terms": [],
  "eligibility_criteria": [],
  "geographic_scopes": [],
  "application_routes": [],
  "evidence_items": []
}
```

The example intentionally has no assumed amount, deadline, eligibility, geography or application route.

## 19. Implementation sequence

Implement in this order, only after the schema is reviewed and approved:

1. Confirm canonical enum values against the source-monitoring specification and taxonomy. Resolve naming differences before creating migrations.
2. Create organisation and source registries with stable IDs.
3. Create the opportunity root and evidence records.
4. Add dates, financial terms, eligibility criteria and application routes.
5. Add classification and geographic join tables.
6. Add status events, reviews and change history.
7. Add publication projection/views and server-side access policies.
8. Add validation tests for publication gates, null handling, deadline precision, taxonomy integrity and access control.
9. Import a small, reviewed pilot set; compare every imported field against its evidence record.
10. Complete security, privacy and backup checks before production deployment.

No migration, production database modification, import or deployment is authorised by this specification.

## 20. Acceptance criteria

The schema is ready for implementation review when:

- [ ] Each entity and relationship has a documented purpose.
- [ ] Every material public claim can be traced to dated evidence.
- [ ] Opportunity lifecycle, verification and publication states are separate.
- [ ] Deadline dates, times, time zones and prerequisites are represented without inference.
- [ ] Multiple financial components and eligibility conditions can be represented.
- [ ] Geographic scope is structured and supports local restrictions.
- [ ] Taxonomy values match the approved controlled vocabulary.
- [ ] Unknown values remain null and do not broaden filter matches.
- [ ] Application routes are typed and independently verified.
- [ ] Material status and content changes are auditable.
- [ ] Public and internal fields are separated and protected by server-side permissions.
- [ ] The schema does not store unnecessary applicant personal information.
- [ ] A migration plan and tests exist before any database change.

## 21. Open decisions before migration

The following must be settled against the actual Insights codebase and existing database before implementation:

1. Exact existing enum values and whether any schema already exists for opportunities.
2. Current identifier conventions and whether UUIDs are already used consistently.
3. Whether organisation/source tables exist and can be reused.
4. The authoritative South African province, district and municipality code source to use.
5. Whether evidence documents are stored as external official links, controlled file objects or both.
6. Required reviewer roles and whether two-person approval is feasible for the pilot.
7. Retention periods for internal correspondence, evidence snapshots and audit events.
8. Which fields belong in a public read model versus internal relational tables.

Do not guess these answers from this document. Inspect the current application and database design first, then produce a migration proposal for explicit review.

## Revision note

This documentation-only revision renames the opportunity lifecycle field from the ambiguous `status` to `lifecycle_status` and aligns the root record, public projection, example record, filtering guidance and audit-event wording with the three-axis model. `verification_state` and `publication_state` remain separate fields. This does not rename or modify any live database column, API, application code or production data; implementation naming remains subject to backend inspection and an approved migration plan.


## 22. State-axis consistency and public projection safeguards

The three root fields are independent and have distinct meanings:

| Field | Question answered | Must not represent |
|---|---|---|
| `lifecycle_status` | What is the authority-supported real-world state of this opportunity or intake? | Evidence freshness, editorial approval, page visibility or fetch success. |
| `verification_state` | Is the evidence sufficient, attributable and current for the material claims? | Whether the funder has closed or paused the intake. |
| `publication_state` | Has the record passed editorial control, and should its public presentation be visible? | Whether applications are actually open. |

### 22.1 Stale verification

When verification becomes `verification_expired`:
- Do not automatically change `lifecycle_status` to `expired`, `paused` or `closed`.
- Suppress the actionable public projection and application action until current evidence is obtained.
- Preserve the last published version and its audit history.
- Record the reason, affected claims, next review action and reviewer.
- After re-verification, require editorial approval before restoring active public visibility.

### 22.2 Distinguish programme information from actionable intake

A programme may exist even when no current intake is confirmed. The data model and public projection must not infer an open opportunity from a standing programme page, a generic portal route or an old brochure.

Where the product chooses to retain such information, identify it as programme information with current intake unconfirmed. It must not be returned by active/open opportunity filters and must not expose an application CTA. Keep the underlying lifecycle, verification and publication states accurate; do not create a new lifecycle enum to represent this editorial presentation.

### 22.3 Prerequisite and conflict handling

A passed or ambiguous mandatory briefing, registration or pre-qualification step is a material eligibility/application-route issue. Store the prerequisite as a dated record, preserve whether it is mandatory and its stated effect if missed, and suppress ordinary application prompts until the administrator's position is clear.

Conflicting official terms must remain traceable to separate evidence items. Do not overwrite one amount, date or eligibility rule with another without a documented resolution. If the conflict materially affects an applicant's decision, suppress actionable public presentation until resolved or accurately qualified under the public listing template.

### 22.4 Public projection contract

The public read model must be an allowlisted projection, not a direct exposure of the internal opportunity row. It may include only approved public fields and must exclude private correspondence, internal reviewer notes, source risk flags, personal contact details not intended for publication, and security metadata.

For an active/open result, require all of the following at query or server boundary:
1. `lifecycle_status = open`.
2. `verification_state = verified` and the verification has not passed its review threshold.
3. `publication_state = published`.
4. Current authoritative evidence supports status, eligibility, geography, instrument, material terms and the application route.
5. The application route is confirmed for the current intake.
6. No unresolved mandatory prerequisite or material source conflict blocks safe action.

Client-side filtering or hidden interface elements are not access control. Enforce this contract server-side and test it against direct API access.
