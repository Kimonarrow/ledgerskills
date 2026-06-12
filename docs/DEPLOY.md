# Deploy LedgerSkills

Everything below is a one-time setup. Total time ~45 minutes. Cost: 0 EUR/month (a domain is optional, ~10 EUR/year). Steps marked **[you]** need an interactive login only you can do; the rest I can run for you.

## 0. Prerequisites (already true on this machine)
- Node 24, npm 11, git, GitHub CLI (`gh`) installed.
- Two local git repos: `ledgerskills` (public) and `ledgerskills-pro` (private).

## 1. Pick the GitHub account and set the brand **[you]**
Decide which GitHub account/org will own the repos (e.g. your personal username). Then:
1. Edit `config/brand.json` and set `githubOwner`, and later `buttondownUsername` and `social.x`.
2. Re-run `npm run gen` so any owner-derived values regenerate (the marketplace.json itself does not embed the owner, but install instructions on the site read it).

## 2. Authenticate GitHub CLI **[you]**
In this chat, run:
```
! gh auth login
```
Choose GitHub.com, HTTPS, authenticate via browser. When it finishes, tell me and I will create and push both repos.

## 3. Create and push the repos
**One-shot (recommended):** once `gh auth login` has succeeded, run:
```
pwsh ledgerskills/scripts/deploy-push.ps1
```
It reads your GitHub username, sets `githubOwner` in `config/brand.json`, regenerates and validates the marketplace, commits the config change, and creates + pushes both repos (idempotent — safe to re-run).

**Manual equivalent:**
```
node ledgerskills/scripts/set-owner.mjs <owner>     # set githubOwner, then: npm run gen && npm run validate, commit
gh repo create <owner>/ledgerskills --public --source ledgerskills --remote origin --push
gh repo create <owner>/ledgerskills-pro --private --source ledgerskills-pro --remote origin --push
```

## 4. Smoke-test the marketplace in Claude Code **[you]**
In a Claude Code session:
```
/plugin marketplace add <owner>/ledgerskills
/plugin install audit-essentials@ledgerskills
```
Then ask Claude to run the `excel-formula-auditor` skill on the bundled sample. If `/plugin marketplace add` rejects the name `ledgerskills` as reserved (unlikely - it avoids all known reserved patterns), rename: change `marketplaceName` in `config/brand.json`, `npm run gen`, commit, push, retry. This is the authoritative reserved-name test.

## 5. Deploy the website to Cloudflare Pages **[you]**
Cloudflare's free tier permits commercial use (Vercel's Hobby tier does not - do not use it).
1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the `ledgerskills` repo.
2. Build settings:
   - **Root directory:** `site`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION = 24`, and `SITE_URL = https://<your-project>.pages.dev` (or your custom domain).
3. Deploy. First build takes a few minutes (it runs `astro build` then `pagefind`).
4. (Optional) Add a custom domain (e.g. ledgerskills.com) under the Pages project > Custom domains. Do a 10-minute EUIPO/USPTO knockout search on the name first; mind the Ledger (crypto) brand adjacency by always titling pages around finance.
5. Cloudflare Web Analytics (free, cookieless): enable it for the domain, copy the token, and paste it into the commented beacon `<script>` in `site/src/layouts/Layout.astro`; uncomment, commit, push.

## 6. Connect the newsletter (Buttondown) **[you]**
1. Sign up at buttondown.com (free up to ~100 subscribers; ~9 USD/month after - flagged).
2. Copy your username, set `buttondownUsername` in `config/brand.json`, commit, push. The signup forms across the site activate automatically.
3. Confirm double opt-in is on (GDPR).

## 7. Set up payments (Polar.sh) **[you]**
Polar is a merchant of record, so it handles EU VAT - you avoid Greek VAT OSS registration for these sales. Greece is supported for payouts (via Stripe Connect Express).
1. Create a Polar account and organization; complete payout/KYC details.
2. Install the Polar GitHub App on your account with access to the **`ledgerskills-pro`** repo.
3. Create two products (one-time purchase):
   - **Audit Workpaper Suite** - founding price 29 EUR (regular 49 EUR).
   - **FP&A Monthly Close Toolkit** - founding price 29 EUR (regular 39 EUR).
4. On each product, add the **GitHub Repository Access** benefit, pointed at `ledgerskills-pro`. This auto-invites buyers as read collaborators (and revokes on refund). Note: GitHub collaborator invites expire after ~7 days if unaccepted - the buyer README covers re-invites.
5. Copy each product's checkout link and paste it into the matching listing's `pricing.checkoutUrl`:
   - `registry/listings/audit-workpaper-suite.yaml`
   - `registry/listings/fpa-monthly-close-toolkit.yaml`
6. `npm run validate` (the paid-listing warnings disappear once the URLs are set), commit, push. Cloudflare rebuilds and the Buy buttons go live.

## 8. End-to-end purchase test **[you]**
1. Use Polar's test/sandbox mode (or buy your own product and refund) to run a checkout.
2. Confirm the GitHub invite to `ledgerskills-pro` arrives, accept it, then in Claude Code:
```
/plugin marketplace add <owner>/ledgerskills-pro
/plugin install audit-workpaper-suite@ledgerskills-pro
```

## 9. Submit for distribution (week 3 of the GTM plan)
- Submit free skills to skills.sh and the official community plugin directory (clau.de/plugin-directory-submission).
- Open PRs to awesome-claude-code lists.
- See `docs/GTM.md` for the full launch sequence.

## Ongoing
The site rebuilds on every push to `main` (Cloudflare git integration). The weekly `rescan.yml` Action re-scans third-party skills, checks for upstream drift, and opens a PR + issues for review. See `docs/OPERATIONS.md`.

## Legal to-dos before first revenue **[you]**
- Check your employment contract for moonlighting / IP-assignment clauses; make any required internal disclosure. Keep all content on public methodology only and never use employer time, hardware, accounts, templates, or clients.
- Register the appropriate Greek freelance/secondary-activity status before taking revenue.
- Keep the advice disclaimers intact everywhere.
