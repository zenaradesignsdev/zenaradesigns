---
name: ga
description: Google Analytics 4 for zenaradesigns.com (read-only) — use whenever the user mentions Google Analytics, GA/GA4, sessions, visitors, bounce/engagement, conversions/key events, landing pages, or asks what visitors did on the site (e.g. "what did the people who clicked the clinics page do?"). Covers the session check, scripts/ga/ga, joining with Search Console, and turning findings into changes.
---

# Google Analytics 4 — zenaradesigns.com (read-only)

Setup and history: `GOOGLE-INTEGRATIONS.md` §8. Same keyless login as Search Console
(`admin@zenaradesigns.com` gcloud login → impersonate `zenara-gsc@…` with `analytics.readonly`).
The tag is `G-XEHPLPLX0S` (`src/components/GoogleAnalytics.tsx`); the CLI auto-discovers the
property that owns it (override with `ZENARA_GA_PROPERTY=<numeric id>`).

## 1. Session first

The project hook (`.claude/hooks/google-session-check.py`) checks GA when a prompt mentions it.
Otherwise run `scripts/ga/ga status --quiet` before the first data call.

- Exit 2 → sign-in needed: `scripts/ga/ga login` (run_in_background), then `scripts/ga/ga status --wait 240` (Bash timeout ≥ 250000 ms).
- Exit 3 → setup: usually the service account isn't a Viewer on the GA4 property. Tell the user to add
  `zenara-gsc@composed-region-490022-b2.iam.gserviceaccount.com` as **Viewer** in GA → Admin →
  Property access management. Don't try to grant it yourself.

## 2. Commands (always `scripts/ga/ga …` from the repo root)

```bash
scripts/ga/ga status [--quiet] [--wait SECS]
scripts/ga/ga landing <path> [--days 28 | --start D --end D] [--prefix] [--channel "Organic Search"] [--json]
      # sessions that started on <path>: totals, sources, devices/cities, pages viewed, events, minute-level timeline
scripts/ga/ga report --dims a,b --metrics x,y [--filter DIM:OP:VALUE ...] [--sort -metric] [--limit 50] [--json]
scripts/ga/ga audit [--json]                   # property config check (read-only)
scripts/ga/ga realtime
scripts/ga/ga metadata [--grep page]            # valid dimension/metric API names
```

Filter ops: `equals, notEquals, contains, notContains, beginsWith, endsWith, regex, notRegex`.
Dates: `YYYY-MM-DD`, `today`, `yesterday`, `NdaysAgo`. GA dates are in the property's time zone.

Useful dimensions: `landingPage, pagePath, sessionDefaultChannelGroup, sessionSourceMedium,
deviceCategory, city, country, eventName, dateHourMinute`. Metrics: `sessions, totalUsers,
engagedSessions, engagementRate, averageSessionDuration, screenPageViews, eventCount, keyEvents`.

## 3. Playbooks

- **What did searchers who clicked page X do?** `scripts/gsc/gsc query --dims date,query,device --filter page:contains:X`
  for the click dates, then `scripts/ga/ga landing X --channel "Organic Search" --days 90` and match the
  timeline rows by date/device. GSC clicks ≠ GA sessions (consent, blockers, bots, lazy-loaded tag) — say so.
- **Which pages convert?** `report --dims landingPage --metrics sessions,engagedSessions,keyEvents`.
- **Channel mix:** `report --dims sessionDefaultChannelGroup --metrics sessions,engagedSessions,keyEvents`.

## 4. Limits

- Conversions = `generate_lead`, `book_call`, `phone_click`, `email_click` (full list in
  `GOOGLE-INTEGRATIONS.md` §8; live once the 2026-11-28 tracking change is deployed). Data before that has no real
  conversion events, and ~27% of older sessions are `localhost` — filter `hostName:equals:zenaradesigns.com`.
- `scripts/ga/ga audit` checks the property config (retention, enhanced measurement, key events, Ads links).
- GA hides rows for tiny counts when thresholding applies; the CLI notes it.
- No user-level identities: the timeline is per minute/device/city, not per person.
- Read-only: never change GA settings, users or data streams.
