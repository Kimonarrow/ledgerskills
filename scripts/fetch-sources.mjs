#!/usr/bin/env node
import { loadListings, loadListing } from './lib/registry.mjs';
import { resolveSource } from './lib/resolve.mjs';

const args = process.argv.slice(2);
const slugArg = (() => {
  const i = args.indexOf('--slug');
  return i >= 0 ? args[i + 1] : null;
})();

const listings = slugArg
  ? [loadListing(slugArg)].filter(Boolean)
  : loadListings();

if (!listings.length) {
  console.log('No listings to fetch.');
  process.exit(0);
}

let ok = 0;
let fail = 0;
for (const { slug, data } of listings) {
  if (data.source.kind === 'first-party' || data.source.kind === 'private') {
    console.log(`• ${slug}: local source (no fetch)`);
    ok++;
    continue;
  }
  try {
    const { dir } = await resolveSource(slug, data);
    console.log(`✓ ${slug}: fetched ${data.source.repo}@${data.source.pinnedSha.slice(0, 8)} → ${dir}`);
    ok++;
  } catch (err) {
    console.error(`✗ ${slug}: ${err.message}`);
    fail++;
  }
}
console.log(`\nFetched ${ok} source(s), ${fail} failure(s).`);
process.exit(fail ? 1 : 0);
