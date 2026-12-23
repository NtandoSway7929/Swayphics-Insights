import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { lstat, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

async function hashFile(filePath) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(filePath)) hash.update(chunk);
  return hash.digest('hex');
}

async function requireRegularFile(filePath, label) {
  const info = await lstat(filePath);
  if (!info.isFile() || info.isSymbolicLink()) {
    throw new Error(label + ' must be a regular file, not a symlink or special file.');
  }
  return info;
}

export async function verifyBackup(argument, expectedBuckets, logger = console) {
  if (!Array.isArray(expectedBuckets) || expectedBuckets.length === 0) {
    throw new Error('An approved expected-bucket inventory is required.');
  }
  const root = resolve(argument);
  const marker = join(root, 'BACKUP_INCOMPLETE.txt');
  const manifestPath = join(root, 'manifest.jsonl');
  const summaryPath = join(root, 'backup-summary.json');

  const rootInfo = await lstat(root);
  if (!rootInfo.isDirectory() || rootInfo.isSymbolicLink()) throw new Error('Backup path must be a real directory.');
  await requireRegularFile(manifestPath, 'Manifest');
  await requireRegularFile(summaryPath, 'Backup summary');
  try {
    await lstat(marker);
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
  ) throw new Error('Backup summary is missing valid format, source, or inventory metadata.');

  const expectedByName = new Map(expectedBuckets.map((bucket) => [bucket.name, bucket]));
  if (expectedByName.size !== expectedBuckets.length) throw new Error('Expected inventory contains duplicate bucket names.');
  if (summary.bucketCount !== expectedBuckets.length || summary.buckets.length !== expectedBuckets.length) {
    throw new Error('Backup summary does not contain the complete expected bucket inventory.');
  }
  const summaryBucketNames = new Set();
  for (const bucket of summary.buckets) {
    const expected = expectedByName.get(bucket.name);
    if (!expected || summaryBucketNames.has(bucket.name)) throw new Error('Backup summary contains an unknown or duplicate bucket.');
    summaryBucketNames.add(bucket.name);
    if (
      bucket.public !== expected.public ||
      bucket.objectCount !== expected.objectCount ||
      bucket.totalBytes !== expected.totalBytes ||
      bucket.actualObjectCount !== expected.objectCount ||
      bucket.actualTotalBytes !== expected.totalBytes ||
      bucket.fileSizeLimit !== expected.fileSizeLimit ||
      JSON.stringify(bucket.allowedMimeTypes) !== JSON.stringify(expected.allowedMimeTypes)
    ) throw new Error('Backup summary inventory does not match the approved snapshot for ' + bucket.name + '.');
  }

  const manifestHash = await hashFile(manifestPath);
  if (manifestHash !== summary.manifestSha256) throw new Error('Manifest SHA-256 does not match the summary.');
  const lines = (await readFile(manifestPath, 'utf8')).split(/\r?\n/).filter(Boolean);
  const records = lines.map((line) => JSON.parse(line));
  if (records.length !== summary.objectCount) throw new Error('Manifest object count does not match the summary.');

  const seen = new Set();
  const bucketCounts = new Map(expectedBuckets.map((bucket) => [bucket.name, 0]));
  const bucketBytes = new Map(expectedBuckets.map((bucket) => [bucket.name, 0]));
  let verifiedBytes = 0;
  for (const record of records) {
    if (!expectedByName.has(record.bucket) || typeof record.key !== 'string' || !record.key) {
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
    if (record.storageFile !== sha256(identity) + '.bin') throw new Error('Manifest filename does not match its bucket/key identity.');

    const filePath = join(root, 'objects', record.bucket, record.storageFile);
    const info = await requireRegularFile(filePath, 'Stored object');
    if (info.size !== record.sizeBytes) throw new Error('Stored file size mismatch in bucket ' + record.bucket + '.');
    if (await hashFile(filePath) !== record.sha256) throw new Error('Stored file SHA-256 mismatch in bucket ' + record.bucket + '.');
    verifiedBytes += info.size;
  }

  for (const expected of expectedBuckets) {
    if (bucketCounts.get(expected.name) !== expected.objectCount || bucketBytes.get(expected.name) !== expected.totalBytes) {
      throw new Error('Manifest coverage does not match the approved object inventory for ' + expected.name + '.');
    }
  }
  const expectedTotalBytes = expectedBuckets.reduce((sum, bucket) => sum + bucket.totalBytes, 0);
  const expectedTotalObjects = expectedBuckets.reduce((sum, bucket) => sum + bucket.objectCount, 0);
  if (records.length !== expectedTotalObjects || verifiedBytes !== expectedTotalBytes || summary.totalObjectBytes !== expectedTotalBytes) {
    throw new Error('Verified object totals do not match the approved inventory snapshot.');
  }
  logger.log('Verification passed: ' + records.length + ' objects, ' + verifiedBytes + ' bytes, ' + summary.bucketCount + ' buckets.');
  logger.log('Manifest SHA-256: ' + manifestHash);
  logger.log('Encryption is not checked by this verifier.');
  return { objectCount: records.length, totalObjectBytes: verifiedBytes, bucketCount: summary.bucketCount, manifestSha256: manifestHash };
}
