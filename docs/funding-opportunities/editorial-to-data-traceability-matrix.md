# Editorial-to-Data Traceability Matrix

**Status:** Proposed implementation and QA control  
**Scope:** Funding & Business Opportunities in Swayphics Insights  
**Branch:** `feat/funding-business-opportunities`  
**Authority:** Crosswalk of the source-monitoring, verification, taxonomy, data-dictionary, logical-model and public-listing specifications.  
**Implementation boundary:** Documentation only. This matrix does not authorise backend inspection, schema changes, automated source collection, publication or deployment.

## 1. Purpose

This matrix makes the path from a monitored source to a public opportunity listing explicit. It identifies the evidence required at each gate, the logical data that must retain it, the editorial decision, and the permitted public result.

It is a traceability and acceptance aid, not a replacement for the governing specifications. Where wording differs between documents, the conflict is recorded rather than silently resolved.

## 2. End-to-end control matrix

| Stage / gate | Required input and evidence | Logical record(s) and data to retain | Decision owner / control | Permitted outcome |
|---|---|---|---|---|
| 1. Source admission | Institution identity, source authority, canonical URL, geographic scope, access method, terms/robots review, monitoring cadence and risk flags | Source registry record; source status; review history | Research/editorial owner confirms candidate, active, watch, suspended or retired | A source may enter a monitored queue. No opportunity is implied. |
| 2. Candidate discovery | Lead URL/document, discovery channel, date/time accessed, researcher and initial legitimacy check | Opportunity record created in lifecycle `discovered`; stable opportunity ID; source relationship; discovery timestamp; initial evidence reference | Researcher records the lead and assigns next action | Internal candidate only. `Candidate` is a workflow description for a discovered Opportunity, not a separate logical entity or physical table. Never public at discovery. |
| 3. Identity and classification | Current official call or programme evidence; issuer, funder, administrator, buyer and delivery roles; call reference; exact title; nature of support | Opportunity; organisation-role assignments; source/evidence links; one primary opportunity class; separately assigned instrument(s) | Researcher classifies; reviewer resolves ambiguity | Candidate remains internal until identity and class are supportable. |
| 4. Status and date verification | Current notice, pack and amendments; opening/closing dates and time zone; prerequisites, briefings, registration dates, extensions, suspensions and cancellations | Lifecycle status and reason; evidence items; date fields; prerequisite criteria; status events | Researcher verifies; independent reviewer checks material dates and prerequisites | Canonical lifecycle may advance only with evidence. A future deadline alone does not prove an active route. |
| 5. Eligibility verification | Exact or faithful attributed requirements for legal form, registration, ownership, geography, sector, stage, size, licences, match, security, documents and exclusions | Structured eligibility criteria; taxonomy assignments; geography scopes; evidence links; explicit unknowns | Researcher separates explicit requirements, interpretation and unknowns; reviewer checks | Only source-supported applicant, sector, stage and geography values may be assigned. Unknown is not “all”. |
| 6. Financial / commercial verification | Amount and basis, currency, instrument, repayment/equity/security, matching contribution, eligible costs, disbursement and whether ceiling or allocation | One or more financial-term components; instrument assignments; evidence per material claim | Reviewer confirms that instrument and amount wording match the current source | Public copy may state only evidenced terms. No inferred awards or blended components. |
| 7. Application-route verification | Direct official portal/email/physical route; registration and account prerequisites; forms; submission requirements; route availability | Typed application-route record; official URL; route status; prerequisite and evidence links | Reviewer confirms the route is official, current and usable | An application action is shown only when the route is confirmed and the listing is actionable. |
| 8. Verification review | Complete evidence record; unresolved conflicts; currentness; source authenticity; eligibility, terms, dates and route checklist | Review record with reviewer, timestamp, outcome, evidence considered and outstanding issues; verification state | Independent reviewer signs off; second reviewer for complex/ambiguous cases under workflow rules | Verified record may proceed to editorial review. A source URL alone is not sufficient. |
| 9. Editorial approval | Public title, summary, caveats, category labels, dates, applicant/location wording, sources and disclaimer | Publication version; approved public projection; approval actor and timestamp | Editor approves or rejects; publication state remains distinct from lifecycle and verification | Approved content can be published only if all publication gates pass. |
| 10. Public listing and discovery | Approved version; verified status and last-verified timestamp; next review date; safe official links; accessible status wording | Public projection containing approved fields only; publication history | Server-side publication control and public-read boundary | Public users see approved content only. Internal notes, raw private evidence and reviewer identities remain private. |
| 11. Reverification and change control | Scheduled source check, official amendment, user report or detected material change | New evidence item; status event; material change event; updated review/publication version | Researcher reassesses; editor approves material public changes | Update, pause, suppress, close, withdraw or archive as supported. Never silently overwrite history. |
| 12. Retirement and retention | Confirmed closure/expiry/cancellation, invalidity, unsafe route, or end of monitoring need | Terminal lifecycle event; publication withdrawal/suppression; retained evidence and audit history | Editorial owner applies retention and archive policy | Remove actionable prompts; preserve required history. Do not erase the audit trail. |

## 3. Three independent state axes

The opportunity record must not use one status field to represent three different questions.

| Axis | Question answered | Canonical values / authority | Public effect |
|---|---|---|---|
| Lifecycle | What is the opportunity's real-world intake or programme state? | The 11 canonical values in `source-monitoring-specification.md`: `discovered`, `needs_verification`, `verified_upcoming`, `open`, `paused`, `closed`, `expired`, `fully_subscribed`, `cancelled`, `rejected`, `archived` | Controls whether it can be considered for active, upcoming or historical discovery. |
| Verification | Is the evidence sufficient and current for the material claims? | Internal verification workflow defined by the data dictionary and verification workflow; retain outcome, reviewer, timestamps and unresolved issues | An open lifecycle value does not by itself authorise publication or an apply action. |
| Publication | What is the editorial visibility/approval state? | Draft, editorial review, approved, published, suppressed or withdrawn as defined in the logical model/data dictionary | Only an approved, published, currently verified public projection may appear in public discovery. |

**Control:** Lifecycle, verification and publication transitions must be separately recorded and audited. A change on one axis must not silently mutate the others.

## 4. Claim-to-evidence traceability

Every material public claim must have a traceable evidence relationship.

| Public claim | Minimum evidence to retain | Publication rule |
|---|---|---|
| Opportunity identity and issuer | Current official notice/page, reference number and issuing institution | Do not publish a guessed or third-party-only identity. |
| Funder / administrator / buyer | Official call or institutional documentation identifying each role | Do not collapse distinct roles into one organisation label. |
| Open / upcoming / paused / closed status | Current official evidence, checked date/time, amendments and prerequisite sequence | Do not infer active intake from a programme page or future deadline alone. |
| Opening and closing dates | Current notice or formal amendment; exact date/time and stated timezone | Preserve source wording; do not invent a time or timezone. |
| Applicant eligibility | Current call criteria for each displayed applicant requirement | Distinguish explicit requirement, interpretation and unknown. Do not imply a reader qualifies. |
| Geography | Explicit applicant, project, delivery or site restriction | Never derive eligibility from the funder's office location or national coverage. |
| Sector and programme focus | Explicit source criterion or target | Do not infer from funder identity or general industry association. |
| Financial amount | Current source stating amount, currency, basis and whether ceiling/award/allocation | Do not represent a programme ceiling as an individual award. |
| Instrument | Current terms describing repayment, grant, equity, guarantee, procurement or service nature | Do not conflate grants, loans, blended finance, investment, procurement or advisory support. |
| Application route | Current official portal, notice or administrator confirmation | No apply button for an unconfirmed or blocked route. |
| Required documents / briefing | Current call pack or formal instruction | Do not invent a document checklist or prerequisite. |
| Last verified / next review | Actual human verification event and assigned review cadence | Never fabricate timestamps or present an old snapshot as current. |

## 5. Public projection allowlist and denylist

### 5.1 Candidate public fields

Expose only fields approved for the specific publication version, such as:

- Stable public ID, slug, official/display title and editorial summary.
- Approved opportunity class, instrument and human-readable taxonomy labels.
- Public lifecycle label and relevant date caveats.
- Verified applicant, sector and eligible-geography summaries.
- Verified financial/support terms and limitations.
- Confirmed official application route, where actionable.
- Official source links and public notices.
- Last-verified and public-updated dates.
- Appropriate instrument-specific and general disclaimers.

### 5.2 Never expose through the public projection

- Internal editorial notes, unresolved private correspondence or risk investigations.
- Private reviewer identities or internal role metadata.
- Unapproved raw evidence snapshots or private documents.
- Credentials, tokens, private contact details or internal storage paths.
- Draft, rejected, suppressed or withdrawn content in active discovery.
- Supplier-network private data, enquiry records or private supplier contact details.
- Internal source-monitoring access notes or restricted-access instructions.

Public visibility must be enforced server-side. Client-side hiding, unguessable URLs and UI-only role checks are not authorisation controls.

## 6. Cross-document alignment findings

The reviewed documents establish a coherent overall model, but the following terminology boundaries must be preserved during implementation:

1. **Candidate terminology versus the Opportunity entity:** Candidate discovery is the initial workflow stage of an Opportunity record, represented by lifecycle `discovered`. `Candidate` is not a separate logical entity or implied physical table. Do not create a second identity or duplicate record merely to move a lead from candidate to opportunity.
2. **Operational labels versus lifecycle machine values:** The verification workflow and listing template use editorial phrases such as “Intake unconfirmed”, “Unverified”, “Status under review” and “Open - prerequisite clarification required”. These are useful editorial/display outcomes, but they are not additional values in the 11-value canonical lifecycle. Store the canonical lifecycle separately and represent verification outcome, publication treatment and display qualifier in their appropriate fields.
3. **Opportunity class versus instrument:** The source-monitoring specification's opportunity-class vocabulary and the taxonomy's financial/support instrument vocabulary answer different questions. Do not copy one enum into the other.
4. **Programme versus intake:** A standing programme page is a source/parent context, not proof that a particular intake is open. Distinct calls or intakes with materially different dates, eligibility or terms require distinct opportunity records.
5. **Official source versus evidence observation:** A stable source registry entry is not itself evidence that a particular deadline, status, amount or eligibility claim is current. Retain dated evidence observations for each material claim.
6. **Organisation roles:** Funder, issuer, administrator, buyer, delivery partner and implementing partner must remain role assignments, not mutually exclusive organisation types.
7. **Geography:** National source coverage and the location of an institution do not establish applicant or project eligibility. Store eligible geography and the type of location rule separately.
8. **Actionability:** Lifecycle `open` is necessary but not sufficient for an application action. Verification, mandatory prerequisites, confirmed route and publication approval must also pass.
9. **Historical records:** Closed, expired, cancelled, rejected and archived records must not be made actionable by a stale route or a still-live programme webpage.

These are interpretation controls for the existing documents. If a governing document needs a normative change, update that document explicitly and review its dependants.

## 7. Acceptance checklist for a single listing

A listing is not ready for publication unless every applicable item is satisfied:

- [ ] Stable internal opportunity ID and source registry reference exist.
- [ ] Current official source and call version are recorded.
- [ ] Funder, issuer, administrator, buyer and delivery roles are distinguished where relevant.
- [ ] Opportunity class and financial/support instrument are separately classified.
- [ ] Current lifecycle status is supported by dated official evidence.
- [ ] Opening, closing and prerequisite dates have been checked as a sequence.
- [ ] Applicant and project geography are not conflated.
- [ ] Eligibility requirements and exclusions are source-backed.
- [ ] Financial terms, repayment and matching conditions are accurately represented.
- [ ] Official application route is confirmed before any action link is shown.
- [ ] Material unknowns and conflicting evidence are resolved or clearly withheld.
- [ ] Verification review is recorded independently of editorial approval.
- [ ] Publication state is approved and public projection contains only allowlisted fields.
- [ ] Last-verified and next-review dates are populated from actual workflow events.
- [ ] Status and caveats are understandable without colour alone.
- [ ] Closed, paused, expired, cancelled or otherwise blocked items have no apply-now action.
- [ ] Public disclaimer and instrument-specific caveats are present where relevant.
- [ ] Reverification and material-change history can be retained.

## 8. Implementation boundary and next gate

This matrix does not establish that any logical entity maps to an existing physical table, function or policy.

Before physical implementation, the separate backend repository and migration history must be inspected with explicit approval. Then reconcile the proposed logical model against the repository migrations and hosted migration ledger using an approved read-only process. Produce the physical mapping, RLS/policy matrix, migration proposal, rollback plan and tests for review.

No production database changes, migration execution, deployment, automated collection or publication are authorised by this document.

## 9. Governing documents

- `source-monitoring-specification.md`
- `opportunity-verification-workflow.md`
- `opportunity-category-and-filtering-taxonomy.md`
- `opportunity-data-dictionary-and-record-schema.md`
- `opportunity-logical-model-and-relationship-decisions.md`
- `public-opportunity-listing-template.md`
