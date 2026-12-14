# Funding Directory Sample Dataset — Validation Report

**Dataset:** `research/fixtures/funding-opportunities-sample-v0.1.json`  
**Snapshot:** 14 December 2026  
**Status:** Internal test fixture only; not approved for publication.

## 1. Coverage

The fixture contains 15 distinct records across seven opportunity types:

| Opportunity type | Records |
|---|---:|
| Public procurement RFP | 6 |
| Funding programme | 4 |
| Strategic partnership EOI | 1 |
| Skills-development call | 1 |
| Supplier registration | 1 |
| Fund-manager call | 1 |
| Funding call | 1 |
| **Total** | **15** |

Intake-state coverage:

| Intake state | Records |
|---|---:|
| Open | 2 |
| Upcoming | 3 |
| Unknown | 6 |
| Closed | 2 |
| Restricted | 2 |

The examples include national and provincial scope, a municipality-level procurement, specialist health technology, construction skills development, professional-services procurement, township/rural enterprise support, and a supplier database.

## 2. Structural validation

The JSON was parsed successfully. Automated structural checks found:

- 15 records.
- No missing required core fields.
- No duplicate record IDs.
- No duplicate slugs.
- Every record is explicitly marked `sample_fixture: true` and `publicly_publishable: false`.
- Every record has a verification timestamp and next-review date.
- Open records in this snapshot do not have a review date later than their stated closing date.

## 3. Deliberate publication blockers

Five records intentionally expose source-evidence gaps:

- CETA Special Discretionary Grant EOI.
- Nkomazi NKO 61/2026.
- Mpumalanga PWRT/2046/26/MP.
- NSEZ/2026/10.
- Jobs Fund 13th Funding Round archive fixture.

For these records, the research snapshot contains relevant source information, but the fixture does not yet contain a resolvable official source URL for every evidence item. They must fail a publication-readiness check until the primary source URL and operative document are attached.

Other records also remain non-publishable because this dataset is a test fixture, not a final second-reviewed batch. The TIA IESFoF call is restricted by a compulsory briefing gate that had already passed at the snapshot date. DBSA RFP213/2026 is similarly restricted to bidders on the compulsory briefing attendance register despite its extended closing date. SEDFA TREP remains instrument-unconfirmed because the official page's financial terms conflict. IDC KIPP, Peo Pele and GEP intake availability require a current route check.

## 4. Schema observations

The sample set confirms that the shared core can represent:

- Grant/loan/blended or uncertain programme mechanisms without forcing an unsupported instrument.
- Tender and EOI deadlines separately from compulsory briefing dates.
- Supplier registration without implying a contract award.
- National, provincial, local-municipality and delivery-site scope.
- Mandatory gates separately from preferences and scored criteria.
- Unknown intake, restricted intake, archive records and upcoming calls.
- Amount ceilings separately from actual available allocations.

### Changes recommended before implementation

1. Add a machine-enforced publication validator that rejects missing or non-HTTPS official evidence URLs, empty official-links arrays, unconfirmed mandatory gates, missing review dates and records not explicitly approved for publication.
2. Add explicit `briefing_required`, `briefing_datetime` and `attendance_prequalification` fields to the tender-specific schema, rather than relying only on generic condition objects.
3. Standardise applicant-type and sector enum codes against section 13 of the publication standard. The fixture currently uses readable provisional codes and requires a controlled-code mapping pass.
4. Make the distinction between `intake_status` and `publication_status` machine-validated; a record may be published as an archive entry while intake is closed, but must not appear in the default active results.
5. Before public use, refresh all dates and intake statuses against current issuer evidence. The snapshot is historical and must not be treated as current availability.

## 5. Decision

**Schema direction: provisionally workable.** The shared record structure handles materially different opportunity types without flattening their eligibility gates. It is not yet ready for production ingestion: the next technical step is to formalise controlled enums and implement the publication validator against this fixture.

No website, production data, Supabase schema, user information or application workflow was changed.
