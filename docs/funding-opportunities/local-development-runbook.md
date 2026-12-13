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

After normalising leading timestamp prefixes in migration names, 84 names appeared in both sets. 47 hosted migration-history names had no matching SQL file in `SWA/main`, and 21 SQL-file names in `SWA/main` had no matching hosted history entry. A number of shared names also had different version timestamps.

This is material migration-history drift. The repository migration directory cannot currently be treated as an exact replay of the hosted project's history.

The repository also documents an older clean-install failure: replay stopped at the first Swayphics migration because `public.leads` was not created by the timestamped migration chain. The core tables are created by separate SQL bootstrap scripts, some of which depend on additional pre-existing objects. The forensic report explains why those scripts cannot safely be concatenated or promoted into a guessed baseline:

- [SWA migration-baseline forensic review](https://github.com/NtandoSway7929/SWA/blob/main/supabase/yoco-schema-baseline-forensics-stage-1-50.md)
- [SWA disposable database workflow and blocker](https://github.com/NtandoSway7929/SWA/blob/main/supabase/yoco-disposable-qa-workflow.md)

**Decision:** do not use `supabase db reset`, `db push`, or a clean replay of the current `SWA/main` migration directory as the validation baseline. First obtain a schema-only export from the actual hosted project and reconcile objects, migration versions, policies, grants, functions, triggers and extensions against the repository.

## Recommended approach

1. Keep all Funding & Business Opportunities application changes on `feat/funding-business-opportunities`.
2. Do not install Docker Desktop solely for this project at this stage.
3. Prefer the existing PostgreSQL 17 tools for a schema-only inspection export, if `pg_dump.exe` is present alongside `psql.exe`. The next diagnostic checks whether it is installed.
4. Keep the hosted schema export outside the Git repository until it has been inspected and confirmed to contain schema definitions only. Never export production table data, Auth users, secrets or credentials.
5. Do not run `supabase db pull`, `supabase db push`, `supabase db reset`, or any linked/remote migration command until the full baseline, backup and target are reviewed.
6. Do not link the local CLI to production yet.
7. Use the existing PostgreSQL 17 installation for ordinary SQL syntax and PostgreSQL behaviour only where Supabase-specific extensions, Auth, Storage, Edge Functions and RLS runtime behaviour are not required. This is not equivalent to full Supabase testing.

## Next read-only Windows diagnostic

Run this in PowerShell. It checks for PostgreSQL utilities beside the confirmed `psql.exe`, and checks the Windows command shims for npm. It does not change the machine or connect to a database.

```powershell
$pgBin = Split-Path (Get-Command psql).Source

foreach ($tool in @("pg_dump", "pg_restore", "pg_dumpall", "pg_config")) {
    $path = Join-Path $pgBin "$tool.exe"
    if (Test-Path $path) {
        & $path --version
    } else {
        "$tool.exe not found"
    }
}

Get-Command npm.cmd,npx.cmd -ErrorAction SilentlyContinue |
    Select-Object Name, Source

if (Get-Command npm.cmd -ErrorAction SilentlyContinue) {
    & (Get-Command npm.cmd).Source --version
}

if (Get-Command npx.cmd -ErrorAction SilentlyContinue) {
    & (Get-Command npx.cmd).Source --version
}
```

Share only the tool names and version output. Do not paste passwords, access tokens, database connection strings or secret environment variables into chat.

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
