import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { LISTINGS_DIR, SCANS_DIR, SCHEMA_DIR, BRAND_FILE } from './paths.mjs';

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

export const schemas = {
  listing: ajv.compile(readJson(path.join(SCHEMA_DIR, 'listing.schema.json'))),
  scan: ajv.compile(readJson(path.join(SCHEMA_DIR, 'scan.schema.json'))),
  marketplace: ajv.compile(readJson(path.join(SCHEMA_DIR, 'marketplace.schema.json'))),
};

export function loadBrand() {
  return readJson(BRAND_FILE);
}

export function listListingFiles() {
  if (!fs.existsSync(LISTINGS_DIR)) return [];
  return fs
    .readdirSync(LISTINGS_DIR)
    .filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'))
    .map((f) => path.join(LISTINGS_DIR, f))
    .sort();
}

export function loadListings() {
  return listListingFiles().map((file) => {
    const data = YAML.parse(fs.readFileSync(file, 'utf8'));
    return { file, slug: path.basename(file).replace(/\.ya?ml$/, ''), data };
  });
}

export function loadListing(slug) {
  for (const ext of ['yaml', 'yml']) {
    const file = path.join(LISTINGS_DIR, `${slug}.${ext}`);
    if (fs.existsSync(file)) {
      return { file, slug, data: YAML.parse(fs.readFileSync(file, 'utf8')) };
    }
  }
  return null;
}

export function scanPath(slug) {
  return path.join(SCANS_DIR, `${slug}.json`);
}

export function loadScan(slug) {
  const file = scanPath(slug);
  return fs.existsSync(file) ? readJson(file) : null;
}

export function writeScan(slug, report) {
  fs.mkdirSync(SCANS_DIR, { recursive: true });
  fs.writeFileSync(scanPath(slug), JSON.stringify(report, null, 2) + '\n');
}

export function validateListing(data) {
  const ok = schemas.listing(data);
  return { ok, errors: ok ? [] : schemas.listing.errors };
}

export function validateScan(data) {
  const ok = schemas.scan(data);
  return { ok, errors: ok ? [] : schemas.scan.errors };
}

export function validateMarketplace(data) {
  const ok = schemas.marketplace(data);
  return { ok, errors: ok ? [] : schemas.marketplace.errors };
}
