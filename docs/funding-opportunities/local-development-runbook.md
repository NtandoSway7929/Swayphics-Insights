# Phase 1.15: Local development and migration tooling

## Verified project state

- GitHub application repository: `NtandoSway7929/Swayphics-Insights`
- Development branch: `feat/funding-business-opportunities`
- Production branch: `main`
- Supabase project: Swayphics Web (`sqifhribgsqfaxgtobsa`)
- Supabase organisation plan: Free
- Hosted migration history: 131 recorded entries; latest recorded version `20261210080705` (`insights_profile_relationships`).
- The Insights frontend repository does not contain the backend Supabase migration history or CLI configuration.
- The backend repository is `NtandoSway7929/SWA`. Its `main` branch contains the Supabase configuration and SQL migration directory.
- The Insights frontend is static HTML, CSS and vanilla JavaScript.
- No Supabase development branch should be created without cost review and explicit user approval.

## Local machine diagnostic (13 December 2026)

The user supplied these read-only PowerShell results:

| Component | Result |
|---|---|
| Windows PowerShell | 5.1.22621.608 |
| Node.js | v24.20.0 |
| PostgreSQL client | psql 17.12 |
| PostgreSQL client path | `C:\Users\Admin\AppData\Local\Swayphics\PostgreSQL-17.12\pgsql\bin\psql.exe` |
| Supabase CLI | Not installed / not on PATH |
| Scoop | Not installed / not on PATH |
| Docker | Not installed / not on PATH |
| npm PowerShell shim | Present, but `npm.ps1` execution is blocked by the current PowerShell execution policy |

The npm error is a PowerShell script-policy restriction, not evidence that Node.js/npm is broken. Do not weaken the machine's PowerShell execution policy just to run npm. Check and, where available, invoke `npm.cmd` and `npx.cmd` instead. This workaround has not yet been verified on the machine.

## Local machine constraints

Previously recorded machine details: Windows 11 Pro, Intel i5-4210U and 8 GB RAM. These specifications have not been re-probed in this phase.

The current Supabase documentation requires a Docker-compatible runtime for the standard local Supabase stack. The experimental native runtime is documented for Linux and macOS on Apple silicon, not Windows. Therefore, do not attempt `supabase start` on this Windows machine until a supported container runtime and adequate resources are available.

Installing the Supabase CLI is separate from starting the local stack. The current official CLI documentation supports installing it as a project development dependency with npm and running it through `npx supabase`; it requires Node.js 20 or later. Node.js 24.20.0 satisfies that version requirement. This does not mean the CLI has been installed or tested here.

## Repository-to-hosted migration reconciliation

A read-only comparison was performed on 13 December 2026:

| Source | Recorded migration count |
|---|---:|
| `SWA/main:supabase/migrations` | 105 SQL files |
| Hosted Supabase migration history | 131 entries |

After normalising numeric timestamp prefixes (including both 12- and 14-digit prefixes), 98 unique migration names appear in both sets, 31 unique names appear only in the hosted ledger, and five unique names appear only in the repository. Among the 98 shared names, 70 have different timestamp versions. A separate exact timestamp comparison found only 29 of the 105 repository file versions in the hosted ledger; **76 repository migration files have timestamp prefixes that the hosted ledger does not contain**.

This is material migration-history drift. The repository migration directory cannot currently be treated as an exact replay of the hosted project's history.

The repository also documents an older clean-install failure: replay stopped at the first Swayphics migration because `public.leads` was not created by the timestamped migration chain. The core tables are created by separate SQL bootstrap scripts, some of which depend on additional pre-existing objects. The forensic report explains why those scripts cannot safely be concatenated or promoted into a guessed baseline:

- [SWA migration-baseline forensic review](https://github.com/NtandoSway7929/SWA/blob/main/supabase/yoco-schema-baseline-forensics-stage-1-50.md)
- [SWA disposable database workflow and blocker](https://github.com/NtandoSway7929/SWA/blob/main/supabase/yoco-disposable-qa-workflow.md)

**Decision:** do not use `supabase db reset`, `db push`, or a clean replay of the current `SWA/main` migration directory as the validation baseline. Supabase CLI compares migration timestamps, not descriptive names; a linked `db push` could therefore treat 76 local files as unapplied and attempt to rerun historical SQL. The production schema export is now available and has been compared against the live ledger and repository. See the [migration reconciliation report in the SWA backend repository](https://github.com/NtandoSway7929/SWA/blob/feat/funding-business-opportunities/docs/funding-opportunities/migration-reconciliation.md).

## Recommended approach

1. Keep all Funding & Business Opportunities application changes on `feat/funding-business-opportunities`.
2. Do not install Docker Desktop solely for this project at this stage.
3. Use the installed PostgreSQL 17.12 tools to inspect the hosted schema; the schema-only export has now been generated and reviewed.
4. Keep the hosted schema export outside the Git repository. Never export production table data, Auth users, secrets or credentials.
5. Do not run `supabase db pull`, `supabase db push`, `supabase db reset`, or migration repair against production until the timestamp drift and historical file effects are individually reconciled, backup/restore is confirmed and the exact target is reviewed.
6. Do not link the local CLI to production yet.
7. Use the existing PostgreSQL 17 installation for ordinary SQL syntax and PostgreSQL behaviour only where Supabase-specific extensions, Auth, Storage, Edge Functions and RLS runtime behaviour are not required. This is not equivalent to full Supabase testing.

## Completed Windows diagnostic (13 December 2026)

The following are now confirmed:

- `pg_dump`, `pg_restore`, `pg_dumpall` and `pg_config`: PostgreSQL 17.12.
- `npm.cmd` and `npx.cmd`: available; both report 11.19.0.
- Do not change the PowerShell execution policy. Invoke the `.cmd` shims rather than `npm.ps1`.
- Supabase CLI and Docker are not installed. Do not install Docker Desktop solely for this project on the current low-resource Windows machine.
- PostgreSQL authentication and Session Pooler connectivity were verified. A schema-only dump was successfully generated and inspected.

No passwords, tokens or connection strings are stored in this runbook.

## Safety rules

- Never run `supabase db reset --remote` against production.
- Never run `supabase db push --remote` until an approved migration review, backup checkpoint and target confirmation.
- Never export production personal data into the repository or seed files.
- Never commit access tokens, database passwords, service-role keys or private credentials.
- Keep the GitHub Pages production branch unchanged.
- Keep all Funding & Business Opportunities feature work on `feat/funding-business-opportunities`.

## Current checkpoint

The Windows runtime versions are now confirmed. The backend repository has been located, but its migration files and the hosted migration history do not match exactly, and the repository has a previously documented clean-install baseline gap. No local CLI installation, schema export, migration, database change or deployment has been performed in this checkpoint.


## Follow-up diagnostic: PostgreSQL utilities and npm command shims

The user confirmed on 13 December 2026:

- `pg_dump`, `pg_restore`, `pg_dumpall` and `pg_config` are installed, all PostgreSQL 17.12.
- `npm.cmd` and `npx.cmd` are available at `C:\Program Files\nodejs\`.
- Both `npm.cmd --version` and `npx.cmd --version` return 11.19.0.
- The `npm.ps1` PowerShell execution-policy restriction can be avoided by invoking the `.cmd` shims. Do not change the execution policy.

### Export decision

Use the installed PostgreSQL 17.12 `pg_dump.exe` directly for an initial schema-only export. The hosted database is PostgreSQL 17, so the local client major version matches.

The export command must use `--schema-only` and must not include `--data-only`. Do not suppress ACLs or ownership metadata: preserve GRANT/REVOKE statements, function ownership and object definitions for review. Do not run `pg_dumpall` or export cluster-wide roles at this stage.

Use the direct database connection for PostgreSQL native tools where the local network supports IPv6. If the network cannot reach the direct endpoint, use the dashboard-provided **Session pooler** details (port 5432), not transaction mode (port 6543). Copy the exact host, port and username shown by the Supabase Dashboard Connect panel; do not compose a pooler hostname or username manually. Enter the database password only at the hidden `pg_dump --password` prompt, never in the command or chat.

A full schema-only dump is intended to include the application's objects and relevant customisations on managed schemas such as Auth and Storage, without exporting table rows. The file must remain local until it is checked for accidental secrets or embedded credentials. It must not be committed to GitHub. If supplied for review, attach the schema-only file directly in the conversation after verifying that it is the intended file.

### No installation performed

No new software, npm packages, Supabase CLI, Docker runtime, roles or database objects have been installed or created by this diagnostic.


## Production schema-only export inspected (13 December 2026)

The user supplied the schema-only PostgreSQL export from the hosted Swayphics Web project. The file was inspected locally in the conversation runtime and was not added to this repository.

### Export integrity and scope

- Dump source server: PostgreSQL 17.6.
- Dump client: PostgreSQL 17.12.
- File size: 1,805,862 bytes; 45,870 text lines.
- The dump contains schema definitions and ACLs, not table rows. No `COPY` data sections or `INSERT INTO` statements were present.
- Initial credential-pattern scan found no obvious hard-coded database password, API key, access token or JWT. This is a screening result, not a formal guarantee that every possible secret format is absent.
- The export includes Supabase-managed schemas and extensions as well as application schemas. It is a diagnostic snapshot, not a clean-room restore or a directly replayable migration baseline.
- Keep the raw export local/private. Do not commit it to GitHub or include production rows, Auth data or secret values in fixtures.

### Confirmed object inventory

Counts parsed from the full export:

| Object | Count |
|---|---:|
| Tables across included schemas | 182 |
| Tables in `public` | 128 |
| Functions | 301 |
| Triggers | 102 |
| Indexes | 373 |
| RLS policies | 174 |
| RLS-enabled tables | 158 |

The 174 policies comprise 164 in `public` and 10 in `storage`. All 128 `public` tables have RLS enabled.

No Funding & Business Opportunities tables or dedicated supplier-network tables exist in the current exported schema. Implementation remains additive; do not repurpose unrelated Swayphics, InnerMe, payment or Insights community tables.

### RLS and private-schema findings

- Fourteen RLS-enabled `public` tables have no policies. They are internal operational/payment/rate-limit tables. The export shows the relevant row-level data privileges concentrated on `service_role`, rather than public or authenticated user DML. Keep this fail-closed posture and do not add client-facing policies to these tables.
- `innerme_private` contains three tables. Two have RLS enabled but no policies. One, `yoco_test_payment_cleanup_audit`, does not have RLS enabled and has no explicit table grants in the dump. The schema is not granted to `anon`; this is a defence-in-depth hardening item, not evidence of current anonymous table access.
- `swayphics_private.client_association_authorizations` has RLS enabled but no policies and no direct client-facing table grants in the dump.
- Total: 17 RLS-enabled tables across the application/private schemas have no policies (14 `public`, two `innerme_private`, one `swayphics_private`). Lack of a policy is not a defect by itself when the object is intended to be service-only or inaccessible to client roles.
- A separate reviewed migration can enable RLS on `innerme_private.yoco_test_payment_cleanup_audit`, after confirming trigger/service dependencies. Do not bundle that unrelated hardening change into the Funding & Business Opportunities feature migration without a separate test and rollback plan.

### Existing Insights community must be preserved

The production export confirms these existing community tables: `insights_profiles`, `insights_article_reviews`, `insights_comments`, `insights_comment_likes` and `insights_comment_reports`.

Their policies currently provide public reads for profiles, likes and published comments/reviews; authenticated members create and manage their own records; and report review is restricted to Swayphics administrators. Preserve these tables, policies, triggers, constraints and indexes. The new feature must not reuse them. Add regression tests for profile creation, reviews, comments, replies, likes and reports.

### Security-definer RPC review

The export contains 162 SECURITY DEFINER functions across application and managed schemas. This does not mean all are exposed through the API. Seven project-specific public token RPCs have explicit `anon` execution grants, with explicit revocation from `PUBLIC`:

- `get_client_portal`
- `get_client_onboarding`
- `get_client_onboarding_assets`
- `save_client_onboarding`
- `submit_client_portal_request`
- `get_swayphics_quote_review`
- `respond_swayphics_quote_review`

The reviewed token-based functions compare SHA-256 hashes and check active/expiry state. The client portal expiry trigger assigns a 90-day expiry where a new token has no supplied expiry. The client portal request RPC enforces a maximum of five requests per token in a ten-minute window. Quote-review issuance generates 32 random bytes, stores only the SHA-256 hash, expires the link within 14 days and revokes a superseded pending link.

Further review remains necessary before changing these existing RPCs: the client portal functions do not all apply the same explicit minimum/maximum token-length validation, and the portal RPC returns client contact and financial information when a valid bearer token is supplied. Confirm token issuance entropy in the application code and retain negative tests for invalid, expired, revoked and replayed tokens. Do not change the existing functions as part of this feature.

### RLS automation and default ACLs

- The database has a `public.rls_auto_enable()` event-trigger function that attempts to enable RLS on newly created `public` tables. It logs failures rather than aborting the table creation. Therefore, every migration must still explicitly enable RLS and verify the final `relrowsecurity` state.
- Default ACLs differ according to object owner. For objects created by `postgres`, the public-schema table defaults grant `REFERENCES`, `TRIGGER`, `TRUNCATE` and `MAINTAIN` to `anon`, `authenticated` and `service_role`; these are not ordinary row DML privileges, but should not be mistaken for a minimal ACL.
- For objects created by `supabase_admin` in `public`, the dump shows default `ALL` grants on future tables, functions and sequences to `anon`, `authenticated` and `service_role`.
- New migrations must not rely on default ACLs. Confirm the execution/owner role, explicitly revoke unwanted privileges, explicitly grant the minimum required table/function/sequence privileges and verify effective grants after migration. New private records must remain inaccessible through public client APIs.
- The new business-enquiry flow should continue to use a dedicated server-side Edge Function, not public table grants or a broadly executable SECURITY DEFINER RPC.

### Updated migration decision

The export is an authoritative snapshot of the hosted schema at export time. The live ledger and `SWA/main` migration directory have now been compared. The migration history is not ready for a normal Supabase CLI deployment: 76 local migration file versions are absent from the hosted ledger, and 31 hosted migration names have no matching-name file in the timestamped directory. Some effects exist in standalone SQL assets or in the exported schema; other source/effect pairs remain unverified. Two local provider-usage permission migrations do not match the live table ACL.

The full comparison is recorded in the [SWA migration reconciliation report](https://github.com/NtandoSway7929/SWA/blob/feat/funding-business-opportunities/docs/funding-opportunities/migration-reconciliation.md).

Next sequence:
1. Keep the historical migration directory and hosted ledger unchanged while the feature is built.
2. Define a dedicated additive Funding & Business Opportunities migration path in the backend repository. Do not rely on the current `SWA/main` migration directory for a normal `db push`.
3. Explicitly set RLS and the minimum required grants for every new object; do not rely on owner-dependent default ACLs.
4. Test additive SQL against PostgreSQL 17 and use separate fixtures for Supabase Auth/RLS behavior. Regression-test the existing Insights community.
5. Confirm backup/restore assurance, review the exact production SQL, define rollback and obtain explicit production-change approval before any hosted migration.

No production database objects or data were changed during this export inspection. No Funding & Business Opportunities migration was applied, and no deployment was made.


## Phase 1.15 reconciliation checkpoint (13 December 2026)

The production schema export and hosted migration ledger have been reconciled against `SWA/main` at the descriptive-name and timestamp levels.

- Hosted ledger: 131 records.
- Backend timestamped migration files: 105.
- Only 29 repository file timestamps are present in the hosted ledger.
- 76 repository file timestamps are absent from the hosted ledger and could be treated as pending by the CLI.
- 98 unique descriptive names are shared after normalising numeric prefixes; 70 of these names have different timestamp versions.
- 31 unique names exist only in hosted history; five unique names exist only in the repository.
- Duplicate names occur in both sources.
- The repository contains standalone SQL assets for parts of the hosted schema, but these are not a complete ordered replacement for the missing migration files.
- Two repository-only provider-usage privilege migrations are not reflected in the live schema ACL.
- Existing Insights community objects and policies are present and must remain unchanged.

**Deployment restriction:** do not run `supabase db push`, `supabase db reset` or a bulk `supabase migration repair` against the hosted project. Supabase documents that CLI migration matching is timestamp-based. A migration-history repair changes tracking records without running SQL and must only be used after each relevant schema/data effect is independently verified.

The backend reconciliation report is maintained in `NtandoSway7929/SWA`, branch `feat/funding-business-opportunities`. No production schema, data or migration-history records were changed during the audit.


## Anonymous portal-token security audit (13 December 2026)

A read-only source review of the hosted schema export and `SWA/main` identified seven token-based public SECURITY DEFINER RPCs. Their grants, validation logic, portal token issuance, RLS and Edge Function callers are documented in the [backend migration and security reconciliation report](https://github.com/NtandoSway7929/SWA/blob/feat/funding-business-opportunities/docs/funding-opportunities/migration-reconciliation.md#8-anonymous-bearer-token-rpc-and-portal-token-audit).

**Audit correction:** a fresh direct read of current `SWA/main` shows that the shared `supabase/functions/_shared/yoco.ts::resolvePortalToken` already filters `active = true` in the database query. The previous claim that the helper omitted the active-state filter was incorrect and came from stale search content. No revoked-token bypass was confirmed.

A separate hardening branch, `fix/portal-token-revocation-hardening`, adds a defensive `data.active === true` check after the query and expands the Deno regression test to cover the returned-row state, active filter, maximum token length, expiry and inactive tokens. Draft pull request [#453](https://github.com/NtandoSway7929/SWA/pull/453) passed all six GitHub Actions checks on 13 December 2026. It remains open, draft and unmerged. No Edge Function has been deployed.

The client portal SQL RPCs also have inconsistent token-length validation. The admin issuer creates 64-character tokens using 32 cryptographically random bytes, stores only SHA-256 hashes, and sets a 90-day expiry. The token table is RLS-protected by an administrator-only policy. Anonymous users do not have row SELECT/DML grants, although ancillary privileges including TRUNCATE remain on the anon ACL and require separate least-privilege review.

No RPC, Edge Function, database object or production data was modified. The next remediation should be a focused backend code review and test run for the defence-in-depth change. Do not deploy it as part of the Funding & Business Opportunities database migration.


## Backup and restore gate (13 December 2026)

The Supabase organization and project are on the Free plan. Current Supabase documentation says automatic daily database backups are available on Pro, Team and Enterprise plans. Free-tier projects should regularly export data using the Supabase CLI `db dump` command and keep off-site backups. Source: [Supabase Database Backups](https://supabase.com/docs/guides/platform/backups).

The supplied 13 December schema-only export is a schema inspection artifact, not a data-bearing backup. It cannot restore production rows. No full logical database backup, encrypted off-site copy or restore drill has been confirmed.

Supabase's database backup documentation also notes that actual Storage API objects are not included in database backups. The six current buckets (`portfolio`, `swayphics-client-files`, `swayphics-email-attachments`, `swayphics-payment-proofs`, `swayphics-budget-receipts`, `swayphics-payment-receipts`) require a separate object backup and recovery test.

**Production migration gate remains blocked** until the owner has:
1. A full data-bearing logical database backup, kept private and encrypted.
2. A second encrypted off-site copy and defined retention.
3. Separate Storage object backup, including bucket configuration and object paths.
4. An isolated restore test confirming critical schema, data, Auth dependencies, policies, functions, triggers and Storage objects.
5. Recorded backup timestamp, tool version, file size, checksum, storage locations, retention and restore results.

Do not attach full production database or Storage backups to GitHub or this conversation. No full backup, Storage export or restore was performed in the current audit.


## Portal-token hardening CI result (13 December 2026)

The backend draft PR [SWA #453](https://github.com/NtandoSway7929/SWA/pull/453) passed all six GitHub Actions checks on head commit `f0111139bb4b6d8f09da072432bb0ad74c27ad67`:

- Deno formatting, type checks and tests.
- Disposable Supabase migrations and SQL tests.
- Paystack live integration validation.
- PostgreSQL grammar check for Yoco SQL.
- PostgreSQL provider-isolation regression.
- Full Swayphics repository validation.

The disposable database workflow used an isolated local Supabase stack on a GitHub-hosted runner. It applied its selected test migrations, passed database preflight and invariants, payment/refund transaction scenarios, and 20 repeated two-worker webhook lease races. The isolated stack was stopped successfully. No hosted project was targeted.

PR #453 remains open and in draft, and no code has been merged or deployed. The earlier "revocation bypass" statement was corrected: current `SWA/main` already filters portal-token queries by `active = true`. The PR adds an additional returned-row state check only.


### Windows PowerShell: create a private full logical database archive

The following is a proposed command for the owner to run locally. It has not been executed as part of this audit. It uses the Session Pooler credentials already tested in this conversation, prompts for the password without displaying it, and creates a custom-format archive containing database schema and table data.

```powershell
$pgBin = Split-Path (Get-Command psql.exe -ErrorAction Stop).Source
$pgDump = Join-Path $pgBin "pg_dump.exe"
$pgRestore = Join-Path $pgBin "pg_restore.exe"

if (!(Test-Path $pgDump)) { throw "pg_dump.exe was not found." }
if (!(Test-Path $pgRestore)) { throw "pg_restore.exe was not found." }

$dbHost = "aws-1-eu-west-1.pooler.supabase.com"
$dbPort = 5432
$dbUser = "postgres.sqifhribgsqfaxgtobsa"

$outDir = Join-Path $env:LOCALAPPDATA "Swayphics\Backups"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$outFile = Join-Path $outDir "swayphics-full-db-$stamp.dump"

$env:PGSSLMODE = "require"
$env:PGCONNECT_TIMEOUT = "30"
$dumpExitCode = 1

try {
    & $pgDump `
        --host="$dbHost" `
        --port="$dbPort" `
        --username="$dbUser" `
        --dbname="postgres" `
        --format=custom `
        --compress=6 `
        --file="$outFile" `
        --password

    $dumpExitCode = $LASTEXITCODE
}
finally {
    Remove-Item Env:PGSSLMODE -ErrorAction SilentlyContinue
    Remove-Item Env:PGCONNECT_TIMEOUT -ErrorAction SilentlyContinue
}

if ($dumpExitCode -ne 0) {
    if (Test-Path $outFile) { Remove-Item $outFile -Force }
    throw "Full database export failed. No database changes were made."
}

if (!(Test-Path $outFile) -or (Get-Item $outFile).Length -eq 0) {
    throw "The database archive is missing or empty."
}

& $pgRestore --list $outFile | Out-Null
$archiveListExitCode = $LASTEXITCODE
if ($archiveListExitCode -ne 0) {
    throw "pg_restore could not read the archive catalogue. Do not treat this file as a valid backup."
}

$info = Get-Item $outFile
$hash = Get-FileHash $outFile -Algorithm SHA256

[pscustomobject]@{
    FullName = $info.FullName
    SizeMB = [math]::Round($info.Length / 1MB, 2)
    LastWriteTime = $info.LastWriteTime
    SHA256 = $hash.Hash
    ArchiveCatalogueReadable = $true
}
```

**Important:** this produces a data-bearing database archive, not a Storage file backup. It can contain Auth user records, client contacts, financial records, portal metadata and other confidential data. Keep it private, encrypted at rest, and outside all Git repositories. Do not attach or send the archive in chat. After creation, place a second encrypted copy in an approved off-site location.

`pg_restore --list` only confirms that the archive catalogue can be read. It does not prove that the full archive can be restored. A separate isolated restore drill is still required before the production migration gate can be cleared.
