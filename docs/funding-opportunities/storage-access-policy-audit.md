# Swayphics Storage Access-Policy Audit

**Date:** 14 December 2026  
**Scope:** Read-only audit of `storage.buckets`, `storage.objects` and their RLS policies in Swayphics Web (`sqifhribgsqfaxgtobsa`).  
**Environment:** Production metadata inspection only. No Storage objects or policies were modified.

## 1. Bucket access classification

The current database inventory contains six buckets:

| Bucket | Public | Objects | Total bytes |
|---|---:|---:|---:|
| portfolio | Yes | 11 | 20,773,708 |
| swayphics-budget-receipts | No | 0 | 0 |
| swayphics-client-files | No | 2 | 7,874,066 |
| swayphics-email-attachments | No | 4 | 4,618,613 |
| swayphics-payment-proofs | No | 1 | 749,671 |
| swayphics-payment-receipts | No | 2 | 3,955 |

Only `portfolio` is configured as a public bucket. The other five are private.

## 2. RLS and SQL visibility

- Row Level Security is enabled on both `storage.buckets` and `storage.objects`.
- RLS is not forced on either table.
- The database grants `anon` and `authenticated` table-level SELECT, INSERT, UPDATE and DELETE privileges on both relations.
- A read-only transaction using `SET LOCAL ROLE anon` returned zero visible rows from both `storage.objects` and `storage.buckets`.
- No `anon` or `public` policies were returned by `pg_policies`; the nine policies found apply to the `authenticated` role.

This is a database-level metadata visibility check, not a test of public/private file downloads through the Storage HTTP API. Public bucket reads intentionally work through the Storage API. Do not infer that the SQL role test makes files in the public bucket private.

Do not alter grants in Supabase-managed Storage tables as part of this feature without a separately reviewed compatibility plan. RLS being enabled is not a substitute for reviewing the platform-managed grants and privileged server-side credentials.

## 3. Existing object policies

The read-only policy inventory returned these rules:

| Bucket | Authenticated action | Predicate |
|---|---|---|
| portfolio | INSERT | First folder is `projects` and caller matches the configured administrator user ID |
| portfolio | SELECT | First folder is `projects` and caller matches the configured administrator user ID |
| swayphics-client-files | SELECT, INSERT, UPDATE, DELETE | `is_swayphics_admin()` |
| swayphics-email-attachments | SELECT | `is_swayphics_admin()` |
| swayphics-budget-receipts | SELECT, INSERT, DELETE | `is_swayphics_owner()` |
| swayphics-payment-proofs | No explicit object policy found | No authenticated or anonymous policy returned |
| swayphics-payment-receipts | No explicit object policy found | No authenticated or anonymous policy returned |

No UPDATE policy was returned for budget receipts or email attachments. No public/anonymous write policy was found.

## 4. Restore implications

After restoring the database to an isolated target, verify before any application or user access is enabled:

1. RLS is enabled on both Storage tables.
2. The expected policies exist with the correct commands, roles, predicates and helper functions.
3. The portfolio administrator predicate references the correct authorised user in the restored Auth dataset. Do not copy or replace an administrator identity by assumption.
4. The helper functions `is_swayphics_admin()` and `is_swayphics_owner()` exist and return the intended results for restored Auth users.
5. The five private buckets remain private.
6. The portfolio bucket remains public only if its contents are intended for public access.
7. The payment-proof and payment-receipt workflows are verified in isolation. Their absence of explicit Storage object policies means they must not be treated as ordinary authenticated-user upload/read flows.
8. Service-role keys remain server-side and are never included in browser bundles, repository files, backups shared outside authorised storage, or chat messages.

## 5. Limitations

The read-only inspection did not exercise HTTP requests against the Storage API, retrieve object contents, inspect file contents for personal information, review every Edge Function that reads or writes each bucket, or attempt an RLS policy change. Those are separate verification tasks.

This audit is a point-in-time snapshot. Re-run it after a database restore or any Storage policy change.

## 6. Current conclusion

No anonymous row visibility was observed through direct SQL on the two Storage metadata relations. This does not establish that every object or HTTP route is correctly protected. The current public/private bucket configuration and authenticated policy inventory must be preserved and tested during the isolated restore drill.

No production changes were made.
