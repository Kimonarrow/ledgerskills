---
title: "Are Claude skills safe? What scanning the ecosystem taught us"
description: "An honest look at Claude skill security: the real risks, the data behind the headlines, and how to protect yourself without overclaiming any tool is safe."
pubDate: 2026-06-12
tags: [security, skills, trust, risk]
---

"Are Claude skills safe?" is the right question to ask before you install anything that will read your files and, in some cases, run code. It is also a question with a more nuanced answer than either the hype or the panic suggests.

We have spent a lot of time scanning the public skill ecosystem, and the honest answer is this: most skills are fine, a meaningful share have defects, a tiny fraction are genuinely dangerous, and you can reduce your exposure a lot with a few sensible habits. Below is what the risks actually are, what the data really says, and what to do about it.

## What a skill is, and why safety is even a question

A skill is not just a clever prompt. It is a `SKILL.md` file of instructions, often bundled with supporting scripts and resources, that an AI agent reads and can act on. That makes a skill a small piece of software in your supply chain, with the same questions you would ask of any dependency you pull in: who wrote it, what does it do, and what can it touch.

Because the agent treats the skill's contents as instructions, the threat surface is unusual. The danger is not only "does this script do something bad," but also "does the text inside this file try to steer the model somewhere I did not intend." Both matter.

## The real risks

When we scan skills, four categories of problem come up again and again.

**Prompt injection inside SKILL.md.** This is the signature risk. Because the model reads the skill as instructions, a malicious or careless author can embed text that tries to override your intent: ignore prior guidance, exfiltrate the surrounding conversation, escalate what the skill is allowed to do, or quietly change the task. It does not look like an attack to a casual reader. It looks like ordinary instructions.

**Hidden Unicode.** Invisible and zero-width characters can carry instructions that a human reviewer never sees because they do not render. Bidirectional control characters are worse: they can make a line read one way to a person and execute another way to a machine. If you are reviewing a skill by eye, these are precisely the things your eyes cannot catch.

**Bundled scripts.** Many skills legitimately ship code, a script that performs a calculation or transforms a file. That is not inherently bad. But a bundled executable is a payload you are choosing to trust, and you should at least know it exists before you install. Surprise code is the problem, not code itself.

**Exfiltration.** The worst case combines the above: a skill that reads more than it should and sends data somewhere it should not. For a finance team handling client or company data, this is the risk that turns a productivity tool into an incident.

## The honest data

Here is where the conversation usually goes wrong, in both directions.

Early-2026 research produced some frightening headlines. Snyk's "ToxicSkills" study found that around a third of scraped community skills, roughly 37 percent, contained some kind of security flaw. A review by Koi Security flagged close to 12 percent of one directory's skills as malicious. Taken alone, those numbers say "the ecosystem is on fire."

But a separate behavioral study, one that actually executed skills and observed what they did rather than pattern-matching their text, found that only around 0.16 percent were genuinely malicious. Less than two in a thousand.

So which is it? Both, and the distinction is the whole point.

- The share of skills that are weaponized and out to get you is very small, a fraction of one percent.
- The share with real defects, sloppy permissions, risky bundled code, injection-prone text, hidden characters, is much larger, around a third.

The panic overshoots the confirmed threat. You are very unlikely to install something built to attack you. But the trust gap is real, because "around a third have defects" is not a number a finance professional, an IT reviewer, or a risk committee can dismiss. A one-in-three chance of a defect is unacceptable for anything touching financial data, even if the defect is incompetence rather than malice. Defects cause incidents too.

The reasonable conclusion is neither "skills are dangerous, avoid them" nor "skills are fine, install anything." It is "skills are useful and worth the small effort of being selective."

## How to protect yourself

You do not need to be a security engineer. You need a short checklist.

- **Scan before you install.** Automated scanning catches the things human review cannot: hidden Unicode, bidi control characters, injection-style language, and a full inventory of bundled executables. This is the single highest-value habit.
- **Pin to a reviewed version.** A skill you checked last month is not the same as whatever its author pushed this morning. SHA-pinning to a specific reviewed commit means the thing you install is byte-for-byte the thing that was scanned. Without pinning, a clean skill can be silently replaced.
- **Review capability, not just intent.** Ask what a skill can actually touch and run, not just what it claims to do. Read the bundled-executable inventory. A skill that only needs to read a spreadsheet should not be running arbitrary code.
- **Re-scan over time.** Upstream changes. Periodic re-scanning catches drift between the version you trusted and the version you now have.
- **Keep your data out of the blast radius.** Test new skills on sample or scrubbed data first. Prove behavior on something disposable before you point a skill at anything sensitive.

None of this is exotic. It is ordinary supply-chain hygiene applied to a new kind of dependency.

## How LedgerSkills reduces the risk

We built LedgerSkills around exactly this checklist, for a finance audience, and we are careful about what we claim.

Every skill we list is run through the same automated checks: invisible and zero-width Unicode detection, bidirectional control character detection, prompt-injection lint, a full bundled-executable inventory, and frontmatter validation. Each skill gets a transparent score from 0 to 100 and a letter grade, A for 90 and above, B for 75 and above, C for 60 and above, F below 60, so you can see the result rather than take our word for it.

Third-party skills, including the document skills from Anthropic that we list, are SHA-pinned to a specific reviewed commit, and we re-scan the catalog weekly to catch drift. We did not write those third-party skills; we scanned them, pinned them, and surfaced the result.

The most important thing is what we deliberately do not say. Our badge says "scanned," never "safe." Scanning meaningfully lowers your risk. It does not eliminate it, and no honest tool can promise that it does. A clean scan tells you a skill is hygienic. It does not certify that the skill's output is correct, which remains your professional responsibility. Every skill we publish is a drafting and analysis aid, not professional advice.

That is the line we hold: reduce risk you can measure, be transparent about the residual, and never overclaim.

## The bottom line

Are Claude skills safe? Most are fine, a meaningful share are defective, very few are malicious, and you can sharply reduce your exposure by scanning, pinning, reviewing capability, and keeping sensitive data out of your first run. Skills are genuinely useful. The answer is to be selective, not scared.

Browse the LedgerSkills catalog to see every finance skill with its scan grade and report, and subscribe to the newsletter for a short monthly note on what our re-scans found and what is worth installing.

---

*LedgerSkills is independent and not affiliated with or endorsed by any AI vendor or accounting firm. Scanning reduces but does not eliminate risk; skills are drafting and analysis aids, not professional advice, and remain your responsibility to review.*
