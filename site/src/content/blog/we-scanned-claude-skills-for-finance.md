---
title: "We security-scanned every Claude skill we could find for finance teams. Here's what's safe to install."
description: "We scanned the public Claude skill ecosystem for audit, tax, and FP&A use. Here are the finance skills we recommend installing today, and why."
pubDate: 2026-06-12
tags: [security, finance, skills, audit, fpa]
---

If you work in audit, tax, FP&A, or accounting and you have started poking at Claude Code skills, you have probably hit the same wall we did. The official ecosystem is enormous and almost entirely built for software engineers. The community ecosystem is wide open, growing fast, and full of things nobody has checked. Neither is built for you.

We spent the last few months scanning the public skill ecosystem specifically through a finance lens. This post is the short version of what we found, what we built to fix it, and the small list of skills we think a finance team can install today with reasonable confidence.

## The problem: a marketplace built for developers

The official Claude Code plugin marketplace lists something on the order of 222 plugins. That sounds like plenty until you read the catalog. It is LSP servers, GitHub integrations, cloud provider tooling, observability agents, payment-API connectors, and similar developer infrastructure. Useful if you ship code. Close to useless if your day is workpapers, reconciliations, and variance analysis.

Look at the broader community supply and the picture is the same. By our count, roughly 55 percent of community skills are software-engineering skills. Business categories such as audit, tax, and financial planning are starved. A finance professional searching for "a skill that builds an IFRS 16 lease schedule" is far more likely to find "a skill that wires up a CI pipeline."

So the first problem is simple absence. The tools you would actually use mostly do not exist yet, or are buried.

## The second problem: trust

The second problem is harder. Where finance-adjacent community skills do exist, you have no easy way to know whether they are safe to install.

A skill is not just a prompt. It is a `SKILL.md` file plus, often, bundled scripts and resources that an agent can read and run. That makes a skill a small piece of software with the same supply-chain questions as any dependency. Who wrote it? What does it do when it runs? Could the instructions inside it quietly redirect the model?

The early-2026 research is genuinely alarming at first glance. One widely cited study (Snyk's "ToxicSkills" work) found that around a third of scraped community skills, roughly 37 percent, contained some kind of security flaw. A separate review by Koi Security flagged close to 12 percent of one directory's skills as outright malicious.

Here is the part most coverage left out. A more careful behavioral study, which actually ran the skills and watched what they did rather than pattern-matching for scary-looking text, found that only around 0.16 percent were genuinely malicious. So the true rate of weaponized skills is a small fraction of one percent, not a third.

Both things are true at once. The panic overshoots the confirmed threat. And the trust gap is still completely real, because "37 percent have flaws" is exactly the kind of number a finance buyer, an IT security reviewer, or a risk committee cannot wave away. You do not get to install something with a one-in-three chance of a defect into a workflow that touches financial data.

## Our methodology

We could not fix the whole ecosystem, so we narrowed the problem to skills a finance team would plausibly use, and we built a scanner that checks the things that actually matter for that audience.

Every skill we list is run through the same automated checks:

- **Invisible and zero-width Unicode detection.** Hidden characters can smuggle instructions past a human reviewer who is only looking at rendered text.
- **Bidirectional control character detection.** Bidi overrides can make code or instructions read one way to a person and execute another way to a machine.
- **Prompt-injection lint.** We flag language inside the skill that attempts to override the model's instructions, exfiltrate context, or escalate what the skill is allowed to do.
- **Bundled-executable inventory.** We enumerate every script and binary shipped with the skill so there are no surprise payloads. If a skill ships code, you can see that it ships code before you install.
- **Frontmatter validity.** A malformed or misleading `SKILL.md` header is both a quality smell and an attack surface.

Each skill gets a score from 0 to 100 and a letter grade: A for 90 and above, B for 75 and above, C for 60 and above, F below 60. Third-party skills we list are SHA-pinned to a specific reviewed commit, so the thing you install is byte-for-byte the thing we scanned, not whatever the upstream author pushed this morning. We re-scan weekly to catch drift.

One deliberate choice in our wording: the badge says "scanned," never "safe." Scanning meaningfully reduces risk. It does not reduce it to zero, and we are not going to pretend it does. The full check list lives at [/methodology/](/methodology/).

## What we recommend installing today

Two buckets.

**First, our own free first-party finance skills.** These are the things the official marketplace does not offer. The free packs cover audit, accounting, FP&A, tax, and advisory work, with 19 skills in total. The ones finance teams reach for first:

- **excel-formula-auditor** - traces and stress-tests the formula logic in a workbook so you find the broken reference before the partner does.
- **journal-entry-tester** - runs journal-entry testing routines of the kind you would build for a controls or substantive procedure.
- **ifrs16-lease-workpaper** - builds an IFRS 16 lease schedule end to end, from inputs to journals.
- **three-statement-linter** - checks that your income statement, balance sheet, and cash flow actually tie.

**Second, a short list of third-party document skills from Anthropic that we scanned and pinned.** Working with finance data means working with spreadsheets, PDFs, Word documents, and slide decks. The `xlsx`, `pdf`, `docx`, and `pptx` skills handle exactly that, and `skill-creator` helps you build your own. We did not write these. We scanned them, pinned them to a reviewed commit, and listed them so you do not have to go fishing in an unvetted directory for basic document handling.

If you install nothing else, those two buckets cover most of a finance team's day.

## How to read a scan grade

A grade is a starting point, not a verdict, so here is how to use one.

- **A (90+).** Clean across all checks. Reasonable default for general use. Still your responsibility to review the output.
- **B (75-89).** Solid, with one or two minor issues, often cosmetic such as imperfect frontmatter. Fine for most uses; skim the scan detail.
- **C (60-74).** Use with care. Something in the checks deserves your attention before you rely on it. Read the report.
- **F (below 60).** We surface the failure rather than hide it. Do not install without understanding exactly why it failed.

Two habits matter regardless of grade. Read the bundled-executable inventory so you know whether a skill runs code. And remember that a high grade describes the skill's hygiene, not the correctness of its output. Every skill we publish is a drafting and analysis aid, not professional advice. A clean IFRS 16 skill can still produce a number you need to check, because that is true of any tool, including the spreadsheet you built by hand.

## Browse the catalog

The catalog lists 12 things today: five free first-party packs, two premium packs (an audit workpaper suite and an FP&A monthly-close toolkit), and the five scanned, pinned document skills. Each entry shows its grade and its scan report.

Browse the full catalog, check the grades, and install what fits your work. If you want the short monthly note on new finance skills and what our weekly re-scans turned up, subscribe to the newsletter. No noise, just what changed and what it means for your team.

---

*LedgerSkills is independent and not affiliated with or endorsed by any AI vendor or accounting firm. Skills are drafting and analysis aids, not professional, tax, audit, or investment advice; always apply your own professional judgment and review.*
