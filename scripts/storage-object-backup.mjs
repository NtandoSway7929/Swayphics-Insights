import { GetObjectCommand, ListBucketsCommand, ListObjectsV2Command, S3Client } from '@aws-sdk/client-s3';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, readFile, stat, unlink, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const SCRIPT_VERSION = '1.0.0';

// Read-only database inventory snapshot captured on 14 December 2026.
// Preflight aborts if bucket names, object counts, or aggregate bytes differ.
const EXPECTED_BUCKETS = [
  { name: 'portfolio', public: true, fileSizeLimit: null, allowedMimeTypes: null, createdAt: '2026-08-26T15:59:07.823221Z', updatedAt: '2026-08-26T15:59:07.823221Z', objectCount: 11, totalBytes: 20773708 },
  { name: 'swayphics-budget-receipts', public: false, fileSizeLimit: 10485760, allowedMimeTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'], createdAt: '2026-11-18T07:46:18.942478Z', updatedAt: '2026-11-18T07:46:18.942478Z', objectCount: 0, totalBytes: 0 },
  { name: 'swayphics-client-files', public: false, fileSizeLimit: null, allowedMimeTypes: null, createdAt: '2026-09-20T02:20:10.076407Z', updatedAt: '2026-09-20T02:20:10.076407Z', objectCount: 2, totalBytes: 7874066 },
  { name: 'swayphics-email-attachments', public: false, fileSizeLimit: 10485760, allowedMimeTypes: null, createdAt: '2026-11-07T06:20:37.461267Z', updatedAt: '2026-11-07T06:20:37.461267Z', objectCount: 4, totalBytes: 4618613 },
  { name: 'swayphics-payment-proofs', public: false, fileSizeLimit: 5242880, allowedMimeTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'], createdAt: '2026-11-13T08:42:21.294260Z', updatedAt: '2026-11-13T08:42:21.294260Z', objectCount: 1, totalBytes: 749671 },
  { name: 'swayphics-payment-receipts', public: false, fileSizeLimit: 2097152, allowedMimeTypes: ['application/pdf'], createdAt: '2026-11-22T01:58:32.258666Z', updatedAt: '2026-11-22T01:58:32.258666Z', objectCount: 2, totalBytes: 3955 },
];

function requiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error('Missing required environment variable: ' + name);
  return value;
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

async function hashFile(filePath) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(filePath)) hash.update(chunk);
  return hash.digest('hex');
}

async function listBucketObjects(client, bucketName) {
  const objects = [];
  let continuationToken;
  do {
    const page = await client.send(new ListObjectsV2Command({
      Bucket: bucketName,
      MaxKeys: 1000,
      ...(continuationToken ? { ContinuationToken: continuationToken } : {}),
    }));
    for (const item of page.Contents ?? []) {
      if (typeof item.Key !== 'string' || item.Key.length === 0) throw new Error('Invalid object key returned for bucket ' + bucketName + '.');
      if (!Number.isSafeInteger(item.Size) || item.Size < 0) throw new Error('Invalid object size returned for bucket ' + bucketName + '.');
      objects.push({
        key: item.Key,
        size: item.Size,
        etag: item.ETag ?? null,
        lastModified: item.LastModified?.toISOString() ?? null,
      });
    }
    if (page.IsTruncated) {
      if (!page.NextContinuationToken) throw new Error('Missing pagination token for bucket ' + bucketName + '.');
      continuationToken = page.NextContinuationToken;
    } else {
      continuationToken = undefined;
    }
  } while (continuationToken);
  return objects;
}

async function downloadObject(client, bucketName, listed, objectsDir) {
  const storageFile = sha256(bucketName + '\0' + listed.key) + '.bin';
  const filePath = join(objectsDir, storageFile);
  const response = await client.send(new GetObjectCommand({ Bucket: bucketName, Key: listed.key }));
  if (!response.Body) throw new Error('No content stream returned for an object in ' + bucketName + '.');
  if (listed.etag && response.ETag && listed.etag !== response.ETag) {
    throw new Error('Object changed between listing and download in ' + bucketName + '.');
  }
  if (Number.isSafeInteger(response.ContentLength) && response.ContentLength !== listed.size) {
    throw new Error('Object size changed between listing and download in ' + bucketName + '.');
  }

  const hash = createHash('sha256');
  let bytesWritten = 0;
  const digestStream = new Transform({
    transform(chunk, _encoding, callback) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      hash.update(buffer);
      bytesWritten += buffer.length;
      callback(null, buffer);
    },
  });
  await pipeline(response.Body, digestStream, createWriteStream(filePath, { flags: 'wx' }));
  if (bytesWritten !== listed.size) throw new Error('Downloaded byte count mismatch in bucket ' + bucketName + '.');

  return {
    bucket: bucketName,
    key: listed.key,
    storageFile,
    sizeBytes: bytesWritten,
    sha256: hash.digest('hex'),
    etag: listed.etag,
    lastModified: listed.lastModified,
    versionId: response.VersionId ?? null,
    contentType: response.ContentType ?? null,
    cacheControl: response.CacheControl ?? null,
    contentDisposition: response.ContentDisposition ?? null,
    contentEncoding: response.ContentEncoding ?? null,
    contentLanguage: response.ContentLanguage ?? null,
    expires: response.Expires?.toISOString() ?? null,
    metadata: response.Metadata ?? {},
  };
}

async function verifyBackup(argument) {
  const root = resolve(argument);
  const marker = join(root, 'BACKUP_INCOMPLETE.txt');
  const manifestPath = join(root, 'manifest.jsonl');
  const summaryPath = join(root, 'backup-summary.json');

  await stat(root);
  await stat(manifestPath);
  await stat(summaryPath);
  try {
    await stat(marker);
    throw new Error('BACKUP_INCOMPLETE.txt exists. The export did not complete.');
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }

  const summary = JSON.parse(await readFile(summaryPath, 'utf8'));
  if (
    summary.backupFormatVersion !== 1 ||
    typeof summary.scriptVersion !== 'string' ||
    summary.projectRegion !== 'eu-west-1' ||
    summary.manifestFile !== 'manifest.jsonl' ||
    !Number.isSafeInteger(summary.bucketCount) ||
    !Number.isSafeInteger(summary.objectCount) ||
    !Number.isSafeInteger(summary.totalObjectBytes) ||
    !Array.isArray(summary.buckets)
  ) {
    throw new Error('Backup summary is missing valid format, source, or inventory metadata.');
  }

  const expectedByName = new Map(EXPECTED_BUCKETS.map((bucket) => [bucket.name, bucket]));
  if (summary.bucketCount !== EXPECTED_BUCKETS.length || summary.buckets.length !== EXPECTED_BUCKETS.length) {
    throw new Error('Backup summary does not contain the complete expected bucket inventory.');
  }
  const summaryBucketNames = new Set();
  for (const bucket of summary.buckets) {
    const expected = expectedByName.get(bucket.name);
    if (!expected || summaryBucketNames.has(bucket.name)) {
      throw new Error('Backup summary contains an unknown or duplicate bucket.');
    }
    summaryBucketNames.add(bucket.name);
    if (
      bucket.public !== expected.public ||
      bucket.objectCount !== expected.objectCount ||
      bucket.totalBytes !== expected.totalBytes ||
      bucket.actualObjectCount !== expected.objectCount ||
      bucket.actualTotalBytes !== expected.totalBytes ||
      bucket.fileSizeLimit !== expected.fileSizeLimit ||
      JSON.stringify(bucket.allowedMimeTypes) !== JSON.stringify(expected.allowedMimeTypes)
    ) {
      throw new Error('Backup summary inventory does not match the approved snapshot for ' + bucket.name + '.');
    }
  }

  const manifestHash = await hashFile(manifestPath);
  if (manifestHash !== summary.manifestSha256) throw new Error('Manifest SHA-256 does not match the summary.');

  const lines = (await readFile(manifestPath, 'utf8')).split(/\r?\n/).filter(Boolean);
  const records = lines.map((line) => JSON.parse(line));
  if (records.length !== summary.objectCount) throw new Error('Manifest object count does not match the summary.');

  if (records.length !== summary.objectCount) throw new Error('Backup summary object count is inconsistent.');

  const knownBuckets = new Set(EXPECTED_BUCKETS.map((bucket) => bucket.name));
  const seen = new Set();
  const bucketCounts = new Map(EXPECTED_BUCKETS.map((bucket) => [bucket.name, 0]));
  const bucketBytes = new Map(EXPECTED_BUCKETS.map((bucket) => [bucket.name, 0]));
  let verifiedBytes = 0;
  for (const record of records) {
    if (!knownBuckets.has(record.bucket) || typeof record.key !== 'string' || !record.key) {
      throw new Error('Manifest contains an invalid bucket or key.');
    }
    if (!Number.isSafeInteger(record.sizeBytes) || record.sizeBytes < 0 || !/^[a-f0-9]{64}$/.test(record.sha256)) {
      throw new Error('Manifest contains invalid size or checksum metadata.');
    }
    const identity = record.bucket + '\0' + record.key;
    if (seen.has(identity)) throw new Error('Manifest contains a duplicate bucket/key pair.');
    seen.add(identity);
    bucketCounts.set(record.bucket, bucketCounts.get(record.bucket) + 1);
    bucketBytes.set(record.bucket, bucketBytes.get(record.bucket) + record.sizeBytes);
    const expectedName = sha256(identity) + '.bin';
    if (record.storageFile !== expectedName) throw new Error('Manifest filename does not match its bucket/key identity.');

    const filePath = join(root, 'objects', record.bucket, record.storageFile);
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('Stored object is not a regular file in bucket ' + record.bucket + '.');
    if (info.size !== record.sizeBytes) throw new Error('Stored file size mismatch in bucket ' + record.bucket + '.');
    if (await hashFile(filePath) !== record.sha256) throw new Error('Stored file SHA-256 mismatch in bucket ' + record.bucket + '.');
    verifiedBytes += info.size;
  }

  for (const expected of EXPECTED_BUCKETS) {
    if (bucketCounts.get(expected.name) !== expected.objectCount || bucketBytes.get(expected.name) !== expected.totalBytes) {
      throw new Error('Manifest coverage does not match the approved object inventory for ' + expected.name + '.');
    }
  }
  const expectedTotalBytes = EXPECTED_BUCKETS.reduce((sum, bucket) => sum + bucket.totalBytes, 0);
  const expectedTotalObjects = EXPECTED_BUCKETS.reduce((sum, bucket) => sum + bucket.objectCount, 0);
  if (records.length !== expectedTotalObjects || verifiedBytes !== expectedTotalBytes || summary.totalObjectBytes !== expectedTotalBytes) {
    throw new Error('Verified object totals do not match the approved inventory snapshot.');
  }
  console.log('Verification passed: ' + records.length + ' objects, ' + verifiedBytes + ' bytes, ' + summary.bucketCount + ' buckets.');
  console.log('Manifest SHA-256: ' + manifestHash);
  console.log('Encryption is not checked by this verifier.');
}

async function exportBackup(argument) {
  const endpoint = requiredEnv('SUPABASE_S3_ENDPOINT').replace(/\/$/, '');
  const region = requiredEnv('SUPABASE_S3_REGION');
  const accessKeyId = requiredEnv('SUPABASE_S3_ACCESS_KEY_ID');
  const secretAccessKey = requiredEnv('SUPABASE_S3_SECRET_ACCESS_KEY');
  const endpointUrl = new URL(endpoint);
  const expectedHost = 'sqifhribgsqfaxgtobsa.storage.supabase.co';
  if (endpointUrl.protocol !== 'https:' || endpointUrl.hostname !== expectedHost || endpointUrl.pathname !== '/storage/v1/s3') {
    throw new Error('Use the direct HTTPS Storage S3 endpoint for the Swayphics Web source project, copied from its Supabase Dashboard.');
  }
  if (region !== 'eu-west-1') {
    throw new Error('The source project region must be eu-west-1.');
  }

  const root = resolve(argument);
  const client = new S3Client({
    endpoint,
    region,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
    maxAttempts: 4,
  });
  let rootCreated = false;

  try {
    await mkdir(dirname(root), { recursive: true });
    await mkdir(root, { recursive: false });
    rootCreated = true;
    const marker = join(root, 'BACKUP_INCOMPLETE.txt');
    const manifestPath = join(root, 'manifest.jsonl');
    await writeFile(marker, 'This backup is incomplete until the export finishes and removes this marker.\n', { flag: 'wx' });
    await writeFile(manifestPath, '', { flag: 'wx' });

    console.log('Checking bucket inventory...');
    const bucketResponse = await client.send(new ListBucketsCommand({}));
    const actualNames = (bucketResponse.Buckets ?? []).map((bucket) => bucket.Name).filter(Boolean).sort();
    const expectedNames = EXPECTED_BUCKETS.map((bucket) => bucket.name).sort();
    if (JSON.stringify(actualNames) !== JSON.stringify(expectedNames)) {
      throw new Error('Bucket inventory changed. Reconcile the live inventory before exporting.');
    }

    const inventory = [];
    for (const bucket of EXPECTED_BUCKETS) {
      console.log('Listing ' + bucket.name + '...');
      const objects = await listBucketObjects(client, bucket.name);
      const bytes = objects.reduce((sum, object) => sum + object.size, 0);
      if (objects.length !== bucket.objectCount || bytes !== bucket.totalBytes) {
        throw new Error('Inventory changed in ' + bucket.name + ': expected ' + bucket.objectCount + ' objects / ' + bucket.totalBytes + ' bytes; found ' + objects.length + ' / ' + bytes + '. Reconcile before export.');
      }
      inventory.push({ ...bucket, actualObjectCount: objects.length, actualTotalBytes: bytes, objects });
    }

    const objectCount = inventory.reduce((sum, bucket) => sum + bucket.objects.length, 0);
    const totalBytes = inventory.reduce((sum, bucket) => sum + bucket.actualTotalBytes, 0);
    console.log('Preflight passed: ' + inventory.length + ' buckets, ' + objectCount + ' objects, ' + totalBytes + ' bytes.');

    for (const bucket of inventory) {
      const objectsDir = join(root, 'objects', bucket.name);
      await mkdir(objectsDir, { recursive: true });
      let completed = 0;
      for (const object of bucket.objects) {
        const record = await downloadObject(client, bucket.name, object, objectsDir);
        await writeFile(manifestPath, JSON.stringify(record) + '\n', { flag: 'a' });
        completed += 1;
      }
      console.log(bucket.name + ': ' + completed + ' of ' + bucket.objects.length + ' objects downloaded.');

      // Re-list after download to detect concurrent inserts, deletes, renames, or updates.
      const afterDownload = await listBucketObjects(client, bucket.name);
      const fingerprint = (items) => items
        .map(({ key, size, etag, lastModified }) => ({ key, size, etag, lastModified }))
        .sort((a, b) => a.key.localeCompare(b.key));
      if (JSON.stringify(fingerprint(bucket.objects)) !== JSON.stringify(fingerprint(afterDownload))) {
        throw new Error('Object inventory changed while backing up ' + bucket.name + '. Discard this incomplete output and retry during a quiet period.');
      }
    }

    const manifestSha256 = await hashFile(manifestPath);
    const summary = {
      backupFormatVersion: 1,
      scriptVersion: SCRIPT_VERSION,
      createdAt: new Date().toISOString(),
      source: 'Supabase Storage S3 API',
      projectRegion: region,
      bucketCount: inventory.length,
      objectCount,
      totalObjectBytes: totalBytes,
      buckets: inventory.map(({ objects, ...bucket }) => bucket),
      manifestFile: 'manifest.jsonl',
      manifestSha256,
      note: 'Object bytes only. Database and Storage metadata require a separate PostgreSQL backup. This directory is not encrypted.',
    };
    await writeFile(join(root, 'backup-summary.json'), JSON.stringify(summary, null, 2) + '\n', { flag: 'wx' });
    await writeFile(join(root, 'README-RESTORE.txt'), [
      'Swayphics Storage object backup',
      '',
      'Original bucket/key pairs and object metadata are in manifest.jsonl.',
      'Object bytes are under objects/<bucket>/<sha256-of-bucket-and-key>.bin.',
      'This script does not encrypt or restore objects.',
      'Do not upload this directory to GitHub or share it in chat.',
      'Restore must be tested against an isolated Supabase project.',
    ].join('\n') + '\n', { flag: 'wx' });
    await unlink(marker);
    console.log('Export completed: ' + objectCount + ' objects, ' + totalBytes + ' bytes, ' + inventory.length + ' buckets.');
    console.log('Manifest SHA-256: ' + manifestSha256);
    console.log('Output is not encrypted. Encrypt it before off-device storage.');
  } catch (error) {
    if (rootCreated) {
      try {
        await writeFile(join(root, 'BACKUP_INCOMPLETE.txt'), 'Export incomplete: ' + (error?.message ?? 'Unknown error') + '\n', { flag: 'w' });
      } catch {
        // Do not hide the original export failure.
      }
    }
    throw error;
  } finally {
    client.destroy();
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--verify' && args[1]) {
    await verifyBackup(args[1]);
    return;
  }
  if (!args[0] || args[0] === '--verify') {
    throw new Error('Usage: node storage-object-backup.mjs <new-output-directory> OR node storage-object-backup.mjs --verify <backup-directory>');
  }
  await exportBackup(args[0]);
}

main().catch((error) => {
  console.error('Storage backup failed: ' + (error?.message ?? 'Unknown error'));
  console.error('Do not use this output while BACKUP_INCOMPLETE.txt exists.');
  process.exitCode = 1;
});
