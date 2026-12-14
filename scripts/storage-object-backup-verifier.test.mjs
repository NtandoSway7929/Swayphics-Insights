import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { verifyBackup } from './storage-object-backup-verifier.mjs';

const expectedBuckets = [
  { name: 'public-assets', public: true, fileSizeLimit: null, allowedMimeTypes: null, objectCount: 1, totalBytes: 5 },
  { name: 'private-files', public: false, fileSizeLimit: 1024, allowedMimeTypes: ['application/pdf'], objectCount: 1, totalBytes: 3 },
];

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'swayphics-storage-verify-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const objects = [
    { bucket: 'public-assets', key: 'hero.png', bytes: Buffer.from('image') },
    { bucket: 'private-files', key: 'invoice.pdf', bytes: Buffer.from('pdf') },
  ];
  const records = [];
  for (const object of objects) {
    const identity = object.bucket + '\0' + object.key;
    const storageFile = createHash('sha256').update(identity).digest('hex') + '.bin';
    const directory = join(root, 'objects', object.bucket);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, storageFile), object.bytes);
    records.push({
      bucket: object.bucket, key: object.key, storageFile,
      sizeBytes: object.bytes.length,
      sha256: createHash('sha256').update(object.bytes).digest('hex'),
    });
  }
  const manifestPath = join(root, 'manifest.jsonl');
  const writeManifest = async (rows) => {
    const content = rows.map((row) => JSON.stringify(row)).join('\n') + (rows.length ? '\n' : '');
    await writeFile(manifestPath, content);
    return createHash('sha256').update(content).digest('hex');
  };
  const summary = {
    backupFormatVersion: 1, scriptVersion: 'test', projectRegion: 'eu-west-1',
    manifestFile: 'manifest.jsonl', bucketCount: 2, objectCount: 2, totalObjectBytes: 8,
    buckets: expectedBuckets.map((bucket) => ({
      ...bucket, actualObjectCount: bucket.objectCount, actualTotalBytes: bucket.totalBytes,
    })),
  };
  const writeSummary = async (rows = records, patch = {}) => {
    summary.manifestSha256 = await writeManifest(rows);
    await writeFile(join(root, 'backup-summary.json'), JSON.stringify({ ...summary, ...patch }));
  };
  await writeSummary();
  return { root, records, summary, writeManifest, writeSummary };
}

const silentLogger = { log() {} };

test('accepts a complete backup matching the approved inventory', async (t) => {
  const f = await fixture(t);
  const result = await verifyBackup(f.root, expectedBuckets, silentLogger);
  assert.deepEqual(
    { objectCount: result.objectCount, totalObjectBytes: result.totalObjectBytes, bucketCount: result.bucketCount },
    { objectCount: 2, totalObjectBytes: 8, bucketCount: 2 },
  );
});

test('rejects a missing bucket in the summary', async (t) => {
  const f = await fixture(t);
  await f.writeSummary(f.records, { bucketCount: 1, buckets: f.summary.buckets.slice(0, 1) });
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /complete expected bucket inventory/);
});

test('rejects an incomplete manifest even when its hash is updated', async (t) => {
  const f = await fixture(t);
  await f.writeSummary(f.records.slice(0, 1), { objectCount: 1, totalObjectBytes: 5 });
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /coverage does not match/);
});

test('rejects altered object bytes even when the manifest hash is current', async (t) => {
  const f = await fixture(t);
  await writeFile(join(f.root, 'objects', 'public-assets', f.records[0].storageFile), 'other');
  await f.writeSummary();
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /size mismatch|SHA-256 mismatch/);
});

test('rejects a duplicate bucket/key object record', async (t) => {
  const f = await fixture(t);
  await f.writeSummary([...f.records, f.records[0]], { objectCount: 3, totalObjectBytes: 13 });
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /object count does not match/);
  const duplicate = [...f.records, { ...f.records[0] }];
  await f.writeSummary(duplicate, { objectCount: 3, totalObjectBytes: 13 });
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /duplicate bucket\/key/);
});

test('rejects incorrect inventory totals in the summary', async (t) => {
  const f = await fixture(t);
  const buckets = f.summary.buckets.map((bucket) => ({ ...bucket }));
  buckets[0].totalBytes = 6;
  await f.writeSummary(f.records, { buckets });
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /approved snapshot/);
});

test('rejects a stale manifest checksum in the summary', async (t) => {
  const f = await fixture(t);
  await f.writeSummary();
  const summary = { ...f.summary, manifestSha256: '0'.repeat(64) };
  await writeFile(join(f.root, 'backup-summary.json'), JSON.stringify(summary));
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /Manifest SHA-256/);
});

test('rejects a backup still marked incomplete', async (t) => {
  const f = await fixture(t);
  await writeFile(join(f.root, 'BACKUP_INCOMPLETE.txt'), 'incomplete');
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /BACKUP_INCOMPLETE/);
});

test('rejects symlinked object files', async (t) => {
  const f = await fixture(t);
  const objectPath = join(f.root, 'objects', 'public-assets', f.records[0].storageFile);
  const original = objectPath + '.original';
  const { rename } = await import('node:fs/promises');
  await rename(objectPath, original);
  await symlink(original, objectPath);
  await f.writeSummary();
  await assert.rejects(verifyBackup(f.root, expectedBuckets, silentLogger), /regular file/);
});
