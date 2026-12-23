# FBO Current-Main Reconciliation — 23 December 2026

**Base:** `main` at `facac3eb039b6693097954f22d1e52fcfa35050f`  
**Purpose:** Preserve the useful internal FBO research while preventing stale branch data from overwriting current editorial policy and canonical records.

## 1. Branch decision

PR #54 (`chore/fbo-verification-refresh-2026-12-21`) is not safe to merge as-is.

- Compared with current `main`, it is 10 commits ahead and 15 behind.
- Its diff changes the canonical six-record `research/opportunities/records.json` as well as adding research notes.
- The canonical registry on current `main` contains a later editorial/source-selection rule that is not reflected in PR #54's registry changes.
- The 23 December preparer refresh remains useful as source research, but its proposed dispositions must not override current-main policy without a fresh record-level review.

No canonical registry changes from PR #54 have been carried forward in this branch. PR #54 remains a draft and must not be merged in its current form.

## 2. Current-main canonical six-record state

The following values were read directly from `research/opportunities/records.json` on current `main`. They are preserved unchanged in this reconciliation.

| Record | Intake status on main | Publication status on main | Verification level | Reconciliation note |
|---|---|---|---|---|
| TIA Mechanical Expander EOI | `INTAKE-OPEN` | `PUB-REJECTED` | `VER-FULL-PACK-CHECKED` | Issuer-reported intake remains open, but email-only submission is excluded from the active shortlist under the public-access/no-email filter. |
| CETA Special DG EOI | `INTAKE-OPEN` | `PUB-REJECTED` | `VER-PRIMARY-SOURCE-CHECKED` | Email-only application route is excluded from the active shortlist. The EOI/criteria date conflict remains documented source evidence, not a reason to rely on a private email reply. |
| DBSA RFP225/2026 | `INTAKE-UPCOMING` | `PUB-SECOND-REVIEW` | `VER-FULL-PACK-CHECKED` | PR #54's later evidence says the official index lists the tender as open. Recheck the current public DBSA index and exact pack before changing the canonical intake status. |
| Nkomazi NKO 61/2026 | `INTAKE-UPCOMING` | `PUB-VERIFICATION-REQUIRED` | `VER-FULL-PACK-CHECKED` | Closing-time contradiction remains material. Keep internal-only; do not state a definitive closing time without a public issuer addendum/corrigendum. |
| Mpumalanga PWRT/2046/26/MP | `INTAKE-UPCOMING` | `PUB-SECOND-REVIEW` | `VER-FULL-PACK-CHECKED` | PR #54's later bulletin check says the invitation is open. Recheck the current public bulletin/issuer listing before updating the canonical intake status. |
| Mogale City CORP (CC) 03/2027 | `INTAKE-OPEN` | `PUB-SECOND-REVIEW` | `VER-FULL-PACK-CHECKED` | Current main record still needs the full material-condition update, including the non-local 2% CSR contribution, before any publication decision. |

**Status interpretation:** `PUB-SECOND-REVIEW` is not publication approval. The publication standard requires the independent reviewer and editor to complete the second-review process, then set `verification_level: VER-SECOND-REVIEWED`, `publication_status: PUB-PUBLISHED`, and `publicly_publishable: true` together. None of the six records is currently publicly publishable.

## 3. Governing source-selection rule

Current `research/opportunity-publication-standard.md` section 2.1 requires publicly accessible issuer information and a self-service application/procurement route. It excludes candidates where email is the only way to request material information, obtain access, initiate an application or submit.

The standard also says:
- Do not email an issuer to complete routine research or unlock an opportunity.
- Resolve material source conflicts only through an official clarification publicly posted for all applicants.
- Do not rely on a private email response to resolve a conflict.
- If public evidence remains incomplete or contradictory, keep the record internal-only / `INTAKE-UNKNOWN` or exclude it.

Accordingly, the CETA and Nkomazi outreach emails reported as sent on 21 December are retained as historical user-reported correspondence only. They must not be treated as authoritative verification. Issue #56 should track a public addendum/corrigendum or public issuer clarification, not a private reply.

## 4. Mogale City five-record intake carried forward

The five Mogale City candidates from PR #61 have been copied into a clean branch based on current `main`:

- `research/opportunities/mogale-city-intake-2026-12-21.json`
- The current-main `.github/workflows/funding-directory-data-validation.yml` has been updated to run the dedicated validator against that file.

The workflow update preserves all current-main path filters, including the publication-standard and source-register documents, and adds the Mogale intake validation step. The stale PR #61 workflow file was not copied wholesale.

The five candidates remain a separate internal intake dataset. They are not merged into the canonical six-record registry and are not included in the public feed.

Outstanding candidate-level gates remain as recorded in issue #59 and the Mogale intake JSON:
- **eTender source check (23 December):** exact-reference eTender-hosted PDFs have now been located and fetched for all five candidates: MM (IA) 02/2027 (87-page pack), CDS (PS) 03/2027 V1 (58-page pack), F (R) 04/2027 (67-page pack), IDS (R&T) 04/2027 (54-page pack), and IEM (IWM) 02/2027 V2 (80-page pack). The IDS and IEM direct eTender download URLs and retrieval evidence are recorded in the intake JSON. This confirms the eTender-hosted pack documents, but not the complete live portal attachment lists or whether separate addenda/corrigenda are attached. Those live attachment-list checks remain outstanding for all five before any bid/publication decision. Do not interpret no addendum surfaced in indexed searches as proof that none exists.
- F (R) 04/2027 outlet-count and Annexure A reconciliation, plus settlement timing and clause 13.2 wording;
- CDS (PS) 03/2027 paint-test sequencing and delivery-time clarification;
- IEM (IWM) 02/2027 interpretation of the 100% local-content threshold across separately priced spare components;
- independent second-person review and separate editorial approval for all five.

All five candidate records now carry 23 December source evidence items for the current issuer archive/notice and the exact eTender or official issuer-hosted pack located. Their `verified_at` values remain the earlier full-pack review timestamps; the 23 December work is recorded as a source/portal check, not a new independent full review. Next review is set to 24 December 2026.

The source checks and detailed structured records are preparer work, not independent review.

## 5. Publication and release safeguards

- `data/funding-opportunities.json` remains unchanged and empty.
- All six canonical records remain `publicly_publishable: false`.
- All five Mogale intake candidates remain `publicly_publishable: false`.
- No record is promoted to `PUB-PUBLISHED`.
- No public deployment or production content change is authorised by this research branch.
- Automated validation can establish structural consistency; it cannot substitute for independent review, issuer addenda checks or editorial approval.

## 6. Next actions

1. Run the full Funding Directory Data Validation workflow on this clean current-main branch.
2. Review the five-record dataset and workflow diff; correct any validator or integration issue before merge.
3. Recheck public issuer sources for DBSA, Nkomazi and Mpumalanga before changing the six-record canonical statuses.
4. Amend issue #56 so its resolution criteria follow the public-access/no-email source rule.
5. Keep PR #54 and the original PR #61 draft branches unmerged; supersede them only after the clean replacement PR is verified.
6. Obtain a genuinely independent reviewer before any publication promotion. Editorial approval remains a separate gate.


## 7. Additional eTender pack retrieval — 23 December 2026

The exact-reference eTender download URLs for IDS (R&T) 04/2027 and IEM (IWM) 02/2027 V2 were located and the PDF contents fetched. IDS is the 54-page tender document; IEM is the 80-page V2 tender document. Their direct portal download URLs and retrieval evidence have been added to the corresponding internal intake records. This closes the earlier gap concerning discovery of the eTender-hosted pack PDFs. It does **not** close the separate live portal attachment-list/addendum check: the full current attachment lists for all five references still require direct portal inspection. No record has been promoted, and no publication or merge approval is implied.

## 8. MM (IA) 02/2027 issuer attachment mismatch — 23 December 2026

A fresh retrieval of the five individual Mogale City issuer notice pages identified a material source-integrity discrepancy for MM (IA) 02/2027:

- The current official notice at https://mogalecity.gov.za/mm-ia-02-2027/ identifies **MM (IA) 02/2027** and states a closing date of **15 February 2027 at 11:00**.
- The tender-document hyperlink exposed on that notice resolves to a Mogale City PDF stored under a directory named **MM (IA) 01 - 2027 Readvert** and titled as the MM (IA) 01/2027 tender document.
- A separate exact-reference **MM (IA) 02/2027** 87-page PDF is available on National Treasury eTenders at https://www.etenders.gov.za/home/Download?blobName=8b312c74-c3b3-49db-b9c3-15ec974fb1e8.pdf&downloadedFileName=TENDER+DOCUMENT+INTERNAL+AUDIT++FORENSIC+SERVICES+.pdf.

The two documents must not be treated as interchangeable. The issuer notice's linked file is recorded as a mismatched attachment, not as the 02/2027 tender pack. The exact-reference eTender PDF remains separately recorded as the portal-hosted pack. The discrepancy is unresolved and requires authoritative public-source reconciliation; the live eTender attachment list must also be inspected for addenda/corrigenda. MM (IA) 02/2027 remains internal-only and `PUB-VERIFICATION-REQUIRED` / `publicly_publishable:false`.

The other four issuer notice pages currently expose the following tender-pack links matching their tender references: CDS (PS) 03/2027 V1, F (R) 04/2027 plus Annexures A and B, IDS (R&T) 04/2027 V1, and IEM (IWM) 02/2027 V2. The pages state closing dates of 11 February 2027, 8 February 2027, 12 February 2027 and 10 February 2027 respectively, each at 11:00. This page retrieval is not proof that the live eTender attachment lists contain no separate addenda, and does not close the remaining candidate-specific technical clarifications.

The MM attachment mismatch, issuer notice recheck and direct eTender source are now recorded in the internal intake JSON. No publication status was promoted. No public feed, merge or deployment change was made.

## 9. Targeted pack-clause rechecks and source-link correction — 23 December 2026

### F (R) 04/2027 — payment versus incidental-services clauses

The exact-reference 67-page National Treasury eTender PDF was re-fetched. GCC clause 13.2 is about pricing incidental services: where not included in the contract price, those prices must be agreed in advance and cannot exceed the supplier's prevailing rates for similar services. It is not a payment-settlement clause.

The same GCC contains clause 16.1 (method and conditions of payment to be specified) and clause 16.3 (payment promptly, and no later than 30 days after invoice/claim). This provides a general outer payment period in the incorporated GCC, but the method/conditions and their interaction with the F (R) service's specific revenue/remittance model still require full contractual reading. The record's settlement/contractual gate is therefore not closed. No claim is made that the municipality will pay within a particular operational settlement cycle.

A source-link integrity correction was made in the F (R) record: an IDS (R&T) 04/2027 eTender PDF had been mistakenly included in F's official_links. That unrelated URL has been removed; the exact-reference F (R) 04/2027 eTender PDF remains.

### IEM (IWM) 02/2027 — local-content scope narrowed, not resolved

The exact-reference eTender V2 pack was re-fetched. MBD 6.2 expressly identifies the designated product as **Plastic Wheelie bins** and stipulates a **100%** minimum local production/content threshold. The declaration describes local content as a percentage of bid price excluding VAT, calculated under SATS 1286:2011.

The same pack includes generic GCC spare-parts provisions, but the reviewed evidence does not establish whether separately priced spare lids, wheels or axles are treated as part of the designated product for the threshold. The clarification gate remains open. Do not extend the 100% threshold to every component as a settled interpretation, and do not say the spare-component question is resolved.

These targeted checks are source/clauses rechecks only; they do not replace complete live portal attachment-list inspection, a full independent pack review, second-person review or editorial approval. All five Mogale candidates remain internal-only.

## 10. IDS (R&T) and CDS (PS) operational-sequence rechecks — 23 December 2026

### IDS (R&T) 04/2027

The exact-reference 54-page National Treasury eTender PDF was fetched and rechecked. It confirms:
- SS60 anionic stablemix emulsion drums must comply with SANS 4001:BT3.
- A quality certificate is required for each order.
- Delivery is required within seven working days after receipt of a works/official order.
- Minimum order quantity is 20 drums, with transport, delivery and off-loading included.
- The performance KPI requires replacement of inferior product within seven working days after notification.

The exact eTender PDF link and retrieval evidence are now attached to the IDS record. These terms are internally consistent as separate delivery and replacement obligations. Live attachment-list/addendum status remains unverified.

### CDS (PS) 03/2027

The exact-reference V1 pack was re-fetched. It states:
- Delivery of ordered road-marking products is due within five working days after receipt of an official order.
- The municipality reserves a two-week paint-quality testing period before the whole quantity can be delivered as per the order.
- Non-compliant paint must be collected and replaced at the supplier's cost within two weeks after notification.

The relationship between the five-working-day order delivery period and the two-week pre-delivery quality-testing period is not operationally sequenced in the retrieved wording. It remains an issuer-clarification gate: the record does not assume whether the test period precedes the official order, is included within the five days, or authorises staged/held delivery.

These targeted rechecks do not constitute a complete live portal attachment-list inspection, independent second-person review or editorial approval. Both candidates remain internal-only.
