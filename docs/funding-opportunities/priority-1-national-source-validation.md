# Priority 1 national source validation

**Validation date:** 14 December 2026  
**Repository:** `NtandoSway7929/Swayphics-Insights`  
**Branch:** `feat/funding-business-opportunities`  
**Scope:** First validation tranche only. This is an editorial source assessment, not a claim that every programme is accepting applications. No production systems, databases, migrations, merges or deployments were changed.

## Validation rules

A source is suitable for a live opportunity listing only after the individual programme page or official call has been checked for:
- named programme and responsible institution;
- current application status and explicit opening/closing dates, or a clear statement that applications are continuously accepted;
- eligibility, geography, eligible costs and funding instrument;
- official application channel and required documents;
- source publication/update date and the date checked by Swayphics Insights.

An institution's general funding page is a **discovery source**, not proof that a particular programme is open. Do not infer that a programme is open from a generic “Apply” button, an old PDF, a search result, or a third-party directory. Never reproduce funding amounts or eligibility rules from a general FAQ without confirming them against the current programme guidelines.

## Source validation register

| Institution / source | Official source checked | What was verified | Application / enquiry route | Monitoring assessment | Editorial decision |
|---|---|---|---|---|---|
| SEDFA | https://www.sedfa.org.za/ | Current institutional site describes funding products and non-financial support, and directs new applications to OneSEDFA. It identifies the legacy MSME Portal for applications lodged before OneSEDFA. It states SEDFA was established on 1 October 2024 through the merger of sefa, Seda and CBDA. | New applications: https://www.onesedfa.org.za/ . Legacy applications: use the legacy portal linked by SEDFA, not the new-applicant route. Service desk: 086 010 3703. | **Hybrid, manual review required.** The public site exposes programme and funding-product pages, but no verified RSS/API feed was identified in this check. Monitor the programme index and individual pages; verify application route and criteria before publication. | **High-priority discovery source.** Use SEDFA as the current agency name. Do not create separate current listings for legacy sefa/Seda/CBDA programmes unless SEDFA confirms the programme remains active. |
| OneSEDFA | https://www.onesedfa.org.za/ | Platform presents funding solutions and programme pages. A specific Peo Pele Youth Fund page displayed a closing date of 23 October 2026, which is in the past as at this validation date. The page describes funding and business-development support and states that funding remains subject to eligibility, assessment, due diligence, available budget and approval. | OneSEDFA is the current online route for new SEDFA applications, subject to programme-specific instructions. | **Manual review; potentially monitorable.** Programme pages can expose dates and criteria, but no feed/API was verified. Check each programme page and its date/status before treating it as open. | **Do not list the Peo Pele Youth Fund call as open.** Mark it closed/past closing date pending an official extension or a new call. Keep the programme in a watchlist only if the page remains available. |
| DSBD programme index | https://www.dsbd.gov.za/programmes/ | The official index currently identifies programme families including CDSP, BISP, IMEDP, Asset Assist, TREP, Spaza Shop Support Fund, Youth Challenge Fund, SheTradesZA, Amavulandlela and Inyamazane. | Follow the individual programme page and its current application instructions. The index itself is not an application channel. | **Hybrid.** Index and individual programme pages are publicly readable. No RSS/API was verified. Check the index periodically, then manually validate each programme page. | **High-priority discovery source.** Treat each programme as a separate record and verify current application status individually. |
| DSBD: TREP | https://www.dsbd.gov.za/township-and-rural-entrepreneurship-programme-trep/ | Official page describes blended finance and business-development support for informal, micro and small enterprises/co-operatives in township and rural economies, with named sector focus and eligibility conditions. | The page should be followed to the currently designated implementing/application channel; do not assume the DSBD page itself accepts submissions. | **Manual validation required.** The programme page provides useful criteria but the checked page did not establish a current closing date or confirm an open application window. | **Programme confirmed; live call not confirmed.** Publish only as an evergreen programme profile with a clearly qualified status if editorial policy permits, otherwise hold from the open-opportunities feed. |
| DSBD: BISP | https://www.dsbd.gov.za/business-infrastructure-support-programme-bisp/ | Official page describes support for MSME-enabling infrastructure, machinery, equipment, tools, technology and energy solutions. It identifies eligible applicant types and application-document categories. The page wording says DSBD invites qualifying applicants, but the check did not establish a dated closing window. | Complete the BISP application form and submit with the required supporting documents through the official process stated in the current form/instructions. Confirm the current submission address/channel from the form before publishing it. | **Manual review required.** A form-based process and supporting documents need human validation. No RSS/API was verified. | **Programme confirmed; current window/channel needs confirmation.** Do not state “open” or publish amounts as a current offer until the latest application form/guidelines and submission route are checked. |
| the dtic incentives index | https://www.thedtic.gov.za/Incentives/ | Official index describes broad incentive families across industrial participation, manufacturing, services, infrastructure and related areas. The page also contains older strategic-focus wording, so it is useful as a directory, not as the definitive current programme rulebook. | Follow the individual incentive page and current application portal/instructions. | **Hybrid, with human verification.** Monitor the index and programme pages; do not scrape or automate submissions. No RSS/API was verified in this check. | **High-priority discovery source.** Every incentive must be independently checked against current guidelines and application status. |
| the dtic Online Incentive Solution | https://oisportal.thedtic.gov.za/ | Official portal exposes separate routes for new applications and existing applications. | New applications and existing-application management through the portal, where the specific incentive directs applicants there. | **Portal is not an opportunity feed.** Use for application-channel verification, not as the sole source of programme availability. | Record as an application endpoint, not as a funding opportunity. Confirm the relevant incentive's current portal instructions before listing. |
| NYDA Grant Programme | https://www.nyda.gov.za/Products-Services/NYDA-Grant-Programme.html | Official page describes financial and non-financial support for youth entrepreneurs and gives eligibility, exclusions and an application process. The page contains detailed thresholds and service standards, but the checked page did not provide a current dated call or closing date. | NYDA Portal registration, a branch, or the NYDA call centre (0800 58 58 58), as directed by the official page. | **Manual review required.** The page is a programme information page, not evidence of an open call. Confirm the latest grant thresholds, application procedure and branch/portal route with NYDA before publication. | **Programme profile only; open status unconfirmed.** Do not republish thresholds or service standards as current until the latest official guideline is checked. |
| IDC general funding FAQ | https://www.idc.co.za/faq/ | Official FAQ describes baseline funding requirements and a written-request/business-plan application process. Its stated funding range and processing expectations are general FAQ claims and may not apply to every current product. | Follow the current product page and submit using the route specified for that product. Do not treat the general FAQ as a universal application form. | **Manual/product-by-product review.** IDC offers sector and product-specific facilities; general FAQ is not a reliable open-call monitor. | **Discovery and qualification source only.** Avoid publishing generic minimum/maximum amounts or processing timelines as universal IDC terms. |
| IDC: KIPP | https://www.idc.co.za/kipp/ | Official page describes the Khoebo Innovation Promotion Programme, managed by IDC for the dtic, for commercialisation of locally developed, market-ready innovations. At the time checked, the page stated that the application window was open and directed applicants to submit a comprehensive business plan by email. | KIPP page directs applicants to KIPP@idc.co.za and provides a screening form and product brochure. Confirm the latest eligibility document and whether the stated open window remains valid immediately before publication. | **Manual review, high priority.** The page is a specific programme page with a stated window, but its status may change without a feed. Check page and linked eligibility documents on every review cycle. | **Candidate live opportunity, subject to same-day recheck.** Do not publish a closing date unless the current official page or guideline supplies one. |
| DSTI: R&D Tax Incentive | https://www.dsti.gov.za/rdtax | Official page says applications are submitted and processed through an online system and links application guidance, legislation and reporting information. This is a tax incentive, not a grant or ordinary loan. | Official online R&D tax incentive system, with the guidelines and legislation linked from the page. | **Manual technical/policy review.** Monitor official page and guidance updates. No RSS/API was verified. | **Include in a separate tax-incentive category**, not in a grant list. Explain that statutory eligibility and approval apply; do not describe it as cash funding. |

## Findings requiring explicit handling

1. **SEDFA is the current consolidated institution.** The SEDFA site identifies the 1 October 2024 merger of sefa, Seda and CBDA. New applications are directed to OneSEDFA; older applications remain on the legacy MSME Portal. Avoid presenting the predecessor agencies as separate current funders without evidence of a distinct continuing mandate.
2. **OneSEDFA contains a date-sensitive example.** The Peo Pele Youth Fund page displayed 23 October 2026 as its closing date. That date has passed as at 14 December 2026. The page must not be presented as an open call unless an official extension or replacement call is found.
3. **Programme existence is not the same as an open application window.** DSBD's TREP, BISP and NYDA's grant page provide programme information, but this check did not establish a current closing date for those programmes.
4. **The dtic's general incentive index is not sufficient for listing.** Current programme guidelines and the individual application route must be checked. The Online Incentive Solution is an application portal, not an opportunity feed.
5. **IDC's KIPP page is the strongest specific live-call candidate in this tranche.** It stated that the window was open at the time checked, but status must be rechecked immediately before publication. The general IDC FAQ must not be used as universal product terms.
6. **R&D tax incentive classification matters.** It is a tax incentive and should be distinguished from grants, loans, equity and competitions.

## Monitoring design

No RSS feed, public API, or permission for automated scraping was confirmed for the sources in this tranche. Therefore:

- Start with a **human-reviewed source register** and scheduled manual checks.
- Automated change detection may be considered only after checking each website's terms, robots instructions, rate limits and any published feed/API. A page being publicly accessible is not permission to scrape it.
- Do not automate application submission, portal account creation, eligibility declarations or document uploads.
- Store a source-level `last_checked_at`, checker, canonical URL, and a short evidence note. Store programme-level `status`, `opening_date`, `closing_date`, `status_checked_at`, and the exact official evidence URL separately.
- If a closing date passes, automatically suppress the listing from the open-opportunities view only if the date is authoritative and unambiguous; otherwise flag it for editorial review.
- Keep an audit trail when status changes from open to closed, paused, fully subscribed, or unconfirmed.

## Source evidence

The findings above were checked against the following official pages on 14 December 2026:

- SEDFA homepage and funding/application guidance: https://www.sedfa.org.za/
- OneSEDFA platform and programme pages: https://www.onesedfa.org.za/ and https://www.onesedfa.org.za/en-za/funding/peo-pele-youth-fund
- DSBD programme index: https://www.dsbd.gov.za/programmes/
- DSBD TREP: https://www.dsbd.gov.za/township-and-rural-entrepreneurship-programme-trep/
- DSBD BISP: https://www.dsbd.gov.za/business-infrastructure-support-programme-bisp/
- the dtic incentives index: https://www.thedtic.gov.za/Incentives/
- the dtic Online Incentive Solution: https://oisportal.thedtic.gov.za/
- NYDA Grant Programme: https://www.nyda.gov.za/Products-Services/NYDA-Grant-Programme.html
- IDC FAQ: https://www.idc.co.za/faq/
- IDC KIPP: https://www.idc.co.za/kipp/
- DSTI R&D Tax Incentive: https://www.dsti.gov.za/rdtax

## Not yet validated in this tranche

The following institutions remain in the national source register but were **not** validated in this pass: National Empowerment Fund (NEF), Jobs Fund, TIA, Land Bank, National Treasury/eTenders, provincial development agencies, municipalities, SEZs, corporate and philanthropic funders. They must not be marked as validated based on this document.
