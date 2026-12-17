# InnerMe on Swayphics Insights — Phase 2 integration

**Status:** Frontend integration prepared for review; backend activation is gated on the matching Swayphics gateway release.

## What this change does

- Loads a shared InnerMe launcher on all 30 published Insights pages.
- Sends requests to the existing `swayphics-ai` Supabase Edge Function using the unauthenticated public-chat route.
- Identifies the surface as `insights`, the task as `general_chat`, and includes only a root-relative page path plus the existing article slug where present.
- Keeps the conversation transcript in JavaScript page memory. It does not save message text to local or session storage.
- Uses a random, page-surface-local technical session identifier for abuse/rate limiting. The identifier is stored under the already documented `swayphics_innerme_session` key when browser storage is available.
- Omits browser authentication cookies and bearer tokens from requests. It never reads, copies, or forwards Supabase access or refresh tokens.
- Bounds each visitor message to 1,400 characters and sends no more than eight prior transcript messages.
- Includes a clear notice that article text and current funding-opportunity records are not yet connected.

## Current capability boundary

This is the initial Insights entry point, not article-aware reasoning and not funding matching.

The gateway receives a page path and article slug, not the full article body or linked source material. InnerMe must not claim to have read or summarised an article it has not received. The gateway contract therefore adds a server-side Insights mode that directs the assistant away from unsupported page-specific claims and sales promotion.

Funding-opportunity retrieval is deliberately not activated here. The existing Insights repository contains funding-readiness and funding-assessment editorial pages, but this frontend change does not establish that a structured live FBO opportunity catalogue has been retrieved. Phase 4 must use the actual Insights FBO catalogue as its primary opportunity source and verify current details against official providers.

## Backend release dependency

The public gateway must first support `https://insights.swayphics.co.za` as an allowed origin and accept the versioned Insights context. That backend change is in the corresponding draft Swayphics PR #495. This frontend PR must not be merged or deployed before the backend changes are reviewed, merged, and deployed to the correct Supabase production project.

Until then, a live request from Insights may be rejected by the current production origin allowlist. This branch is a review artifact and does not activate the widget on the public site.

## Privacy and security

- The request uses the existing public chat route and rate limit.
- The widget sends no user auth tokens, account credentials, payment data, or article body.
- Transcript messages remain in page memory and are not persisted by the widget.
- The local browser session identifier is a technical anti-abuse identifier, not an account identifier. The server hashes it before rate-limit persistence.
- Visitors are warned not to submit passwords, banking details, or sensitive personal information.
- The assistant does not store user preferences or enable persistent memory.

## Validation

The accompanying Node test checks:
- request route and context shape,
- exclusion of auth-token headers and persisted transcript text,
- integration across all 30 published Insights HTML pages,
- widget loader idempotence markers, and
- contrast of key foreground/background pairs against WCAG AA's 4.5:1 normal-text threshold.

These are source-contract checks. They do not establish a live cross-origin browser session or prove that the production Edge Function has been deployed with the required origin allowlist.
