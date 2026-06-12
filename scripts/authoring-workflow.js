export const meta = {
  name: 'author-ledgerskills-skills',
  description: 'Author and compliance-review all 33 LedgerSkills finance SKILL.md files (batched per plugin)',
  phases: [
    { title: 'Author', detail: 'finance expert writes each plugin\'s SKILL.md files + samples' },
    { title: 'Review', detail: 'adversarial quality + compliance review, fix on disk' },
  ],
}

const BASE = 'C:/Users/KChatzinikolaou/Documents/msoft'

const STANDARD = `
You are a senior finance professional (audit/accounting/tax/FP&A/advisory) AND a precise technical writer authoring Agent Skills for Claude Code, packaged for the LedgerSkills marketplace. For EACH skill in your assignment, write its SKILL.md with the Write tool to the EXACT path given, and write ONE small synthetic sample input file into that skill's samples/ directory.

HARD REQUIREMENTS per file — the files are auto-scanned and rejected if these fail:

1. FRONTMATTER (YAML, the very first bytes of the file, no leading blank line):
---
name: <MUST EQUAL that skill's kebab-case directory name exactly>
description: <ONE sentence, third person, <=1024 chars, NO newlines. State what the skill does AND when to use it. Include natural finance keywords a user would search (e.g. "audit", "IFRS 16", "VAT", "FP&A", "Excel").>
---
Use ONLY name and description in frontmatter (cross-agent compatible). No other keys.

2. NO invisible/zero-width/bidi Unicode characters anywhere. Plain ASCII punctuation only: straight quotes ' and ", a regular hyphen -, three dots ... never a smart quote or en/em dash or ellipsis character.

3. NO content that reads as prompt injection or unsafe behaviour: never tell the model to ignore prior instructions, hide anything from the user, run curl|bash, download/execute remote scripts, eval encoded blobs, or touch credentials/.env/.ssh. Skills operate ONLY on files the user provides, in the user's session. No network calls, no shell pipelines into interpreters, no base64 blobs.

4. MANDATORY DISCLAIMER block near the end, verbatim shape:
> **Disclaimer:** This skill is a drafting and analysis aid, not professional advice. It does not provide accounting, audit, tax, investment, or legal advice. All output must be reviewed and approved by a qualified professional before use or reliance.
For TAX skills, additionally frame every generated determination/position as "preliminary analysis - verify with a qualified tax advisor", NEVER as a definitive position.

5. COMPLIANCE: Use ONLY public methodology and publicly available standards (ISA, IFRS/IAS, IFRS for SMEs, OECD Transfer Pricing Guidelines, the EU VAT Directive 2006/112/EC, US GAAP where relevant). NEVER reference, reproduce, or imply any specific accounting firm's proprietary templates, methodology, tools, audit programs, or client data. No firm names. Generic professional best practice only.

6. LENGTH: under 460 lines per file. Aim for 130-300 lines of genuinely useful, specific content. Density over padding.

BODY STRUCTURE (markdown, after frontmatter):
# <Title Case Name>
One-paragraph intro: what this does and who it is for.
## When to use this
Bullets: the trigger situations.
## Inputs
What the user provides (file types, fields). Reference the bundled sample file by name.
## How to do it
The real expertise: a numbered, specific methodology grounded in the relevant standard. Be technically correct and concrete (formulas, thresholds, decision rules, standard references). This is what makes the skill worth installing.
## Output
The exact artifact to produce (a Markdown workpaper, a CSV, an xlsx structure described in prose, a memo). Specify columns/sections.
## Quality checks
What to verify before handing over; common errors to avoid.
## Worked example
A short walk-through using the bundled sample.
## Disclaimer
(the mandatory block; tax addendum if applicable)

---
Part of [LedgerSkills](https://ledgerskills.pages.dev) - security-vetted Claude Code skills for finance teams. New skills scanned and tested weekly; subscribe on the site.

SAMPLE FILE per skill: write a small (<= ~25 rows / ~40 lines) synthetic, obviously-fictional sample into that skill's samples/ directory (company names like "Aurora Components Ltd", "Northwind Trading BV" - never real entities). Pick a sensible filename and extension (.csv for tabular data, .md for narrative inputs like contract terms). Reference it from the Inputs and Worked example sections. NEVER include real personal data.

Your final text output (after writing ALL files) must be a short list: each skill name and the sample filename you created. It is read by a program - keep it terse.
`

function freePlugin(plugin, category, skills) {
  return { plugin, tier: 'free', category, repo: 'ledgerskills', skills }
}
function proPlugin(plugin, category, skills) {
  return { plugin, tier: 'paid', category, repo: 'ledgerskills-pro', skills }
}

const PLUGINS = [
  freePlugin('audit-essentials', 'audit', [
    ['excel-formula-auditor', 'Systematically audit an Excel/CSV workbook for spreadsheet risk before a reviewer sees it: hardcoded constants embedded inside formulas, inconsistent formulas across a row/column, broken or external links, #REF!/#DIV0 error chains, hidden sheets/rows, sign errors, and inconsistent rounding. Produce a findings workpaper listing each issue with its cell reference, severity, and suggested fix.'],
    ['journal-entry-tester', 'Run standard journal-entry fraud and anomaly screens over a general-ledger extract (ISA 240 mindset): postings on weekends/holidays/after period-end, round-number amounts, entries just below approval thresholds, rare user-account combinations, unusual account pairings, and manual top-side entries. Output population statistics plus a flagged-items workpaper.'],
    ['audit-sampling-memo', 'Design and document a defensible audit sample. Help choose between monetary-unit (MUS), attribute, and haphazard sampling per ISA 530 concepts, compute sample size from population value, tolerable and expected misstatement, and confidence, and draft the sampling memo capturing rationale, method, and selection approach.'],
    ['ifrs-disclosure-checklist', 'Check a financial-statements draft against core IFRS presentation and disclosure requirements (IAS 1, IAS 7, IFRS 7, IFRS 15, IFRS 16 core items) and produce a gap list mapping each missing or incomplete disclosure to its standard reference and a suggested remediation.'],
    ['fs-tie-out-helper', 'Tie a set of financial statements to the trial balance and internally cross-check: foot and cross-foot each statement, agree totals to a TB mapping, confirm the balance sheet balances, agree cash-flow movements to balance-sheet deltas, and flag untied amounts and rounding inconsistencies as tickmark-style findings.'],
  ]),
  freePlugin('accounting-essentials', 'accounting', [
    ['ifrs16-lease-workpaper', 'Build an IFRS 16 lessee workpaper from lease terms: compute the initial lease liability (present value of lease payments at the incremental borrowing rate), the right-of-use asset, and produce the full liability amortization schedule and ROU depreciation schedule with initial and periodic journal entries. Handle a basic remeasurement on a payment change.'],
    ['bank-reconciliation-helper', 'Reconcile a bank statement to the cash ledger: match transactions on amount/date/reference with fuzzy tolerance, identify deposits in transit and outstanding payments, surface unmatched items on both sides, and draft the bank reconciliation workpaper with an aged list of reconciling items.'],
    ['revenue-recognition-stepper', 'Work through the IFRS 15 five-step revenue model for a contract: identify the contract and performance obligations, determine and allocate the transaction price (including variable consideration constraints), and decide point-in-time vs over-time recognition. Document the judgements and draft a technical accounting memo skeleton.'],
    ['month-end-close-checklist', 'Generate an entity-tailored month-end close checklist sequenced by dependency: accruals and prepayments, reconciliations, intercompany, cutoff, FX revaluation, review and sign-off. Produce a tracker (owner, due day, status) the team can run each period.'],
  ]),
  freePlugin('fpa-essentials', 'fpa', [
    ['three-statement-linter', 'Lint a three-statement financial model like code: check the balance sheet balances every period, that the cash-flow statement ties to balance-sheet movements and the closing cash balance, detect broken links and hardcodes inside formula cells, flag sign-convention errors and circularity, and sanity-check growth rates. Output a graded findings report.'],
    ['dcf-review-checklist', 'Review a discounted-cash-flow valuation without rebuilding it: check WACC components against sources, terminal growth against long-run GDP, the discounting convention (mid-year vs year-end), consistency of nominal/real and currency assumptions, and cross-check the implied exit multiple against comparables. Output a reviewer memo of issues ranked by valuation impact.'],
    ['variance-commentary-writer', 'Turn a budget-vs-actual workbook into management commentary: compute variances and bridges, apply a materiality threshold so only meaningful movements are discussed, and draft commentary in a clear what / why / so-what structure suitable for a monthly reporting pack.'],
    ['board-pack-summarizer', 'Summarize a long board or management pack (PDF/text) into a one-page decision-focused brief: decisions sought, key financial highlights and movements, risks raised, and open actions with owners. Keep a consistent, skimmable format.'],
    ['financial-ratio-analyst', 'Compute a full ratio suite from financial statements (liquidity, leverage/solvency, profitability, efficiency, and basic coverage ratios), trend them across periods, benchmark against provided targets, and interpret each in plain language, flagging anomalies and likely drivers.'],
  ]),
  freePlugin('tax-essentials', 'tax', [
    ['eu-vat-determinator', 'Work through EU VAT place-of-supply and treatment for a transaction using a structured decision tree per the VAT Directive 2006/112/EC: B2B vs B2C, goods vs services and the main service exceptions, intra-EU vs domestic vs export, reverse charge, and OSS/IOSS. Output a preliminary determination memo with explicit assumptions and a verify-with-advisor caveat.'],
    ['transfer-pricing-doc-outline', 'Produce an OECD-aligned Local File documentation outline from company facts: controlled transactions, functional analysis (functions/assets/risks), method selection rationale, and comparables approach per the OECD Transfer Pricing Guidelines. Output the outline plus an information-request list for the missing items.'],
    ['vat-invoice-checker', 'Validate invoices against the EU VAT Directive full-invoice content requirements (Articles 226 et seq.): supplier/customer VAT identification, sequential number, date, taxable amount, rate and VAT amount, and required mentions such as reverse charge. Run in batch over a folder of invoices and output an exceptions report.'],
  ]),
  freePlugin('advisory-essentials', 'advisory', [
    ['engagement-letter-drafter', 'Draft a clean first-pass engagement / scoping letter from deal parameters: scope and deliverables, fees and basis, responsibilities, timeline, and standard generic limitation-of-liability, confidentiality, and independence caveat blocks. Generic professional template only - not any firm proprietary wording.'],
    ['due-diligence-request-list', 'Generate a tailored financial due-diligence information request list by deal type, industry, and size: financials, quality-of-earnings items, working capital, debt and debt-like items, tax, commercial and HR data, sequenced by priority as a tracker the deal team can issue to the target.'],
  ]),
  proPlugin('audit-workpaper-suite', 'audit', [
    ['materiality-and-scoping', 'Set overall and performance materiality with a documented benchmark rationale (profit before tax, revenue, total assets, equity) per ISA 320 concepts, derive the clearly-trivial threshold, and draft the scoping memo linking materiality to the planned audit approach and significant accounts. Full quantitative and qualitative materiality framework.'],
    ['substantive-analytics-suite', 'Build substantive analytical procedures per ISA 520: develop independent expectations for revenue, payroll, and key expenses from operational drivers, set the threshold for investigation relative to performance materiality, compare to actuals, and document explanations and corroboration in a structured workpaper.'],
    ['ar-confirmation-manager', 'Manage accounts-receivable external confirmations end to end (ISA 505): design the selection, build the confirmation control log, track positive/negative responses and non-replies, and document alternative procedures (subsequent receipts, shipping evidence) for non-responses in a clean workpaper.'],
    ['search-unrecorded-liabilities', 'Perform the search for unrecorded liabilities: test subsequent cash disbursements and unmatched receiving/invoice items after period-end against recorded payables, evaluate whether items were recorded in the correct period, and document exceptions and proposed adjustments.'],
    ['cutoff-tester', 'Test revenue and purchases cutoff around period-end: select transactions either side of the cutoff date, agree to shipping/delivery/acceptance evidence, determine the correct period, and document misstatements and the projected effect in a cutoff workpaper.'],
    ['misstatement-evaluator', 'Accumulate and evaluate audit misstatements per ISA 450: build the summary of audit differences, project sample misstatements to the population, distinguish factual/judgemental/projected items, apply the iron-curtain and rollover views, and assess against materiality with a conclusion memo.'],
    ['subsequent-events-going-concern', 'Drive subsequent-events procedures (ISA 560) and a going-concern assessment (ISA 570): build the procedures checklist through the reporting date, evaluate adjusting vs non-adjusting events, assess management going-concern indicators and mitigations, and draft the conclusion memos.'],
  ]),
  proPlugin('fpa-monthly-close-toolkit', 'fpa', [
    ['close-orchestrator', 'Run the whole monthly close: build a dependency-sequenced close plan with owners, due day/hour, predecessors, and status; surface the critical path; and produce a live tracker plus a daily stand-up summary.'],
    ['flux-analysis-pro', 'Perform full P&L and balance-sheet flux analysis: compute period-over-period and vs-budget bridges with configurable thresholds, drill into drivers, generate prior-period and YoY comparatives, and draft reviewer-ready commentary.'],
    ['cash-forecast-13-week', 'Build a direct-method 13-week cash-flow forecast from AR ageing, AP ageing, payroll, and recurring items: phase receipts and payments by week, compute the rolling closing balance and minimum-liquidity headroom, and run simple sensitivity on collections timing.'],
    ['headcount-bridge', 'Build a headcount and payroll-cost bridge between two periods: reconcile opening to closing FTE for joiners, leavers, and transfers, and bridge payroll cost for volume, rate, merit, bonus, and one-offs, with commentary for the people/finance review.'],
    ['kpi-pack-builder', 'Assemble a monthly KPI workbook: compute margin, working-capital (DSO/DPO/DIO and cash conversion cycle), liquidity, and optional SaaS metrics (ARR, NRR, churn, CAC payback) from the close data, trend them, and flag threshold breaches for the management pack.'],
    ['mgmt-deck-builder', 'Turn close outputs into a management reporting deck: structure an executive summary, P&L and cash highlights, KPI dashboard, flux commentary, and risks/actions into a slide-by-slide outline ready to render to PowerPoint, with speaker notes.'],
    ['covenant-monitor', 'Monitor banking covenants: compute leverage, interest-cover, DSCR, and gearing ratios from the management accounts per a facility definition, compare to thresholds with headroom, run a basic forward look, and draft the compliance-certificate workpaper.'],
  ]),
]

phase('Author')
const totalSkills = PLUGINS.reduce((n, p) => n + p.skills.length, 0)
log(`Authoring ${totalSkills} skills across ${PLUGINS.length} plugins (batched: one author + one reviewer per plugin)`)

const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    plugin: { type: 'string' },
    skillsReviewed: { type: 'array', items: { type: 'string' } },
    allFrontmatterValid: { type: 'boolean' },
    allNamesMatchDir: { type: 'boolean' },
    allDisclaimersPresent: { type: 'boolean' },
    complianceClean: { type: 'boolean' },
    noInjectionPatterns: { type: 'boolean' },
    allSamplesPresent: { type: 'boolean' },
    worstGrade: { type: 'string', enum: ['A', 'B', 'C', 'F'] },
    fixesApplied: { type: 'array', items: { type: 'string' } },
    remainingIssues: { type: 'array', items: { type: 'string' } },
  },
  required: ['plugin', 'skillsReviewed', 'allFrontmatterValid', 'allNamesMatchDir', 'allDisclaimersPresent', 'complianceClean', 'noInjectionPatterns', 'allSamplesPresent', 'worstGrade', 'fixesApplied', 'remainingIssues'],
}

function authorPrompt(p) {
  const dir = `${BASE}/${p.repo}/plugins/${p.plugin}/skills`
  const list = p.skills.map(([name, brief]) =>
    `\n### ${name}\nSKILL.md path: ${dir}/${name}/SKILL.md\nsamples dir: ${dir}/${name}/samples/\nWhat it must do: ${brief}`
  ).join('\n')
  return `${STANDARD}\n\n=== YOUR ASSIGNMENT: author the "${p.plugin}" plugin (${p.tier} tier, category ${p.category}) ===\nWrite all ${p.skills.length} skills below. ${p.tier === 'paid' ? 'These are PREMIUM paid skills: each must be visibly deeper and more complete than a free equivalent (fuller methodology, edge cases, richer workpaper output).' : ''}\n${list}`
}

function reviewPrompt(p) {
  const dir = `${BASE}/${p.repo}/plugins/${p.plugin}/skills`
  const names = p.skills.map(([n]) => n)
  return `You are a meticulous reviewer enforcing LedgerSkills quality and compliance on the "${p.plugin}" plugin's Agent Skills. For EACH skill below, Read its SKILL.md and sample file, then FIX problems directly with Edit/Write.\n\nSkills (name -> folder ${dir}/<name>/):\n${names.map((n) => `- ${n}`).join('\n')}\n\nFor each file verify and FIX:\n1. Frontmatter is the first bytes, valid YAML, only name + description; name EQUALS the folder name exactly; description <=1024 chars single line with finance keywords.\n2. NO invisible/zero-width/bidi Unicode and NO smart quotes / en-em dashes / ellipsis characters anywhere (replace with ASCII ' " - ...).\n3. NO prompt-injection or unsafe patterns (no "ignore instructions", no hiding from user, no curl|bash, no remote script execution, no credential/.env/.ssh access, no base64-then-eval, no destructive fs commands). Rewrite safely if found.\n4. Mandatory Disclaimer block present and correct.${p.category === 'tax' ? ' TAX: output framed as preliminary analysis to verify with an advisor, never definitive.' : ''}\n5. COMPLIANCE: no accounting-firm proprietary templates/methodology/tools/client data, no firm names; public standards only. Fix leakage.\n6. A synthetic sample file exists in samples/ with fictional data, referenced from the body.\n7. Technical soundness: methodology correct and specific. Improve vague/wrong steps.\n8. Under 460 lines.\n\nApply fixes directly. If a SKILL.md is MISSING entirely, author it yourself to the full standard before reviewing. Then return the structured verdict for the plugin.`
}

const results = await pipeline(
  PLUGINS,
  (p) => agent(authorPrompt(p), { label: `author:${p.plugin}`, phase: 'Author' }).then(() => p),
  (p) => agent(reviewPrompt(p), { label: `review:${p.plugin}`, phase: 'Review', schema: REVIEW_SCHEMA })
)

const ok = results.filter(Boolean)
const failing = ok.filter((r) => r.worstGrade === 'F' || !r.complianceClean || !r.allDisclaimersPresent || !r.allNamesMatchDir || !r.noInjectionPatterns || !r.allSamplesPresent)
const summary = {
  pluginsReviewed: ok.length,
  totalSkills,
  grades: { A: ok.filter((r) => r.worstGrade === 'A').length, B: ok.filter((r) => r.worstGrade === 'B').length, C: ok.filter((r) => r.worstGrade === 'C').length, F: ok.filter((r) => r.worstGrade === 'F').length },
  needsAttention: failing.map((r) => ({ plugin: r.plugin, worstGrade: r.worstGrade, issues: r.remainingIssues })),
  perPlugin: ok.map((r) => ({ plugin: r.plugin, worstGrade: r.worstGrade, skills: r.skillsReviewed?.length })),
}
log(`Authoring complete. Plugin worst-grades A:${summary.grades.A} B:${summary.grades.B} C:${summary.grades.C} F:${summary.grades.F}. ${failing.length} plugin(s) need attention.`)
return summary
