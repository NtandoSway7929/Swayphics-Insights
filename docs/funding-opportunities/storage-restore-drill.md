# Swayphics Storage Restore Drill

**Status:** design documented; no target project selected; no restore performed  
**Prepared:** 14 December 2026  
**Source project:** Swayphics Web (`sqifhribgsqfaxgtobsa`)  
**Source region:** `eu-west-1`

## 1. Purpose

This document defines a controlled restore rehearsal for the separate Storage object backup. It is not permission to restore into any project. The rehearsal must use an isolated, non-production Supabase project and must preserve the source project.

A Storage restore is only one part of disaster recovery. It must be paired with a successful data-bearing PostgreSQL restore and a review of platform settings that Supabase does not automatically copy.

## 2. Current project capacity and constraint

The connected Supabase account currently lists these projects:

| Project | Current status | Treatment |
|---|---|---|
| Swayphics Web | Active and healthy | Production. Never use as a test target. |
| Swayphics InnerMe Test | Active and healthy | Existing test environment. Do not pause or overwrite without approval. |
| Swayphics Payments Test | Inactive | Paused. Not currently available as a live restore target. |
| Swayphics Phase 4 Staging | Inactive | Paused. Not currently available as a live restore target. |

The Free plan permits two active projects per Owner/Administrator, and paused projects do not count toward the active-project limit. This account currently has two active projects, so it has no spare active-project slot. The account's other two projects are paused.

**No project has been paused, resumed, created, overwritten or deleted as part of this work.** Do not reactivate either paused project or pause the active InnerMe test project without the user's explicit approval. The production project must remain active.

Official plan reference: https://supabase.com/docs/guides/platform/billing-on-supabase

## 3. Target selection gate

Before a restore rehearsal, the user must explicitly select an existing non-production project to repurpose and approve any required pause/resume action. The selected target must:

- Be in the `eu-west-1` region.
- Be confirmed non-production and safe to overwrite.
- Have no current test data or active workflow that must be retained, or have its own backup first.
- Be isolated from production domains, OAuth callbacks, webhook destinations, payment providers and external integrations.
- Be accessible only to authorised administrators during the rehearsal.
- Have adequate Free-plan database and Storage capacity for the restore.

Never infer that a project named "Test" or "Staging" is disposable. Project names are not proof of ownership, contents or current usage.

## 4. Restore order

1. Verify the source PostgreSQL archive with `pg_restore --list`; record its SHA-256 and size. This check validates the archive catalogue, not a completed restore.
2. Verify the Storage backup using `storage-object-backup.mjs --verify`. Record the summary, manifest checksum and per-file verification result.
3. Confirm that the target is not the source project. Record its project ref and region privately.
4. Restore the database backup to the isolated target using the applicable Supabase restore procedure. Follow the current Supabase documentation for logical restore and managed-schema compatibility. Do not blindly replay the historical repository migration directory against the source project.
5. Verify that the restored database includes expected application schemas, data, Auth dependencies, Storage bucket/object metadata, RLS policies, functions, triggers and extensions. Reconfigure project-level items that are not included in a logical database restore.
6. Compare each restored Storage bucket's name, public/private state, file-size limit and allowed MIME types with the source backup summary.
7. Restore Storage object bytes from the manifest to the exact original bucket/key pairs using a supported Storage API. Use the service-role credential only on the local machine, via environment variables, never in browser code or Git.
8. Verify every restored object by downloading it from the target and comparing its byte count and SHA-256 with the manifest. Also compare the complete bucket key sets, not just a sample.
9. Verify public access for the `portfolio` bucket and deny unauthenticated access to each private bucket. Do not use actual client/payment files in screenshots or public test output.
10. Test relevant application workflows in the isolated target only. Confirm that no email, payment, webhook, scheduled job or other external action is sent to a real recipient or production service.
11. Record issues and results, then keep or remove the test project only after an explicit decision. Do not automatically delete it.

## 5. Acceptance criteria

The restore drill passes only when all of the following are evidenced:

- Database restore completed without unresolved errors.
- Expected schema, row counts, Auth dependencies, functions, triggers, extensions and access policies were inspected.
- All six source bucket definitions match the target configuration.
- All 20 objects from the verified source manifest are present under their exact original bucket/key pairs.
- Every downloaded target object matches the source SHA-256 and byte count.
- No unexpected object keys exist in the restored buckets.
- Public/private access tests behave as intended.
- Existing Insights and Swayphics workflows have been tested safely in isolation.
- No production message, transaction or external integration was triggered.
- Test result, project ref, region, timestamp and operator evidence are recorded privately.

The 20-object count is the 14 December 2026 snapshot only. Re-query the source immediately before a future backup and reconcile any inventory changes before restoring.

## 6. Important Supabase limitations

Supabase database backups include Storage metadata, not the actual object bytes. Restoring the database therefore does not, by itself, restore files. Storage object bytes must be transferred separately. Project-level settings such as Auth configuration, API keys, Edge Functions, Realtime, integrations and other settings may also need manual reconfiguration.

Official references:

- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- https://supabase.com/docs/guides/platform/migrating-within-supabase/dashboard-restore

## 7. Current release gate

**Blocked.** No full data-bearing PostgreSQL backup has been evidenced, the Storage export has not been run, encrypted off-site copies are not confirmed, and no isolated restore drill has passed. A script or written procedure is not evidence of a completed backup or successful recovery.
