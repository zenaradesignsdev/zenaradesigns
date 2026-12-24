# Google Search Console & Google Ads (Keyword Planner) — Integration Guide

> **Set up:** 2026-10-03 (Claude Code session, admin@zenaradesigns.com)
> **Purpose:** let Claude read Search Console data and Keyword Planner data directly from the
> terminal, so SEO work is driven by real numbers instead of guesses.
> **Credentials:** none are stored in this repo — and none ever should be. Everything below
> authenticates through the local `gcloud` login on the machine running Claude.

If you are a future Claude session: read this whole file before touching either API. The
"Rules" sections are standing instructions from the Zenara team.

---

## At a glance

| Thing | Value |
|---|---|
| Google account that owns everything | `admin@zenaradesigns.com` |
| Google Cloud project | `composed-region-490022-b2` (display name "My First Project") |
| Search Console property | `sc-domain:zenaradesigns.com` (Domain property — covers `www.` and all subdomains) |
| GSC service account | `zenara-gsc@composed-region-490022-b2.iam.gserviceaccount.com` (Full user in GSC) |
| Google Ads manager account (MCC) | **399-958-8184** "Zenara Designs" — CAD, America/Toronto |
| Google Ads API access level | **Basic** (approved 2026-10-03) |
| GSC CLI for zenaradesigns.com | `scripts/gsc/gsc` (local only, git-ignored; no secrets — see §1) |
| GSC helper for other properties | `~/.config/zenara/gsc` (local machine, not in repo) |
| Keyword Planner CLI | `scripts/gads/gads` (local only, git-ignored; keyless, read-only — see §2) |
| Legacy Keyword Planner helper | `~/.config/zenara/gads` (not present on every machine) |
| GA4 CLI (read-only) | `scripts/ga/ga` — tag `G-XEHPLPLX0S`, same service account (Viewer on the property) — see §8 |

Both helper scripts are plain bash/python using `curl`/`urllib` — **no npm or pip dependencies**.

---

## 1. Google Search Console

### How access works (keyless)

The Workspace org enforces `iam.disableServiceAccountKeyCreation`, so **service-account JSON
keys cannot be created — don't try, and don't disable the policy.** Instead:

1. The gcloud user `admin@zenaradesigns.com` holds `roles/iam.serviceAccountTokenCreator` on the
   `zenara-gsc@…` service account.
2. The helper calls IAM Credentials `generateAccessToken` to mint a **1-hour** token for the
   service account. The repo CLI (`scripts/gsc/gsc`) asks for `webmasters.readonly` for every read
   and the full `webmasters` scope only for `submit-sitemap` / `delete-sitemap`. The older
   `~/.config/zenara/gsc` helper always uses the full scope.
3. That token calls the Search Console API. Tokens live only in shell variables — never printed,
   never written to disk.

The service account is a **Full** user on `sc-domain:zenaradesigns.com`. Google's API cannot add
users, so granting access to another property is a manual step in the GSC UI (see below).

### In Claude Code (this repo) — automatic

Added 2026-11-01. Opening Claude Code in this repo and mentioning Search Console just works:

1. `.claude/settings.json` registers a `UserPromptSubmit` hook, `.claude/hooks/google-session-check.py`
   (shared with Keyword Planner, §2).
   It does nothing unless the prompt mentions GSC topics (Search Console, GSC, rankings, impressions,
   CTR, indexing, sitemaps, SERP…).
2. When it fires it runs `scripts/gsc/gsc status --quiet` (a good result is trusted for 10 minutes).
   - **Active** → Claude is told it can use the CLI.
   - **Login missing/expired** → the hook runs `scripts/gsc/gsc login` detached, which opens the Google
     sign-in page in your browser (at most once every 4 minutes). Sign in as `admin@zenaradesigns.com`.
     Claude waits with `scripts/gsc/gsc status --wait 240` and carries on when you're done. If no
     window appears, the URL is in `$TMPDIR/zenara-google/login.log`.
3. `.claude/skills/gsc/SKILL.md` gives Claude the commands, playbooks and rules.
4. Permissions (`.claude/settings.json`): every `scripts/gsc/gsc` command and `npm run gsc-audit` run
   without prompts, `delete-sitemap` always asks, and Claude is blocked from creating SA keys or
   printing access tokens with gcloud directly.

`gsc login` only refreshes the **gcloud CLI** login (`gcloud auth login admin@zenaradesigns.com --force`).
It never touches Application Default Credentials, so the Keyword Planner login in §2 is unaffected.
It does make `admin@zenaradesigns.com` the active gcloud account.

### Repo CLI — `scripts/gsc/gsc` (zenaradesigns.com only)

```bash
scripts/gsc/gsc status [--quiet] [--wait SECS]   # exit 0 ok · 2 sign-in needed · 3 setup · 4 network
scripts/gsc/gsc login                            # browser sign-in, then verifies
scripts/gsc/gsc site                             # permission level
scripts/gsc/gsc query --days 90 --dims query,page --limit 50
scripts/gsc/gsc query --dims query --filter query:excludingRegex:zenara --all --json
scripts/gsc/gsc compare --days 28 --dims page    # totals + biggest movers vs previous period
scripts/gsc/gsc sitemaps | sitemap <url>
scripts/gsc/gsc inspect <url> [<url> ...]
scripts/gsc/gsc submit-sitemap <url> | delete-sitemap <url>
```

It is locked to `sc-domain:zenaradesigns.com` and refuses URLs outside `zenaradesigns.com` and its
subdomains. Needs only `gcloud` and the macOS system `python3` (stdlib) — no npm/pip packages.

### Commands — `~/.config/zenara/gsc` (any property the SA can see, e.g. client sites)

```bash
~/.config/zenara/gsc sites                                   # properties the SA can see
~/.config/zenara/gsc query <site> [days=28] [dims=query] [limit=25]
~/.config/zenara/gsc sitemaps <site>
~/.config/zenara/gsc submit-sitemap <site> <sitemap-url>
~/.config/zenara/gsc delete-sitemap <site> <sitemap-url>
~/.config/zenara/gsc inspect <site> <page-url>               # URL Inspection: index/coverage/canonical
```

- `<site>` must match `gsc sites` exactly, e.g. `sc-domain:zenaradesigns.com`.
- `dims` is a comma list of `query,page,country,device,date,searchAppearance`.
- `query` ends the window **2 days ago** (GSC data lags ~2–3 days). Max lookback ≈ 16 months (`480`).
- Output is raw JSON — pipe through a small `python3` formatter.

Examples:

```bash
# Top pages, last 90 days
~/.config/zenara/gsc query sc-domain:zenaradesigns.com 90 page 50
# Daily trend
~/.config/zenara/gsc query sc-domain:zenaradesigns.com 28 date 40
# Is a page indexed? What canonical did Google pick?
~/.config/zenara/gsc inspect sc-domain:zenaradesigns.com https://zenaradesigns.com/accountants/toronto
```

### Adding a client's Search Console property

Ask the client (or whoever owns their property) to go to **GSC → Settings → Users and
permissions → Add user**, enter `zenara-gsc@composed-region-490022-b2.iam.gserviceaccount.com`,
and choose **Full** (or Restricted for read-only). It appears in `gsc sites` immediately.

### Gotchas

- **zsh variable modifiers:** in zsh, `"$SA:generateAccessToken"` is parsed as `$SA` + the `:g`
  modifier and silently corrupts the URL (404). Always write `${SA}:generateAccessToken`, or run
  the code under bash (the helper is bash).
- **Never print a token** to the terminal/conversation, even for debugging. Print HTTP status
  codes or error messages only.
- **Sitemap `indexed: 0`** in the sitemaps API is a deprecated field and is always 0. Use
  `inspect` or the GSC Pages report for real index status.
- **The Links report (backlinks) is not in the API.** Export it from GSC → Links → *Export
  external links → Latest links* and read the CSV.
- **"Request indexing" and the Removals tool are UI-only** — the API cannot trigger a recrawl.
  The closest API lever is submitting a sitemap with fresh `<lastmod>` dates.
- If gcloud says *"Reauthentication failed"*, the user login expired: run `scripts/gsc/gsc login`
  in the background (it runs `gcloud auth login admin@zenaradesigns.com --force`, opens a browser,
  and the human completes sign-in). In Claude Code the hook does this for you.

---

## 2. Google Ads — Keyword Planner (read-only)

### In Claude Code (this repo) — automatic and keyless

Added 2026-11-01. Mentioning Keyword Planner, keyword research, search volume, CPC or seasonality
in Claude Code triggers the same hook as Search Console (`.claude/hooks/google-session-check.py`).
It checks `scripts/gads/gads status`, and if the Google login has expired it opens **one** browser
sign-in that covers both Search Console and Keyword Planner. Skill: `.claude/skills/keyword-planner/SKILL.md`.

**Auth chain** (same as GSC, no OAuth client file or ADC needed):
gcloud login `admin@zenaradesigns.com` → impersonate `zenara-gsc@…` with the `adwords` scope →
Google Ads API, using Google Ads' direct service-account access (no domain-wide delegation).

**One-time step (manual, in the Google Ads UI):** in manager account **399-958-8184** go to
*Admin → Access and security → +*, add `zenara-gsc@composed-region-490022-b2.iam.gserviceaccount.com`
with **Read only** access. (Service accounts can't hold Email/Admin access. If keyword calls then fail
with a permission error, raise it to **Standard** — the CLI's endpoint allowlist keeps it read-only.) Until that's done, the CLI
falls back to the legacy ADC login below if it exists on the machine; `gads status` says which one
it's using.

**Read-only, enforced twice:** the `adwords` OAuth scope can't be made read-only, so (1) the service
account only has *Read only* access in Google Ads, and (2) the CLI refuses every endpoint except
`listAccessibleCustomers`, `generateKeywordIdeas`, `generateKeywordHistoricalMetrics` and
`geoTargetConstants:suggest`. Claude Code is also blocked from `curl`-ing the Ads API directly.

```bash
scripts/gads/gads status [--quiet] [--wait SECS]   # exit 0 ok · 2 sign-in · 3 setup · 4 network
scripts/gads/gads login                            # shared gcloud sign-in (same as gsc login)
scripts/gads/gads ideas "law firm website design, web design for lawyers" [--url URL] [--geo GTA] [--limit 50]
scripts/gads/gads volume "web design markham, markham web design" --geo Markham
scripts/gads/gads volume --file keywords.txt --csv > volumes.csv    # bulk: thousands per request
scripts/gads/gads history "accountant website design" --months 24    # seasonality
scripts/gads/gads geo Pickering Ajax Whitby Oshawa                   # location IDs
scripts/gads/gads opportunities [--days 90] [--min-pos 4 --max-pos 40]   # GSC rankings × volume
```

Default geo is the **Greater Toronto Area (9252726)**; `--geo` takes names or IDs, comma-separated.
Results are cached for 30 days in `~/.cache/zenara/gads/` (keyword data only; `--no-cache` to refresh).


### Rules (standing instructions)

- **Never create campaigns, ads, budgets, or enter billing/payment details.** Zenara has no ad
  budget. Google Ads exists here *only* so Claude can read keyword research for SEO.
- The helper only calls read-only planning/lookup endpoints. Keep it that way.
- If the Ads UI pushes a "create your first campaign" wizard, abandon it — don't click through.

### Legacy access: ADC + OAuth client (fallback only)

> As of 2026-11-01 `~/.config/zenara/` (this helper and the OAuth client file) is **not** on
> Kavin's MacBook. The client secret can't be re-downloaded (Google only shows secrets at creation);
> use the keyless setup above instead of rotating it.


Google **sunset developer tokens on 2026-09-09**. API access is now tied to the Google Cloud
project, managed at *Cloud Console → Google Ads API → Overview* (`/google/ads-apis/overview`).

| Level | What it allows | Status |
|---|---|---|
| Test | Test accounts only | — |
| Explorer | Production accounts, 2,880 ops/day, **no planning services** | granted 2026-10-03 |
| **Basic** | 15,000 ops/day, **KeywordPlanIdeaService allowed** | **approved 2026-10-03** |

Basic required **brand verification** of the Cloud project's OAuth app, which in turn required a
public privacy policy — hence `/privacy` (commit `cf6178a`). Brand verification passed and was
published on 2026-10-03.

Auth chain:

1. OAuth **Desktop** client "Zenara Keyword Planner CLI" in the Cloud project. Its client file
   lives at `~/.config/zenara/gads-oauth-client.json` (chmod 600, **never commit, never print**).
2. One-time sign-in stored as gcloud Application Default Credentials (ADC) with the
   `https://www.googleapis.com/auth/adwords` scope:

   ```bash
   gcloud auth application-default login \
     --client-id-file="$HOME/.config/zenara/gads-oauth-client.json" \
     --scopes=https://www.googleapis.com/auth/adwords,https://www.googleapis.com/auth/cloud-platform
   ```

   Run it in the background; it opens a browser. Google shows an "unverified app" screen for the
   `adwords` scope — that's expected for our own app (Advanced → Go to Zenara Designs → Allow).
3. The helper gets a token with `gcloud auth application-default print-access-token` and calls
   `https://googleads.googleapis.com/v23/…` with header `x-goog-user-project: composed-region-490022-b2`.
   No `developer-token` header is needed any more.

The OAuth consent app is **External + In production** (production means refresh tokens don't
expire weekly). **Don't switch it to Internal** without asking — an existing "n8n Sheets" OAuth
client in the same project uses it.

### Accounts

| Customer ID | What | Use it? |
|---|---|---|
| **399-958-8184** | Manager account "Zenara Designs" — ENABLED | **Yes — default.** Keyword ideas work directly against it. |
| 287-879-4093 | Abandoned signup, stuck at payment step ("setup in progress") | No — returns `CUSTOMER_NOT_ENABLED` |
| 284-072-5841 | Abandoned sub-account signup, stuck at campaign wizard | No — returns `CUSTOMER_NOT_ENABLED` |

The abandoned accounts can't serve ads or charge anything; leave them alone. A new MCC also
can't create client accounts via the API (`CREATION_DENIED_INELIGIBLE_MCC` until it has
$1,000+ spend history) — not needed anyway.

### Commands — legacy `~/.config/zenara/gads`

```bash
~/.config/zenara/gads accounts
~/.config/zenara/gads ideas "seed one, seed two" [--url https://site.ca] [--geo Toronto,Markham] [--limit 50]
~/.config/zenara/gads volume "kw one, kw two" [--geo Toronto]
~/.config/zenara/gads geo "Markham"
```

- `--geo` accepts names (resolved via `geoTargetConstants:suggest`, Canada) or numeric IDs.
  Default is all of Canada (`2124`) — **always narrow to GTA cities**, national numbers mislead.
- `--url` seeds ideas from a page (useful on competitor sites).
- Env overrides: `GADS_CUSTOMER` (default `3999588184`), `GADS_LOGIN_CUSTOMER`.

Useful geo IDs:

| Location | ID |
|---|---|
| Canada | 2124 |
| Toronto (city) | 1002451 |
| Greater Toronto Area | 9252726 |
| Markham (city) | 1002334 |
| Scarborough | 1002416 |
| Mississauga | 1002350 |
| Brampton | 1002191 |

Example:

```bash
~/.config/zenara/gads ideas "law firm website design, web design for lawyers" --geo 9252726 --limit 40
```

### Reading the numbers

- With no ad spend, volumes are **rounded buckets** (10, 70, 140, 260…), and low-volume terms may
  show no competition/bid data. Good enough to rank page ideas; not precise forecasting.
- Local intent terms look tiny ("10–70/mo") but convert well — don't discard them.
- Best targets = terms that **appear in both** Keyword Planner and our GSC queries at positions
  ~10–40 without a dedicated page yet.

Sample (2026-10-03, Markham): `website design markham` / `markham web design` / `web design markham`
— 70 searches/mo each, MEDIUM competition, top-of-page bid $3.78–$15.39.

### Error → meaning

| Error | Meaning / fix |
|---|---|
| `DEVELOPER_TOKEN_NOT_APPROVED` … "not allowed for use with explorer access" | Access level dropped below Basic — check Cloud Console Ads API overview |
| `CUSTOMER_NOT_ENABLED` | Using an abandoned account — use `3999588184` |
| `ADC login missing/expired` (from helper) | Re-run the `gcloud auth application-default login` command above |
| 401 / `invalid_grant` | Same — refresh token revoked or expired |

---

## 3. Google reviews on the homepage (Places API)

The homepage reviews widget (`src/components/GoogleReviews.tsx` → `/api/reviews`) reads the
Google Business Profile through the **Places API (New)**. Set up 2026-10-03; before that the
env vars were never configured and the widget silently showed the "0 reviews" fallback.

| Thing | Value |
|---|---|
| Cloud project (billing enabled) | `zenara-510519` ("Zenara") |
| API key | "zenaradesigns.com reviews (server, Places only)" — restricted to `places.googleapis.com` |
| Place ID (public, not secret) | `ChIJx1_pTDIDFGkRKBhyxEi9IC0` |
| Maps listing | `https://maps.google.com/?cid=3251807051192604712` (5.0, 5 reviews as of 2026-10-03) |
| Vercel env (Production only) | `GOOGLE_PLACES_API_KEY` (sensitive), `GOOGLE_PLACE_ID` |

**Cost guardrails — the API is billed per call, keep it $0:**
- `/api/reviews` caches the Places response for **24 hours** (`next: { revalidate: 86400 }`).
- Hard daily quota caps on the project: GetPlace **30/day**, SearchText **5/day**, everything
  else (autocomplete, photos, nearby, media, review posts) **0/day**. Don't raise them without
  asking. Change via `gcloud beta quotas preferences create … --allow-high-percentage-quota-decrease`.
- The env vars are Production-only on purpose, so preview deployments don't spend quota.

**Gotchas:**
- The business is a **service-area business with a hidden address**, so Places *Text Search
  returns nothing* for "Zenara Designs". The place ID was derived from the Maps feature ID
  (`0x691403324ce95fc7:0x2d20bd48c4721828` → protobuf → base64url) and confirmed with Place Details.
- Places returns at most **5** reviews (most relevant/recent). Showing more would need the
  Business Profile API (free, but needs Google's manual access approval).
- Site hours/phone in JSON-LD must match the Business Profile (every day 9 AM–6 PM,
  (647) 835-1077) — Google cross-checks them.
- Vercel CLI: account `zenaradesigns`, team `zenara-designs-projects`; repo is linked via
  `vercel link` (`.vercel/` is gitignored). Env changes only apply after a redeploy.

---

## 4. What was done on 2026-10-03

**Search Console**
- Enabled `searchconsole.googleapis.com`; created `zenara-gsc` service account; granted keyless
  impersonation; added SA as Full user on `sc-domain:zenaradesigns.com`.
- Demo subdomains `projectone`–`projectfour.zenaradesigns.com` were already `noindex` (since
  2026-09-22), but Google hadn't recrawled them. Pushed **temporary** `sitemap.xml` files to the
  `legal-project`, `physio-project`, and `accounting-project` repos and submitted them to GSC to
  trigger a recrawl. Resubmitted `https://zenaradesigns.com/sitemap.xml`.

**Google Ads**
- Enabled `googleads.googleapis.com`; created MCC 399-958-8184; got Explorer → Basic access.
- Created OAuth desktop client; signed in once via ADC.
- Added `/privacy` page (footer link + sitemap) — commit `cf6178a`. Required for brand
  verification; also needed for PIPEDA since the site has contact/newsletter/payment forms.
- Brand verification (home page, privacy URL, authorized domain `zenaradesigns.com`) — verified
  and published.

**Site / reviews**
- Shipped the pending SEO pass: one JSON-LD business node referenced by `@id`, no site-wide
  canonical, h2 section headings, pricing schema from `src/lib/pricing-data.ts`, noindexed
  `/contact/schedule`, tightened meta descriptions (commits `c0bb839`–`d6923e7`).
- Business hours set to every day 9–6 to match the Business Profile (`40f5634`).
- Google reviews wired up via Places API with 24h caching and quota caps (`0fae7a4` + Vercel env).

---

## 5. Baseline findings (2026-10-03) — for future comparison

From GSC (domain property):
- **Last 28 days:** 1,023 impressions, 4 clicks. Impressions roughly doubled from 2026-09-24
  (~60–85/day) but average position was 50–65.
- **Branded:** "zenara" — 84 impressions, position 7.9.
- **City landing pages rank deep:** `/accountants/toronto` pos ~43, `/clinics` pos ~67 (147 impr, 0 clicks).
- **www and non-www both indexed** as separate URLs — check the 301 to the apex domain and
  canonicals so link equity isn't split.
- **Sitemap:** 43 URLs submitted, no errors. `image-sitemap.xml` last read 2026-01-02.

Backlinks (GSC Links export, "Latest links"): **14 links from 8 domains** — 6 are client footer
credits (fungenevents.ca ×4, pattysdelights.com ×3, ashcamcuttingsolution.ca ×3, jbloans.ca,
heroes-catering.com, iksmartsolution.ca), plus our Nextdoor page and one spam domain list.
No independent editorial links yet. Client sites without a footer credit: realtorabishan,
vasanlaw; tamilbookstore not yet live/crawled.

---

## 6. Open follow-ups

- [ ] **Add `zenara-gsc@composed-region-490022-b2.iam.gserviceaccount.com` to Google Ads 399-958-8184 as
      Read only** (Admin → Access and security). Makes `scripts/gads/gads` keyless; check with `gads status`.
- [ ] **Remove the temporary demo sitemaps** once `gsc inspect` shows "Excluded by 'noindex'
      tag" for `projecttwo/`, `projectthree/`, `projectthree/contact`, `projectfour/`:
      `gsc delete-sitemap` each one, then delete the `sitemap.xml` files from the three demo repos.
      As of 2026-12-24 `projectthree` and `projectfour` are done; `projecttwo` hasn't been recrawled yet.
- [x] Fix www → apex 301 / canonical consistency. Verified 2026-12-24: 308 live, Google's canonical is the apex.
- [ ] `projecttwo` (legal demo) has a canonical pointing at `https://pickeringlawfirm.com/` —
      harmless while noindexed, fix if the demo is reused.
- [ ] Heroes Catering site points canonical/OG/schema/sitemap at the non-existent
      `heroscatering.com` (live domain is `heroes-catering.com`) and lists a dead email — fix
      prompt was drafted 2026-10-03.
- [x] Re-run the 28-day GSC comparison vs the 2026-09-22 baseline: see `seo-analysis/runs/`.
- [ ] **After the `feat/ga-measurement` deploy:** once `generate_lead`, `book_call`, `phone_click`, `email_click`
      appear in GA → Admin → Events → Recent events, star them as key events, then unstar
      `ads_conversion_Request_quote_1` (page views of /contact). GA can't star an event before it has data.
- [ ] Google Ads 969-176-6390 (linked to GA) is not reachable from admin@zenaradesigns.com — sign in as its
      owner (likely zenaradesigns.co@gmail.com) and swap its conversion goals to the imported
      `generate_lead` + `book_call`. Consider moving it under MCC 399-958-8184.

---

## 7. Security notes

- `scripts/{seo,gsc,gads,ga}` and `seo-analysis/` are git-ignored because this repo is public (since 2026-12-24). The CLIs hold
  no secrets, only identifiers (account, service-account email, property), and get credentials from gcloud at runtime.
- **Never commit** `~/.config/zenara/*`, gcloud credentials, OAuth client JSON files, or any
  access token. None of these belong in this repo.
- Never create a service-account key file (org policy blocks it; don't work around it).
- Customer IDs, the project ID, and the service-account email in this file are identifiers,
  not secrets — they grant nothing without the gcloud login on an authorised machine.
- If a token or client secret is ever exposed, rotate it: delete/recreate the OAuth client in
  Cloud Console → Google Auth Platform → Clients, and revoke the ADC login with
  `gcloud auth application-default revoke`.

---

## 8. Google Analytics 4 (read-only) — added 2026-11-28

- **CLI:** `scripts/ga/ga` (status, report, landing, realtime, metadata). Workflow: `.claude/skills/ga/SKILL.md`.
- **Auth:** identical chain to §1 — gcloud login for `admin@zenaradesigns.com` → impersonate
  `zenara-gsc@composed-region-490022-b2.iam.gserviceaccount.com` with the `analytics.readonly` scope.
  No keys, no tokens on disk.
- **APIs enabled** in `composed-region-490022-b2` on 2026-11-28: `analyticsdata.googleapis.com`,
  `analyticsadmin.googleapis.com`.
- **Property access:** the service account must be a **Viewer** on the GA4 property
  (GA → Admin → Property access management). The CLI finds the property that owns the web stream
  `G-XEHPLPLX0S` — property **508168806** "Zenara Designs" (account 370980034). Viewer granted 2026-11-28.
- **Where the tag runs (since 2026-11-28):** only on `zenaradesigns.com` in a production build, and not in
  automated browsers (`navigator.webdriver`). Before this, `localhost` sent ~27% of all sessions.
  gtag.js loads after the window `load` event when idle; events fired earlier are queued in `dataLayer`.
- **Internal traffic:** open any page with `?ga_internal=1` once per browser/device (team members) to tag
  that browser `traffic_type=internal`; `?ga_internal=0` clears it. GA's *Internal traffic* data filter
  must be **Active** for this to exclude anything.
- **Custom events** (`src/components/GoogleAnalytics.tsx` + `src/lib/analytics.ts`):

  | Event | When | Params | Key event? |
  |---|---|---|---|
  | `generate_lead` | contact form or mini quote form sent successfully | `form_name` (contact/mini), `form_id`, `project_type` | **yes** |
  | `book_call` | Calendly booking completed (`/contact/schedule`) | — | **yes** |
  | `book_call_start` | date & time picked in Calendly | — | no |
  | `phone_click` | any `tel:` link | `link_text`, `link_url` | **yes** |
  | `email_click` | any `mailto:` link | `link_text`, `link_url` | yes |
  | `checkout_click` | Stripe payment link (`/payment`) | `link_text`, `link_url` | no |
  | `cta_click` | internal link to `/contact` or `/contact/schedule` | `cta_target`, `link_text` | no |
  | `chat_open` | Zenari chat launcher opened | — | no |
  | `newsletter_signup` | footer newsletter signup confirmed by `/api/newsletter` | — | no |

  Enhanced measurement adds `scroll`, outbound `click`, `form_start`, `file_download`.
- **Legacy key event:** `ads_conversion_Request_quote_1` fires on *page views* of `/contact` and
  `/contact/schedule` (created for Google Ads 969-176-6390 on 2025-10-11). It is not a lead — replace it
  with `generate_lead` + `book_call` in GA and Google Ads.
- `newsletter_signup` fires only after `/api/newsletter` confirms the Brevo signup (`FooterNewsletter.tsx`).
- **GA admin changes made 2026-11-28 (in the GA UI, as admin@zenaradesigns.com):** event data retention
  2 → 14 months; *Internal Traffic* data filter Testing → **Active** (`traffic_type=internal`); enhanced
  measurement site search **off** (false hits from `?q=`/`?s=` test URLs). Search Console was already
  linked (since 2025-10-12, by zenaradesigns.co@gmail.com).
- Read-only, always: never change GA settings, users, streams or data retention from this tooling.

