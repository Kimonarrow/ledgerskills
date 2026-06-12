---
name: transfer-pricing-doc-outline
description: Produces an OECD-aligned transfer pricing Local File documentation outline from company facts, covering controlled transactions, functional analysis (functions, assets, risks), transfer pricing method selection rationale, and the comparables search approach per the OECD Transfer Pricing Guidelines, plus an information-request list for missing items; use when a finance or tax team needs to scope, draft, or review intercompany transfer pricing documentation for related-party transactions, intragroup services, financing, royalties, or tangible goods.
---

# Transfer Pricing Documentation Outline

This skill turns a set of company facts about intercompany (related-party) dealings into a structured, OECD-aligned **Local File** documentation outline. It is built for in-house tax teams, finance managers, and advisors who need to scope or draft transfer pricing (TP) documentation quickly and consistently, then identify exactly what information is still missing. It follows the public methodology of the OECD Transfer Pricing Guidelines (2022) and the Chapter V documentation structure (Master File / Local File / Country-by-Country Report).

The skill does not invent comparables data or set arm's-length prices. It produces the documentation scaffold, the analytical reasoning, and a precise information request so a qualified advisor can finalise the file.

## When to use this

- A multinational group needs a Local File for a jurisdiction and you must scope the controlled transactions and structure the document.
- You are reviewing a draft Local File for completeness against the OECD three-tier framework.
- You need a defensible **functional analysis** (functions performed, assets used, risks assumed) for one or more intercompany transactions.
- You must justify the **selection of a transfer pricing method** (CUP, RPM, Cost Plus, TNMM, Profit Split) and document why rejected methods were rejected.
- You need to plan a **comparables search** (internal vs external, screening criteria, tested party, profit level indicator) before commissioning a database study.
- You want a clean **information-request list** to send to business and finance stakeholders before drafting.

## Inputs

Provide whatever you have; the skill works with partial facts and flags gaps. Ideal inputs:

- A list of **controlled transactions** with counterparties, direction (provider/recipient), category (goods, services, royalty/IP, intragroup financing, cost contribution), and annual amount.
- The **legal entity** in scope (the "local entity") and its jurisdiction, functional currency, and fiscal year.
- A short narrative of who does what in the group (R&D, manufacturing, marketing, distribution, management) and where key intangibles and decision-making sit.
- Any existing intercompany agreements, prior TP policy, or prior comparables study.

A bundled synthetic sample is provided: **`samples/controlled_transactions.csv`**. It contains fictional intercompany transactions for a fictional group (Aurora Components Ltd and affiliates) and is safe to use for a worked example. Reference it directly if the user has not supplied their own data.

## How to do it

Work through the steps in order. Keep each transaction analysed on its own; do not blend distinct transactions into a single benchmark unless they are genuinely aggregable (same nature, same tested party, closely linked).

### 1. Confirm scope and the three-tier context

Position the Local File within OECD Chapter V. The Local File covers the local entity's **material controlled transactions**; the Master File covers the group's global picture; the CbC Report applies to groups above the EUR 750m consolidated revenue threshold. Note which tiers are in scope and any local materiality thresholds (these are set by domestic law, not the OECD - flag that they must be confirmed).

### 2. Inventory and delineate the controlled transactions

For each related-party transaction, capture: counterparty and its country, relationship, transaction type, contractual terms, annual value, and currency. Then **accurately delineate** the actual transaction (OECD Ch. I, D.1): compare the written contract to the actual conduct of the parties. Where conduct diverges from the contract, conduct governs the analysis. Group transactions only where aggregation is appropriate.

### 3. Functional analysis - Functions, Assets, Risks (FAR)

This is the analytical core (OECD Ch. I, D.1.2). For each transaction, document:

- **Functions performed** by each party: e.g. R&D, manufacturing, procurement, quality control, marketing, distribution, logistics, after-sales, management, financing.
- **Assets used / contributed**: tangible assets (plant, inventory) and especially **intangibles** (patents, trademarks, know-how, customer lists). Identify legal ownership AND the DEMPE functions for intangibles - who Develops, Enhances, Maintains, Protects and Exploits them (OECD Ch. VI). Economic substance, not legal title alone, drives the return.
- **Risks assumed**: market, inventory, credit, FX, warranty, R&D/technology, capacity risk. Apply the six-step risk framework (Ch. I, D.1.2.1): identify the risk, find who contractually assumes it, examine who actually **controls** the risk and has the **financial capacity** to bear it, and reallocate the risk for analysis if control and capacity sit elsewhere.

Conclude each FAR with a **characterisation** of the tested party (e.g. limited-risk distributor, contract manufacturer, full-fledged manufacturer, routine service provider, entrepreneur/IP owner). The characterisation determines the expected return profile.

### 4. Select the most appropriate transfer pricing method

Per OECD Ch. II, select the method best suited to the facts. There is no strict hierarchy, but the CUP is preferred where reliable comparables exist. Apply this decision logic:

- **CUP (Comparable Uncontrolled Price)** - best when a reliable internal or external comparable price exists for the same/similar property or service under comparable conditions. Strongest for commodities, financing (interest rates), and royalties with market references.
- **Resale Price Method** - distributors that buy and resell without adding significant value; tests the gross resale margin.
- **Cost Plus** - manufacturers/service providers performing routine functions; tests a gross mark-up on costs.
- **TNMM (Transactional Net Margin Method)** - most common in practice for routine entities; tests a net profit level indicator (PLI) such as operating margin, net cost-plus (Berry-adjusted), or return on assets. Use when gross-margin data is not reliably comparable.
- **Transactional Profit Split** - when both parties make unique and valuable contributions (e.g. shared, non-routine intangibles) or operations are highly integrated; allocate combined profit on an economically valid basis (contribution analysis or residual analysis).

Document **why the chosen method is most appropriate AND why each rejected method was rejected.** Identify the **tested party** (normally the less complex party with the more reliable data and no unique intangibles).

### 5. Plan the comparables / economic analysis

- Prefer **internal comparables** (transactions the group itself has with independents) before external database comparables.
- Define the **search strategy**: industry/activity codes, geographic market, independence criteria, period (typically a multi-year weighted average), and quantitative and qualitative screens.
- Specify the **PLI** consistent with the method and tested-party characterisation.
- State that the arm's-length result is expressed as a **range** (commonly the interquartile range) and explain how points outside the range will be addressed (year-end adjustment to the median or appropriate point).
- Consider **comparability adjustments** (e.g. working-capital adjustment) and document any made.

### 6. Assemble the Local File outline

Map the analysis onto the standard OECD Annex II to Chapter V Local File structure (see Output).

### 7. Build the information-request list

For every field that is missing, ambiguous, or unverified, add a specific, addressee-tagged request (Business, Finance, Legal, Tax). This is the practical deliverable that unblocks drafting.

## Output

Produce a **Markdown workpaper** with these sections. Use the local entity's name and fiscal year in the title.

1. **Document control** - entity, jurisdiction, fiscal year, functional currency, preparer, date, version, status (DRAFT).
2. **Local entity overview** - management structure, business description, key competitors, business restructurings/intangible transfers in the year.
3. **Controlled transactions table** - one row per transaction: counterparty | country | type | direction | contractual terms | annual amount | currency | proposed method | tested party | materiality flag.
4. **Functional analysis** - per transaction: Functions / Assets (incl. DEMPE) / Risks tables, then tested-party characterisation.
5. **Method selection rationale** - chosen method, supporting reasoning, and a short "methods rejected and why" subsection per transaction.
6. **Economic analysis plan** - tested party, PLI, internal vs external comparables approach, screening criteria, period, range/IQR treatment, adjustments.
7. **Financial information** - note the local entity financials and the allocation/segmentation needed to tie tested results to the statutory accounts.
8. **Intercompany agreements register** - agreement, parties, date, status (present / to be obtained).
9. **Information-request list** - table: item | why needed | addressee | priority | status.
10. **Disclaimer.**

If the user prefers, the controlled-transactions table and the information-request list can also be exported as CSV with the same columns described above.

## Quality checks

- Each material controlled transaction is delineated, characterised, and assigned exactly one most-appropriate method with rejection reasoning for the others.
- The functional analysis is **consistent** with the method and the expected return: a limited-risk distributor should not be earning entrepreneurial residual profit, and a routine contract manufacturer should not bear market/inventory risk it does not control.
- **DEMPE** is addressed for every transaction involving intangibles or royalties; legal ownership alone is never treated as sufficient for the return.
- The tested party is the **less complex** party with reliable data and no unique intangibles.
- The arm's-length outcome is described as a **range**, not a single point; IQR treatment is stated.
- Materiality thresholds and any local-law documentation deadlines are flagged as items to confirm against domestic rules (the OECD sets the framework, not the local thresholds).
- Common errors avoided: aggregating unrelated transactions; mixing gross and net margin logic; choosing TNMM by default without testing CUP; ignoring actual conduct vs the written contract; treating contractual risk allocation as conclusive without testing control and financial capacity.

## Worked example

Using `samples/controlled_transactions.csv` for **Aurora Components Ltd** (FY2025):

- Row: Aurora Components Ltd (UK) buys finished components from **Aurora Manufacturing Sp. z o.o. (Poland)**, EUR 4.2m. Delineation and FAR show Aurora UK performs only local marketing and routine distribution, holds no manufacturing intangibles, and has limited market risk -> characterise as a **limited-risk distributor**. Most appropriate method: **TNMM**, tested party = Aurora UK, PLI = operating margin; CUP rejected (no reliable internal/external price), RPM rejected (gross-margin comparables unreliable across markets). Plan an external search with an IQR target.
- Row: Aurora UK pays a **3% royalty** to **Aurora IP Holding BV (Netherlands)** for the brand. DEMPE review asks where brand development, marketing investment, and IP protection actually occur; if Aurora UK funds significant local marketing, flag a potential DEMPE return question. Candidate method: **CUP** using royalty-rate comparables.
- Row: **Aurora Treasury Ltd (Ireland)** provides an intercompany loan to Aurora UK. Method: **CUP** on the interest rate, benchmarked to comparable third-party debt with similar terms and a credit-rating assessment of the borrower.

The output workpaper would then carry an information-request list such as: "Intercompany distribution agreement (Legal, High, Outstanding)", "Marketing spend funded by Aurora UK by year (Finance, High, Outstanding)", "Credit rating / financial metrics of Aurora UK for loan benchmarking (Finance, Medium, Outstanding)".

## Disclaimer

> **Disclaimer:** This skill is a drafting and analysis aid, not professional advice. It does not provide accounting, audit, tax, investment, or legal advice. All output must be reviewed and approved by a qualified professional before use or reliance.

Because this is a tax skill: every method selection, characterisation, range, or pricing conclusion it generates is **preliminary analysis only - verify with a qualified tax advisor.** None of its output may be treated as a definitive transfer pricing position or relied upon for a tax filing without independent professional review against the applicable domestic law and the current OECD Transfer Pricing Guidelines.

---
Part of [LedgerSkills](https://ledgerskills.pages.dev) - security-vetted Claude Code skills for finance teams. New skills scanned and tested weekly; subscribe on the site.
