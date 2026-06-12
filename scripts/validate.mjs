#!/usr/bin/env node
import fs from 'node:fs';
import {
  loadListings,
  loadScan,
  validateListing,
  validateMarketplace,
} from './lib/registry.mjs';
import { MARKETPLACE_FILE } from './lib/paths.mjs';
import { gradeAtLeast, LISTABLE_MIN_GRADE } from './lib/score.mjs';

let errors = 0;
const err = (msg) => { console.error(`✗ ${msg}`); errors++; };

const listings = loadListings();
if (!listings.length) err('no listings found in registry/listings');

const slugs = new Set();
for (const { file, slug, data } of listings) {
  // slug must match filename
  if (data.slug !== slug) err(`${slug}: "slug" field (${data.slug}) != filename`);
  if (slugs.has(data.slug)) err(`${slug}: duplicate slug`);
  slugs.add(data.slug);

  const { ok, errors: schemaErrors } = validateListing(data);
  if (!ok) {
    err(`${slug}: schema invalid`);
    for (const e of schemaErrors) console.error(`    ${e.instancePath} ${e.message}`);
    continue;
  }

  // Paid listings need a checkout URL once live (warn pre-deploy).
  if (data.pricing.tier === 'paid' && !data.pricing.checkoutUrl) {
    console.warn(`  ⚠ ${slug}: paid listing has no checkoutUrl yet (set at deploy).`);
  }

  // Listed + free items must have a passing scan whose SHA matches the pin.
  if (data.curation.status === 'listed' && data.marketplace.listed === true) {
    const scan = loadScan(slug);
    if (!scan) {
      err(`${slug}: listed but has no scan report (run npm run scan:all)`);
    } else {
      if (!gradeAtLeast(scan.grade, LISTABLE_MIN_GRADE)) {
        err(`${slug}: listed but scan grade ${scan.grade} is below ${LISTABLE_MIN_GRADE}`);
      }
      if (data.source.pinnedSha && scan.sourceSha && data.source.pinnedSha !== scan.sourceSha) {
        err(`${slug}: scan SHA ${scan.sourceSha?.slice(0, 8)} != pinned SHA ${data.source.pinnedSha.slice(0, 8)} (re-scan)`);
      }
    }
  }
}

// Validate the generated marketplace manifest.
if (fs.existsSync(MARKETPLACE_FILE)) {
  const manifest = JSON.parse(fs.readFileSync(MARKETPLACE_FILE, 'utf8'));
  const { ok, errors: mErrors } = validateMarketplace(manifest);
  if (!ok) {
    err('marketplace.json: schema invalid');
    for (const e of mErrors) console.error(`    ${e.instancePath} ${e.message}`);
  }
} else {
  err('marketplace.json not found (run npm run gen)');
}

if (errors) {
  console.error(`\n${errors} validation error(s).`);
  process.exit(1);
}
console.log(`✓ Validated ${listings.length} listing(s) and marketplace.json — all good.`);
