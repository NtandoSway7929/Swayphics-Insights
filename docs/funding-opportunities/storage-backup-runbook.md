# Swayphics Storage Object Backup Runbook

**Status:** procedure and script prepared; not yet executed  
**Project:** Swayphics Web (sqifhribgsqfaxgtobsa)  
**Inventory snapshot:** 14 December 2026  
**Script:** scripts/storage-object-backup.mjs

## 1. Purpose and scope

A PostgreSQL backup preserves Storage metadata, including bucket and object records, but does not contain the actual Storage object bytes. Full recovery therefore requires both the data-bearing database backup and a separate copy of every Storage object.

This procedure downloads object bytes from Supabase Storage. It does not change the source project. The script uses only S3 ListBuckets, ListObjectsV2 and GetObject operations. It does not upload, overwrite, delete or modify production objects.

Local filenames are SHA-256 digests derived from the bucket name and original object key. This avoids Windows filename restrictions and case-insensitive filename collisions. The manifest maps each exact, case-sensitive bucket/key pair to its local file and records its SHA-256, byte count, ETag, timestamp and available object metadata.

The backup directory is **not encrypted by the script**. Treat it as confidential until encrypted and copied to an approved off-device location.

## 2. Supabase facts and current inventory

Supabase documents that database backups contain Storage metadata, not binary object bytes. Its documentation supports S3-compatible clients for bulk object downloads.

A read-only query against the connected project on 14 December 2026 returned:

| Bucket | Public | File size limit | Allowed MIME types | Objects | Object bytes |
|---|---:|---:|---|---:|---:|
| portfolio | Yes | None | Any | 11 | 20,773,708 |
| swayphics-budget-receipts | No | 10 MiB | PDF, JPEG, PNG, WebP | 0 | 0 |
| swayphics-client-files | No | None | Any | 2 | 7,874,066 |
| swayphics-email-attachments | No | 10 MiB | Any | 4 | 4,618,613 |
| swayphics-payment-proofs | No | 5 MiB | PDF, JPEG, PNG, WebP | 1 | 749,671 |
| swayphics-payment-receipts | No | 2 MiB | PDF | 2 | 3,955 |
| **Total** | **1 public, 5 private** | | | **20** | **34,020,013** |

The script embeds this snapshot as a preflight check. If bucket names, object counts or aggregate sizes differ at runtime, it aborts before downloading objects. Reconcile the live inventory before updating expected values. Do not remove the comparison to force a run to pass.

Read-only query used:

    select
      b.id, b.name, b.public, b.file_size_limit, b.allowed_mime_types,
      b.created_at, b.updated_at,
      coalesce(o.object_count, 0) as object_count,
      coalesce(o.total_bytes, 0) as total_bytes
    from storage.buckets b
    left join (
      select
        bucket_id,
        count(*) as object_count,
        sum(case
          when metadata->>'size' ~ '^[0-9]+$' then (metadata->>'size')::bigint
          else 0
        end) as total_bytes
      from storage.objects
      group by bucket_id
    ) o on o.bucket_id = b.id
    order by b.name;

## 3. Security requirements

1. In the Supabase Dashboard, open Storage > Configuration > S3 and enable the S3 protocol if it is not already enabled.
2. Generate an S3 access key ID and secret access key. Supabase warns that S3 access keys have full access across all buckets and bypass Storage RLS. Use them only for this server-side backup, never in a browser or public repository.
3. Copy the exact S3 endpoint and region shown in the Dashboard. Supabase recommends the direct Storage hostname for large transfers. Do not construct these values manually.
4. Never paste the secret key into chat, a command-line argument, a source file, GitHub or a repository .env file. The PowerShell procedure below prompts for it securely and passes it to the child process through a temporary environment variable.
5. Revoke the temporary S3 access key after backup and verification, unless it is deliberately retained in a controlled credential manager for future backups.
6. Keep the backup outside Git and outside the website's public directory. It contains portfolio, client, payment-proof and receipt material, plus original object keys and metadata.

## 4. Prepare a local backup tool folder

Use a separate folder under the Windows user profile, not a Git working tree. The user has npm.cmd and node available. Docker Desktop and the Supabase CLI are not required for this Storage export.

Run in PowerShell:

    $toolDir = Join-Path $env:LOCALAPPDATA "Swayphics\StorageBackupTool"
    New-Item -ItemType Directory -Force -Path $toolDir | Out-Null
    Set-Location $toolDir

    npm.cmd init -y
    npm.cmd install --save-exact @aws-sdk/client-s3

    Invoke-WebRequest -Uri "https://raw.githubusercontent.com/NtandoSway7929/Swayphics-Insights/feat/funding-business-opportunities/scripts/storage-object-backup.mjs" -OutFile (Join-Path $toolDir "storage-object-backup.mjs")

    node --check .\storage-object-backup.mjs

The install creates package.json and package-lock.json in the tool folder. Do not move these files or credentials into the project repository. Keep the lockfile with the tool so the installed SDK version can be identified later.

## 5. Run the object export

Copy the endpoint and region from Storage > Configuration > S3. The script requires the direct HTTPS host `https://sqifhribgsqfaxgtobsa.storage.supabase.co/storage/v1/s3` and region `eu-west-1`, matching Supabase's documented direct storage hostname pattern. If the Dashboard displays a different endpoint, stop and reconcile it before changing the script; do not bypass this source-project guard.

Run this PowerShell block from the tool folder:

    $env:SUPABASE_S3_ENDPOINT = Read-Host "Paste the Supabase Storage S3 endpoint"
    $env:SUPABASE_S3_REGION = Read-Host "Paste the Supabase Storage S3 region"
    $env:SUPABASE_S3_ACCESS_KEY_ID = Read-Host "Enter the S3 access key ID"

    $secret = Read-Host "Enter the S3 secret access key" -AsSecureString
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
    try {
        $env:SUPABASE_S3_SECRET_ACCESS_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
    }
    finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
        $secret.Dispose()
    }

    $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $backupRoot = Join-Path $env:LOCALAPPDATA "Swayphics\Backups\Storage-$stamp"

    try {
        node .\storage-object-backup.mjs "$backupRoot"
        $backupExitCode = $LASTEXITCODE
        if ($backupExitCode -ne 0) {
            throw "Storage export failed. Do not use the output as a backup."
        }

        node .\storage-object-backup.mjs --verify "$backupRoot"
        $verifyExitCode = $LASTEXITCODE
        if ($verifyExitCode -ne 0) {
            throw "Storage backup verification failed. Do not use this output as a valid backup."
        }
    }
    finally {
        Remove-Item Env:SUPABASE_S3_ENDPOINT -ErrorAction SilentlyContinue
        Remove-Item Env:SUPABASE_S3_REGION -ErrorAction SilentlyContinue
        Remove-Item Env:SUPABASE_S3_ACCESS_KEY_ID -ErrorAction SilentlyContinue
        Remove-Item Env:SUPABASE_S3_SECRET_ACCESS_KEY -ErrorAction SilentlyContinue
    }

    Get-Content (Join-Path $backupRoot "backup-summary.json") | ConvertFrom-Json |
        Select-Object createdAt, bucketCount, objectCount, totalObjectBytes, manifestSha256

    Get-FileHash (Join-Path $backupRoot "manifest.jsonl") -Algorithm SHA256

The script checks bucket names and object counts/total byte sizes against the 14 December snapshot before downloading. It downloads objects sequentially to limit memory use. Each file is SHA-256 hashed while streamed to disk. The downloader compares the returned ETag and byte length with the listing, then re-lists each bucket after downloading and compares every key, size, ETag and last-modified timestamp to detect concurrent changes. Verification re-reads each local file, checks its size and SHA-256 against the manifest, and validates the manifest checksum.

A successful run against the current snapshot should report 6 buckets, 20 objects and 34,020,013 object bytes. If the source inventory legitimately changed, re-query and review it before updating the expected inventory. Do not override an unexplained difference.

BACKUP_INCOMPLETE.txt must be absent after a successful export. If the script exits with an error or that marker remains, the output is not a valid backup. Start a fresh run in a new timestamped output directory after resolving the cause. Do not overwrite or reuse a partial export.

## 6. Encrypt and create the off-site copy

The script does not encrypt its output. Before treating the backup as protected:

- Store it on an encrypted volume or in an encrypted archive protected by a strong, unique passphrase.
- Verify the encryption method and retain its recovery key/passphrase separately.
- Create a second encrypted copy in a different physical/off-site location. A second folder on the same laptop is not an off-site backup.
- Keep a retention record. Do not delete an older known-good copy until the newest backup and its second copy are verified.

Do not upload the backup directory to GitHub, a public file host or this conversation. Do not share the manifest; object keys can reveal private client and payment context.

## 7. Evidence to record

Keep a private backup log with:

- Backup timestamp and project reference.
- Script version and exact @aws-sdk/client-s3 version from npm.cmd list @aws-sdk/client-s3.
- Backup directory path and total directory size.
- Bucket count, object count and total object bytes from backup-summary.json.
- SHA-256 of manifest.jsonl and the verifier result.
- Encryption method, encrypted local/off-site locations and retention period.
- S3 access-key revocation date/time.

The object export is one component of the recovery set. A separate data-bearing PostgreSQL backup is still required for Storage metadata, application data, policies, functions and triggers. The earlier schema-only export is not a substitute for that data backup.

## 8. Restore drill is separate and not yet approved

This script intentionally has no restore mode. Do not restore into the live Swayphics project as a test.

The restore drill must use a disposable/isolated Supabase project and prove all of the following:

1. Database restoration succeeds, with appropriate Auth and Storage metadata, custom policies, triggers and application objects accounted for.
2. Bucket configurations match the source, including public/private state, file-size limits and allowed MIME types.
3. Every object listed in the manifest is uploaded to its exact original bucket/key.
4. Downloaded bytes from the isolated target match the manifest SHA-256, and object metadata such as content type and cache control is checked.
5. Public/private access behaves as expected without exposing private files.
6. Existing Insights community and Swayphics workflows still function.

Supabase's official migration guide demonstrates transferring object bytes separately after restoring database metadata. Any restore automation should be implemented and tested against an isolated target first. Do not insert or delete storage.objects rows directly with SQL to manipulate files; manage binary objects through Storage's supported API.

## 9. Current gate

**Production database migration remains blocked.** The Storage export has not been run, the data-bearing database backup has not been evidenced, no encrypted off-site copies have been confirmed, and no isolated restore drill has passed.

### Official Supabase references

- [Download Storage Objects](https://supabase.com/docs/guides/storage/management/download-objects)
- [S3 Authentication and access-key security](https://supabase.com/docs/guides/storage/s3/authentication)
- [Backup and Restore using the CLI, including Storage object migration](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore)
- [Database Backups and plan coverage](https://supabase.com/docs/guides/platform/backups)
