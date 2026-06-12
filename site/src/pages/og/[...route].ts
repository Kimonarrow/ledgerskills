import { OGImageRoute } from 'astro-og-canvas';
import { getCollection } from 'astro:content';
import { loadCategories, CATEGORY_ORDER, brand } from '../../lib/data';

// Build the page map whose keys match Layout.astro's og:image scheme:
// path "/a/b/" -> key "a-b", "/" -> "home". Requested as /og/<key>.png
const pages: Record<string, { title: string; description: string }> = {
  home: { title: brand.brand, description: 'Vetted Claude Code skills for audit, tax, FP&A and accounting.' },
  skills: { title: 'The catalog', description: 'Security-scanned, SHA-pinned Claude skills for finance.' },
  packs: { title: 'Premium packs', description: 'Deeper, connected Claude skill sets for finance teams.' },
  methodology: { title: 'How we vet skills', description: 'The exact checks, scoring and pinning behind every listing.' },
  blog: { title: `${brand.brand} blog`, description: 'Scan results, teardowns and walkthroughs.' },
};

const listings = await getCollection('listings', ({ data }) => data.curation.status !== 'delisted');
for (const l of listings) {
  const prefix = l.data.pricing.tier === 'paid' ? 'packs' : 'skills';
  pages[`${prefix}-${l.id}`] = { title: l.data.displayName, description: l.data.summary };
}

const cats = loadCategories();
for (const c of CATEGORY_ORDER) {
  if (cats[c]) pages[`categories-${c}`] = { title: cats[c].title, description: cats[c].blurb };
}

const blog = await getCollection('blog');
for (const p of blog) {
  pages[`blog-${p.id}`] = { title: p.data.title, description: p.data.description };
}

export const { getStaticPaths, GET } = OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [
      [7, 83, 68],
      [11, 107, 90],
    ],
    padding: 70,
    font: {
      title: { color: [255, 255, 255], size: 64, weight: 'Bold' },
      description: { color: [220, 235, 230], size: 30, lineHeight: 1.4 },
    },
  }),
});
