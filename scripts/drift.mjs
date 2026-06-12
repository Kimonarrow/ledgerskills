#!/usr/bin/env node
import fs from 'node:fs';
import { loadListings, loadScan, writeScan } from './lib/registry.mjs';
import { getHeadSha } from './lib/github.mjs';
import { REVIEW_QUEUE_FILE } from './lib/paths.mjs';

const NOW = process.env.SCAN_USE_REAL_TIME ? new Date().toISOString() : new Date(0).toISOString();
const drifted = [];

for (const { slug, data } of loadListings()) {
  const src = data.source;
  if (src.kind !== 'github' && src.kind !== 'git-subdir') continue;

  const scan = loadScan(slug);
  if (!scan) {
    console.log(`• ${slug}: no scan yet, skipping drift`);
    continue;
  }
  try {
    const head = await getHeadSha(src.repo, src.ref || 'HEAD');
    const status = head === src.pinnedSha ? 'in-sync' : 'drifted';
    scan.drift = { pinnedSha: src.pinnedSha, upstreamHeadSha: head, status, checkedAt: NOW };
    writeScan(slug, scan);
    if (status === 'drifted') {
      drifted.push({ slug, repo: src.repo, pinnedSha: src.pinnedSha, upstreamHeadSha: head });
      console.log(`⚠ ${slug}: DRIFTED ${src.pinnedSha.slice(0, 8)} → ${head.slice(0, 8)}`);
    } else {
      console.log(`✓ ${slug}: in sync`);
    }
  } catch (err) {
    console.error(`✗ ${slug}: ${err.message}`);
  }
}

fs.writeFileSync(
  REVIEW_QUEUE_FILE,
  JSON.stringify({ generatedAt: NOW, drifted }, null, 2) + '\n'
);
console.log(`\n${drifted.length} listing(s) need re-review. Wrote ${REVIEW_QUEUE_FILE}.`);
