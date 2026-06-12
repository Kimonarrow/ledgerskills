#!/usr/bin/env node
import path from 'node:path';
import { loadListings, loadListing, loadScan, writeScan, validateScan } from './lib/registry.mjs';
import { resolveSource } from './lib/resolve.mjs';
import { runScan } from './lib/scanner.mjs';
import { gradeAtLeast, LISTABLE_MIN_GRADE } from './lib/score.mjs';

const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const valueOf = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : null;
};

const runMcpScan = has('--mcp-scan');

// Fixed timestamp for deterministic output unless overridden.
const NOW = process.env.SCAN_TIMESTAMP || new Date(0).toISOString();
function timestamp() {
  // Allow real time only when explicitly requested (keeps CI diffs stable otherwise).
  return process.env.SCAN_USE_REAL_TIME ? new Date().toISOString() : NOW;
}

function appendHistory(prev, entry) {
  const history = (prev && prev.history) ? [...prev.history] : [];
  const last = history[history.length - 1];
  if (!last || last.sha !== entry.sha || last.score !== entry.score) {
    history.push(entry);
  }
  return history.slice(-50);
}

async function scanOne(slug, data) {
  const { dir, sha } = await resolveSource(slug, data);
  const result = runScan(dir, { runMcpScan });
  const prev = loadScan(slug);
  const scannedAt = timestamp();

  const report = {
    schemaVersion: 1,
    slug,
    scannedAt,
    sourceSha: sha,
    score: result.score,
    grade: result.grade,
    checks: result.checks,
    files: result.files,
    drift: {
      pinnedSha: sha,
      upstreamHeadSha: prev?.drift?.upstreamHeadSha ?? null,
      status: sha ? (prev?.drift?.status ?? 'unknown') : 'not-applicable',
      checkedAt: prev?.drift?.checkedAt ?? scannedAt,
    },
    history: appendHistory(prev, { scannedAt, sha, score: result.score, grade: result.grade }),
  };

  const { ok, errors } = validateScan(report);
  if (!ok) {
    console.error(`✗ ${slug}: scan report failed schema validation`, errors);
    return { slug, ...result, valid: false };
  }
  writeScan(slug, report);
  return { slug, ...result, valid: true };
}

// --- Fixture mode: scan an arbitrary dir, assert it FAILS (pipeline self-test).
if (has('--fixture')) {
  const fixtureRoot = valueOf('--fixture');
  const abs = path.resolve(fixtureRoot);
  const result = runScan(abs, { runMcpScan });
  const fired = result.checks.filter((c) => c.status === 'fail' || c.status === 'warn');
  console.log(`Fixture ${fixtureRoot}: score ${result.score} grade ${result.grade}`);
  for (const c of fired) {
    console.log(`  ${c.status.toUpperCase()} ${c.id}: ${(c.findings || []).length} finding(s)`);
  }
  if (has('--expect-fail')) {
    const tripped = !gradeAtLeast(result.grade, LISTABLE_MIN_GRADE) || fired.length > 0;
    if (!tripped) {
      console.error('✗ FIXTURE SELF-TEST FAILED: bad skill was not flagged. Scanner is broken.');
      process.exit(1);
    }
    console.log('✓ Fixture self-test passed: scanner flagged the bad skill.');
  }
  process.exit(0);
}

const targets = has('--all')
  ? loadListings()
  : (valueOf('--slug') ? [loadListing(valueOf('--slug'))].filter(Boolean) : loadListings());

if (!targets.length) {
  console.log('No listings to scan.');
  process.exit(0);
}

let failures = 0;
for (const { slug, data } of targets) {
  try {
    const r = await scanOne(slug, data);
    const flagged = gradeAtLeast(r.grade, LISTABLE_MIN_GRADE) ? '' : '  ⚠ below listable grade';
    console.log(`${r.grade} ${String(r.score).padStart(3)} ${slug}${flagged}`);
    if (!r.valid) failures++;
  } catch (err) {
    console.error(`✗ ${slug}: ${err.message}`);
    failures++;
  }
}
console.log(`\nScanned ${targets.length} listing(s), ${failures} failure(s).`);
process.exit(failures ? 1 : 0);
