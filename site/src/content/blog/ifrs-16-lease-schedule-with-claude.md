---
title: "Building an IFRS 16 lease schedule with Claude: a full walkthrough"
description: "A step-by-step IFRS 16 lease walkthrough using the ifrs16-lease-workpaper skill: lease term, IBR, liability PV, ROU asset, amortization, journals, remeasurement."
pubDate: 2026-06-12
tags: [ifrs16, leases, tutorial, accounting, workpaper]
---

IFRS 16 lease accounting is one of those tasks that is conceptually clear and operationally fiddly. The standard is not the hard part. The hard part is keeping the discount rate, the payment schedule, the unwinding of the liability, and the amortization of the right-of-use asset all consistent across a workbook, and then producing journals that actually tie.

This is exactly the kind of repetitive, rules-driven work a skill is good at. In this walkthrough we build a complete IFRS 16 lease schedule using the free `ifrs16-lease-workpaper` skill, from raw lease terms to journals and a remeasurement. The aim is to show you both how the skill works and enough of the underlying mechanics that you can review what it produces with confidence.

To install it in Claude Code:

```
/plugin marketplace add YOUR-GITHUB-USERNAME/ledgerskills
/plugin install audit-essentials@ledgerskills
```

## The inputs

Every IFRS 16 workpaper starts from the lease terms. The skill will ask for these, and getting them right matters more than any later calculation. For a worked example, assume:

- Commencement date: 1 January 2026
- Non-cancellable term: 5 years
- Fixed payments: 50,000 per year, paid annually in arrears
- A renewal option for a further 2 years that the entity is reasonably certain to exercise
- Initial direct costs: 3,000
- A restoration obligation estimated at 8,000 at the end of the lease
- Incremental borrowing rate: 6 percent

Give the skill these inputs in plain language and it organizes them into a structured assumptions block, the foundation of the workpaper.

## Step 1: determine the lease term

Under IFRS 16, the lease term is the non-cancellable period plus any optional periods the entity is reasonably certain to use (IFRS 16.18). In our example the 5-year base plus the 2-year renewal the entity is reasonably certain to take gives a 7-year lease term.

This is a judgment, not a calculation, and the skill treats it that way. It flags the renewal as a judgment area and asks you to confirm the "reasonably certain" conclusion rather than silently assuming it. That is the correct behavior, because the lease term drives everything downstream.

## Step 2: identify the payments to include

Next, which payments go into the liability. IFRS 16.27 includes fixed payments and in-substance fixed payments, variable payments that depend on an index or rate (measured initially using the rate at commencement), amounts expected under residual value guarantees, the exercise price of a purchase option if reasonably certain, and termination penalties if the term reflects early termination.

In our example the lease payments are the straightforward 50,000 per year for 7 years. Pure usage-based variable payments, if there were any, would be excluded from the liability and expensed as incurred. The skill separates the included from the excluded payments and explains why each falls where it does, which is precisely the part a reviewer wants to see spelled out.

## Step 3: choose the discount rate

The lease is discounted at the interest rate implicit in the lease if that rate is readily determinable; otherwise the lessee uses its incremental borrowing rate (IFRS 16.26). In practice the implicit rate is rarely available to a lessee, so the IBR is the common answer. We are using 6 percent.

The skill records the rate, the basis for it, and a reminder that the IBR should reflect the entity, the term, and the security of a comparable borrowing. It will not invent an IBR for you. Sourcing and supporting that rate stays a documented input, as it should in any defensible workpaper.

## Step 4: measure the lease liability

The initial lease liability is the present value of the lease payments not yet paid, discounted at the chosen rate (IFRS 16.26). For 7 annual payments of 50,000 in arrears at 6 percent, the present value is the sum of each payment discounted back to commencement.

The skill builds the period-by-period present value, shows the discount factor for each year, and totals to the opening liability. Crucially it lays out the working rather than just returning a single number, so you can trace any line back to its inputs. That traceability is the difference between a workpaper and a guess.

## Step 5: measure the right-of-use asset

The right-of-use asset is measured at cost, which is the initial liability, plus payments made at or before commencement, plus initial direct costs, plus an estimate of restoration and dismantling costs, less any lease incentives received (IFRS 16.24).

For our example: the opening liability, plus 3,000 of initial direct costs, plus the present value of the 8,000 restoration provision. The skill assembles these components into a clear ROU asset build-up and notes that the restoration element interacts with IAS 37, so the provision side is recognized consistently. Each addition is labeled, which makes review fast.

## Step 6: build the amortization and liability schedule

This is where the skill saves the most time. It produces two linked schedules across the full 7-year term.

The **liability schedule** shows, for each period, the opening balance, interest expense at the discount rate, the payment, and the closing balance. The liability unwinds: interest is added, the payment reduces it, and it amortizes to zero at the end of the term.

The **ROU asset schedule** shows the opening carrying amount, depreciation (straight-line over the lease term in this case, since there is no transfer of ownership), and the closing carrying amount running down to nil.

Because the two schedules are generated together from the same assumptions, they stay internally consistent. A common manual error is a discount rate or term that is slightly different between the liability tab and the asset tab. The skill removes that class of error by construction.

## Step 7: generate the journals

From the schedules the skill drafts the journal entries.

At commencement: debit right-of-use asset, credit lease liability for the initial measurement, with the initial direct costs and restoration components recognized appropriately.

In each subsequent period: debit interest expense and credit lease liability for the unwinding, debit lease liability and credit cash for the payment, and debit depreciation and credit accumulated depreciation for the ROU asset charge.

The skill presents these as period-tagged entries that reconcile to the schedules, so the postings tie back to the workings.

## Step 8: handle a remeasurement

Leases change. Suppose at the start of year 4 the payments are revised upward because of an index reset. IFRS 16.39 to 16.43 require the lessee to remeasure the liability for the revised payments, generally discounting at an unchanged rate for an index or rate change, with the adjustment recognized against the right-of-use asset (and any excess beyond the asset's carrying amount taken to profit or loss).

The skill takes the revised payment, recomputes the liability from the remeasurement date, posts the catch-up adjustment to the ROU asset, and continues the schedules on the new basis. It documents the trigger, the date, and the rate treatment so the remeasurement is auditable rather than a mysterious step-change in the numbers.

## What the output workpaper looks like

The finished workpaper is a single coherent file: an assumptions block at the top, the liability and ROU asset schedules, the journals, and a remeasurement section, with the IFRS 16 references noted against the judgments. It is structured the way a reviewer reads it, top to bottom, inputs to outputs.

## Review points

The skill gets you to a strong draft quickly, but a draft is where your work begins, not ends. Focus your review on:

- The lease term judgment, especially any "reasonably certain" renewal or termination conclusion.
- The discount rate and its support. An IBR pulled out of the air is the most common weak point in a lease file.
- Which payments were included in or excluded from the liability, and why.
- The ROU asset components, particularly the restoration provision and its IAS 37 interaction.
- That the schedules and journals actually tie, and that the remeasurement, if any, is properly triggered and dated.

## Try it

If lease accounting is part of your world, `ifrs16-lease-workpaper` turns a fiddly afternoon into a reviewed draft in minutes. Install the free audit pack with the two commands above and run it against a sample lease first.

Browse the full LedgerSkills catalog to see every finance pack and its scan grade, and subscribe to the newsletter for a short monthly note on new skills worth installing.

---

*This walkthrough is illustrative and simplified. The ifrs16-lease-workpaper skill is a drafting and analysis aid, not professional or accounting advice; confirm all judgments, rates, and figures against the current standard and your own review.*
