# FBO Canonical Record Refresh — 23 December 2026

**Base:** current `main` at `facac3eb039b6693097954f22d1e52fcfa35050f`  
**Scope:** Four existing canonical records only. This is a preparer source refresh, not independent review or editorial approval.

## Changes to `research/opportunities/records.json`

### OPP-2026-1214-1003 — DBSA RFP225/2026

- The live official DBSA procurement index lists RFP225/2026 under OPEN RFPs, with a compulsory Teams briefing on 15 January 2027 at 11:00 and closing on 28 January 2027 at 23:55.
- The official pack says bidders must request a submission link and then upload electronically; emailed bid responses are not accepted.
- The live procurement index exposes the tender volume but no public submission URL. The pack does not state on the relevant instruction page how the link is requested. The directory must not assume that emailing the Tender Manager is an acceptable route.
- **Record update:** issuer intake corrected to `INTAKE-OPEN`; publication state moved to `PUB-VERIFICATION-REQUIRED`; next review 24 December. The record remains internal-only pending confirmation of a publicly accessible, self-service submission route.

### OPP-2026-1214-1004 — Nkomazi NKO 61/2026

- The official tender pack MBD1 (PDF page 7) states 19 January 2027 at 12:00 PM.
- The same pack's Standard Conditions clause 4.1 (PDF page 32) states bids close at 12:00 AM on the closing date.
- The separate Municipal-Manager-signed advert dated 4 December 2026 states submission before 12h00 on 19 January 2027.
- The advert and MBD1 agree on noon, but the operative full pack contains a direct contradiction. A private clarification email is not acceptable under the publication standard; only a public issuer addendum/corrigendum can resolve it for the directory.
- **Record update:** `intake_status` changed to `INTAKE-UNKNOWN`; `closing_time` unset; next review 24 December. The record remains `PUB-VERIFICATION-REQUIRED` and internal-only.

### OPP-2026-1214-1005 — Mpumalanga PWRT/2046/26/MP

- The official Mpumalanga Provincial Treasury December 2026 Bid Bulletin Volume 366 was rechecked.
- Page 11 lists PWRT/2046/26/MP under current bid invitations and confirms the R150 document fee, compulsory briefing at the Carolina Cost Centre on 12 January 2027 at 10:00, and closing on 25 January 2027 at 12h00.
- The bulletin's general bid-submission instructions specify sealed physical envelopes delivered to the listed regional supply-chain offices. No cancellation for this reference appears in the bulletin's withdrawn/cancelled section.
- **Record update:** issuer intake corrected to `INTAKE-OPEN`; next review 30 December. Publication remains pending second review; the record is not published.

### OPP-2026-1215-1006 — Mogale City CORP (CC) 03/2027

- The official eTender pack was rechecked for the 2% Corporate Social Responsibility requirement.
- Part B clause 30 (PDF page 9) states successful providers not based in Mogale City are charged a 2% contribution inclusive of 15% VAT.
- The separate MCLM CSR declaration (PDF page 12) states the contribution is 2% of contract value and is deducted from payments.
- **Record update:** `amount_conditions` now records this post-award cost; a `post_award` mandatory gate was added and linked to new source evidence. No contract value was invented. Publication remains pending second review.

## Records intentionally unchanged

- TIA Mechanical Expander EOI and CETA Special DG EOI remain `PUB-REJECTED` under the public-access/no-email source filter. Their issuer-reported intake statuses are retained for audit; they are not active shortlist entries.
- No changes were made to the public feed `data/funding-opportunities.json`.
- No record was promoted to `PUB-PUBLISHED` or `publicly_publishable: true`.

## Governing controls

- Material conflicts must be resolved only by an official clarification publicly posted for all applicants. Do not rely on private email replies.
- Do not email an issuer to unlock a pack, application route or submission access.
- `PUB-SECOND-REVIEW` is not publication approval. The publication standard requires independent second review and editorial approval, with `VER-SECOND-REVIEWED`, `PUB-PUBLISHED` and `publicly_publishable: true` set together.
- This report and the associated source changes are preparer work only. No independent reviewer has signed off this batch.

## Next actions

1. Recheck whether DBSA has published a self-service tender-submission route; otherwise exclude the record from the shortlist under the no-email rule.
2. Recheck Nkomazi for a public addendum/corrigendum before the next review date; keep the closing time unset until resolved.
3. Complete a genuinely independent second review of DBSA, Mpumalanga and Mogale City records.
4. Obtain separate editorial approval before any publication promotion.
5. Keep the public feed unchanged until all gates pass.
