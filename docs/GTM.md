# LedgerSkills — Go-To-Market

Distribution is the whole game. The product is built; this is how it gets seen and earns its first revenue. Budget: <=10 hrs/week. Lead with the free tier everywhere — the communities are hostile to paid-first pitches.

## Channels, in priority order

1. **SEO mid-tail (primary).** Head terms ("claude skills") are owned by Anthropic/GitHub. Win the mid-tail: "best claude skills for accountants / finance / FP&A", "claude code skills for [role]", "ifrs 16 lease calculation", "X vs Y". Today these are held by weak Medium listicles and one-person sites that rank within weeks. Post-May-2026 Google core update: every page needs ~30% unique content and a data point that exists nowhere else — our scan scores, test verdicts and SHA history are exactly that. 20–30 hand-graded pages beat thousands of templated ones.
2. **GitHub repo as the product.** The marketplace repo with a strong README and 19 genuinely useful free skills is the distribution artifact — every ecosystem winner was a starred repo before it was a website. Submit free skills to skills.sh, the official community plugin directory (clau.de/plugin-directory-submission), and awesome-claude-code lists for backlinks and installs that funnel to the site.
3. **Testing content for links.** "We scanned and tested every Claude finance skill — here's what's safe" (the flagship post) earns HN/newsletter links and establishes the trust positioning cheaply.
4. **X (ongoing).** The ecosystem moves on X. Post test results, scan findings, and 60-second before/after demos of finance workflows (e.g. excel-formula-auditor finding planted errors). Tag-adjacent, not spammy.
5. **Reddit/HN (launch spikes only).** r/ClaudeAI, r/ClaudeCode for the free-tooling launch, framed as an open-source give-away. r/Accounting, r/FPandA: answer questions first, link only when asked.
6. **Newsletter from day one.** Capture emails on every page; weekly curation issue. This is the asset that monetizes.

## 30-day launch sequence (~10 hrs/week)

**Week 1 — exist.** Set the brand owner; push the public repo; deploy the site (DEPLOY.md steps 1–5); newsletter live. Definition of done: a stranger can run `/plugin marketplace add <owner>/ledgerskills`, install `audit-essentials`, and get value in five minutes.

**Week 2 — fill the funnel.** Publish the install guide and the IFRS 16 tutorial. Newsletter issue #1. Soft X post: a 60-second screen recording of `excel-formula-auditor` finding planted errors in a workbook — this clip is the reusable launch asset. Submit the free skills to skills.sh and the official community directory.

**Week 3 — launch.** Publish the flagship "we scanned every finance skill" post. Show HN with the data angle ("We security-scanned Claude skills for finance"), not the product angle. r/ClaudeAI post with the clip. PRs to 2–3 awesome-lists. Turn on Polar with the Audit Workpaper Suite at the founding 29 EUR.

**Week 4 — monetize.** FP&A Monthly Close Toolkit live. Publish "Claude skills for accountants", "Are Claude skills safe?", and the FP&A close post. Newsletter issue #2 announcing founding pricing (25 seats, real deadline). Outreach to 10 AI/Claude-Code newsletter and YouTube creators offering the scan dataset as story material. Retrospective vs day-30 metrics; pick week-5 focus from what moved.

## First 10 customers (concretely)

1. Founding price 29 EUR with a visible counter, first 25 buyers, hard deadline at day 45.
2. Personally email every subscriber who clicked a pack link — one line, no template stink.
3. Offer 5 free "audit your workbook live" sessions on X/Reddit; each demo ends at the pack.
4. 3–5 trusted professional-network peers (university cohort, professional-body contacts — never employer colleagues on employer time) get a pack free for a testimonial and bug reports.
5. Every free skill's output footer carries one quiet line: "Part of LedgerSkills — the vetted finance catalog."

If 500 subscribers do not yield 10 sales at ~29 EUR, the paid-pack hypothesis is falsified — pivot to sponsorship + productized services (see PRD kill criteria).

## Content backlog (article #5 onward, target queries)

| Title | Target query |
|---|---|
| Claude skills for accountants: 12 workflows that save time | claude skills for accountants |
| The best free Claude skills for FP&A, tested on a real close | claude skills fp&a |
| Claude vs ChatGPT for Excel financial modeling | claude vs chatgpt excel |
| Anthropic's xlsx/pdf/docx/pptx skills reviewed for finance teams | anthropic xlsx skill |
| EU VAT place of supply: a decision tree you can run in Claude | eu vat place of supply b2b services |
| Journal entry testing with AI: an auditor's walkthrough | journal entry testing procedure |

## Listing-page SEO template (the uniqueness engine)

Each listing page already renders, in order: one-paragraph summary; **scan score + findings table** (unique); **our test verdict** — input, output, verdict (unique); install via Claude Code + claude.ai upload; **SHA/scan history** (unique, grows over time); compatibility matrix; editorial description + curator notes; FAQ (long-tail) with FAQPage JSON-LD; disclaimer. Sections in bold are data no other directory has — that is the moat and the per-page uniqueness quota.

## Republish cadence
Refresh the flagship post quarterly with the new skill count and scan results — it becomes the citation target. Re-scan drives weekly newsletter content with near-zero marginal effort (see OPERATIONS.md).
