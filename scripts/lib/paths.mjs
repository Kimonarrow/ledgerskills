import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));

export const ROOT = path.resolve(here, '..', '..');
export const REGISTRY = path.join(ROOT, 'registry');
export const LISTINGS_DIR = path.join(REGISTRY, 'listings');
export const SCANS_DIR = path.join(REGISTRY, 'scans');
export const COMPARISONS_DIR = path.join(REGISTRY, 'comparisons');
export const SCHEMA_DIR = path.join(REGISTRY, 'schema');
export const PLUGINS_DIR = path.join(ROOT, 'plugins');
export const CACHE_DIR = path.join(ROOT, '.cache', 'sources');
export const MARKETPLACE_FILE = path.join(ROOT, '.claude-plugin', 'marketplace.json');
export const BRAND_FILE = path.join(ROOT, 'config', 'brand.json');
export const REVIEW_QUEUE_FILE = path.join(REGISTRY, 'review-queue.json');
