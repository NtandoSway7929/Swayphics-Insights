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

## Proposed database migration sequence

Migration filenames must be generated with the Supabase CLI after the repository has a valid local Supabase configuration. Do not invent timestamps or migration filenames.

1. Foundation: funding_sources, opportunity_categories, funding_opportunities.
2. Evidence and history: opportunity_change_log and verification metadata.
3. Supplier directory: supplier_profiles, supplier_categories, supplier_category_assignments, supplier_verification.
4. Enquiry and consent: business_enquiries, consent_records, referral_records.
5. Governance: platform_complaints and admin_audit_log.
6. Hardening: indexes, constraints, grants, RLS policies and any approved helper functions.

For every exposed table, enable RLS and explicitly grant only the required operations. Public read access should be limited to approved/published opportunity and supplier fields. Drafts, verification evidence, enquiries, consent, referrals, complaints and audit records remain private. Administrative operations must use the existing administrator identity mechanism after its current definition and grants are revalidated.

## Proposed Edge Functions

- submit-business-enquiry
- submit-supplier-application
- supplier-introduction
- admin-opportunity-publish
- admin-opportunity-update
- admin-supplier-review
- admin-enquiry-management

Each function must have a documented authentication model, strict request schema, size limits, safe error responses, abuse controls and audit behaviour. Anonymous submission endpoints require durable server-side rate limiting and consent validation. No function may trust client-supplied administrator or supplier-verification flags.

## Test matrix

### Public / anonymous
- Can read published opportunities and approved public supplier profiles only.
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
2. Complete security review of existing public SECURITY DEFINER functions and table grants.
3. Establish local Supabase CLI configuration and generate migrations using the CLI.
4. Review SQL and policies before any execution.
5. Test database and Edge Functions in a safe environment.
6. Implement public pages on this feature branch.
7. Run all new tests and existing Insights regression tests.
8. Obtain explicit approval before production migrations and public deployment.

## Current checkpoint

The feature branch exists. This document is the only planned implementation artifact at this checkpoint. No production resources have been changed.
