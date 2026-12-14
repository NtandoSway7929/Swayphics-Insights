# Opportunity Category and Filtering Taxonomy

**Document status:** Product and editorial taxonomy specification  
**Applies to:** Swayphics Insights opportunity discovery, category pages, filters, tags and listing metadata  
**Companion documents:** `national-coverage-framework.md`, `source-monitoring-specification.md`, `opportunity-verification-workflow.md`, `public-opportunity-listing-template.md`

## 1. Purpose and governing rule

This document is the canonical authority for financial/support instruments and the controlled applicant, business-stage, sector, programme-focus and geography vocabularies. The opportunity-class list and lifecycle values are governed by `source-monitoring-specification.md`; this document defines their public labels and filtering use. The data dictionary governs field-level workflow values, including the independent verification and publication states.

The taxonomy is an internal controlled vocabulary for consistent discovery. It is not a claim that every label is an official South African government classification. Preserve the funder's original wording in the evidence record and map it to the closest supported internal term.

**One opportunity record may have multiple tags across different dimensions, but it must have one primary opportunity class and one current lifecycle status.** Never combine unlike dimensions into one ambiguous category.

## 2. Classification dimensions

Each record should carry the following dimensions where evidence supports them:

| Dimension | Cardinality | Purpose |
|---|---|---|
| Primary opportunity class | Exactly one | What kind of opportunity it is |
| Secondary opportunity classes | Zero or more | Additional genuinely applicable classifications |
| Financial/support instrument | One or more | How value is provided |
| Applicant type | One or more | Which entity types the call accepts |
| Business stage | Zero or more | Which maturity stages the call targets |
| Sector | Zero or more | Eligible or targeted industries |
| Geography | One structured scope plus applicable region tags | Where the applicant/project must be based or operate |
| Programme focus | Zero or more | Thematic target such as youth, women-owned businesses or innovation, only where explicitly stated |
| Lifecycle status | Exactly one | Real-world intake or programme state; canonical values are governed by the source-monitoring specification |
| Verification state | Exactly one | Internal evidence sufficiency and currency; values are governed by the data dictionary |
| Publication state | Exactly one | Editorial visibility and approval; values are governed by the data dictionary |
| Application route | One or more typed routes | Where and how to apply |

Do not make a filter mandatory merely because a field exists in the data model. Unknown information must remain unknown, not become an inferred tag.

## 3. Canonical opportunity class

Use the canonical machine values already established in the source-monitoring specification. Do not create near-duplicate values in the public interface.

| Canonical value | Public-facing label | Use when |
|---|---|---|
| `grant_call` | Grants | Non-repayable grant funding, subject to the documented conditions |
| `loan_or_credit` | Loans and credit | Repayable finance |
| `blended_finance` | Blended finance | Combined grant and repayable/private finance |
| `equity_or_investment` | Equity and investment | Equity, quasi-equity or project investment |
| `tax_or_customs_incentive` | Tax and customs incentives | Statutory relief subject to legal criteria |
| `public_tender` | Tenders | Formal public procurement |
| `public_quotation` | Quotations | Public request-for-quotation process |
| `supplier_registration` | Supplier registration | Vendor database registration or onboarding |
| `business_support` | Business support | Training, incubation, advisory, market access or enterprise development |
| `funding_referral_service` | Funding guidance and referrals | Navigation/referral service, not a funding award |
| `sez_investment_opportunity` | Special Economic Zone opportunities | Investment, site, tenant or infrastructure opportunity in an SEZ |
| `private_or_corporate_call` | Corporate and private-sector programmes | Private-sector/corporate programme with defined terms |
| `research_or_innovation_call` | Research and innovation | Research, technology or innovation call |
| `other_verified_opportunity` | Other verified opportunities | Only if no existing class accurately fits; internal rationale required |

The public-facing label may be adapted for page design, but the underlying value must remain stable. Do not add a new canonical value without documenting the reason, migration implications and editorial approval.

### 3.1 Primary-class selection

Choose the class that best describes the actual application or transaction. Examples:

- A facility with both a grant and a loan component: `blended_finance`.
- A tender requiring a supplier to deliver goods or services: `public_tender`, not grant.
- A supplier database with no current contract: `supplier_registration`, not tender.
- An SEZ tenant invitation involving investment/site access: `sez_investment_opportunity`, not a general grant.
- A programme offering advisory services and training without a cash award: `business_support`.
- A call for a strategic licensee or commercialisation partner: `research_or_innovation_call` or `other_verified_opportunity`, depending on its substance; describe the EOI/partnership nature separately.
- A corporate programme that awards a grant: retain `private_or_corporate_call` as the primary class when the defining feature is the corporate programme, and record grant as the instrument. Do not duplicate the same record solely to appear in multiple categories.

If two classes appear equally plausible, record the rationale and have an editor resolve it before publication.

### 3.2 Canonical class governance

The 14 values in this section must match the controlled opportunity-class list in `source-monitoring-specification.md`, section 5. That specification is the single authority for adding, removing or changing a machine class. This taxonomy supplies the reader-facing labels and classification guidance only.

A class describes the nature of the opportunity, not the financial mechanism used to deliver value. Record the latter under section 4. Do not create additional class values from public display phrases, source wording, applicant groups or instrument types. A proposed class change requires documented rationale, impact assessment, versioning and approval before implementation.

## 4. Financial and support instrument

This dimension describes the economic mechanism, not the funder's sector or the applicant type.

Controlled values:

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

Record multiple instruments only where the official programme genuinely offers alternatives or combines them. Preserve the source's exact terminology in notes. Do not infer that a “grant” is non-repayable if its conditions say otherwise.

## 5. Applicant type

Use one or more of the following only when the official criteria explicitly allow or target the applicant:

- `individual_entrepreneur`
- `informal_business`
- `registered_micro_business`
- `registered_small_business`
- `registered_medium_business`
- `large_enterprise`
- `startup`
- `cooperative`
- `nonprofit_or_ngo`
- `community_organisation`
- `social_enterprise`
- `research_institution`
- `university_or_tvet`
- `public_entity_or_municipality`
- `intermediary_or_implementer`
- `fund_manager_or_investment_firm`
- `consortium_or_partnership`
- `other_specified_entity`
- `not_stated`

Do not infer micro, small or medium classification from turnover, staff size or the word “SME” unless the call defines the threshold or a cited classification is applicable. Store the official threshold and its basis where available.

Applicant type is not the same as beneficiary group. A call may accept a registered company but target projects that benefit young people. Keep those concepts separate.

## 6. Business stage

Use only if the call specifies a business/project maturity requirement or target:

- `idea_or_pre_startup`
- `early_stage`
- `startup_operating`
- `growth_or_expansion`
- `established_business`
- `market_ready_product`
- `commercialisation`
- `export_ready_or_exporting`
- `research_and_development`
- `not_stated`

A stage tag describes the funder's criteria, not an editorial opinion about which stage should apply. Terms such as “early-stage” or “market-ready” must be traceable to the call's definition or be accompanied by a note that the funder has not defined the term.

## 7. Sector taxonomy

Use a broad first-level sector list to keep filters understandable. Add narrower sub-sector tags only when the opportunity source supports them. This is an Insights navigation taxonomy, not a substitute for an official industry code.

| Internal value | Public label | Examples for editorial mapping, not automatic eligibility |
|---|---|---|
| `agriculture_and_agro_processing` | Agriculture and agro-processing | Farming, livestock, fisheries, food processing |
| `mining_and_mineral_beneficiation` | Mining and mineral beneficiation | Mining services, minerals processing |
| `manufacturing` | Manufacturing | Industrial production, components, fabrication |
| `energy_and_renewables` | Energy and renewables | Generation, efficiency, clean energy |
| `water_and_environment` | Water and environment | Water services, waste, conservation |
| `construction_and_built_environment` | Construction and built environment | Construction, property development, infrastructure |
| `transport_and_logistics` | Transport and logistics | Freight, mobility, warehousing |
| `technology_and_digital` | Technology and digital | Software, ICT, electronics, digital services |
| `research_and_development` | Research and development | Scientific research, applied R&D |
| `health_and_biotechnology` | Health and biotechnology | Health technology, medical devices, biotech |
| `tourism_and_hospitality` | Tourism and hospitality | Accommodation, travel, visitor experiences |
| `retail_and_wholesale` | Retail and wholesale | Retail trade, distribution |
| `creative_and_cultural` | Creative and cultural industries | Design, media, arts, cultural production |
| `professional_and_business_services` | Professional and business services | Consulting, accounting, legal, marketing |
| `education_and_training` | Education and training | Education providers, skills development |
| `automotive_and_mobility` | Automotive and mobility | Automotive manufacturing, components, mobility |
| `textiles_clothing_and_footwear` | Textiles, clothing and footwear | Apparel, textiles, footwear |
| `chemicals_and_pharmaceuticals` | Chemicals and pharmaceuticals | Chemicals, pharmaceuticals |
| `defence_and_aerospace` | Defence and aerospace | Aerospace, defence-related manufacturing |
| `cross_sector` | Cross-sector | Explicitly open across sectors |
| `other_specified_sector` | Other specified sector | Source names a sector not yet mapped |
| `not_stated` | Sector not stated | No sector rule or target stated |

### 7.1 Sector assignment rules

- Assign sectors from explicit eligibility or programme focus, not from the funder's name.
- Multiple sectors are permitted only where the source names multiple eligible/target sectors or explicitly says all sectors.
- Use `cross_sector` only when the source expressly confirms broad cross-sector eligibility.
- Use `not_stated` when the source provides no sector rule. Do not treat unknown as cross-sector.
- Retain exact source terminology and any official industry codes in the evidence record.
- Do not imply that a sector tag guarantees eligibility; other criteria still apply.

## 8. Programme focus and beneficiary tags

Keep target-group tags separate from applicant-type filters. These are optional and must be supported by explicit programme criteria.

Suggested controlled values:

- `youth_focused`
- `women_focused`
- `women_owned_businesses`
- `black_owned_businesses`
- `persons_with_disabilities`
- `rural_or_township_enterprises`
- `community_led`
- `innovation_led`
- `green_or_climate`
- `job_creation`
- `export_development`
- `localisation_or_local_content`
- `first_time_entrepreneurs`
- `not_stated`

Use legally and contextually appropriate wording that matches the official source. Do not infer a person's protected or sensitive characteristics. A user-facing filter should describe the programme criterion, not ask the user to disclose personal identity.

## 9. Geographic taxonomy

Geography must describe where the applicant, project, site or procurement delivery must be located. It must not be derived from the funder's head office.

### 9.1 Geographic scope values

- `south_africa_national`
- `multi_province`
- `single_province`
- `district_or_metro`
- `municipality`
- `named_local_area`
- `site_specific`
- `cross_border_or_international`
- `not_confirmed`

Store the scope level and the actual eligible places separately. A national programme may still impose provincial or sector restrictions.

### 9.2 South African province values

Use these stable internal values for province filters:

- `eastern_cape` - Eastern Cape
- `free_state` - Free State
- `gauteng` - Gauteng
- `kwazulu_natal` - KwaZulu-Natal
- `limpopo` - Limpopo
- `mpumalanga` - Mpumalanga
- `northern_cape` - Northern Cape
- `north_west` - North West
- `western_cape` - Western Cape

For local restrictions, record the official district, metropolitan municipality, municipality, town or named area as structured values with a parent geography. Preserve spelling as used by the official source and add a canonical display name for search.

### 9.3 Geography assignment rules

- Distinguish applicant location from project/delivery location.
- If a call requires the project to be in a named district, do not tag all applicants in that province as eligible unless the call allows it.
- A national source or national funder does not imply nationwide eligibility.
- A programme's physical office location is not its eligible geography.
- If the notice is unclear, use `not_confirmed` and withhold geography filters that could mislead.
- For multi-province calls, tag only the provinces explicitly listed.
- Preserve any exclusion zones and project-site requirements.

## 10. Lifecycle status and public display

### 10.1 Lifecycle display mapping

The machine lifecycle values remain exactly those defined in `source-monitoring-specification.md`, section 6. Public labels may follow the public listing template, with these mappings:

| Internal lifecycle value | Public label |
|---|---|
| `discovered` | Not displayed |
| `needs_verification` | Not displayed |
| `verified_upcoming` | Upcoming |
| `open` | Open |
| `paused` | Paused |
| `closed` | Closed |
| `expired` | Closed |
| `fully_subscribed` | Fully subscribed |
| `cancelled` | Cancelled |
| `rejected` | Not displayed |
| `archived` | Archive only |

Special editorial qualifiers such as “Open - closing date not stated” and “Open - prerequisite clarification required” are display qualifiers, not new lifecycle machine states. The underlying lifecycle status may remain `open` only where the workflow's evidence and prerequisite rules permit it. If a prerequisite blocks action or remains unresolved, use the appropriate non-actionable lifecycle value and explain the limitation.

### 10.2 Verification and publication are independent controls

Lifecycle must not be used as a substitute for verification or publication. Use the exact verification-state and publication-state values defined in `opportunity-data-dictionary-and-record-schema.md`, section 5. Do not add verification or publication values to the lifecycle enum, and do not derive a verification outcome solely from a lifecycle label.

A record is eligible for public discovery only when its publication state is `published`, its verification state is current and approved under the verification workflow, and the public projection requirements are met. A record with lifecycle `open` is not automatically verified, approved or publicly actionable. Keep draft, review, approved-but-unpublished, suppressed and withdrawn records out of public discovery as required by the data dictionary and logical model.

## 11. Filter design and user experience

### 11.1 Recommended primary filters

Start with a small set of high-value filters:

1. **Opportunity type** - primary opportunity class.
2. **Location** - national, province and more local eligible geography.
3. **Sector** - only source-supported sector tags.
4. **Who can apply** - applicant type.
5. **Business stage** - only where stage is explicitly specified.
6. **Status** - Open, Upcoming, Closed/Archive; show open by default only if the user can still find useful non-open information separately.

Use **Programme focus** as a secondary filter or tag group rather than making it a mandatory primary facet. Avoid overwhelming the first release with every possible filter.

### 11.2 Filter behaviour

- Filters combine with AND across dimensions and OR within a multi-select dimension.
- Example: selecting Gauteng + Manufacturing + Registered small business returns records matching all three dimensions.
- A record with multiple eligible sectors can match any selected sector within that sector filter.
- Display active filters and provide a clear-all action.
- Show result counts only when computed from the current result set.
- Empty results should explain that no matching verified listings were found; do not suggest that no opportunities exist anywhere.
- Do not silently broaden a user's selected criteria to produce results.
- Do not include unverified or expired items in an Open result set.
- Closed, paused and upcoming records should have their own status treatment and should not be mixed into open results without clear labels.
- Search should match opportunity title, funder, administrator, summary, sector, geography and relevant synonyms, while preserving the structured filter rules.
- Use human-readable labels in the interface; machine values remain internal.

### 11.3 Default view

Recommended initial view:

- Prioritise currently verified **Open** opportunities.
- Provide a clearly visible way to include **Upcoming** opportunities.
- Keep **Closed** and **Archived** out of the default result set.
- Do not hide an open opportunity solely because its deadline is not stated; show the date caveat prominently.
- Do not show prerequisite-uncertain or status-under-review records as actionable open opportunities.

## 12. Data model and validation rules

Suggested conceptual fields (adapt names to the existing implementation rather than creating duplicate columns):

| Field | Type | Rule |
|---|---|---|
| `primary_class` | Enum | Exactly one canonical opportunity class |
| `secondary_classes` | Array of enum | Optional, justified |
| `instruments` | Array of enum | One or more or explicit unknown |
| `applicant_types` | Array of enum | Evidence-backed |
| `business_stages` | Array of enum | Evidence-backed |
| `sectors` | Array of enum | Evidence-backed |
| `programme_focus` | Array of enum | Evidence-backed; optional |
| `geography_scope` | Enum | Exactly one scope |
| `eligible_provinces` | Array of enum | Only provinces explicitly covered |
| `eligible_places` | Structured array | Parent-child geography, official wording and canonical label |
| `applicant_location_rule` | Text/structured | Explicit rule or unknown |
| `project_location_rule` | Text/structured | Explicit rule or unknown |
| `lifecycle_status` | Enum | Exactly one canonical lifecycle value |
| `status_qualifier` | Enum/text | Optional editorial qualifier |
| `last_verified_at` | Timestamp | Required for public listing |
| `next_review_at` | Timestamp | Required for public listing |
| `taxonomy_version` | String | Version used to classify record |

Validation:

- Reject unsupported enum values.
- Reject a public record with no primary class, lifecycle status, current verification, published publication state, verified source, last-verified timestamp or required reviewer approval.
- Do not populate a geography or sector from the source institution's location or identity.
- Empty arrays mean “not assigned”; do not treat them as “all”.
- Store unknown explicitly where the interface or data contract needs to distinguish unknown from not applicable.
- Keep original source terms and classification rationale in the internal evidence record.
- Version taxonomy changes and define a migration/review plan before renaming or removing values.

## 13. Initial application to the ten-record verification register

This table applies only categories supported by the initial research snapshot. It does not establish that any item is currently open beyond that snapshot, and it does not fill unknown sector, applicant or geographic fields by inference.

| Candidate | Primary class | Instrument / type | Applicant or focus tag | Geography / sector |
|---|---|---|---|---|
| IDC KIPP | `research_or_innovation_call` | Grant / equity / quasi-equity / loan / hybrid alternatives as confirmed on programme page | Innovation-led; exact applicant class requires current criteria | Do not infer; verify current scope |
| TIA IESFoF fund-manager call | `research_or_innovation_call` only if retained as innovation ecosystem call; otherwise `other_verified_opportunity` | Fund-manager appointment / investment ecosystem mandate, not SME grant | Fund manager / investment firm | As stated in current call; verify exact scope |
| TIA Mechanical Expander EOI | `research_or_innovation_call` | Licensing / commercial partnership / investment EOI | Medtech, clinical, regulatory, manufacturing and investment partners where stated | Verify current call scope |
| TIA Living Labs Ehlanzeni/Bojanala | `business_support` or `research_or_innovation_call` per call purpose | Living-lab programme support | As stated in call | Ehlanzeni and Bojanala; closed in snapshot |
| Jobs Fund 13th Funding Round | `grant_call` | Grant / matched contribution under call rules | Intermediaries / implementers | As stated in call; closed in snapshot |
| Land Bank Blended Finance Scheme | `blended_finance` | Grant-supported blended finance | Eligible agricultural applicants, subject to current criteria | Verify current scope; paused for new grant-supported applications in snapshot |
| SEDFA TREP | `blended_finance` | Loan plus grant component | Targeted township/rural enterprises and sectors per programme criteria | Verify current geography and sector criteria; intake unconfirmed |
| SEDFA SEMSP | `blended_finance` | Loan plus possible grant component | Manufacturing enterprises per programme criteria | Verify current geography and criteria; intake unconfirmed |
| Peo Pele Youth Fund | `business_support` or `other_verified_opportunity` pending confirmation of exact current instrument | Funding terms require current call confirmation | Youth-focused only as stated by programme | Verify exact eligible geography and intake |
| Imbali for Her | `business_support` or `other_verified_opportunity` pending confirmation of instrument | Programme support/funding details need current call confirmation | Women-focused only as stated by programme | Verify geography and application date |

**Classification caveat:** Several records need a reviewer to confirm the best primary class from the current call documents. This first-pass mapping is not an instruction to overwrite the source records or publish tags. Keep the existing verified status and eligibility caveats.

## 14. Search synonyms and label governance

Search synonyms may improve findability but must not alter eligibility or classification. Examples:

- “small business”, “SMME”, “SME” may map to a general search synonym, but do not imply that every SME qualifies.
- “grant”, “funding”, “finance” and “loan” must not be treated as interchangeable result classes.
- “tender”, “bid”, “RFQ” and “quotation” may map to procurement search terms while retaining the exact procurement type.
- Province and municipality aliases may map to canonical geographic entities.
- “startup”, “start-up” and “new business” may be search synonyms, not proof of a stage criterion.

Maintain a synonym list with canonical target, language/variant, scope, and review date. Do not map a broad synonym to a narrower eligibility term.

## 15. Release and governance sequence

Before filters are enabled in production:

1. Approve the canonical values and public labels.
2. Compare this taxonomy against the current schema and application code.
3. Identify existing values and map them without losing source evidence.
4. Review all records with unknown or ambiguous class, sector, applicant type or geography.
5. Add database constraints and indexes only after schema review and migration planning.
6. Implement filters against validated fields, not free-text guesses.
7. Test multi-select logic, combined filters, empty states, mobile layout and keyboard accessibility.
8. Confirm status filtering excludes unverified, paused, closed and expired items from Open results.
9. Run a content QA pass against the publication template.
10. Deploy only after the normal review, test and approval process.

This document does not authorise a database migration, production data edit, deployment or publication.

## 16. Acceptance criteria

- [ ] Canonical opportunity classes match the source-monitoring specification.
- [ ] Each record has one primary class and one lifecycle status.
- [ ] Financial instrument is stored separately from opportunity class.
- [ ] Applicant type is separate from beneficiary/target-group focus.
- [ ] Sector tags are evidence-backed and unknown is not treated as cross-sector.
- [ ] Geographic scope distinguishes applicant location from project location.
- [ ] The nine provinces use stable canonical values.
- [ ] Public labels are readable and do not expose machine values.
- [ ] Filters combine predictably and do not silently broaden results.
- [ ] Open results exclude non-actionable and unverified records.
- [ ] Taxonomy changes are versioned and reviewed.
- [ ] No database or production changes occur without a separate approved implementation task.


## 17. Freshness-aligned classification review - 14 December 2026

This dated pass reconciles the first-pass classifications in section 13 with the official-source freshness review and SEDFA programme reconciliation recorded in the initial opportunity verification register. It does not create new eligibility evidence. Where the source does not establish an instrument, applicant class, stage, sector or geography, leave that dimension unassigned or explicitly unknown.

| Candidate / record | Primary class for current register | Instrument treatment | Evidence-backed focus | Lifecycle treatment in the 14 December snapshot | Classification control |
|---|---|---|---|---|---|
| IDC Khoebo Innovation Promotion Programme (KIPP) | `research_or_innovation_call` | Do not reduce to “grant”; retain the programme's documented financing alternatives and verify the current instrument mix against its current eligibility documents before publishing detailed tags. | Innovation-led, as programme focus; applicant type and stage require current criteria review. | `open`, subject to same-day pre-publication recheck; no closing date stated on the reviewed page. | Keep the programme-level classification distinct from any individual funding instrument. |
| TIA IESFoF fund-manager appointment | `other_verified_opportunity` | Fund-manager appointment / investment mandate; not an SME grant or ordinary applicant funding call. | Fund manager / investment firm, as stated in the call. | `open` only as a restricted, prerequisite-uncertain call within its stated submission period; not ordinarily actionable for parties who missed the compulsory briefing unless TIA confirms otherwise. | Do not classify it as a grant call merely because it concerns an early-stage investment ecosystem. |
| TIA Mechanical Expander Technology EOI | `research_or_innovation_call` | Licensing or commercial partnership / commercialisation EOI, as applicable to the notice; not a grant. | Specialist strategic/commercialisation partners identified by the notice. | `open` in the 14 December snapshot, with stated closing date 13 January 2027; recheck addenda before publication. | Preserve its EOI nature and specialist scope; do not present it as general SMME funding. |
| TIA Living Labs: Ehlanzeni and Bojanala | `business_support` or `research_or_innovation_call` only after confirming the call's primary purpose; retain the source-specific rationale. | Programme support as stated in the call; do not infer a cash grant. | As specified in the historical call. | `closed`; the 4 December 2026 deadline passed. | Archive from active discovery unless a new call is issued. |
| Jobs Fund 13th Funding Round | `grant_call` | Grant / matched contribution only to the extent specified by the 13th-round rules. | Intermediaries / implementers as stated in that round. | `closed`; 30 June 2026 deadline is historical. | A future round must be a separately evidenced record; do not reuse the 13th-round terms. |
| Land Bank Blended Finance Scheme (BFS) | `blended_finance` | Grant-supported blended finance. | Agricultural applicants, subject to the current scheme criteria. | `paused` for new BFS applications requiring grant support for the remainder of FY2026/27, unless additional grant funding becomes available. | Do not imply that all Land Bank lending is paused. |
| SEDFA Township and Rural Entrepreneurship Programme (TREP) | `blended_finance` | Enhanced published description: loan plus grant contribution, up to R3 million facility and grant up to 40%, subject to the Grant Scorecard; residual legacy page text must be disclosed pending harmonisation. | Township/rural enterprise focus and named priority sectors only as supported by the current programme criteria. | Keep intake unconfirmed; do not set `open` based on the OneSEDFA route alone. | Use the enhanced section as the current published description, but do not represent it as confirmed live intake or final applicant offer terms. |
| SEDFA Small Enterprise Manufacturing Support (SEMS) | `blended_finance` | Predominantly repayable finance, with grant contribution up to 20% where necessary, per current published description. | Manufacturing enterprises; detailed applicant eligibility must follow current programme criteria. | Keep intake unconfirmed; do not set `open` based on an application route alone. | Use the canonical display name SEMS; do not create a separate SEMSP record solely for the legacy abbreviation. |
| Peo Pele Youth Fund | `blended_finance` only if the current official call confirms the described finance mix; otherwise leave the primary class pending review and retain `not_stated` for the instrument. | Do not carry over Youth Challenge Fund terms. Confirm current Peo Pele terms and intake separately. | Youth-owned enterprise focus as expressly stated; detailed applicant and stage tags require current criteria. | Historic launch intake remains `needs_verification` / presumed historical; no extension or replacement intake confirmed. | Maintain a distinct record from Youth Challenge Fund. Do not reopen based on an undated programme page or portal link. |
| SEDFA Youth Challenge Fund (YCF) | `blended_finance` only if current programme guidelines establish a blended instrument; otherwise retain the supported class after guideline review. | Do not infer from Peo Pele. Verify current YCF instrument, terms and channel-specific rules. | Youth-focused; start-up and growth ceilings are published separately, but their mapping to Red/Blue channels and eligibility remains subject to confirmation. | Intake unconfirmed; do not set `open` based on a programme page or application route alone. | Keep separate from Peo Pele and verify the Red/Blue channel mapping before public classification. |
| SEDFA Imbali for Her | `blended_finance` | Blended finance plus non-financial support, as described by SEDFA. | Women-focused and black-women-owned business criteria only as expressly stated in current official terms. | Next annual intake unconfirmed; do not set `open` from the OneSEDFA route alone. | Retain the annual-intake control and wait for a dated official announcement. |

### 17.1 Classification and publication safeguards

1. The lifecycle descriptions above are a dated research snapshot, not a live feed. Recheck each official source before publication.
2. Do not translate “intake unconfirmed” into `open`, `verified_upcoming` or a public application CTA.
3. Where the exact instrument is uncertain, retain `not_stated` or leave the classification pending review. Do not force a record into `grant_call` or `blended_finance` because the programme name includes “fund” or “finance”.
4. The IESFoF appointment and Mechanical Expander EOI are not ordinary SME funding opportunities. Their applicant audience and call mechanics must be explicit in the listing.
5. Peo Pele and Youth Challenge Fund remain separate records until SEDFA provides authoritative programme-level clarification.
6. This review changes documentation only. It does not update database records, public listings, application links, production filters or deployment state.


## 18. Public filter projection and result-set integrity

Filters operate on the approved public projection, not directly on internal opportunity records. Apply these rules consistently to category pages, search results, counts, facets and related-opportunity components.

### 18.1 Opportunity-type filter

- Use the single **primary opportunity class** as the authoritative value for the Opportunity type filter.
- Secondary classes may support search relevance or clearly labelled supplementary discovery, but must not create duplicate cards or make one record appear as multiple independent opportunities.
- Keep financial/support instruments as a separate filter dimension. Selecting **Grants** must not silently match a loan merely because a blended facility has a grant component; the primary class remains the opportunity-level classification, while instrument filters describe evidenced components.
- Do not infer a primary class from a title, funder name, programme focus, instrument, search synonym or applicant type.
- Where primary classification is unresolved, withhold the record from public opportunity-type facets until reviewed. Do not place it in **Other verified opportunities** merely to make it discoverable.

### 18.2 Public status filter and eligibility gate

The public status filter uses reader-facing labels derived from lifecycle, verification, publication and prerequisite evidence. It must not expose raw internal values or treat lifecycle as sufficient for publication.

An **Open** result must satisfy every condition below:

1. The specific intake/opportunity record, not merely its parent programme, has current official evidence confirming that applications or submissions are being accepted.
2. Its lifecycle is open.
3. Its verification state is verified and remains within the applicable review period.
4. Its publication state is published.
5. No unresolved mandatory prerequisite, material contradiction, route-integrity concern or other blocking issue prevents safe action.
6. Its public projection contains only approved, evidence-supported claims and a confirmed official route where an application action is displayed.

If any condition fails, exclude the record from **Open** results and remove any apply/submit action. Do not silently downgrade the evidence requirement to make the result set larger.

### 18.3 Non-open status groups

- **Upcoming:** only a distinct intake with an officially announced future opening and publication approval. A standing programme with no confirmed intake is programme information, not Upcoming.
- **Paused:** show only where the responsible authority confirms the pause. Remove application actions.
- **Fully subscribed:** show only where the authority confirms capacity/allocation is exhausted. Remove application actions.
- **Closed / Expired:** retain as historical information where useful; never include in Open results.
- **Cancelled:** show the cancellation clearly where publication remains useful; remove application actions.
- **Archived:** keep outside default discovery and expose only through an archive/history view where appropriate.
- **Unconfirmed, under review, rejected, draft, editorial review, approved-but-unpublished, suppressed or withdrawn:** exclude from public opportunity results. A programme-information page may be published separately only when its own publication approval and public-content checks pass; it must not masquerade as an actionable intake.

Do not collapse **Paused**, **Fully subscribed**, **Cancelled** and **Closed** into one public label when the distinction is supported and useful to readers.

### 18.4 Filter logic, counts and empty states

- Combine different dimensions with AND and multiple selections within one dimension with OR, as specified in section 11.2.
- Apply the public visibility and status gates before calculating facet values, result counts or pagination. Counts must describe the records the user can actually see.
- Do not leak the existence, title, category, geography or status of suppressed, withdrawn or otherwise private records through facet counts, autocomplete, search snippets or related-item recommendations.
- A selected filter with no matching published records must remain selected and return a truthful empty state. Never remove or broaden the user's selection automatically.
- Search synonyms may improve text matching, but may not add eligibility tags, change the primary class, satisfy a filter, or bypass the public visibility gate.
- A programme page and its intake records must not be counted as duplicate opportunities. Where both are public, label and present the programme as background information and each intake as a distinct application instance.

### 18.5 Release tests for public discovery

Before enabling or changing filters, test at minimum:

- An open lifecycle record with stale or non-verified evidence is excluded from Open results.
- A verified and published record with a blocking prerequisite is excluded from Open results.
- An open, verified record that is approved but not yet published is not discoverable.
- A published programme with no confirmed intake is not counted as an Open or Upcoming opportunity.
- A blended facility retains one primary opportunity class while its grant and loan components remain separately filterable as instruments.
- Secondary classes and search synonyms do not duplicate records or broaden eligibility.
- Suppressed and withdrawn records do not affect public result counts, facets or search suggestions.
- Paused, fully subscribed, cancelled, closed and expired records never display an active application action.

These are product acceptance requirements. They do not authorise a schema change, production filter implementation, publication or deployment.
