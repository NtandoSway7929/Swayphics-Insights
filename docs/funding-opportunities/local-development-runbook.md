# Phase 1.15: Local development and migration tooling

## Verified project state

- GitHub repository: NtandoSway7929/Swayphics-Insights
- Development branch: feat/funding-business-opportunities
- Production branch: main
- Supabase project: Swayphics Web (sqifhribgsqfaxgtobsa)
- Supabase organisation plan: Free
- Remote migration history: 131 migrations, latest recorded version 20261210080705 (insights_profile_relationships).
- The Insights repository root did not contain package.json or supabase/config.toml at the time of inspection.
- Existing frontend is static HTML, CSS and vanilla JavaScript.
- No Supabase development branch should be created without cost review and explicit user approval.

## Local machine constraints

Previously recorded machine details: Windows 11 Pro, Intel i5-4210U, 8 GB RAM, and no Docker Desktop installation. These details have not been re-probed in this phase.

The current Supabase documentation requires a Docker-compatible runtime for the standard local Supabase stack. The experimental native runtime is documented for Linux and macOS on Apple silicon, not Windows. Therefore, do not attempt `supabase start` on this Windows machine until a supported container runtime and adequate resources are available.

The Supabase CLI itself can be installed independently of Docker. Installing the CLI does not start containers or modify the hosted database.

## Recommended approach

1. Use the existing Windows machine for repository work, CLI installation, SQL authoring and read-only inspection.
2. Do not install Docker Desktop solely for this project at this stage.
3. Do not run `supabase db pull`, `supabase db push`, `supabase db reset`, or any linked/remote migration command until the full baseline, backup and target are reviewed.
4. Do not link the local CLI to production yet.
5. Revisit full local Supabase stack testing if a suitable machine or a cost-approved isolated environment becomes available.
6. Until then, validate SQL syntax and general PostgreSQL behaviour using the existing PostgreSQL 17 installation only where the required extensions and Supabase-specific objects are not involved. This is not equivalent to testing against Supabase Auth, Storage, Edge Functions or RLS runtime behaviour.

## Windows diagnostic commands

Run the following in PowerShell. These commands only report installed tool versions and do not change the machine.

```powershell
$PSVersionTable.PSVersion
Get-Command supabase -ErrorAction SilentlyContinue | Select-Object Source
Get-Command scoop -ErrorAction SilentlyContinue | Select-Object Source
Get-Command node -ErrorAction SilentlyContinue | Select-Object Source
Get-Command npm -ErrorAction SilentlyContinue | Select-Object Source
Get-Command docker -ErrorAction SilentlyContinue | Select-Object Source
Get-Command psql -ErrorAction SilentlyContinue | Select-Object Source

if (Get-Command supabase -ErrorAction SilentlyContinue) { supabase --version }
if (Get-Command node -ErrorAction SilentlyContinue) { node --version }
if (Get-Command npm -ErrorAction SilentlyContinue) { npm --version }
if (Get-Command docker -ErrorAction SilentlyContinue) { docker version }
if (Get-Command psql -ErrorAction SilentlyContinue) { psql --version }
```

Do not paste passwords, access tokens, database connection strings or secret environment variables into chat.

## CLI installation option

If Supabase CLI is not installed and Scoop is already available, the official Windows installation method is:

```powershell
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase
supabase --version
```

This installs the CLI only. It does not require starting the local Supabase stack. If Scoop is unavailable, report the diagnostic output before choosing another installation route. Do not install Node.js or additional package managers solely to install the CLI unless necessary.

## Migration baseline requirements

The hosted project has 131 recorded migrations, but the Insights GitHub repository did not contain a Supabase migration directory or CLI configuration at the inspected paths. The source-of-truth migration files therefore need to be located and reconciled before any new migration is generated.

Do not create a new baseline from a partial table listing or generated TypeScript types. A correct baseline must account for the existing schemas, extensions, functions, triggers, grants, RLS policies and migration history.

Supabase's documented existing-project workflow uses `supabase init`, authentication, linking, and `supabase db pull` to capture a remote schema baseline. Its standard full local verification then uses `supabase start` and `supabase db reset`. Those operations are not authorised for this phase and the full local stack is currently constrained by the Windows machine's lack of a container runtime.

The remote migration history was inspected read-only. No migrations were applied or repaired.

## Safety rules

- Never run `supabase db reset --remote` against production.
- Never run `supabase db push --remote` until an approved migration review, backup checkpoint and target confirmation.
- Never export production personal data into the repository or seed files.
- Never commit access tokens, database passwords, service-role keys or private credentials.
- Keep the GitHub Pages production branch unchanged.
- Keep all feature work on `feat/funding-business-opportunities`.

## Next checkpoint

The user should run the Windows diagnostic commands and share only the command/version output. Based on that evidence, select the lightest workable route for CLI installation and migration-source reconciliation. No local configuration, migration, database or deployment change is authorised by this document.
