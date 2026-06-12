#!/usr/bin/env node
import fs from 'node:fs';
import { loadListings, loadBrand } from './lib/registry.mjs';
import { MARKETPLACE_FILE } from './lib/paths.mjs';

const args = process.argv.slice(2);
const checkMode = args.includes('--check');

const brand = loadBrand();

// Build a deterministic plugin entry per listed, free, listable listing.
function pluginEntry(slug, data) {
  const src = data.source;
  const entry = { name: data.name };

  if (src.kind === 'first-party') {
    // localPath points at the plugin dir relative to repo root, e.g. plugins/audit-essentials
    entry.source = './' + src.localPath.replace(/^\.?\//, '').replace(/\\/g, '/');
  } else if (src.kind === 'github') {
    entry.source = { source: 'github', repo: src.repo, sha: src.pinnedSha };
  } else if (src.kind === 'git-subdir') {
    entry.source = { source: 'git-subdir', url: `https://github.com/${src.repo}.git`, path: src.path, ref: src.pinnedSha };
  } else {
    return null; // private/unknown never goes in the public marketplace
  }

  if (data.summary) entry.description = data.summary;
  if (data.categories?.[0]) entry.category = data.categories[0];
  if (src.license) entry.license = src.license;
  if (data.tags?.length) entry.keywords = data.tags;
  // strict:false lets our entry fully define a plugin whose upstream repo
  // has no plugin.json — required to curate third-party skill repos.
  if (data.marketplace.strict === false) entry.strict = false;
  return entry;
}

// Group first-party plugin listings by their plugin directory so each plugin
// appears once (multiple skills live inside one plugin).
const seen = new Set();
const plugins = [];
for (const { slug, data } of loadListings()) {
  if (data.pricing.tier !== 'free') continue;
  if (data.curation.status !== 'listed') continue;
  if (data.marketplace.listed !== true) continue;

  const entry = pluginEntry(slug, data);
  if (!entry) continue;

  // dedupe first-party plugins by source path; third-party by name
  const key = typeof entry.source === 'string' ? entry.source : entry.name;
  if (seen.has(key)) continue;
  seen.add(key);
  plugins.push(entry);
}

plugins.sort((a, b) => a.name.localeCompare(b.name));

const manifest = {
  name: brand.marketplaceName,
  owner: brand.owner,
  metadata: {
    description: brand.tagline,
    version: '1.0.0',
  },
  plugins,
};

const json = JSON.stringify(manifest, null, 2) + '\n';

if (checkMode) {
  const current = fs.existsSync(MARKETPLACE_FILE) ? fs.readFileSync(MARKETPLACE_FILE, 'utf8') : '';
  if (current !== json) {
    console.error('✗ marketplace.json is stale. Run `npm run gen` and commit the result.');
    process.exit(1);
  }
  console.log('✓ marketplace.json is up to date.');
  process.exit(0);
}

fs.mkdirSync(MARKETPLACE_FILE.replace(/[\\/]marketplace\.json$/, ''), { recursive: true });
fs.writeFileSync(MARKETPLACE_FILE, json);
console.log(`✓ Wrote ${MARKETPLACE_FILE} with ${plugins.length} plugin(s).`);
