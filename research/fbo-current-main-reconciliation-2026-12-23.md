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
