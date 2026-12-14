# Public Opportunity Listing Template

**Document status:** Editorial publishing template  
**Applies to:** Swayphics Insights opportunity pages and opportunity summaries  
**Companion standard:** `opportunity-verification-workflow.md`

## 1. Purpose

This template turns a verified opportunity record into a consistent public listing. It is a publishing structure, not a substitute for verification. Do not publish placeholder text, internal research notes, unconfirmed claims or empty fields.

Use the sections that apply to the opportunity. Omit irrelevant sections rather than displaying empty headings. Keep material caveats visible near the relevant claim.

## 2. Listing metadata (editorial fields)

These fields support the publishing system and need not all appear publicly.

- **Opportunity ID:** `[stable internal ID]`
- **Page title:** `[official name or clear descriptive title]`
- **URL slug:** `[short, stable, readable slug]`
- **Opportunity category:** `[grant / loan / blended finance / equity / procurement / business support / incentive / EOI / partnership]`
- **Status:** `[controlled status label]`
- **Geography:** `[national / province / district / municipality / eligible project area]`
- **Sector tags:** `[only supported sectors]`
- **Applicant tags:** `[only supported applicant classes]`
- **Funder:** `[institution]`
- **Administrator:** `[institution, if different]`
- **Official source URL:** `[canonical official page]`
- **Official application URL:** `[direct official route, if confirmed]`
- **Last verified:** `[date and time, with time zone]`
- **Next review due:** `[date]`
- **Researcher / reviewer:** `[internal attribution]`
- **Evidence record:** `[internal record location]`
- **Publication state:** `[draft / editorial_review / approved / published / suppressed / withdrawn]`

## 3. Public page structure

### A. Title

`[Official opportunity name]`

If the official title is unclear, use a concise descriptive title and retain the official name in the body. Do not add promotional claims such as “get approved” or “secure funding”.

### B. Status and key dates

**Internal lifecycle status:** `[canonical lifecycle value; never expose as a raw public field]`  
**Internal verification state:** `[canonical verification value; never expose as a raw public field]`  
**Internal publication state:** `[canonical publication value; never expose as a raw public field]`  
**Public status label:** `[reader-facing wording derived from the three independent states and current evidence]`

**Applications:** `[Opening date, if confirmed]`  
**Closing date:** `[Exact date and time, time zone, if officially stated]`  
**Mandatory prerequisite:** `[Briefing, registration or pre-qualification date, if applicable]`

If no closing date is published, write: “The official page currently describes the intake as open but does not state a closing date. Confirm availability with the administrator before preparing an application.”

If a prerequisite has passed and its effect is unclear, do not use the ordinary “Open” label. Explain the issue plainly and direct readers to obtain confirmation from the administrator.

### C. At a glance

| Field | Public summary |
|---|---|
| Funder / administrator | `[verified institution(s)]` |
| Opportunity type | `[precise instrument or support type]` |
| Who it is for | `[applicant class]` |
| Eligible location | `[geographic scope]` |
| Sector / activity | `[verified scope]` |
| Support available | `[amount and basis, or “not stated”]` |
| Application route | `[official route]` |

Do not display an amount if the official evidence does not support it. Use “not stated in the current notice” rather than guessing.

### D. What the opportunity offers

`[In two to four short paragraphs, explain the purpose of the call, the support offered, the problem or activity it is intended to address, and any important limitations.]`

State whether support is a grant, repayable loan, blended facility, equity investment, guarantee, tax incentive, procurement contract, advisory service or expression of interest. If support combines instruments, explain the components separately.

### E. Who may qualify

**The call is intended for:**  
`[Applicant types explicitly named by the funder.]`

**Key eligibility conditions:**

- `[Requirement 1, accurately summarised.]`
- `[Requirement 2.]`
- `[Requirement 3.]`

**Important restrictions:**

- `[Excluded applicant, sector, location, project or use of funds.]`
- `[Registration, matching contribution, security or consortium condition.]`

**What is not yet clear:**  
`[List material unknowns and say whether the administrator must confirm them. Omit this subsection only when no material uncertainty remains.]`

Do not say that a reader “qualifies” based on a short profile. Explain that the funder makes the final eligibility determination.

### F. Funding or support terms

`[State the confirmed minimum/maximum, currency, what the figure applies to, and whether the amount is a ceiling or indicative allocation.]`

For repayable or investment instruments, summarise only disclosed terms:

- Repayment / interest / security: `[verified terms or “not stated”]`
- Equity / ownership / revenue share: `[verified terms or “not applicable / not stated”]`
- Matching contribution: `[verified ratio and calculation basis or “not stated”]`
- Permitted use: `[eligible activities/costs]`

Do not describe the full facility ceiling as an individual award. Do not calculate an assumed award or grant component.

### G. How to apply

1. `[First required action, in the order stated by the administrator.]`
2. `[Registration, briefing or pre-qualification step, if required.]`
3. `[Application submission step.]`
4. `[Official enquiry route for questions.]`

**Official application page:** `[descriptive link text]`

**Documents to prepare:** `[Only documents confirmed in the current call pack.]`

If the application route is not confirmed, do not create a button or link that implies it is ready. State that the route is awaiting confirmation.

### H. Before you apply

- Confirm that the current intake is still accepting applications.
- Read the latest official call notice and all amendments.
- Check every eligibility condition, including mandatory briefings and registration dates.
- Confirm the funding instrument, repayment obligations, matching contribution and eligible costs.
- Use only the official application and enquiry channels.
- Keep copies of the submitted application and any acknowledgement.

Adapt this checklist to the specific call. Do not imply that following it guarantees acceptance.

### I. Official sources and verification

**Primary source:** `[institution and direct official URL]`  
**Call document:** `[title, version/date and official URL, if available]`  
**Additional official clarification:** `[dated clarification or amendment, if relevant]`  
**Last checked:** `[date and time, time zone]`

Where possible, link directly to the official call notice, not only the institution's homepage. Identify historical documents as historical.

### J. Important notice

> Swayphics Insights publishes opportunity information for research and awareness. Eligibility, availability, terms and deadlines are determined by the official funder or administrator and may change. Confirm the latest notice and your eligibility directly with the administrator before applying. Publication does not guarantee funding, approval or selection. Swayphics Insights is not the funder and does not control application decisions.

Use an additional instrument-specific explanation where necessary, for example that a loan must be repaid or an EOI is not a funding award.

## 4. Controlled status labels and display rules

| Status label | Meaning | Display treatment |
|---|---|---|
| Upcoming | Officially announced; intake not yet open | Show expected opening only if stated; do not show an apply-now action |
| Open | Official evidence confirms an active intake and no blocking prerequisite issue | Show verified deadline and official application route |
| Open - closing date not stated | Official evidence confirms open intake, but no closing date is published | Show date caveat prominently; prompt direct confirmation |
| Open - prerequisite clarification required | Submission date may remain open, but a required earlier step has passed or is unclear | Do not present as ordinarily actionable; show clarification warning |
| Intake unconfirmed | Programme exists but current applications cannot be established | Show as programme information only, not an open opportunity |
| Paused | Administrator says intake is suspended | Remove application CTA; show pause explanation |
| Closed | Deadline passed or administrator confirms closure | Remove application CTA; show closed date if verified |
| Cancelled | Official cancellation | Remove application CTA; link to cancellation notice |
| Status under review | Reader-facing explanation that new evidence conflicts with a previously published claim; not a lifecycle, verification or publication machine value | Suppress from active/open discovery, remove actionable prompts and investigate; retain the independently recorded canonical state values |
| Withdrawn | Publication state `withdrawn`; not a lifecycle value | Do not show in active listings; retain the independent lifecycle and verification history |

Never rely on colour alone to communicate status. Display the written status text. Status must be understandable without badges, icons or colour.

## 5. Category-specific adjustments

### Grants

State whether the support is non-repayable, any conditions attached, eligible costs, match requirements and disbursement conditions. Do not call a repayable or recoverable grant a simple grant without explaining the terms.

### Loans and blended finance

Separate loan and grant components. State repayment, interest, security and matching requirements only when documented. Explain that “up to” is a maximum, not a promise.

### Equity and investment

Explain that investment may involve ownership dilution, governance rights or other negotiated terms where the official material supports that description. Do not imply guaranteed investment or a fixed valuation.

### Procurement and quotations

Describe the buying entity, tender/quotation reference, scope, location, submission deadline, compulsory briefing and supplier-registration requirements. Do not describe a tender as a grant or funding programme. Link to the official tender pack and submission portal.

### Supplier registration

Explain that registration enables consideration for relevant procurement opportunities but does not guarantee an order, contract or award. Include the official registration route and required supplier identifiers only when confirmed.

### Business support and incubation

Describe the service, target participant, cohort or intake dates, delivery location, selection criteria and any costs. Do not assign a cash value unless the provider states one.

### Tax or statutory incentives

State that eligibility depends on the governing law and administrator's requirements. Distinguish an incentive from a cash grant. Link to official legislation and administrator guidance where relevant; avoid individual tax or legal conclusions.

### Expressions of interest and partnerships

Explain what type of partner is sought, the proposed collaboration, the expected response and whether the process is an EOI, licensing discussion, procurement process or investment solicitation. State explicitly when it is not a grant or general funding call.

## 6. Listing card / search-result summary

Use this shorter format on category pages and search results:

- **Title:** `[clear opportunity name]`
- **Status:** `[exact controlled label]`
- **Opportunity type:** `[grant / loan / procurement / support / EOI etc.]`
- **For:** `[specific applicant class]`
- **Location:** `[geographic scope]`
- **Deadline:** `[verified date, “Not stated”, or “Not applicable”]`
- **Summary:** `[one or two factual sentences explaining the offer and its main restriction]`
- **Action:** `[View opportunity / Read official notice / Programme details]`

The card must not imply eligibility or availability beyond the evidence. A closed or paused item must not use an apply-now action.

## 7. Editorial and accessibility checks

Before publication, confirm:

- Title, headings and link text describe their purpose.
- Content is divided into meaningful sections with a logical heading order.
- Tables are used only for genuinely tabular comparisons and remain readable on small screens.
- Links identify their destination; avoid vague labels such as “click here”.
- Status and warnings are conveyed in text, not colour alone.
- Text and interactive elements have sufficient contrast against their actual backgrounds.
- Images that convey information have useful text alternatives; decorative images do not create redundant announcements.
- The page remains usable with keyboard navigation and visible focus.
- Layout reflows on mobile without requiring horizontal scrolling for ordinary text.
- Dates, times, currency and abbreviations are clear to the intended South African audience.

Use WCAG 2.2 as the accessibility reference for implementation and review. This checklist is a practical editorial screen, not a claim that a page conforms to WCAG. See the [W3C WCAG 2.2 Recommendation](https://www.w3.org/TR/wcag/).

## 8. Editorial quality check before publish

- [ ] Every factual statement is supported by the opportunity verification record.
- [ ] The listing identifies the funder and administrator correctly.
- [ ] The opportunity class and financial instrument are accurate.
- [ ] Status and deadline reflect the latest official evidence.
- [ ] Mandatory prerequisites are not hidden below the fold.
- [ ] Eligibility is specific, qualified and not overstated.
- [ ] Unknowns are disclosed rather than filled with assumptions.
- [ ] Amounts and financial terms are described on the correct basis.
- [ ] The official application route is clearly identified.
- [ ] The notice and relevant caveats are included.
- [ ] Commercial relationships and referral arrangements are disclosed.
- [ ] Links, page layout, contrast and mobile presentation are checked.
- [ ] Researcher, reviewer and next review date are recorded.

## 9. Worked editorial example using a verified record

The following is a structure demonstration based on the initial research snapshot, not a substitute for a fresh check immediately before publication.

### IDC Khoebo Innovation Promotion Programme (KIPP)

<em>Historical structure example only. Do not copy its status, terms or application route into a live listing without fresh verification.</em>

**Status at research snapshot:** Open - closing date not stated  
**Opportunity type:** Innovation commercialisation support; funding may take grant, equity, quasi-equity, loan or hybrid form  
**For:** Applicants developing locally developed innovations that are fully developed and market-ready, subject to the current programme criteria  
**Administrator:** Industrial Development Corporation (IDC)  
**Support amount:** Up to R7 million per transaction, as stated on the programme page  
**Application / enquiry route:** KIPP@idc.co.za, as published on the official page  
**Official source:** [IDC KIPP programme page](https://www.idc.co.za/kipp/)

**What it offers**

IDC's programme page describes support for locally developed innovations that are fully developed and market-ready. The programme page states support of up to R7 million per transaction and describes multiple possible funding structures. This should not be represented as a grant-only programme.

**Important checks before applying**

The programme page did not state a closing date in the research snapshot. The current eligibility and application pack must be obtained from IDC. A linked 2021 brochure is historical and should not be treated as definitive current eligibility evidence.

**Notice**

Confirm current availability, eligibility, instrument and terms directly with IDC before applying. The published ceiling is not a guaranteed award.

**Editorial note:** Recheck the official page and current application pack before using this example as a live listing. Its status above records the 14 December 2026 research snapshot only.

## 10. Content governance

- Keep the public listing aligned with its internal verification record.
- Update the public status only after new evidence is reviewed.
- Record changes to status, dates, eligibility, amounts, instrument or application route.
- Remove stale application actions immediately when a call closes, pauses or becomes uncertain.
- If a source disappears or becomes unreliable, suppress the affected actionable public projection, remove application prompts and investigate. **Status under review** may be used as reader-facing explanatory wording where appropriate; it must not be stored as a machine state.
- Do not delete historical evidence needed to explain previous editorial decisions.
- Do not expose internal reviewer notes, private correspondence, personal applicant information or confidential application documents.

A listing is ready only when it passes the opportunity verification workflow and this publication template's applicable checks.


## 11. Displaying unconfirmed intakes and conflicting programme information

This section governs public wording where a standing programme page exists but current application availability, terms or dates are not established.

### 11.1 Programme information is not an open call

Use **Programme information - current intake not confirmed** when the funder describes an ongoing programme or facility but the evidence does not establish that applications are currently being accepted.

The page may explain the programme's purpose and clearly attributed published terms, but it must:
- State near the top that current application availability has not been confirmed.
- Avoid an “Apply now” button or wording that implies a live intake.
- Link to the official programme information page only with descriptive wording such as “View the funder's programme information”.
- Distinguish programme-level ceilings from current-round allocations and individual awards.
- State which material details remain unconfirmed and when the information was last checked.
- Avoid describing the programme as upcoming unless an official future opening date is published.

Do not use the word **Open** solely because a programme page, application portal or “Apply Now” link exists.

### 11.2 Conflicting published terms

Where the funder publishes inconsistent terms in different sections or documents:
- Describe the conflict plainly and identify the official source containing each version.
- Attribute the terms to the funder rather than presenting an editorial interpretation as settled fact.
- Do not silently discard the older wording or claim that it has been formally withdrawn.
- Do not calculate a likely award or applicant share from inconsistent figures.
- State that the administrator has been asked to clarify the current terms, if that enquiry has actually been submitted. If it has only been prepared, say it is awaiting submission.
- Keep the listing out of actionable open discovery if the conflict affects a material applicant decision and cannot be safely qualified.

### 11.3 Required reader-facing wording patterns

Use only the pattern supported by the record:

**Current intake confirmed**
> The administrator's current notice confirms that applications are being accepted. Check the stated deadline and all mandatory prerequisites before applying.

**Current intake not confirmed**
> The programme is described on the funder's official website, but we have not confirmed that applications are currently being accepted. Contact the administrator before preparing or submitting an application.

**Future intake confirmed**
> The administrator has announced a future application window beginning on [officially stated date]. Applications are not yet open.

**Prerequisite uncertainty**
> The notice includes an earlier mandatory step. Its effect on applications after that step's date is unclear. Confirm directly with the administrator before treating this opportunity as actionable.

**Conflicting terms**
> The funder's published materials contain different descriptions of the programme terms. We have identified the discrepancy and have not treated either version as a confirmed applicant offer pending clarification.

Do not use these statements as boilerplate where the underlying evidence does not support them. Replace bracketed dates only with dates explicitly stated by the official source.

### 11.4 Public page and card restrictions

- A programme-information page with an unconfirmed intake may appear in an educational programme directory only if the interface clearly separates it from active calls.
- It must not appear in an **Open opportunities** result set.
- Its card action should be **Programme details** or **View official programme information**, not **Apply now**.
- A historical call should be labelled closed/expired and linked to a current replacement only when the administrator confirms that relationship.
- If status, terms or route conflict materially, suppress the actionable listing until the conflict is resolved or can be safely explained.

### 11.5 Example: SEDFA programme pages

For TREP, SEMS, Peo Pele, Youth Challenge Fund and Imbali for Her, do not treat a standing SEDFA programme page or OneSEDFA portal route as proof of an open intake. Use programme-information wording where useful, state the intake as unconfirmed, and withhold an application CTA until current intake is confirmed.

For TREP, disclose that SEDFA's published page contains enhanced terms alongside residual legacy wording. Do not present the inconsistency as resolved until SEDFA clarifies it.

Keep Peo Pele and Youth Challenge Fund as separate programme records. Do not imply that one has replaced or reopened the other without formal confirmation.


## 12. Claim-level public disclosure and state projection

The public page is a controlled projection of the internal records, not a direct rendering of internal workflow fields.

1. **Independent internal axes:** retain lifecycle, verification and publication as three separately recorded canonical values. Never collapse them into one stored status or expose raw internal values as the reader-facing status.
2. **Reader-facing status:** derive the wording from the current evidence-supported lifecycle, verification sufficiency, publication approval and prerequisite checks. A public label must not imply a stronger state than the evidence supports.
3. **Claim-level uncertainty:** place a caveat beside the affected amount, date, eligibility condition, prerequisite or application route. A general disclaimer at the bottom of the page does not cure a misleading claim above it.
4. **Partial suppression:** where one claim is uncertain but the rest of the programme information remains useful and safe, omit or qualify that claim. Do not display an unsupported amount, deadline, eligibility statement or application action.
5. **Whole-listing suppression:** suppress the actionable listing from public discovery where uncertainty affects whether the opportunity is open, whether a mandatory prerequisite blocks access, whether the route is legitimate, or another material decision that cannot be safely qualified.
6. **No public internal notes:** do not expose reviewer identities, private correspondence, internal risk flags, unresolved investigation notes, applicant data, evidence-storage paths or internal record identifiers.
7. **Evidence-linked rendering:** every displayed material claim must be traceable to its supporting evidence and last review. The public page may link to official source material, but must not expose private evidence records.
8. **Historical accuracy:** a published snapshot must preserve what was displayed and when. A later correction must create an auditable revision; it must not rewrite the historical record of the earlier publication.
9. **Programme/intake separation:** programme-level descriptions and terms must be visibly distinguished from intake-specific dates, eligibility and application routes. Programme information with an unconfirmed intake must not enter open-opportunity results or display an application CTA.
10. **Status-under-review wording:** this is explanatory display text only. It must be paired with suppression of active/open discovery and removal of actionable prompts; it is not a fourth state axis or a replacement for canonical values.

