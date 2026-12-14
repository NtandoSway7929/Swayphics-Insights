# Opportunity Verification Workflow and Publication Gate

**Document status:** Operational specification  
**Applies to:** Swayphics Insights funding, business-support, procurement, incentive and partnership-opportunity listings  
**Owner:** Insights editorial/research function  
**Effective snapshot:** 14 December 2026

## 1. Purpose

This workflow prevents an opportunity from being presented as available, suitable or financially beneficial unless the underlying evidence supports that statement. Discovery and publication are separate activities: a source may be monitored without having a currently open opportunity, and a programme page may exist while its intake is closed, paused or unconfirmed.

The workflow applies nationally. Geographic coverage must be recorded at the level stated by the funder; a national listing must not imply that every applicant or project is eligible.

## 2. Non-negotiable publication rules

1. Every published opportunity must have a traceable official source and a recorded verification date.
2. The current call notice, application pack and dated amendments take precedence over summaries and old programme brochures.
3. A third-party page may identify a lead, but it cannot by itself establish that an opportunity is open or that an applicant is eligible.
4. Never infer a deadline, opening date, remaining budget, eligibility condition, funding amount or application route.
5. Distinguish grants from loans, blended finance, equity, guarantees, tax incentives, procurement, support services and expressions of interest.
6. “Open” means the official source supports an active intake at the time checked. If the source says open but provides no closing date, label it **Open - closing date not stated**, not “open-ended”.
7. If a critical fact is unclear or conflicting, withhold the affected claim or the entire listing until clarified.
8. Do not promise funding, approval, selection, commercial success or preferential access.
9. A listing is information, not an endorsement of the funder or a guarantee that the application route is safe. Users must verify final requirements with the official administrator.
10. Keep a change history. Do not silently overwrite a previously published deadline, eligibility rule or status.

## 3. Intake and provisional record

Create a provisional record as soon as a candidate is identified. Assign a stable internal ID; do not reuse IDs after rejection or closure.

Minimum intake fields:

- Internal opportunity ID and date discovered.
- Source registry ID and canonical official URL.
- Funder, administrator and any delivery/intermediary organisation, separately identified.
- Original opportunity title and a neutral working title.
- Discovery channel and researcher.
- Candidate class and intended geography.
- Initial lifecycle: `discovered` or `needs_verification`, as applicable under the canonical lifecycle rules.
- Initial verification state: `unverified`.\n- Initial publication state: `draft`.\n- “Unverified - not for publication” may be used as an internal human-readable description, not as a machine status.
- Evidence files/URLs and date/time accessed.
- Next verification action and owner.

Do not publish directly from a source-monitoring register. The source registry describes where to look; the opportunity record describes a particular call or intake.

## 4. Classify before assessing suitability

Record each of the following independently:

### 4.1 Opportunity class

Assign exactly one primary opportunity class using the canonical values and definitions in `source-monitoring-specification.md`, section 5, and the reader-facing guidance in `opportunity-category-and-filtering-taxonomy.md`, section 3. Record financial/support instrument separately using section 4 of the taxonomy. Do not maintain a parallel class list in this workflow or infer the class from an instrument.

Do not label a procurement opportunity as funding. Do not label an investment or repayable facility as a grant.

### 4.2 Applicant and project scope

Record the intended applicant class: individual, informal business, registered enterprise, cooperative, non-profit, public institution, university, intermediary, fund manager, consortium or other. Record project geography separately from applicant headquarters where the call distinguishes them.

### 4.3 Instrument and administrator

Identify who provides the money or benefit, who receives and assesses applications, who contracts with successful applicants, and who disburses or administers the support. Where these roles differ, explain the distinction.

## 5. Evidence hierarchy

Use the strongest available evidence for each material claim:

1. Current official call document, application pack, regulations or tender notice, including formally issued amendments.
2. Current official funder/administrator opportunity page that explicitly describes the intake.
3. Official government announcement or press notice that links to the current call.
4. Another authoritative public-sector source that corroborates the detail.
5. Direct written clarification from the official administrator, retained with date, contact role and exact question/answer.
6. Reputable third-party reporting, used for discovery or context only.

A programme brochure from a previous year is historical evidence unless the administrator confirms that the relevant terms still apply. Search snippets, social posts, reposted PDFs and undated summaries are not sufficient proof of current status.

For every critical claim, record the evidence URL or file, publication/update date if shown, access date, relevant page/section, and what the evidence actually establishes. Preserve a copy or stable reference where lawful and practical.

## 6. Required verification fields

A candidate cannot pass the publication gate until the reviewer has checked all fields relevant to its class.

### 6.1 Identity and authority

- Official opportunity name and reference number, if any.
- Funder and administrator.
- Official canonical landing page.
- Current call document and version/date.
- Official contact/application route.
- Whether the page or document is genuinely controlled by the stated institution.

### 6.2 Status and dates

- Status at the time of verification.
- Opening date, if stated.
- Closing date and exact closing time, if stated.
- Time zone or explicit local-time basis.
- Whether the deadline is inclusive and whether the portal closes automatically, if stated.
- Mandatory briefing, registration, pre-qualification, concept-note or expression-of-interest dates.
- Whether any prerequisite deadline has already passed.
- Extensions, corrigenda, cancellations, suspensions or budget-exhaustion notices.
- Date and time of the last status check.

Do not convert a date-only deadline into an invented time. Do not assume South African time unless the official notice says so or the administrator confirms it. If the deadline is ambiguous, show the ambiguity and seek clarification; otherwise do not publish it as a usable closing deadline.

### 6.3 Eligibility matrix

Capture the exact wording or a faithful, attributed summary for:

- Legal form and registration status.
- Applicant age or business operating history.
- Ownership, citizenship or residency requirements.
- Sector, industry and excluded activities.
- Geographic restrictions and project location.
- Business stage, size, turnover, employee or asset thresholds.
- Applicant type, consortium composition and lead-applicant rules.
- Required registrations, licences, tax status, CSD or other supplier status.
- Matching contribution, co-funding, security or collateral.
- Prior funding restrictions or limits on repeat applications.
- Permitted project costs, activities and use of funds.
- Required documents and evidence.
- Disqualifiers and grounds for rejection.

Separate **explicit requirements**, **reasonable interpretation**, and **unknown/unconfirmed**. Do not turn an inference into an eligibility rule. If a material condition is missing from the public call, state that the applicant must confirm it with the administrator.

### 6.4 Financial and commercial terms

- Minimum and maximum support, and whether it is per applicant, project, transaction or programme.
- Currency and whether amounts include VAT or other costs, if specified.
- Funding instrument and repayment/equity/guarantee conditions.
- Grant component versus loan component in blended finance.
- Interest, fees, security, repayment, equity or revenue-sharing terms, where disclosed.
- Matching-fund ratio and eligible match sources.
- Whether the amount is a ceiling, typical award, indicative allocation or confirmed available budget.
- Whether funds are paid upfront, in tranches or by reimbursement, if stated.

Never describe a programme ceiling as an amount each applicant will receive. Never calculate a grant portion from a blended ratio unless the base and formula are explicit.

### 6.5 Application route

- Official application portal, email or physical submission route.
- Account creation or supplier registration requirements.
- Required forms and attachments.
- Mandatory briefing or pre-registration.
- Submission format, file limits and naming conventions, if specified.
- Enquiry channel and clarification deadline.
- Whether the route is currently accessible and consistent with the current notice.

Do not link to an unofficial agent or intermediary as though it were the official application route.

## 7. Deadline and prerequisite validation

Review all dates as a connected sequence, not just the final deadline. A call may still display a future submission deadline while a mandatory briefing RSVP or pre-registration date has already passed.

Use the following as editorial decision guidance, not as a second lifecycle vocabulary:

- **Upcoming** is a reader-facing description for a confirmed future intake; use lifecycle `verified_upcoming` only when the source and verification rules support it.
- **Open** is a reader-facing description for a confirmed active intake. Use lifecycle `open` only when current official evidence confirms applications are being accepted and no mandatory prerequisite has already made the route unavailable to the relevant applicant.
- **Open - closing date not stated** is a display qualifier, not a lifecycle value. It may accompany lifecycle `open` only when current official evidence confirms intake is active.
- **Open - prerequisite clarification required** is an editorial warning, not a lifecycle value. Where a mandatory prerequisite has passed or its effect is unclear, do not present the listing as ordinarily actionable; record the evidence and unresolved question, and use the lifecycle value justified by the source and canonical transition rules.
- **Closed** is a display label. Use lifecycle `closed` when the administrator confirms closure or the applicable intake has closed; use `expired` when a deadline has passed without verified extension or reopening, as defined by the canonical lifecycle rules.
- **Paused** is the public label for lifecycle `paused` when the administrator confirms suspension.
- **Cancelled** is the public label for lifecycle `cancelled` when the administrator formally cancels the call.
- **Fully subscribed/oversubscribed** is a display description only when the administrator confirms it; use lifecycle `fully_subscribed`.
- **Intake unconfirmed** and **Unverified** describe research/verification conditions, not lifecycle values. A candidate that has not been sufficiently verified must not be presented as an active opportunity.

A future date alone does not prove that applications are still accepted. Recheck official amendments and prerequisite conditions before assigning lifecycle `open`.

## 8. Conflict and uncertainty handling

When sources disagree:

1. Compare dates, document versions, call reference numbers and whether one source is a formal amendment.
2. Prefer the latest formal notice issued by the responsible administrator.
3. Contact the official administrator where the conflict affects status, deadline, eligibility, amount or application route.
4. Record both claims, their sources and the resolution. Do not erase the conflicting evidence.
5. If unresolved, mark the affected field **Unconfirmed** and suppress the listing or the affected claim.

A researcher must not resolve uncertainty by choosing the more optimistic interpretation.

## 9. Canonical lifecycle, verification and publication states

These are three independent state dimensions. Do not combine them into a single workflow string, and do not treat editorial labels, checklist outcomes or display qualifiers as machine lifecycle values.

### 9.1 Lifecycle

Use exactly the 11 canonical lifecycle values defined in `source-monitoring-specification.md`, section 6:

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

The source-monitoring specification governs their meanings and permitted transitions. Do not create additional lifecycle values such as `upcoming`, `intake_unconfirmed`, `status_under_review`, `open_date_not_stated`, `verified_awaiting_editorial_review`, `reverification_due` or `withdrawn`. In particular, `withdrawn` is a publication state, not a lifecycle value.

### 9.2 Verification

Use exactly the verification-state values defined in `opportunity-data-dictionary-and-record-schema.md`, section 5.2:

- `unverified`
- `in_research`
- `awaiting_funder_clarification`
- `verified`
- `verification_expired`
- `rejected`

Verification records the sufficiency and currency of evidence. It does not state whether an intake is open, closed or paused.

### 9.3 Publication

Use exactly the publication-state values defined in `opportunity-data-dictionary-and-record-schema.md`, section 5.3:

- `draft`
- `editorial_review`
- `approved`
- `published`
- `suppressed`
- `withdrawn`

Only records in the published state and meeting the current verification and public-projection requirements may appear in public discovery.

### 9.4 Editorial labels and workflow descriptions

The canonical machine values in sections 9.1–9.3 are the only permitted values for their respective lifecycle, verification and publication fields. A user-interface label, editorial phrase, checklist result, warning, badge, filter caption or workflow step must never be stored in one of those fields unless it is itself one of the exact canonical values for that field.

The following are examples of human-readable descriptions, not machine states:

| Human-readable wording | Correct treatment |
|---|---|
| “Unverified - not for publication” | Explanation of verification `unverified` and publication `draft`; not a lifecycle value |
| “In verification” | Editorial description; use the applicable canonical verification value, such as `in_research` |
| “Verified - awaiting editorial review” | Description of verification `verified` and publication `editorial_review`; not a combined state |
| “Reverification due” | Review task/flag; update verification state only when the evidence review supports a state transition |
| “Status under review” | Editorial warning or review task; not a lifecycle value |
| “Intake unconfirmed” | Research/verification description; do not represent it as a lifecycle value |
| “Open - closing date not stated” | Display qualifier accompanying lifecycle `open` only when current official evidence confirms active intake |
| “Open - prerequisite clarification required” | Editorial warning; do not present the route as ordinarily actionable while a material prerequisite remains unresolved |
| “Withdrawn” | Publication state `withdrawn`, not a lifecycle value |

These phrases may appear in explanatory copy, review notes, task records or structured display qualifiers where appropriate. They must not be added to enum definitions, database constraints, API lifecycle values, analytics dimensions or filter values. If a new reader-facing phrase is needed, define its meaning and the canonical field(s) it describes before implementation; do not create a new machine state by convenience.

A candidate may be discovered while its verification state is `unverified` and publication state is `draft`. Completion of verification does not automatically publish it. A published listing whose evidence becomes uncertain must be moved through the appropriate verification and publication controls, including suppression where necessary; do not invent a `status_under_review` lifecycle value.

Rejected or duplicate candidates retain an internal disposition and reason. Preserve lifecycle history, verification decisions and publication history as separate auditable records. Never leave a stale listing looking open.

## 10. Review and sign-off

The researcher completes the evidence record and checklist. An editor/reviewer independently checks:

- Official source authenticity and current version.
- Status and all dates, including prerequisites.
- Eligibility summary and applicant class.
- Instrument classification and financial wording.
- Application link and contact route.
- Caveats, conflict disclosures and public-facing copy.

A second reviewer is required where the listing contains ambiguous eligibility, complex blended-finance terms, material legal/regulatory conditions, high-value investment claims, or a conflict between official sources. If a second reviewer is unavailable, hold the listing.

Record reviewer identity/role, decision, date/time and any conditions. A checklist marked complete is not a substitute for evidence.

## 11. Publication gate

All applicable items must pass before publication:

- [ ] Official administrator/funder identified.
- [ ] Current official evidence retained.
- [ ] Opportunity class and instrument accurately labelled.
- [ ] Current status supported by evidence.
- [ ] Opening/closing dates and prerequisites checked.
- [ ] Eligibility matrix checked; unknowns clearly disclosed.
- [ ] Amount and financial terms accurately described.
- [ ] Official application route tested or confirmed.
- [ ] Geographic scope stated precisely.
- [ ] No unsupported guarantee, ranking or implied endorsement.
- [ ] Conflicts and commercial relationships disclosed.
- [ ] Researcher and reviewer sign-off recorded.
- [ ] Next review date assigned.
- [ ] Public copy and links checked on mobile and desktop.

If a critical item fails, do not publish. If a non-critical detail is unavailable, omit it or explicitly label it unknown; do not fill the gap with an assumption.

## 12. Public listing copy standard

Every listing should make the following clear, in plain language:

1. What the opportunity is.
2. Who administers it.
3. What kind of support it provides.
4. Who may apply, with the most important restrictions.
5. Where it applies.
6. Whether it is open, upcoming, closed, paused or unconfirmed.
7. The official deadline and any prerequisite dates, where known.
8. The official application or information link.
9. What the applicant should verify before applying.

Use concise wording and distinguish confirmed facts from points applicants must confirm. Include a notice such as:

> Swayphics Insights publishes opportunity information for research and awareness. Eligibility, availability, terms and deadlines are determined by the official funder or administrator and may change. Confirm the latest notice and your eligibility directly with the administrator before applying. Publication does not guarantee funding or selection.

Do not call an opportunity “free money” or imply that an applicant is pre-approved. Do not present a funder’s maximum allocation as a likely award.

## 13. Referral, supplier and commercial-integrity controls

- Editorial inclusion must not depend on whether the funder, supplier or intermediary pays Swayphics.
- Disclose any paid placement, sponsorship, referral fee, ownership interest or material relationship next to the relevant listing or recommendation.
- Do not rank a supplier higher because of a commercial relationship.
- Do not imply that Swayphics can influence funder decisions or secure approval.
- Keep funding information separate from optional supplier referrals.
- Explain the basis for any supplier match and identify it as an independent service provider where appropriate.
- Obtain permission before sharing an applicant's personal or business contact details with a supplier or other third party.

## 14. Fraud and privacy controls

- Link to official domains and verify unexpected changes to payment or banking instructions through independently sourced official contact details.
- Never ask applicants to send passwords, one-time PINs, full banking credentials or unnecessary identity documents to Swayphics.
- Flag application-fee requests, guaranteed-approval claims, unofficial agents and suspicious payment instructions for investigation; do not declare a party fraudulent without evidence.
- Collect only information necessary for a defined editorial or referral purpose. Restrict access, define retention, and do not repurpose enquiry information without a lawful basis and appropriate notice.
- Store evidence securely and avoid placing personal applicant documents in public repository paths.
- Where personal information is processed, apply the relevant POPIA requirements, including lawfulness, purpose limitation, minimality, information quality and appropriate safeguards. This workflow is an operational control, not a legal opinion.

## 15. Reverification schedule

Assign a next-check date based on risk and proximity:

- Open call with a deadline within 7 calendar days: check each working day where practical.
- Open call with a deadline 8-30 days away: check at least weekly.
- Open call more than 30 days away: check at least every 14 days.
- Open intake with no stated deadline: check at least every 14 days and seek administrator confirmation where practical.
- Upcoming call: check weekly and again when the application window is expected to open.
- Intake unconfirmed, paused or prerequisite-unclear: check at least monthly or when a new official notice appears.
- Closed/cancelled: retain status and check only for a formal reopening, extension or replacement call.

These are editorial service levels, not claims about how frequently funders update their websites. A new amendment, reported closure, broken application link or credible status alert triggers an immediate check regardless of schedule.

## 16. Post-publication monitoring and audit trail

For every check, record:

- Opportunity ID, checker and timestamp.
- Official pages/documents revisited.
- Status and deadline before and after the check.
- Material changes and supporting evidence.
- Public page changes made and publication timestamp.
- Reviewer approval for material changes.
- Next review date.

Material changes include status, deadlines, eligibility, award size, instrument, application route, geographic scope and mandatory prerequisites. Update the listing promptly after verification. If the change cannot be verified, update the verification state only when the evidence supports that transition, and suppress the affected public projection where continued publication could mislead. “Under review” is an editorial description, not a lifecycle value.

Keep prior versions or a concise change log so an editor can explain what was published at a particular time.

## 17. Applying this workflow to the initial verification register

The initial register dated 14 December 2026 contains ten records and is a research snapshot, not ten publication-ready listings.

| Candidate | Initial disposition under this workflow | Required next action |
|---|---|---|
| IDC KIPP | Open - closing date not stated; eligibility evidence incomplete | Obtain current eligibility and application pack; confirm current intake and terms with IDC |
| TIA IESFoF fund-manager call | Open - prerequisite clarification required | Ask TIA whether applicants who missed mandatory briefing RSVP/attendance may submit before the stated deadline |
| TIA Mechanical Expander EOI | Open EOI, not a general grant | Keep in partnership/commercialisation category; verify current EOI pack and contact route |
| TIA Living Labs Ehlanzeni/Bojanala | Closed | Retain as closed; monitor only for a new call |
| Jobs Fund 13th Funding Round | Closed | Retain as closed; do not describe as current intake |
| Land Bank Blended Finance Scheme | Paused for new grant-supported applications | Keep paused; distinguish broader lending from suspended grant-supported applications |
| SEDFA TREP | Intake unconfirmed | Obtain current written or official confirmation of application availability and current terms |
| SEDFA Small Enterprise Manufacturing Support (SEMS) | Programme route available; intake unconfirmed | Use canonical name SEMS; obtain dated portal or written confirmation of current intake and terms |
| Peo Pele Youth Fund | Historic launch intake; current intake unconfirmed | Keep separate from YCF; resolve whether the launch intake was extended/reopened or replaced by a new call |
| Youth Challenge Fund (YCF) | Programme route available; intake unconfirmed | Keep separate from Peo Pele; verify current intake and Red/Blue channel mapping |
| Imbali for Her | Annual programme; next intake unconfirmed | Wait for a dated official announcement; do not label open or upcoming without a confirmed date |

These dispositions preserve the distinctions established during initial research. Each record must pass the complete checklist before public publication. The register itself should be updated when new official evidence is obtained.

## 18. Opportunity verification record template

Copy this template for each candidate:

- **Opportunity ID:**
- **Original title / reference:**
- **Funder:**
- **Administrator / delivery partner:**
- **Opportunity class:**
- **Instrument:**
- **Applicant class:**
- **Sector / activity:**
- **Geographic scope:**
- **Status:**
- **Opening date:**
- **Closing date and time / time zone:**
- **Mandatory prerequisites and dates:**
- **Eligibility requirements:**
- **Excluded applicants / activities:**
- **Funding amount / basis:**
- **Repayment, equity, match or security terms:**
- **Permitted use of funds:**
- **Required documents / registrations:**
- **Official application route:**
- **Official contact / clarification route:**
- **Primary evidence and version/date:**
- **Supporting evidence:**
- **Unresolved questions / caveats:**
- **Last verified by / timestamp:**
- **Reviewer / decision / timestamp:**
- **Publication URL / publication date:**
- **Next review date:**
- **Change log:**

## 19. Completion criteria

The workflow is operational when:

1. Every candidate has a unique provisional record and an explicit status.
2. Every published listing has current official evidence for status, eligibility, terms and route.
3. Deadline and prerequisite checks are recorded together.
4. Uncertainty is visible and never converted into an unsupported positive claim.
5. A reviewer can reconstruct why the listing was published and what evidence supported it.
6. Reverification and status-change ownership are assigned.
7. The initial ten-record register has been dispositioned according to Section 17, with unresolved actions tracked rather than assumed complete.

---

## Reference

South Africa's Information Regulator publishes privacy principles based on POPIA, including collecting only necessary data and protecting personal information. See the [Information Regulator eServices privacy principles](https://eservices.inforegulator.org.za/pps/principles.aspx). The workflow's privacy controls are operational safeguards and do not replace a legal assessment of the specific processing activity.


## 20. Operational reconciliation after the 14 December 2026 source review

This section applies the latest documented official-source review and SEDFA programme reconciliation to the workflow's initial register dispositions. It supersedes only the corresponding provisional descriptions in section 17; it does not replace the source evidence or create a live status feed.

### 20.1 SEDFA programme controls

| Programme | Current evidence-supported description | Required operational treatment |
|---|---|---|
| TREP | SEDFA labels enhanced terms of up to R3 million, comprising a 60% loan and grant contribution of up to 40% under its Grant Scorecard. The same page retains legacy R1 million wording elsewhere. | Describe the enhanced terms as the current published programme description and disclose the residual legacy conflict. Keep intake unconfirmed until OneSEDFA or SEDFA confirms new applications are being accepted. |
| Small Enterprise Manufacturing Support (SEMS) | Current page describes up to R15 million, with up to 20% potentially grant-funded where necessary and the balance repayable. The page does not establish a dated or rolling intake. | Use SEMS as the canonical name. Keep intake unconfirmed. Do not describe the facility as a grant. |
| Peo Pele Youth Fund | Government launch record says the launch intake opened on 27 June 2026 for two months. The later 23 October 2026 date in the research record remains unreconciled. A current programme page and application route do not prove extension or reopening. | Treat the launch intake as historical / requiring final reconciliation. Do not mark open or overwrite historical dates. Ask SEDFA whether an extension, reopening or replacement round exists. |
| Youth Challenge Fund (YCF) | SEDFA maintains a separate YCF programme page with start-up and growth ceilings and Red/Blue channels. A current page does not establish live intake or resolve the authoritative channel-to-ceiling mapping. | Maintain a separate opportunity record from Peo Pele. Confirm intake, current guidelines and Red/Blue channel mapping before publication. |
| Imbali for Her | SEDFA's 2026 publication says applications are annual and the next date will be announced in advance. The current OneSEDFA route does not establish that the next annual window is open. | Keep next intake unconfirmed. Do not use a programme route as evidence of an open or upcoming dated intake. |

### 20.2 State assignment decision rules for the reviewed candidates

1. **Programme page versus intake:** a standing programme description, “Apply Now” link or portal landing page is evidence of a programme/application route, not by itself evidence of an active intake.
2. **Unconfirmed intake:** keep the verification state at the appropriate research or funder-clarification value. Do not promote the lifecycle to `open` or `verified_upcoming` without dated/current evidence that meets the source-monitoring transition rules.
3. **Historical deadlines:** preserve the original deadline and the evidence that stated it. A later undated page must not erase a passed deadline or automatically reopen the same round.
4. **Related programmes:** programme succession, shared eligibility wording or a shared portal does not establish programme identity. Keep Peo Pele and YCF separate unless the responsible administrator formally confirms a merger or replacement.
5. **Conflicting terms:** preserve both the legacy and enhanced TREP wording in the evidence history. Use the clearly labelled enhanced section as SEDFA's current published description, but do not present the residual page inconsistency as resolved by editorial choice.
6. **Classification:** use the canonical class and instrument only where the current call evidence supports them. If the current instrument is unclear, use `not_stated` or leave the classification pending review rather than inferring it from the programme name.

### 20.3 Pending clarification tracking

The five SEDFA questions are prepared for submission. Until the user confirms submission and SEDFA responds, record the enquiry as **prepared, not sent**. On submission, capture the actual submission date, confirmation/reference number if supplied, exact questions submitted and any response due date stated by SEDFA. Do not record an assumed submission or response.

This documentation update does not change any live opportunity record, database state, public listing, application route or deployment.


## 21. Evidence, claim and review-record integrity

Apply the following controls to the logical Opportunity, Programme, Source, Evidence item and Review records:

1. **One evidence observation, explicit subject:** each evidence item must identify its source, observation/access timestamp, relevant programme and/or opportunity, source publication/version date where available, and the specific claim or claims it supports or contradicts. A source URL or document attachment alone is not a verification record.
2. **Claim-level traceability:** status, dates, prerequisites, eligibility, geography, financial terms and application routes must each be traceable to the evidence that actually establishes them. Do not treat one evidence item as blanket proof of unrelated fields.
3. **Preserve contrary evidence:** retain superseded, conflicting and contradictory observations with their original dates and references. Record the resolution and rationale; do not overwrite the earlier observation or erase a material conflict.
4. **Review is a decision record:** each review must identify the reviewer role, decision timestamp, outcome, evidence considered, affected claims, unresolved issues and any conditions or follow-up actions. A completed checklist without linked evidence and a recorded decision is insufficient.
5. **Independent approval:** the researcher who assembles the evidence must not be treated as the independent reviewer merely because the same person completed the checklist. Apply the second-reviewer rule in section 10; if the required reviewer is unavailable, hold publication.
6. **Separate state histories:** lifecycle transitions, verification decisions and publication decisions must be recorded independently. A review outcome may inform a verification-state change; it must not silently change lifecycle or publication state.
7. **Reverification:** a new observation creates a new dated evidence item. It does not rewrite the previous review or publication snapshot. Material public changes require a new review decision and, where applicable, a new publication version.
8. **Programme versus intake:** programme-level evidence may support programme-level claims only. An intake-specific deadline, eligibility rule, amount or route requires evidence tied to that opportunity/intake or an explicit source statement that unambiguously applies to it.
9. **Missing or inaccessible evidence:** a failed fetch, broken link, login wall or unavailable document is a monitoring/access result, not proof that the funder paused, closed or cancelled an intake. Reassess verification sufficiency and public actionability without inventing a lifecycle transition.
10. **Physical implementation remains unapproved:** these are logical and editorial requirements. They do not establish table names, foreign keys, immutable storage mechanisms, RLS policies or existing backend capabilities.

