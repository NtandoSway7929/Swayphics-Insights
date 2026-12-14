# Operational source-monitoring register

**Status:** Initial operational register populated from the five national source-validation tranches  
**Baseline checked:** 14 December 2026  
**Branch:** `feat/funding-business-opportunities`  
**Purpose:** Schedule and evidence source-level checks. This is not an open-opportunities list.

## 1. How to interpret this register

- **Registry status** describes the source's suitability for monitoring, not whether a funding call is open.
- **Opportunity status** belongs on a separate opportunity record. Do not infer it from a source being active.
- **Active** means the official source and a usable public route were sufficiently identified for scheduled human review.
- **Watch** means the source is useful but a material identity, route, product, or operational-status question remains.
- **Suspended** means do not use the source for new public listings until the stated issue is resolved.
- **Candidate** means discovery only; it has not passed source admission.
- **Next review dates** are proposed scheduling targets calculated from the 14 December 2026 baseline and the cadence in the source-monitoring specification. They are not evidence that a source will publish an update by that date.
- **Manual review is the default.** No automated feed/API or scraping permission is implied by inclusion here.

## 2. Initial monitoring queue

| Source ID | Institution / source | Source class | Official URL | Coverage | Monitoring focus | Registry status | Method / cadence | Last checked | Next review target | Evidence and operational note |
|---|---|---|---|---|---|---|---|---|---|---|
| NAT-SEDFA-001 | SEDFA institutional funding and support pages | development_finance | https://www.sedfa.org.za/ | National | Current funding products, support programmes, implementing routes | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Current consolidated agency. New applications route through OneSEDFA; legacy applications remain separate. |
| NAT-SEDFA-002 | OneSEDFA programme/application platform | application_portal | https://www.onesedfa.org.za/ | National | Programme-specific application status, criteria and routes | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Portal presence alone does not prove an intake is open. Peo Pele Youth Fund page displayed 23 October 2026 as closing date; do not treat as open without an official extension/new call. |
| NAT-DSBD-001 | DSBD programme index | government_department | https://www.dsbd.gov.za/programmes/ | National | Programme announcements and implementing channels | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Programme index is discovery only. Each programme needs its own record and current call evidence. |
| NAT-DTIC-001 | the dtic incentives index | government_department | https://www.thedtic.gov.za/Incentives/ | National | Incentive catalogue and programme changes | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Index is not definitive scheme guidance. Verify current programme guidelines and application status separately. |
| NAT-DTIC-002 | the dtic Online Incentive Solution | application_portal | https://oisportal.thedtic.gov.za/ | National | Application route for schemes that direct applicants here | active | Manual; weekly when linked to a live call | 2026-12-14 | 2026-12-21 | Application endpoint, not an opportunity feed. |
| NAT-NYDA-001 | NYDA Grant Programme | public_entity | https://www.nyda.gov.za/Products-Services/NYDA-Grant-Programme.html | National | Grant programme criteria, application procedure, dated calls | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Programme page verified; a current dated open call was not established. Recheck current thresholds and application route before publication. |
| NAT-IDC-001 | IDC KIPP | development_finance | https://www.idc.co.za/kipp/ | National | Specific innovation-commercialisation call status and criteria | active | Manual; weekly, daily within 7 days of a confirmed deadline | 2026-12-14 | 2026-12-21 | Page stated window open at validation time; same-day recheck required before any public open label. Do not invent a closing date. |
| NAT-NEF-001 | National Empowerment Fund institutional/programme route | development_finance | https://www.nefcorp.co.za/ | National | Current products, official programme pages and application route | watch | Manual; monthly, with follow-up when official product route is found | 2026-12-14 | 2027-01-14 | Institution confirmed; current programme endpoints and application route not validated sufficiently for a specific listing. |
| NAT-JF-001 | Jobs Fund | government_programme | https://www.jobsfund.org.za/ | National | Future funding rounds and intermediary/implementer calls | active | Manual; weekly during announced call periods, otherwise monthly | 2026-12-14 | 2027-01-14 | 13th Funding Round closed 30 June 2026. Historical round must remain closed; future rounds require a new notice. |
| NAT-TIA-001 | TIA open-calls index | public_entity | https://www.tia.org.za/category/open-calls/ | National | Dated calls, EOIs, fund-manager appointments and procurement-like notices | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Strong dated discovery source. Classify each notice by eligible applicant; not every call is direct SME funding. |
| NAT-TIA-002 | TIA funding instruments and application guidance | public_entity | https://www.tia.org.za/funding-instruments/ | National | Instrument availability, criteria and funding portal instructions | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Programme families verified; do not infer every instrument is continuously open. Funding portal: https://funding.tia.org.za/gateway |
| NAT-LB-001 | Land Bank agricultural finance products | development_finance | https://www.landbank.co.za/Products-and-Services/Pages/Products-and-Services.aspx | National | Agricultural lending products, eligibility and enquiry route | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Finance provider, not a general grant call. Product criteria and availability require direct confirmation. |
| NAT-LB-002 | Land Bank Blended Finance Scheme status | development_finance | https://landbank.co.za/Investor-Portal/Shared%20Documents/Lender%20Communication%20Update%20_%20Blended%20Finance%20Scheme.pdf | National | Suspension/resumption of grant-supported BFS applications | active | Manual; weekly until status changes, then monthly | 2026-12-14 | 2026-12-21 | New grant-supported applications were reported suspended for remainder of FY2026/27 or until additional grant funds become available. This does not suspend broader Land Bank lending. |
| NAT-DSTI-001 | DSTI R&D Tax Incentive | incentive_authority | https://www.dsti.gov.za/rdtax | National | Statutory guidance, application system and policy changes | active | Manual; quarterly, plus change-triggered review | 2026-12-14 | 2027-03-14 | Tax incentive, not grant or loan. Legal eligibility requires current statutory and SARS cross-check. |
| NAT-ETENDERS-001 | National Treasury eTender Publication Portal | procurement_portal | https://www.etenders.gov.za/ | National | Public tenders, notices, documents, addenda and awards | active | Manual; daily on business days for selected tracked tenders | 2026-12-14 | 2026-12-15 | Procurement stream only. Individual tender notice/documents control deadlines and submission requirements. |
| GP-GEP-001 | Gauteng Enterprise Propeller | provincial_agency | https://www.gep.co.za/ | Gauteng | Enterprise finance, support and current product availability | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Official finance products and online route identified. Verify each product's current terms and application status. |
| FS-FDC-001 | Free State Development Corporation | provincial_agency | https://www.fdc.co.za/ | Free State | Enterprise finance and business support | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Agency and enterprise-support/finance route validated; individual products still require current terms. |
| LP-LEDA-001 | Limpopo Economic Development Agency | provincial_agency | https://www.lieda.co.za/ | Limpopo | Enterprise finance, asset finance and business support | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Agency and programme families identified. Validate product-specific terms and live application route before publication. |
| MP-MEGA-001 | Mpumalanga Economic Growth Agency | provincial_agency | https://www.mega.gov.za/ | Mpumalanga | SMME/co-operative finance and business development | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Loan/support products identified. Absa partnership is not a grant call. |
| NW-NWDC-001 | North West Development Corporation | provincial_agency | https://www.nwdc.co.za/ | North West | Enterprise finance, investment and support notices | watch | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Agency confirmed; detailed bridging-finance evidence was in an older 2022/23 brochure and needs current revalidation. |
| EC-ECDC-001 | Eastern Cape Development Corporation | provincial_agency | https://www.ecdc.co.za/ | Eastern Cape | Enterprise finance and development support | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Agency and finance/support routes identified; current product-level eligibility and availability still require review. |
| EC-ECRDA-001 | Eastern Cape Rural Development Agency | provincial_agency | https://www.ecrda.co.za/ | Eastern Cape | Rural enterprise and agricultural development finance | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Rural/agricultural finance source. Verify individual facility and applicant criteria. |
| KZN-ITHALA-001 | Ithala Development Finance Corporation | provincial_agency | https://ithala.co.za/business-finance/ | KwaZulu-Natal | Business finance and enterprise support | watch | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Current legal/operational status and official programme administrator require careful confirmation before a public funding listing. |
| KZN-KZNGF-001 | KwaZulu-Natal Growth Fund Agency | development_finance | https://www.kzngrowthfund.co.za/ | KwaZulu-Natal | Sector/project finance debt and equity opportunities | watch | Manual; monthly | 2026-12-14 | 2027-01-14 | Sector-focused project finance, not general SME grant. Confirm current official administrator and direct application route. |
| NC-NCEDA-001 | Northern Cape Economic Development Agency lead | provincial_agency | https://www.northern-cape.gov.za/ | Northern Cape | Current provincial enterprise agency mandate and application route | watch | Manual; monthly | 2026-12-14 | 2027-01-14 | Legal mandate identified, but current operational identity/application route not confirmed. Do not publish as an active funder yet. |
| WC-WESGRO-001 | Wesgro | provincial_agency | https://www.wesgro.co.za/ | Western Cape | Investment, export and business referral opportunities | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Investment/referral role, not automatically a grant provider. Follow through to the actual funder or programme administrator. |
| WC-DEDAT-001 | Western Cape DEDAT funding opportunities | government_department | https://www.westerncape.gov.za/edat/funding-opportunities | Western Cape | Provincial funding/opportunity index | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Mixed applicant types and programme administrators. Each entry requires its own eligibility and source verification. |
| GP-COJ-TEND-001 | City of Johannesburg tenders and quotations | municipality | https://www.joburg.org.za/joburg-for-business/tenders-and-quotations/ | Johannesburg, Gauteng | Tender notices, quotations, city-entity procurement and addenda | active | Manual; daily on business days for tracked live tenders | 2026-12-14 | 2026-12-15 | Procurement, not funding. Do not rely on the supplier form displayed on the page without checking current onboarding requirements. |
| GP-COJ-SUP-001 | City of Johannesburg Opportunity Centres | municipality | https://www.joburg.org.za/joburg-for-business/opportunity-centers/ | Johannesburg, Gauteng | Business information, training, finance/market referrals and procurement support | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Business-support/referral service, not a guaranteed grant. Verify current centre service availability before referral. |
| GP-COJ-VEND-001 | City of Johannesburg e-Vendor portal | application_portal | https://coj-vendorsystem.org.za/ | Johannesburg, Gauteng | Vendor onboarding and supplier profile requirements | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Portal indicates CSD vendor number required to create profile. Supplier registration is not a contract award. |
| GP-TSH-VEND-001 | City of Tshwane vendor registration | municipality | https://www.tshwane.gov.za/?page_id=934 | Tshwane, Gauteng | Vendor onboarding and supplier opportunity access | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Supplier registration, not funding. Check current portal and any SAP Ariba transition notice before tender-specific instructions. |
| GP-TSH-TENDER-001 | City of Tshwane SAP Ariba transition notice | procurement_portal | https://www.etenders.gov.za/home/Download/?blobName=aab589bb-2ae7-4f3a-bc5a-cada5f02a287.pdf&downloadedFileName=Notice+6+of+2026.27+%28003%29.pdf | Tshwane, Gauteng | Tender submission process and transition notices | watch | Manual; before each tender instruction and every 14 days during transition | 2026-12-14 | 2026-12-28 | Notice 6 of 2026/27 described electronic plus supplementary hard-copy submission during transition. Recheck for a newer notice and tender-specific requirements. |
| GP-EKU-TEND-001 | City of Ekurhuleni open tenders | municipality | https://www.ekurhuleni.gov.za/for-my-business/tenders/open-tenders/ | Ekurhuleni, Gauteng | Live tender list, deadlines, documents and addenda | active | Manual; daily on business days for tracked live tenders | 2026-12-14 | 2026-12-15 | Procurement only. Individual tender documents control; general page includes potentially stale explanatory notes. |
| GP-EKU-REG-001 | City of Ekurhuleni tender opening register | municipality | https://www.ekurhuleni.gov.za/for-my-business/tenders/tender-opening-register/ | Ekurhuleni, Gauteng | Tender opening records and procurement audit context | active | Manual; weekly | 2026-12-14 | 2026-12-21 | Not an open-tender list or application route; use as secondary procurement context. |
| GP-EKU-SUP-001 | City of Ekurhuleni online SCM supplier portal | application_portal | https://supplier.ekurhuleni.gov.za/scm | Ekurhuleni, Gauteng | Supplier registration and profile maintenance | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Supplier registration, not funding or a procurement award. Verify current portal instructions before referral. |
| GP-GP-SMME-001 | Gauteng SMME Digital Portal | application_portal | https://smmeonline.gauteng.gov.za/ | Gauteng | SMME/supplier registration, potential procurement, funding solutions and support | active | Manual; every 14 days | 2026-12-14 | 2026-12-28 | Multi-service gateway. Separate downstream funding, procurement and support records; registration is not approval or award. |
| NAT-DTIC-SEZ-001 | the dtic SEZ policy and directory | government_department | https://www.thedtic.gov.za/sectors-and-services-2/industrial-development/special-economic-zones/ | National | Zone designation/status, policy, incentive framework and infrastructure process | active | Manual; quarterly, plus legal/policy change triggers | 2026-12-14 | 2027-03-14 | Core policy source. SEZ incentives are conditional statutory measures, not general grants. |
| GP-TASEZ-001 | Tshwane Automotive SEZ | sez_operator | https://tasez.co.za/ | Tshwane, Gauteng | Supplier, procurement, tenant, investor and enterprise-development notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Regional ecosystem source. Publish only a specific evidenced opportunity, not the zone's existence. |
| GP-GIDZ-001 | OR Tambo SEZ / Gauteng Industrial Development Zone | sez_operator | https://gidz.co.za/ | Ekurhuleni, Gauteng | Investor, tenant, supplier and zone-specific incentive routes | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Investment facilitation and conditional zone incentives; confirm designated site and statutory criteria. |
| EC-COEGA-001 | Coega SEZ | sez_operator | https://www.coega.co.za/ | Eastern Cape | Investor, tenant, procurement and supplier notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Investment and supplier ecosystem, not a universal SME grant provider. |
| KZN-DTP-001 | Dube TradePort SEZ | sez_operator | https://www.dubetradeport.co.za/ | KwaZulu-Natal | Investor, tenant, procurement and supplier notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Investment/logistics platform; list specific dated opportunities only. |
| KZN-RBIDZ-001 | Richards Bay IDZ | sez_operator | https://www.rbidz.co.za/ | KwaZulu-Natal | Investor, tenant, supplier and procurement notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Manufacturing and port-linked investment ecosystem, not a general grant source. |
| EC-ELIDZ-001 | East London IDZ | sez_operator | https://www.elidz.co.za/ | Eastern Cape | Investor, tenant, supplier and procurement notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Industrial platform; specific calls and operator routes require separate verification. |
| WC-SBIDZ-001 | Saldanha Bay IDZ / Freeport Saldanha | sez_operator | https://www.sbidz.co.za/ | Western Cape | Investor, tenant, supplier and procurement notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Sector-specific investment and supplier ecosystem. |
| WC-ATLANTIS-001 | Atlantis SEZ | sez_operator | https://atlantissez.com/ | Atlantis, Western Cape | Green-manufacturing investor, tenant and supplier notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Investment and supplier ecosystem, not a general grant source. |
| FS-MAPSEZ-001 | Maluti-A-Phofung SEZ | sez_operator | https://www.mapsez.co.za/ | Free State | Investor, tenant, site and procurement notices | active | Manual; monthly | 2026-12-14 | 2027-01-14 | Investment/tenant source; not a general grant feed. |
| LP-MMSEZ-001 | Musina-Makhado SEZ | sez_operator | http://mmsez.co.za/ | Limpopo | Current secure domain, operator identity and status | watch | Manual; quarterly, no public referral until resolved | 2026-12-14 | 2027-03-14 | dtic directory URL was HTTP; secure canonical domain/operator route unresolved. Hold from public linking. |
| MP-NKOMAZI-001 | Nkomazi SEZ | sez_operator | https://www.nkomazisez.co.za/ | Mpumalanga | Current designation, operator status and investor route | watch | Manual; quarterly | 2026-12-14 | 2027-03-14 | Zone appears in dtic directory, but current operator programme/application route not independently validated. |
| LIM-FTSEZ-001 | Fetakgomo-Tubatse SEZ | government_department | https://www.thedtic.gov.za/fetakgomo-sez-officially-designated/ | Limpopo | Implementation, operator, investor and supplier-route announcements | watch | Manual; monthly | 2026-12-14 | 2027-01-14 | Designation announced May 2026; designation is not an open funding or supplier call. Confirm current implementing entity and route. |

## 3. Immediate queue order

1. **Weekly national call checks:** SEDFA/OneSEDFA, DSBD programme index, the dtic incentives, NYDA, IDC KIPP, TIA open calls.
2. **Procurement checks:** eTenders and selected live Gauteng municipal tenders on business days. Track only identified tender notices and their addenda.
3. **Provincial agency checks:** GEP, FDC, LEDA, MEGA, ECDC, ECRDA and Wesgro every 14 days.
4. **Watchlist resolution:** NEF current product route, NWDC current finance evidence, Ithala operational status, KZN Growth Fund administrator, Northern Cape agency identity, Musina-Makhado secure domain, Nkomazi operator status, Fetakgomo-Tubatse implementation route.
5. **Monthly/quarterly ecosystem checks:** Opportunity Centres, supplier portals and SEZ operators. Do not convert ecosystem presence into a funding listing without a specific opportunity.

## 4. First check run: outstanding actions

These are actions for the next monitoring cycle, not claims that the sources have changed:

| Source ID | Action required | Completion condition |
|---|---|---|
| NAT-IDC-001 | Recheck KIPP status and current eligibility document before any public open listing. | Dated official evidence and live application route captured. |
| NAT-TIA-001 | Inspect each current dated notice and classify direct applicant vs fund-manager/intermediary/partner. | Individual opportunity record with exact applicant class and deadline. |
| NAT-SEDFA-002 | Confirm whether any new call or official extension supersedes the expired Peo Pele date. | Official dated extension/new call, otherwise keep historical call closed. |
| NAT-LB-002 | Recheck BFS suspension notice for a later resumption/update. | Current official notice supports status. |
| GP-TSH-TENDER-001 | Check whether a newer SAP Ariba transition notice supersedes Notice 6 of 2026/27. | Latest official notice and tender-specific submission instructions recorded. |
| NW-NWDC-001 | Locate a current official finance product page or written confirmation. | Current product terms and application route evidenced. |
| KZN-ITHALA-001 | Confirm current legal/operational status and current programme administrator. | Official current institutional status and application route evidenced. |
| NC-NCEDA-001 | Confirm current agency identity and operating application route with provincial authority. | Current official agency/administrator and route evidenced. |
| LP-MMSEZ-001 | Resolve secure canonical domain and current operator route. | dtic/operator confirmation and valid HTTPS destination. |
| MP-NKOMAZI-001 | Confirm designation/operating status and current operator route. | Current official status and operator evidence. |
| LIM-FTSEZ-001 | Confirm implementing entity, development status and investor/supplier route. | Current official operator/authority evidence. |

## 5. Editorial controls

- This register is not a list of open funding calls.
- A source marked active may publish no current opportunity.
- A source marked watch must not be the sole evidence for a public opportunity.
- No automated feed, API, crawler, scraper, or portal integration is approved by this register.
- No reader application data or portal credentials are to be collected in this workflow.
- Every opportunity must have its own evidence, status, dates, applicant type, and official route.
- Any material status change requires a dated evidence record and human approval.
- Review cadence is a proposed service level. If a check is missed, mark it overdue; do not assume the source is unchanged.

## 6. Related documents

- [National coverage framework](national-coverage-framework.md)
- [National funder and programme source register](national-funder-source-register.md)
- [Priority 1 national source validation](priority-1-national-source-validation.md)
- [Funding opportunity source-monitoring specification](source-monitoring-specification.md)


## 7. Register audit: operational readiness and record-level gaps

This audit reconciles the current register with the source-authority and monitoring controls in the national source register. It is a documentation review only. The entries below have not been freshly checked against their live websites as part of this update.

### 7.1 What the current register establishes

The register provides a useful dated baseline: source identifiers, institution/source labels, source class, URL, geographic coverage, monitoring focus, registry status, proposed method/cadence, baseline check date, next review target and an editorial evidence note.

It also correctly distinguishes several important source functions, including discovery indexes, programme pages, application portals, procurement portals, compliance/incentive authorities, municipal support channels and SEZ operators. The queue and outstanding-action table provide a practical starting order for manual review.

### 7.2 Fields not yet sufficient for operational accountability

The current table does not record, for each source:

- the accountable monitoring owner and backup reviewer;
- the specific authority role of the source (policy/oversight, programme owner, implementer, application platform, discovery index or corroborating source);
- the exact endpoint actually checked when the listed URL is only an institutional root or broad index;
- the precise check timestamp and timezone, distinct from a date-only baseline;
- the source publication/version date, where available, separately from the access timestamp;
- the outcome of the latest check (successful, inaccessible, redirected, conflicting, login-gated, not checked, or other defined result);
- the evidence reference for the check and the material claims it supports;
- the next review due timestamp and whether the due check was completed;
- the source's access/terms review outcome where the source may later be considered for automation.

The existing date 2026-12-14 must therefore be interpreted only as the recorded baseline date. It is not a timestamped audit trail and does not prove that every endpoint in a row was successfully checked on that date. Do not backfill exact times, owners, evidence references or source roles from assumptions.

### 7.3 Status and cadence reconciliation

- Preserve active, watch and other existing registry labels as the recorded baseline values; do not silently promote or demote sources during this documentation audit.
- For the next operational cycle, treat all baseline check dates as historical until a reviewer performs and records a new check. A calculated next-review target is a due-date target, not proof of a completed review.
- A source with a future-looking target date is not necessarily current. Recalculate due dates from the actual successful check timestamp after each review.
- A source marked active still requires endpoint-specific confirmation before it can support an opportunity claim. This is especially important where the row points to an institutional homepage, broad programme index, portal gateway or intermediary.
- Keep watchlist items excluded from sole reliance until their named validation condition is satisfied. Do not resolve them merely by finding a functioning homepage.
- Keep procurement, vendor onboarding, tax incentives, general business support, SEZ ecosystem channels and funding sources distinguishable in reporting and public presentation.

### 7.4 Required monitoring event for each review

Every new source check must create a dated observation containing, at minimum:

1. Source ID and canonical source identity.
2. Reviewer/owner role and, where applicable, second reviewer.
3. Exact endpoint checked and final URL after redirects.
4. Access timestamp with timezone and check outcome.
5. Source title and publication/version date, if present.
6. Evidence reference or retained document/page excerpt.
7. Authority role and whether the endpoint is primary, implementing, portal, discovery or corroborating evidence.
8. Claims supported, contradicted or not established.
9. Material change detected, or an explicit statement that no material change was observed at that endpoint.
10. Next review due date, rationale for cadence and any unresolved action.

“No change observed” is valid only for the exact endpoint and claims actually reviewed. It must not be generalized to every programme operated by the institution.

### 7.5 Admission and escalation rules

- A new source remains candidate until its identity, official domain, mandate/function, source role and relevant route have been established.
- A source with an unresolved identity, administrator, domain, redirect or legitimacy concern remains watch or suspended according to the applicable control; it cannot support an actionable public route.
- A broad discovery index may identify leads but does not become the authoritative source for a downstream programme's status, eligibility, terms or deadline.
- An application portal is a route endpoint, not proof of programme ownership or an open intake. Link it to the responsible programme owner and the current call evidence.
- Where the source is an intermediary, record the actual funder and obtain primary evidence for the opportunity's terms and application route.
- Escalate conflicting official evidence, suspected impersonation, material legal/mandate changes, and deadline or application-route changes for independent review.

### 7.6 Current readiness decision

**Readiness: baseline populated; operational ownership and event-level evidence not yet demonstrated.**

The current register is suitable as a controlled discovery queue and historical baseline. It is not yet evidence of a staffed, timestamped monitoring operation. Before operational use, the record-level gaps in section 7.2 must be completed, the watchlist conditions resolved, and the monitoring event requirements in section 7.4 adopted.

No monitoring owner or backup has been assigned by this documentation change. No live source status, programme status, deadline or application route has been revalidated. No automation, outreach, integration, database change or public publication is authorised by this section.


## 8. Reconciliation against the five validation tranches

This is a record-alignment audit of the validation document against the monitoring queue. It does not repeat or refresh the underlying website checks. Corrections below align the register with the exact official endpoints documented in the validation evidence; they do not establish current programme availability.

### 8.1 Confirmed record corrections

| Source ID | Reconciliation finding | Register action |
|---|---|---|
| KZN-KZNGF-001 | The validation tranche identifies the KZN Growth Fund Agency's own official domain as `https://www.kzngrowthfund.co.za/`, while the register pointed to the general KwaZulu-Natal government domain. | Corrected the source URL and clarified the institution label. The watch status remains unchanged because current administrator/route confirmation is still outstanding. |
| LP-LEDA-001 | The validation tranche records LEDA's official programme endpoints under `https://www.lieda.co.za/`, while the register used `https://www.leda.co.za/`. | Corrected the source URL to the domain used by the validated programme evidence. Active remains a source-monitoring status only; product terms and live application status still require confirmation. |
| KZN-ITHALA-001 | The validation tranche identifies the specific Business Finance endpoint at `https://ithala.co.za/business-finance/`; the register previously retained only a www root URL. | Updated the register to the programme endpoint actually described in the validation record. Watch remains unchanged because the register's separate legal/operational-status question has not been resolved by the product-page evidence alone. |

### 8.2 Cross-checks with no record change

- **Jobs Fund:** source ID `NAT-JF-001` is present. Its register note correctly records the 13th Funding Round as closed and future rounds as requiring a new notice.
- **NEF:** source ID `NAT-NEF-001` is present and remains watch; the validation evidence does not establish current product endpoints or a current direct application route.
- **TIA:** source IDs `NAT-TIA-001` and `NAT-TIA-002` are present. Keep open-calls discovery separate from the funding-instruments/application-guidance endpoint; classify each notice by applicant type.
- **Land Bank:** source IDs `NAT-LB-001` and `NAT-LB-002` are present. Keep ordinary agricultural lending distinct from the grant-supported Blended Finance Scheme suspension.
- **SEDFA / OneSEDFA:** source IDs `NAT-SEDFA-001` and `NAT-SEDFA-002` are present. The expired Peo Pele date remains a historical call-status issue; do not infer an extension.
- **IDC KIPP:** source ID `NAT-IDC-001` is present. Its recorded open-window observation is historical and still requires a same-day official recheck before any public open label.
- **NWDC and NCEDA:** source IDs `NW-NWDC-001` and `NC-NCEDA-001` are present with watch status and unresolved conditions consistent with the validation tranche.

### 8.3 Reconciliation limitations and remaining actions

- The validation file is a single document containing five tranches, not five separately versioned tranche files. This audit therefore reconciles the source records in that document against the current monitoring queue.
- The five tranches do not establish that every national, provincial, municipal, corporate, philanthropic or SEZ source has complete record-level monitoring evidence.
- No missing source ID was inferred from a mention alone. A source mention may describe an authority, intermediary, programme, portal or historical call rather than a separately monitored institution.
- The register still lacks assigned owners, backup reviewers, precise check timestamps, event-level evidence references and source-specific terms/access review outcomes, as documented in section 7.2.
- The URL/name corrections above are documentation alignment only. They do not constitute a fresh live check, source-status promotion, programme-status update or publication approval.

**Reconciliation outcome:** three source endpoint/identity mismatches corrected; the sampled national records and watchlist conditions otherwise remain consistent with the validation evidence. The monitoring register remains a discovery queue, not proof of an operationally staffed monitoring service.
