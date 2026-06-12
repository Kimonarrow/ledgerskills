# LedgerSkills — Product Requirements

## Context & why this exists

Claude Code has a native third-party marketplace mechanism (`/plugin marketplace add owner/repo`). Discovery of *general* skills is already owned and free: Anthropic's official directory (~222 plugins, pre-installed in every Claude Code) and Vercel's skills.sh (hundreds of thousands of skills). Eight transaction-fee marketplaces exist and are all pre-revenue; the top paid skill anywhere has ~116 installs. Building another horizontal, fee-taking marketplace is a known dead end.

The white space is a **hand-curated, security-scanned _vertical_ catalog**. ~54.7% of community skill supply is developer tooling while business categories are starved, and ~36.8% of scraped skills carry security flaws — so for finance professionals, trust and relevance are both unmet. LedgerSkills occupies that gap: the curated, scanned catalog of Claude skills for **audit, tax, FP&A, accounting and advisory**, run by someone with the domain knowledge to tell a good finance skill from a plausible-looking one.

This is an attention-and-trust business first, a product-sales business second. Revenue expectations are deliberately modest (see §6).

## 1. Positioning

> For finance professionals using Claude — auditors, accountants, FP&A analysts, tax and advisory staff — **LedgerSkills is the curated skills marketplace where every skill is security-scanned, SHA-pinned, and actually tested on real workpapers.** Unlike the official marketplace (hundreds of developer plugins) and community directories (where about a third of skills have security flaws), LedgerSkills covers the workflows finance teams actually run — close, audit fieldwork, tax determinations, reporting — and shows you the scan evidence before you install.

Repo one-liner: *Security-vetted Claude Code skills for audit, tax, FP&A and accounting. Tested on real files. No mystery code.*

## 2. Ideal customer profile

**Primary — the AI-curious senior.** Audit seniors/managers, FP&A analysts/managers, controllers, tax associates at mid-size firms and corporates (EU-first, US-second). Uses claude.ai daily, Claude Code occasionally; Excel-native; cannot evaluate code security; employer-sensitive about installing random GitHub code. Trigger: one repetitive workflow (JE testing, monthly flux, lease schedules) eating their evenings.

**Secondary — finance-tooling developers.** Engineers at fintech / accounting-tech and internal-automation devs at firms who need domain-correct skill content. They convert to all-access, not single packs.

## 3. User stories

1. As an audit senior, I drop a GL extract into Claude and get a journal-entry-testing workpaper with the standard screens, so I stop filtering in Excel at midnight.
2. As an FP&A analyst, I drop the budget-vs-actual workbook and get draft variance commentary structured for the deck.
3. As a controller, I paste lease terms and get IFRS 16 schedules plus journals as a workpaper, without buying lease software.
4. As a tax associate, I describe a cross-border transaction and get a structured EU VAT determination memo to review — not to write from scratch.
5. As a risk-averse manager, I see the scan score, pinned commit SHA, and test evidence before anything touches a work machine.
6. As a non-developer, I install with one copy-paste command, or upload a single SKILL.md to claude.ai — no terminal required.
7. As a developer, I get permissively licensed, domain-correct finance skills to bundle into internal agents.
8. As a subscriber, I get a weekly email of newly tested/scanned skills so I never have to monitor GitHub.

## 4. V1 features (MoSCoW)

**Must**
- Public GitHub marketplace repo with `.claude-plugin/marketplace.json` and 19 first-party free skills (MIT), grouped into 5 plugins, each with a synthetic sample and a disclaimer block.
- Astro site: catalog index, listing page per plugin/skill, premium pack pages, methodology page, blog, newsletter signup (double opt-in).
- Security-scan pipeline producing a published 0–100 score + grade per listing, with the rubric public at `/methodology`.
- 2 premium packs delivered via Polar (merchant of record; automated private-repo invite).
- Disclaimers everywhere ("drafting/analysis aid, not professional advice"; tax = preliminary).
- Newsletter from day one.

**Should**
- "We tested it" verdict on each first-party listing; honest "scanned & pinned, not yet tested" on third-party.
- Version/SHA history per listing; weekly re-scan + drift detection.
- Cookieless analytics; OG images; sitemap; RSS.
- skills.sh + official community marketplace submissions.

**Could**
- Client-side catalog search/filter (done), Pagefind full-text search, sponsor page, skill-request board.

**Won't (v1)**
- User accounts, ratings/reviews, third-party submission portal, web-based skill runner, multi-vendor payment splits, mobile app.

## 5. Pricing

| Offer | Price | Contents |
|---|---|---|
| Free catalog | 0 EUR | 19 first-party skills + 5 curated third-party listings; MIT for ours |
| Audit Workpaper Suite | 49 EUR one-time (founding 29 EUR, first 25 buyers) | 7 premium skills, private-repo invite, 12 months updates |
| FP&A Monthly Close Toolkit | 39 EUR one-time (founding 29 EUR) | 7 premium skills, same terms |
| All-Access (later) | 12 EUR/mo or 99 EUR/yr | Both packs + future packs + early access |
| Sponsor slot (month 3+, traffic permitting) | ~200 EUR/mo, max 2 | Labeled placement, finance-relevant tools only, never affects scan scores |

## 6. Success metrics & kill criteria

| Checkpoint | Honest target |
|---|---|
| Day 30 | ~75 GitHub stars, ~150 subscribers, ~1,000 sessions, >=1 pack sale, flagship post indexed |
| Day 60 | ~300 subscribers, ~5 pack sales, 1 external mention of a hero skill |
| Day 90 | ~500 subscribers, ~10 pack sales |

**Kill criteria (pre-committed):**
- Primary: if 500 newsletter subscribers do not yield 10 pack sales at ~29 EUR, stop building paid packs; pivot to sponsorship + productized services (custom skill builds for firms).
- Distribution: if <100 subscribers by day 60 despite executing the content plan, freeze skill authoring and spend 30 days only on content/channels; if still flat, the wedge is wrong.
- Guardrail: keep effort <=10 hrs/week. If the scan pipeline alone exceeds ~3 hrs/week, cut third-party listing cadence — never first-party quality.

Realistic outcomes: ~0–200 EUR in month one; ~500–2,000 EUR/month by month six in the good case; ~0–300 EUR/month if traffic does not materialize (the modal directory outcome). Treat product revenue as an experiment funded by the attention asset.

## 7. Guardrails (non-negotiable)

- **Trademark:** no "Claude"/"Anthropic" in brand, domain, or repo; nominative use only; no reserved marketplace names.
- **Employer:** public methodology only (ISA, IFRS, OECD, EU VAT Directive); no firm templates/tooling/clients/training material; personal hardware/accounts; check moonlighting/IP clauses and register Greek secondary-activity status before first revenue.
- **Not advice:** disclaimer on every SKILL.md, listing page, and generated-output footer; tax = preliminary; no investment recommendations.
- **ToS:** never touch Claude OAuth tokens; the product is a repo + static site.
- **Scan integrity:** badge says "scanned", never "safe"; rubric public; sponsorship never affects scores; takedown policy published.

## 8. Architecture summary

The registry (`registry/listings/*.yaml` + `registry/scans/*.json`) is the database. `scripts/gen-marketplace.mjs` derives `.claude-plugin/marketplace.json` from it. The Astro site reads the same registry at build time and statically generates every page (no server, no DB). Free first-party plugins ship in `plugins/`; premium packs ship in the private `ledgerskills-pro` repo, fulfilled by Polar's GitHub-invite benefit. See the repo README and `docs/OPERATIONS.md` for the build and curation mechanics.
