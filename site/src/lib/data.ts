import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

export interface Brand {
  brand: string;
  marketplaceName: string;
  githubOwner: string;
  publicRepo: string;
  privateRepo: string;
  privateMarketplaceName: string;
  siteUrl: string;
  tagline: string;
  owner: { name: string };
  buttondownUsername: string;
  social: { x: string };
}

export const brand: Brand = JSON.parse(
  fs.readFileSync(path.join(root, 'config', 'brand.json'), 'utf8')
);

export interface Category {
  id: string;
  title: string;
  blurb: string;
}

export function loadCategories(): Record<string, { title: string; blurb: string }> {
  const file = path.join(root, 'registry', 'categories.yaml');
  return YAML.parse(fs.readFileSync(file, 'utf8'));
}

export const CATEGORY_ORDER = ['audit', 'accounting', 'fpa', 'tax', 'advisory', 'documents', 'data', 'productivity', 'meta'];

export function gradeColor(grade: string): string {
  switch (grade) {
    case 'A':
      return 'bg-emerald-100 text-emerald-800 ring-emerald-600/20';
    case 'B':
      return 'bg-lime-100 text-lime-800 ring-lime-600/20';
    case 'C':
      return 'bg-amber-100 text-amber-800 ring-amber-600/20';
    default:
      return 'bg-rose-100 text-rose-800 ring-rose-600/20';
  }
}

export function ownerOrPlaceholder(): string {
  return brand.githubOwner && brand.githubOwner !== 'SET-AT-DEPLOY'
    ? brand.githubOwner
    : 'YOUR-GITHUB-USERNAME';
}

export function installCommand(listing: { name: string }): string {
  return `/plugin install ${listing.name}@${brand.marketplaceName}`;
}

export function marketplaceAddCommand(): string {
  return `/plugin marketplace add ${ownerOrPlaceholder()}/${brand.publicRepo}`;
}
