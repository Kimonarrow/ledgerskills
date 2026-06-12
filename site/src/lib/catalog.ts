import { getCollection, getEntry } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Listing = CollectionEntry<'listings'>;
export type Scan = CollectionEntry<'scans'>;

export interface CatalogItem {
  slug: string;
  listing: Listing['data'];
  scan: Scan['data'] | null;
}

async function scanFor(slug: string): Promise<Scan['data'] | null> {
  const entry = await getEntry('scans', slug);
  return entry?.data ?? null;
}

/** All listings that are not delisted, each joined with its scan. */
export async function getCatalog(): Promise<CatalogItem[]> {
  const listings = await getCollection('listings', ({ data }) => data.curation.status !== 'delisted');
  const items = await Promise.all(
    listings.map(async (l) => ({ slug: l.id, listing: l.data, scan: await scanFor(l.id) }))
  );
  // Sort: free first-party finance first, then by displayName.
  return items.sort((a, b) => a.listing.displayName.localeCompare(b.listing.displayName));
}

export async function getFreeListings(): Promise<CatalogItem[]> {
  return (await getCatalog()).filter((i) => i.listing.pricing.tier === 'free');
}

export async function getPaidListings(): Promise<CatalogItem[]> {
  return (await getCatalog()).filter((i) => i.listing.pricing.tier === 'paid');
}

export async function getCatalogItem(slug: string): Promise<CatalogItem | null> {
  const entry = await getEntry('listings', slug);
  if (!entry) return null;
  return { slug: entry.id, listing: entry.data, scan: await scanFor(slug) };
}
