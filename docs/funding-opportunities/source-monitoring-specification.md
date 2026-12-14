# Funding opportunity source-monitoring specification

**Status:** Proposed operating specification  
**Scope:** Swayphics Insights funding-opportunity directory  
**Research baseline:** National source validation register, including five validation tranches  
**Implementation status:** Documentation only. This specification does not authorise production changes, automated collection, portal access, or publication of any opportunity.

## 1. Purpose and operating principles

This specification defines how Insights should discover, verify, monitor, publish, update, and retire funding and related business opportunities.

The directory is an information and navigation service. It is not a funder, lender, procurement authority, grant administrator, financial adviser, or application agent. A listing must never imply that Insights can secure funding, influence an award, or guarantee eligibility or success.

Operating principles:

1. **Evidence before publication.** Every material claim must be traceable to a source.
2. **Official source first.** Prefer the responsible funder, public authority, programme operator, or legally authoritative source.
3. **No inferred availability.** A programme's existence does not establish that applications are currently open.
4. **No silent status changes.** Changes must be recorded with evidence and a timestamp.
5. **Human approval before publication.** Discovery and monitoring do not automatically publish or reopen a listing.
6. **Clear opportunity classification.** Grants, loans, tax incentives, tenders, supplier registration, referrals, and investment opportunities must not be conflated.
7. **National coverage, regional supplier pilot.** Funding discovery can cover all nine provinces; the supplier network remains a separate, initially Gauteng-focused workstream.

## 2. Scope and exclusions

### Included

- National and provincial public funding programmes.
- Municipal funding, support, procurement, and supplier-registration opportunities.
- Development-finance institution products and calls.
- Public-sector and municipal tenders and quotations.
- Tax, customs, and other statutory incentive routes.
- SEZ tenant, investment, infrastructure, supplier, and procurement opportunities.
- Verified private-sector, corporate, philanthropic, university, and intermediary opportunities.
- Official referral and application-navigation services, clearly labelled as such.

### Excluded unless separately approved

- Automated application submission or bid submission.
- Credentials, identity documents, bank statements, tax records, or application packs collected on behalf of applicants.
- Scraping, crawling, or bulk downloading where permission, terms, and applicable access restrictions have not been checked.
- Claims that a listing is suitable for a particular business without a documented eligibility assessment.
- Paid placement that is disguised as editorial ranking.
- Treating supplier registration, a tender notice, a support service, or a tax incentive as a grant.

## 3. Source registry

Every source should have a durable registry record before it becomes part of a recurring monitoring queue.

| Field | Requirement |
|---|---|
| `source_id` | Stable unique identifier; never recycle. |
| `institution_name` | Official institution or programme operator name. |
| `source_name` | Specific page, portal, feed, notice board, or document series. |
| `source_type` | Controlled value: funder, government_department, development_finance, provincial_agency, municipality, procurement_portal, incentive_authority, sez_operator, corporate, philanthropic, university, intermediary, referral_service, other. |
| `officiality` | official_primary, official_partner, authoritative_legal, reputable_secondary, unverified. |
| `canonical_url` | Exact source URL; retain redirects and canonical destination in review notes. |
| `geographic_coverage` | National, province, municipality, district, or named zone; do not infer from institution name alone. |
| `opportunity_classes` | One or more approved opportunity types supported by the source. |
| `discovery_channel` | Web page, portal, email bulletin, RSS/Atom, API, document, direct confirmation, or other documented route. |
| `access_method` | Manual_public, permitted_feed, permitted_api, authenticated_human, partner_supplied, other. |
| `terms_review_status` | not_reviewed, permitted, restricted, permission_requested, permission_denied, not_applicable. |
| `robots_review_status` | not_reviewed, reviewed_no_restriction, restriction_present, not_applicable. A robots file is not itself legal permission. |
| `monitoring_method` | Manual review by default; automation only where access and use are authorised. |
| `review_cadence` | Proposed interval and reason. |
| `last_checked_at` | Timestamp in ISO 8601 with offset. |
| `last_successful_check_at` | Most recent check that actually reached and reviewed the source. |
| `last_change_detected_at` | Timestamp of material source change, if known. |
| `evidence_location` | Internal reference to saved public evidence, source document, or review record. |
| `source_contact` | Public official contact route where available; do not collect personal contact details unnecessarily. |
| `owner` | Assigned editor or reviewer role. |
| `risk_flags` | Stale page, undated page, conflicting dates, login required, unofficial mirror, suspicious payment request, unstable URL, or other risk. |
| `registry_status` | candidate, active, watch, suspended, retired. |

### Source admission rules

- A source is a **candidate** until its identity, authority, geographic scope, and access route have been checked.
- An **active** source has a valid route, a defined monitoring method, and a documented review cadence.
- A **watch** source may be useful but has a material uncertainty, such as stale information or an unresolved operator relationship.
- A **suspended** source must not generate new public listings until the issue is resolved.
- A **retired** source remains in the audit history but is no longer monitored.
- A secondary source may identify a lead. It should not be the sole evidence for a high-impact claim when an official source is reasonably available.
- Store the source's publication date and the date Insights accessed it separately. A recently accessed page may contain old information.

## 4. Opportunity record

Each distinct opportunity or programme instance must have its own record. Do not use one programme record to imply that every intake is open.

### Required fields

- `opportunity_id`: stable unique identifier.
- `title`: concise, source-faithful title.
- `funder_or_buyer`: responsible institution, buyer, or operator.
- `source_ids`: one or more registry references.
- `opportunity_class`: controlled classification from section 5.
- `instrument_types`: one or more controlled values from the canonical financial and support instrument taxonomy in `opportunity-category-and-filtering-taxonomy.md`, section 4. This is separate from `opportunity_class`; preserve distinct components for blended facilities and do not use opportunity classes as instrument values.
- `geography`: eligible location, not merely the funder's location.
- `sector_focus`: source-supported sector criteria; use unknown where not stated.
- `applicant_types`: source-supported eligible applicant categories.
- `eligibility_summary`: concise summary with link to authoritative full criteria.
- `funding_or_contract_value`: exact amount/range and currency only when stated; otherwise unknown.
- `opening_date` and `closing_date`: date/time values with source wording preserved.
- `deadline_timezone`: source-stated timezone; use Africa/Johannesburg only where the source context establishes South African local time and no conflicting timezone is stated.
- `application_route`: direct official application or tender destination.
- `required_documents`: only when source evidence lists them.
- `briefing_or_information_session`: details and whether attendance is compulsory, if specified.
- `source_published_at`: date published by the source, if available.
- `verified_at`: last human verification timestamp.
- `verification_due_at`: next required review timestamp.
- `lifecycle_status`: controlled lifecycle value from section 6.
- `verification_state`: controlled verification value from the data dictionary (`unverified`, `in_research`, `awaiting_funder_clarification`, `verified`, `verification_expired`, `rejected`).
- `publication_state`: controlled editorial state from the data dictionary (`draft`, `editorial_review`, `approved`, `published`, `suppressed`, `withdrawn`).
- `status_reason`: concise explanation for the lifecycle and any reader-facing caveat.
- `evidence_refs`: exact source references supporting eligibility, dates, value, status, and route.
- `editorial_notes`: internal uncertainty, conflicts, and follow-up actions.
- `public_updated_at`: last material public update.
- `archived_at`: set when archived; retain record and history.

Do not fill unknown fields with assumptions. Distinguish “not stated by source” from “not applicable”.

## 5. Controlled opportunity taxonomy

Use the narrowest accurate class:

- `grant_call`: non-repayable grant funding with an identifiable application window or documented standing intake.
- `loan_or_credit`: repayable finance.
- `blended_finance`: combined grant and repayable or private finance.
- `equity_or_investment`: equity, quasi-equity, or project investment.
- `tax_or_customs_incentive`: statutory relief or incentive subject to legal criteria.
- `public_tender`: formal procurement opportunity.
- `public_quotation`: quotation or request-for-quotation opportunity.
- `supplier_registration`: registration or database onboarding, not a contract award.
- `business_support`: training, incubation, advisory, market access, or enterprise development.
- `funding_referral_service`: navigation or referral to external funders.
- `sez_investment_opportunity`: investment, site, tenant, or infrastructure opportunity in a designated zone.
- `private_or_corporate_call`: private-sector or corporate programme with defined terms.
- `research_or_innovation_call`: research, technology, or innovation funding/call.
- `other_verified_opportunity`: only where no existing class fits; document why.

A programme directory page is not itself an open call. A supplier database is not a tender. A tax incentive is not a grant. A funding referral service is not a funder. An SEZ designation is not an application opportunity.

## 6. Lifecycle and status transitions

Allowed statuses:

| Status | Meaning | Public treatment |
|---|---|---|
| `discovered` | Lead found; not yet assessed. | Never public. |
| `needs_verification` | Material details missing or conflicting. | Never public. |
| `verified_upcoming` | Official evidence confirms a future opening or announced call, but applications are not yet open. | May publish as upcoming after editorial approval. |
| `open` | Current official evidence confirms the intake or procurement window is open. | May display open after editorial approval. |
| `paused` | The responsible authority has paused the opportunity or intake. A technical access failure alone does not prove an authority pause. | Display paused only when authority evidence supports it; suppress application prompts. |
| `closed` | Authority confirms the window has closed, or the published deadline has passed. | Do not display as open. |
| `expired` | The recorded deadline passed and no extension or new intake is verified. | Suppress from open listings; retain in archive/history. |
| `fully_subscribed` | Authority confirms capacity or allocation is exhausted. | Do not display as open. |
| `cancelled` | Authority confirms cancellation or withdrawal. | Clearly label cancelled; suppress application prompts. |
| `rejected` | Lead fails source, legitimacy, or evidence checks. | Never public. |
| `archived` | No longer active for monitoring or public discovery. | Historical access only where appropriate. |

### Transition controls

- `discovered` → `needs_verification` after initial triage.
- `needs_verification` → `verified_upcoming` or `open` only when required evidence is complete and a human reviewer approves.
- `verified_upcoming` → `open` only after a fresh check confirms the opening date and application route.
- `open` → `paused`, `closed`, `expired`, `fully_subscribed`, or `cancelled` only with documented evidence or a deterministic deadline rule.
- `paused` → `open` only after official resumption evidence and fresh verification.
- `closed` or `expired` → a new `open` record only when a new intake, extension, or reopening is explicitly verified. Preserve the earlier record.
- Any status → `rejected` where legitimacy or material evidence fails.
- Any terminal status → `archived` under the retention policy.

No status is reopened solely because a page remains online, a portal login page is available, or an old programme description says applications are accepted. A failed source check is not evidence that an authority has paused, closed or cancelled the opportunity. Preserve the last evidence-supported lifecycle value while updating verification and publication controls as appropriate.

## 7. Evidence and verification standard

### Evidence hierarchy

1. Official call notice, tender document, signed programme guideline, gazette, statute, or official amendment.
2. Official funder, department, municipality, agency, or programme-operator page.
3. Official portal record or official written confirmation from a published institutional contact.
4. Official partner page where the institution's role is clear.
5. Reputable secondary reporting, used as a discovery lead or corroboration, not a substitute for missing primary evidence where primary evidence is obtainable.

### Minimum evidence by claim

| Claim | Minimum evidence |
|---|---|
| Opportunity exists | Official programme/call/notice or official operator confirmation. |
| Applications are open | Current call notice or official portal state with a verifiable open window. |
| Deadline | Current official notice or amendment; preserve date, time, and timezone wording. |
| Eligibility | Current official guidelines or tender documents. |
| Funding amount | Official call/programme document; distinguish maximum, minimum, total pool, and per-applicant amount. |
| Application route | Official destination linked from the responsible institution or notice. |
| Extension or reopening | Official dated amendment or explicit official confirmation. |
| Cancellation or full subscription | Official cancellation, closure, or exhaustion notice. |
| Tax or customs treatment | Current statute/regulation and relevant tax authority guidance; programme marketing pages alone are insufficient for legal conclusions. |
| SEZ status or incentive | Current authoritative designation/legal source and the applicable incentive criteria. |

For each material verification, record the source title, exact URL, source date (if present), access timestamp, relevant excerpt or document reference, reviewer, and conclusion. Keep a record of superseded evidence.

### Conflicting evidence

- Do not choose the more convenient date or interpretation.
- Prefer a later official amendment over an earlier notice only when the amendment clearly applies to the same opportunity.
- If two official sources conflict and the conflict cannot be resolved, retain the last evidence-supported lifecycle value where possible, set verification to `awaiting_funder_clarification` or `in_research`, suppress actionable public promotion, and explain the conflict internally. Use lifecycle `paused` only when the authority has paused the opportunity.
- Record the clarification request and response where the responsible authority is contacted.

## 8. Deadline and date handling

- Preserve the original deadline wording, including time and timezone.
- Store normalized date/time separately from the original wording.
- Never assume a deadline ends at 23:59 if the source does not say so.
- Where a date is stated without a time, label the time as “not specified by source”; do not invent one.
- If the timezone is absent, record it as unknown unless the source context clearly establishes the applicable local timezone.
- A deadline in the past automatically removes the `open` display state at the next status evaluation. It becomes `expired` unless an official extension, reopening, or other closure state is evidenced.
- A date conflict, ambiguous date format, missing year, or unclear inclusive/exclusive interpretation requires human review.
- An extension must be evidenced by an official amendment and must update the public record and audit history.
- Show “last verified” separately from “deadline”. Do not imply a recent verification if only the institution's general programme page was checked.

## 9. Monitoring cadence

The following are proposed editorial service levels, not claims about source update frequency. Adjust them based on source volume, risk, and available editorial capacity.

| Source/opportunity condition | Proposed check interval |
|---|---|
| Active open call with more than 30 days remaining | At least weekly. |
| Active open call with 8–30 days remaining | At least every 3 business days. |
| Active open call with 7 days or fewer remaining | Daily on business days; recheck before any deadline-sensitive editorial update. |
| High-volume tender portal or frequently amended notice | Daily on business days for selected tracked notices; inspect addenda and corrigenda. |
| Announced upcoming call | Weekly, increasing as opening date approaches. |
| Standing finance product or institutional programme page | Monthly, and whenever a material change is reported. |
| Municipal supplier registration or business-support route | Monthly; verify the live route before publishing instructions. |
| SEZ operator/site/incentive information | Quarterly, plus event-triggered checks for designation, operator, legal, or programme changes. |
| Suspended or conflicting source | Review at the next documented follow-up date; do not silently return it to active. |

A missed check does not mean a source is unchanged. Mark monitoring overdue and update the verification state to reflect the evidence age. Do not automatically change lifecycle to `paused` or `closed` solely because a check was missed. Suppress actionable public promotion when current availability can no longer be supported. The more specific intervals in this source-monitoring specification govern operational checks; the broader intervals in the national coverage framework are minimum editorial planning targets and must not be used to lengthen a stricter interval here.

## 10. Monitoring workflow

1. **Discover:** Record the lead and source; do not publish.
2. **Triage:** Identify source authority, opportunity class, geography, applicant type, and whether the item is a programme, call, tender, referral, or support service.
3. **Check access conditions:** Review relevant terms, robots directives, authentication requirements, and any explicit restrictions before considering automated collection.
4. **Capture evidence:** Save the official notice/page/document reference and access timestamp.
5. **Verify claims:** Check status, dates, eligibility, amount, application route, and amendments against primary evidence.
6. **Classify:** Assign taxonomy and lifecycle status without conflating instruments.
7. **Review:** A human editor checks completeness, source quality, wording, deadline handling, and risks.
8. **Approve and publish:** Only approved records with all required fields and evidence may appear publicly.
9. **Monitor:** Revisit according to cadence; compare source changes and check addenda.
10. **Update or withdraw:** Record the change, reviewer, evidence, and public update timestamp.
11. **Archive:** Retain the audit trail and remove expired or invalid items from active discovery.

### Editorial approval

At minimum, the reviewer must confirm:

- The responsible institution and source are genuine.
- The opportunity class is correct.
- The current status is evidenced.
- Eligibility and geography are not overstated.
- The deadline and timezone are faithfully represented.
- The application route is official and functional.
- The listing distinguishes funding from support, procurement, registration, and referral.
- No unsupported promise, implied endorsement, or misleading urgency appears.
- Any referral, commercial relationship, or sponsored placement is disclosed.

For high-impact or legally sensitive claims, such as tax treatment, statutory eligibility, or a material procurement amendment, seek a second review or authoritative clarification before publication.

## 11. Automation and access boundaries

Manual review is the default until a source-specific permission and technical assessment is complete.

Automation may be considered only when:

- The source provides an API, feed, downloadable dataset, or other documented access method suitable for the intended use; or
- The source's terms and applicable restrictions have been reviewed and the proposed collection method is permitted; and
- Collection frequency is proportionate and does not bypass access controls, authentication, rate limits, or technical restrictions.

Controls:

- A robots.txt review is a technical signal, not a grant of permission.
- Do not bypass CAPTCHAs, paywalls, login controls, rate limits, or other access restrictions.
- Do not automate portal submissions, tender submissions, account creation, or applicant communications.
- Do not store source portal credentials in the monitoring register.
- Preserve source attribution and link users to the authority's official application route.
- Log collection failures and stale checks; never convert a failed fetch into “no change”.
- Do not republish entire source documents where a concise summary and link are sufficient.
- No automated process may publish, reopen, extend, or materially change an opportunity without human approval.

## 12. Source-change and audit history

For every material change, record:

- Record ID and source ID.
- Previous value and new value.
- Change category: status, deadline, eligibility, amount, application route, documents, geography, source authority, or correction.
- Evidence reference and source publication date.
- Detection timestamp and reviewer.
- Decision and rationale.
- Public update timestamp, if published.
- Whether users need a correction notice or prominent warning.

Retain superseded values rather than overwriting them without history. Keep a record of failed checks, unresolved conflicts, and reasons for withdrawal.

## 13. Public listing requirements

Every public listing should show, where applicable:

- Opportunity title and responsible institution.
- Clear opportunity type (grant, loan, tender, supplier registration, support, referral, incentive, etc.).
- Current status and what that status means.
- Eligible applicant types and geography.
- Sector or project focus, only where source-supported.
- Amount or value, with its correct interpretation.
- Opening and closing dates, time, and timezone as stated.
- Last verified date.
- Official source link and official application/tender route.
- Key eligibility caveats and required documents.
- A plain-language note that the authority's official rules and documents control.

Use clear labels such as “Open”, “Upcoming”, “Paused”, “Closed”, and “Expired”. Never use “Open” for a standing programme page when no current intake is evidenced.

Suggested reader notice:

> Swayphics Insights provides sourced opportunity information, not funding approval or application guarantees. Eligibility, deadlines, requirements and decisions are controlled by the responsible institution. Confirm the latest official notice before applying or submitting a bid.

## 14. Fraud, privacy, and referral safeguards

### Fraud safeguards

- Link to official domains and verify redirects before publication.
- Flag requests for personal payment, “unlock” fees, guaranteed awards, or unofficial intermediaries for investigation.
- Do not reproduce suspicious payment instructions as legitimate application requirements.
- Do not imply that Swayphics Insights, Swayphics, or a partner can influence a funder's decision.
- Provide a clear correction/report route for readers to flag a suspicious or outdated listing.

### Privacy safeguards

The directory should collect the minimum personal information needed for its stated purpose. Do not ask readers to upload identity documents, bank statements, tax returns, passwords, or full application packs merely to browse or assess a public listing. Any future enquiry or referral workflow requires a separate privacy and security assessment, defined purpose, access controls, retention rules, and appropriate notices. These are operational safeguards, not a substitute for a legal compliance review. The Information Regulator's POPIA materials describe accountability, processing limitation, purpose specification, and security safeguards; consult current official guidance when designing any personal-data workflow.

### Referral and commercial transparency

- Funding listings must be ranked by relevance and evidence quality, not by whether a provider pays or is affiliated.
- Disclose any referral relationship, commission, sponsorship, ownership, or other material connection beside the relevant referral.
- A supplier recommendation must state why the supplier is relevant and what qualification evidence supports the recommendation.
- Do not imply that a supplier is endorsed by the funder or public authority.
- Keep the funding directory distinct from the Gauteng supplier-network pilot. A national funding opportunity may be listed without implying that a local supplier is available in every province.

## 15. Quality controls and reporting

Track at least:

- Active sources by province, source type, and authority level.
- Percentage of active listings with primary-source evidence.
- Percentage of active listings verified within their required cadence.
- Overdue source checks.
- Listings with missing or ambiguous deadlines.
- Listings automatically suppressed after deadline expiry.
- Corrections and status reversals.
- Broken or redirected official application links.
- Opportunities rejected for insufficient evidence or suspected fraud.
- Distribution of opportunity classes, to detect grant/procurement/referral conflation.
- Reader reports and time to resolution.
- Referral disclosures completed where applicable.

Do not optimize for raw listing volume. Prioritize verified, current, useful records and broad geographic coverage.

## 16. Acceptance criteria before implementation

This specification is ready to guide a later implementation only when the following are agreed:

- [ ] Source registry fields and controlled values are approved.
- [ ] Opportunity taxonomy and lifecycle statuses are approved.
- [ ] Evidence requirements for open status and deadline changes are approved.
- [ ] Monitoring intervals are resourced and assigned to named editorial roles.
- [ ] Human publication approval is defined.
- [ ] Source-access and automation review process is defined.
- [ ] Audit-history and retention requirements are defined.
- [ ] Public listing notice, fraud reporting, and referral disclosure language are approved.
- [ ] Any personal-data workflow receives a separate privacy/security review.
- [ ] A small pilot is tested against representative national, provincial, municipal, procurement, and SEZ records before broader rollout.

## 17. Initial pilot recommendation

Use a small, varied pilot rather than attempting to automate every source at once:

1. One national funding source with dated calls.
2. One development-finance institution product page.
3. One Gauteng provincial agency source.
4. One municipal procurement portal.
5. One municipal business-support/referral route.
6. One SEZ operator or official SEZ source.

For each pilot source, manually complete the source registry record, capture one or more real opportunity records, run the lifecycle and deadline checks, and test the public wording. Do not present a programme as open unless a current official intake is evidenced. Do not build a scraper or database migration as part of this documentation pilot.

## 18. Reference basis

This specification operationalizes the existing Insights national coverage framework and national funder/source validation register. It is a proposed editorial and product-control policy, not a legal opinion.

Relevant official privacy references for any future enquiry/referral data flow:

- Information Regulator, [POPIA knowledge base: conditions for lawful processing](https://inforegulator.org.za/knowledge-base/category/popia/chapter-3-conditions-for-lawful-processing/).
- Information Regulator, [Guidance notes](https://inforegulator.org.za/guidance-notes/), including direct-marketing guidance.
- Information Regulator, [eServices and POPIA services](https://eservices.inforegulator.org.za/services.aspx).

Reassess legal and regulatory references at implementation time; this document does not determine whether a specific processing activity requires consent, prior authorisation, or another lawful basis.


## 19. Independent state-axis and stale-evidence controls

Lifecycle, verification and publication are separate dimensions. They must be stored and evaluated independently.

### Lifecycle (lifecycle_status)

Use only the values in section 6. Lifecycle describes the authority-supported real-world state of the opportunity. It must not encode evidence quality, editorial review, source-fetch failure or public visibility.

### Verification (verification_state)

Use only the canonical values:
- unverified: no substantive verification has been completed.
- in_research: evidence is being checked or material claims remain under investigation.
- awaiting_funder_clarification: a material question has been referred to the responsible authority and remains unanswered.
- verified: current authoritative evidence supports the material claims being published.
- verification_expired: evidence has passed its review point or can no longer support a current claim without a fresh check.
- rejected: the lead or claim failed legitimacy or evidence requirements.

A verification state of verification_expired does not mean the opportunity itself has expired or closed. Likewise, awaiting_funder_clarification does not mean the authority has paused the intake.

### Publication (publication_state)

Use only draft, editorial_review, approved, published, suppressed and withdrawn. Publication controls editorial approval and public visibility. An opportunity may remain historically published in the audit record while its current public projection is suppressed.

### Staleness and source failures

- A failed fetch, broken link, login wall, timeout or inaccessible page is a monitoring failure, not proof of a lifecycle transition.
- When the verification due time passes, mark the verification overdue and determine whether the affected claims remain supportable.
- If current intake cannot be reconfirmed, set verification to verification_expired or in_research as appropriate and suppress the actionable public presentation.
- Do not change lifecycle to expired unless the deadline has passed and no extension/reopening is verified, or authoritative evidence establishes expiry.
- Do not change lifecycle to paused without evidence that the authority paused the opportunity.
- Do not show an application CTA while the route, intake or mandatory prerequisite is materially uncertain.
- Record each change, source observation, reviewer, timestamp and rationale.

### Public discovery gate

A record may appear in active/open public discovery only when:
1. Lifecycle is open on current authoritative evidence.
2. Verification is verified for all material public claims.
3. Publication is approved and currently published.
4. Eligibility, geography, instrument, terms and official application route are supported.
5. No unresolved mandatory prerequisite or material source conflict prevents safe action.

A standing programme page with an unconfirmed intake may be shown only as programme information, clearly separated from active opportunities, with no application CTA. Follow the public listing template for reader-facing wording.
