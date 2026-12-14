# Funding & Business Opportunities: implementation preparation

Status: planning only. No database, Edge Function, public page, or production configuration has been changed.

## Repository baseline

- Repository: NtandoSway7929/Swayphics-Insights
- Production branch: main
- Development branch: feat/funding-business-opportunities
- Hosting: GitHub Pages from the repository root; custom domain remains insights.swayphics.co.za.
- Frontend: static HTML, CSS and vanilla JavaScript. The root index.html loads insights.css, analytics.js and experience.js.
- Existing community functionality is implemented separately in community.js and article-page markup.
- No package.json, supabase/config.toml, or tracked Supabase migration directory was found at the inspected paths.
- Supabase project migration history is managed remotely and currently ends with 20261210080705_insights_profile_relationships.

## Non-negotiable boundaries

1. Do not edit or replace the existing community scripts, auth flows, article markup, analytics consent behaviour, or existing RLS policies as part of the initial feature.
2. Do not add service-role credentials, secret keys, private supplier records, or private enquiry data to the frontend or GitHub.
3. Do not expose supplier private contacts or verification evidence.
4. Do not accept document uploads in the first release.
5. Do not apply any production database migration until a recoverable backup has been exported and restoration feasibility has been checked.
6. Do not create a Supabase development branch without checking its compute cost and receiving explicit approval.
7. Do not deploy the feature publicly until the acceptance tests and existing Insights regression tests pass.

## Proposed frontend structure

The current site is a root-hosted static site, so new routes should follow the existing folder-per-page convention where practical.

- funding-opportunities/index.html: public landing page and opportunity directory.
- funding-opportunities/funding-opportunities.css: feature-scoped styles; avoid broad changes to insights.css.
- funding-opportunities/funding-opportunities.js: search, filters and presentation logic.
- funding-opportunities/suppliers/index.html: approved supplier directory.
- funding-opportunities/business-enquiry/index.html: public enquiry form.
- funding-opportunities/become-a-partner/index.html: supplier application information and form.
- assets/funding-opportunities/: feature-specific, properly licensed imagery and icons.

The initial release should be usable without a business account. Public pages must consume only approved, public fields. All writes must go through dedicated server-side Edge Functions.

## Logical data domains and provisional physical design

The following sequence is a **logical implementation order**, not an approved list of physical tables or migration names. Entity names and groupings are conceptual labels derived from the logical model and data dictionary. They must be mapped to the actual backend after the separate backend repository, hosted schema and migration ledger have been inspected.

1. **Programme and opportunity foundation:** standing programme/facility records where applicable, plus distinct opportunity/intake records for each call or round. A programme may have no current intake; a new round must not overwrite a prior round.
2. **Opportunity relationships and attributes:** explicit organisation-role assignments; canonical classification assignments; structured geographic scopes; application routes; opportunity dates; financial terms; and eligibility criteria. Each material attribute must retain its own supporting evidence relationship.
3. **Evidence and workflow history:** stable source registry, dated evidence observations linked to the relevant source, programme/opportunity and claim; lifecycle events; verification decisions; editorial reviews; immutable publication versions; and change history. Keep lifecycle, verification and publication state independent.
4. **Supplier directory:** supplier organisation/profile, service categories, category assignments and verification evidence, kept in a separate bounded domain from funding programmes and opportunities. Public supplier profiles must not expose private application or verification records.
5. **Enquiry and consent:** business enquiries, purpose-specific consent records and permission-based referral/introduction records.
6. **Governance and hardening:** complaints, administrative audit events, indexes, constraints, grants, RLS policies, separate allowlisted public projections for opportunities and suppliers, and any approved helper functions.

Names such as `funding_sources`, `opportunity_categories`, `funding_opportunities`, `opportunity_change_log`, `supplier_profiles`, `supplier_categories`, `supplier_category_assignments`, `supplier_verification`, `business_enquiries`, `consent_records`, `referral_records`, `platform_complaints` and `admin_audit_log` are **illustrative candidate names only**. They are not confirmed existing objects, final table names or a commitment to create one table per label. Prefer reuse of a compatible existing object where justified; otherwise document the new physical object and its purpose. Do not create duplicate or parallel structures.

The logical opportunity state dimensions must map independently to `lifecycle_status`, `verification_state` and `publication_state` in the approved data contract. These are proposed field names, not evidence that matching database columns already exist.

Migration filenames must be generated with the Supabase CLI only after the authoritative migration location and valid local configuration are established. Do not invent timestamps or migration filenames.

For every exposed physical table or view, determine the required RLS, grants and public projection after inspecting existing defaults and policies. Opportunity and supplier public projections must be separate allowlisted read boundaries. Public read access must expose only approved public fields from each domain. Drafts, source/evidence records, internal verification and review history, enquiries, consent, referrals, complaints and audit records remain private. A published opportunity projection must not imply that its standing programme has a currently open intake; only the separately verified intake record may be presented as actionable. Administrative operations must use the existing administrator identity mechanism after its current definition and grants are revalidated.

## Server-side operations and provisional Edge Function names

Server-side handling is an architectural requirement for privileged writes and sensitive submissions. The exact runtime, deployment location, function boundaries and function names remain unconfirmed until the backend architecture and existing Edge Function conventions have been inspected.

The following are **illustrative capability labels and candidate function names only**, not approved deployment artefacts:

- `submit-business-enquiry` — receive and validate a business enquiry.
- `submit-supplier-application` — receive a supplier application.
- `supplier-introduction` — create a permission-based supplier introduction.
- `admin-opportunity-publish` — perform an authorised publication action.
- `admin-opportunity-update` — perform authorised opportunity changes.
- `admin-supplier-review` — record an authorised supplier review.
- `admin-enquiry-management` — manage enquiries under the approved access model.

Backend inspection may establish that an existing function can safely fulfil a capability, that several capabilities belong in one function, or that a different server-side mechanism is appropriate. Do not create these names as functions merely because they appear in this plan.

Any approved server-side operation must have a documented authentication/authorisation model, strict request schema, size limits, safe error responses, abuse controls and audit behaviour. Anonymous submission endpoints require durable server-side rate limiting and consent validation. No function may trust client-supplied administrator or supplier-verification flags.

## Test matrix

### Public / anonymous
- Can read only separately allowlisted public opportunity/intake projections and approved public supplier profiles.
- Cannot infer an open intake from a standing programme record or read programme/internal evidence fields not explicitly approved for public projection.
- Sees no actionable application route unless the specific intake passes the current lifecycle, verification, publication, evidence and prerequisite gates.
- Cannot read drafts, private contacts, supplier evidence, enquiries, consent, referrals, complaints or audit logs.
- Can submit a valid enquiry through the Edge Function.
- Invalid, oversized, malformed and spam submissions are rejected.
- Rate limits work across concurrent requests and function instances.
- Consent purpose, wording/version, timestamp and intended recipient are recorded.

### Authenticated non-admin
- Cannot access another user's private enquiry or application.
- Cannot publish or modify opportunities.
- Cannot change supplier verification status.
- Cannot read administrative records.

### Administrator
- Can create, edit, publish, close and archive opportunities.
- Can review supplier applications and record evidence-backed verification.
- Can manage enquiries and permission-based introductions.
- Administrative actions are audited.
- Role checks are enforced server-side and by database policies where applicable.

### Existing Insights regression
- Homepage, article directory and article detail pages load.
- Sign-in, sign-out and profile updates work.
- Reviews, comments, replies, likes and moderation remain functional.
- Cookie preferences and analytics consent remain functional.
- Existing public pages retain their current navigation and mobile behaviour.
- GitHub Pages deployment and custom domain remain intact.

## Release gates

1. Confirm plan, backup/export and restoration procedure.
2. Obtain explicit approval for read-only inspection of the separate backend repository, hosted schema, migration ledger, existing Edge Functions, roles, grants and RLS conventions.
3. Complete security review of relevant existing public SECURITY DEFINER functions and table grants.
4. Decide and document physical object reuse/new-object mapping and the authoritative migration location.
5. Establish local Supabase CLI configuration only in the approved repository and generate migration files using the CLI.
6. Review SQL and policies before any execution.
7. Test database and server-side operations in a safe environment.
8. Implement public pages on this feature branch.
9. Run all new tests and existing Insights regression tests.
10. Obtain explicit approval before production migrations and public deployment.

## Current checkpoint

The feature branch and supporting documentation set exist, including the national coverage framework, taxonomy, verification workflow, source-monitoring specification, data dictionary, logical relationship decisions, public listing template and conflict register. Implementation remains planning-only. No production resources have been changed.

## Revision note

This revision aligns the logical implementation sequence with the programme/intake distinction, explicit organisation-role assignments, claim-level evidence traceability, independent workflow history and separate public projections. All table names and Edge Function names remain provisional examples pending approved backend inspection. This is a documentation-only change; it does not inspect or modify the separate backend repository, database, migrations, Edge Functions, production configuration or deployed site.
