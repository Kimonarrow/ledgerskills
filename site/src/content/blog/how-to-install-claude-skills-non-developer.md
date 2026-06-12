---
title: "How to install Claude Code skills - a guide for finance people who aren't developers"
description: "A plain-English, step-by-step guide to installing Claude skills if you work in finance and have never touched a terminal. Two commands, no jargon."
pubDate: 2026-06-12
tags: [how-to, skills, getting-started, finance]
---

Most guides to installing Claude skills assume you already live in a terminal. This one does not. If you are an auditor, an accountant, a tax specialist, or someone in FP&A who has heard that "skills" can do useful things with spreadsheets and workpapers, and you want to actually try one without bothering a developer, this is for you.

You can be up and running in a few minutes. Here is the whole thing, in order, in plain language.

## What a skill actually is

A skill is a small package of instructions that teaches Claude how to do a specific job well. Think of it as a really good, reusable set of working-paper instructions that the model follows every time, instead of you re-explaining the task from scratch.

At its core a skill is a single file called `SKILL.md`. That file describes what the skill does and how to do it. Some skills also bundle a few helper resources, such as a template or a script that performs a calculation. When you "install" a skill, you are making that instruction set available to Claude so that when you ask for, say, an IFRS 16 lease schedule, it follows a proven method rather than improvising.

A few things worth knowing up front:

- A skill is not a separate app. It plugs into a tool you already use.
- Skills work across more than one tool. `SKILL.md` is an open, cross-agent standard, so the same skill can work in Claude Code, in claude.ai (by upload), and in several other assistants. You are not locking yourself in.
- A skill does not replace your judgment. Everything a skill produces is a draft for you to review, not a finished, signed-off answer.

You have two main ways to install one. Pick based on which tool you are using.

## Option A: installing in Claude Code

Claude Code is the command-line tool. The word "command-line" scares people off, but for installing a skill you only need to type two commands. You do not need to know how to code.

First, add the marketplace. This tells Claude Code where to find a curated set of skills. Type this and press Enter:

```
/plugin marketplace add YOUR-GITHUB-USERNAME/ledgerskills
```

That registers the LedgerSkills catalog. You only do this once.

Second, install the pack you want. For example, to install the free audit pack:

```
/plugin install audit-essentials@ledgerskills
```

That is it. The part before the `@` is the pack name, and the part after the `@` is the marketplace you just added. Want the accounting pack instead? Swap the name:

```
/plugin install accounting-essentials@ledgerskills
```

The same pattern works for `fpa-essentials`, `tax-essentials`, and `advisory-essentials`. Install one, install several, your choice. Once a pack is installed, the skills inside it are available the moment Claude recognizes you are doing that kind of task.

If a command starting with a slash looks alien, just remember: in Claude Code, lines that begin with `/` are instructions to the tool itself, not to the model. You are telling the program "add this catalog" and "install this pack." Two lines, done.

## Option B: using skills in claude.ai

If you do not use the command-line tool at all and you live in claude.ai in your browser, you still have two routes.

**Add from a repository.** Go to Customize, then Plugins, then "Add from a repository," and point it at the LedgerSkills repository. This connects the catalog much like the marketplace command does in Claude Code.

**Upload a single skill.** If you just want to try one skill, you can upload a single `SKILL.md` file directly. Download the file for the skill you want, then upload it. This is the fastest way to test one specific thing without connecting an entire catalog, and it is a nice way to dip a toe in before committing.

Both routes get you to the same place: the skill is now available in your conversations.

## How to try a skill in 60 seconds

The fastest way to build confidence is to run a skill against sample data, not your real numbers, the very first time.

1. Install one skill using either option above. Start with something concrete, such as `excel-formula-auditor` or `journal-entry-tester`.
2. Many skills ship with a small sample file or example so you can see the skill work without preparing anything. Ask Claude to run the skill against the bundled sample. Something as plain as "use the excel formula auditor on the sample workbook and walk me through what it found" works.
3. Read the output. Notice how it structures the result, what it flags, and what it asks you for. This tells you what the skill is good at and where you will still need to apply judgment.
4. Now point it at a small, non-sensitive piece of your own work and compare.

Sixty seconds with sample data is worth more than an hour of reading documentation. You will immediately understand whether a skill fits the way you work.

## Safety tips before you install anything

Skills are small pieces of software, which means they deserve the same caution you would give any tool that touches financial data. A few habits keep you out of trouble.

- **Only install scanned, pinned skills.** The public skill ecosystem is wide open and largely unvetted. Independent research in early 2026 found that around a third of community skills had some kind of security flaw. The truly malicious share is far smaller, a fraction of one percent, but "around a third have defects" is reason enough to be selective. Prefer skills that have been security-scanned and pinned to a reviewed version.
- **Know whether a skill runs code.** Some skills bundle scripts. That is not automatically bad, but you should know it is happening. A good catalog lists every bundled executable so there are no surprises. Check that inventory before you install.
- **Read the scan grade, not just the name.** A grade tells you how clean a skill is. It does not tell you the output is correct. Those are two different questions, and you own the second one.
- **Start on sample or scrubbed data.** Never let your first run be against live, client, or sensitive financial data. Prove the skill behaves on something disposable first.
- **Treat output as a draft.** A skill is a drafting and analysis aid. It is not professional advice, and it is not a substitute for review. The point of a skill is to get you to a strong first draft faster, so you spend your time reviewing rather than typing.

That is genuinely the whole list. None of it requires technical knowledge, only the same professional skepticism you already apply to a spreadsheet someone hands you.

## Where to go next

You now know what a skill is, how to install one in Claude Code with two commands, how to add or upload one in claude.ai, how to test safely in under a minute, and how to avoid the dodgy ones. Start with one free pack, run it against a sample, and see how it fits.

When you are ready, browse the LedgerSkills catalog to see every finance pack with its scan grade, and subscribe to the newsletter for a short monthly note on new skills and what to install. We keep it practical and we keep it brief.

---

*LedgerSkills is independent and not affiliated with or endorsed by any AI vendor or accounting firm. Skills are drafting and analysis aids, not professional, tax, audit, or investment advice; always review output and apply your own professional judgment.*
