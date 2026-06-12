import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const compatValue = z.enum(['tested', 'compatible', 'incompatible', 'unknown']);

// YAML loaders may parse unquoted ISO dates (2026-06-12) as Date objects.
// Accept either a string or a Date and normalize to a YYYY-MM-DD string.
const dateish = z
  .union([z.string(), z.date()])
  .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v));

const listings = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: '../registry/listings' }),
  schema: z.object({
    schemaVersion: z.number(),
    slug: z.string(),
    name: z.string(),
    displayName: z.string(),
    summary: z.string(),
    description: z.string(),
    type: z.enum(['skill', 'plugin', 'agent', 'command-pack', 'mcp']),
    categories: z.array(z.string()),
    tags: z.array(z.string()).optional(),
    vertical: z.enum(['finance', 'professional-services', 'general']),
    pricing: z.object({
      tier: z.enum(['free', 'paid']),
      checkoutUrl: z.string().optional(),
      priceEUR: z.number().optional(),
      foundingPriceEUR: z.number().optional(),
      privateRepo: z.string().optional(),
    }),
    source: z.object({
      kind: z.enum(['first-party', 'github', 'git-subdir', 'private']),
      repo: z.string().optional(),
      path: z.string().optional(),
      ref: z.string().optional(),
      pinnedSha: z.string().optional(),
      localPath: z.string().optional(),
      license: z.string().optional(),
      author: z.object({ name: z.string(), url: z.string().optional() }).optional(),
    }),
    marketplace: z.object({
      listed: z.boolean(),
      strict: z.boolean().optional(),
      install: z.string().optional(),
    }),
    compatibility: z.object({
      'claude-code': compatValue,
      'claude-ai': compatValue.optional(),
      codex: compatValue.optional(),
      cursor: compatValue.optional(),
      notes: z.string().optional(),
    }),
    testEvidence: z
      .object({
        verdict: z.enum(['pass', 'partial', 'fail', 'untested']),
        inputUsed: z.string().optional(),
        outputProduced: z.string().optional(),
        minutesTaken: z.number().optional(),
        notes: z.string().optional(),
        testedAt: dateish.optional(),
      })
      .optional(),
    curation: z.object({
      status: z.enum(['listed', 'review', 'delisted']),
      addedAt: dateish,
      lastReviewedAt: dateish.optional(),
      notes: z.string().optional(),
    }),
    seo: z.object({ keywords: z.array(z.string()).optional() }).optional(),
    bundledSkills: z.array(z.object({ name: z.string(), summary: z.string() })).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

const scans = defineCollection({
  loader: glob({ pattern: '**/*.json', base: '../registry/scans' }),
  schema: z.object({
    schemaVersion: z.number(),
    slug: z.string(),
    scannedAt: z.string(),
    sourceSha: z.string().nullable().optional(),
    score: z.number(),
    grade: z.enum(['A', 'B', 'C', 'F']),
    checks: z.array(
      z.object({
        id: z.string(),
        status: z.enum(['pass', 'warn', 'fail', 'info', 'skipped']),
        severity: z.enum(['high', 'medium', 'low', 'info']).optional(),
        reason: z.string().optional(),
        files: z.array(z.string()).optional(),
        findings: z
          .array(
            z.object({
              file: z.string(),
              line: z.number().optional(),
              rule: z.string(),
              severity: z.enum(['high', 'medium', 'low', 'info']).optional(),
              excerpt: z.string().optional(),
            })
          )
          .optional(),
      })
    ),
    files: z.object({ count: z.number(), totalBytes: z.number() }),
    drift: z
      .object({
        pinnedSha: z.string().nullable().optional(),
        upstreamHeadSha: z.string().nullable().optional(),
        status: z.enum(['in-sync', 'drifted', 'unknown', 'not-applicable']).optional(),
        checkedAt: z.string().optional(),
      })
      .optional(),
    history: z
      .array(
        z.object({
          scannedAt: z.string(),
          sha: z.string().nullable().optional(),
          score: z.number(),
          grade: z.string().optional(),
        })
      )
      .optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { listings, scans, blog };
