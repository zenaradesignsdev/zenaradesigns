---
name: seo-analysis
description: Run the periodic SEO analysis for zenaradesigns.com - collect a dated snapshot of Search Console, Keyword Planner, Analytics and index status, then write an evidence-based report and update the action log in seo-analysis/. Use when the user asks to run, refresh or update the SEO analysis, for a monthly SEO or keyword report, what changed since the last run, or what to improve outside the code (reviews, Business Profile, links, listings, outreach). For a single quick lookup use the gsc, keyword-planner or ga skill instead.
---

# Periodic SEO analysis

Produces `seo-analysis/runs/<date>/`: data and `summary.md` from a script, `report.md` from you. The report is read
later by people and other Claude sessions that only see that folder, so it must stand on its own.

**The GitHub repo is public.** `seo-analysis/` and `scripts/{seo,gsc,gads,ga}` are git-ignored on purpose. Never
`git add -f` them, and never copy their numbers into tracked files, commit messages or pull requests.

## Steps

Copy this list and tick it off:

```
- [ ] 1. Check prerequisites
- [ ] 2. Collect
- [ ] 3. Read the background
- [ ] 4. Analyse and verify
- [ ] 5. Write report.md
- [ ] 6. Update ACTIONS.md
- [ ] 7. Final checks, tell the user
```

### 1. Prerequisites
`ls scripts/seo/collect seo-analysis/README.md`. If either is missing (a fresh clone or cloud session), stop and say the
analysis only runs on the machine that has these private files. Don't recreate them.

### 2. Collect
`scripts/seo/collect` from the repo root, Bash timeout 600000. Takes about 1–2 minutes; all Google calls are read-only.

| Exit | Do |
|---|---|
| 0 | Continue |
| 1 | A source failed. Read `meta.json`, retry with `--only <source>`. If it still fails, continue and say so in the report |
| 2 | Run `scripts/gsc/gsc login` in the background, ask the user to finish signing in as the admin account, then `scripts/gsc/gsc status --wait 240` and retry |
| 3 | Usage problem, or today already has a complete run. Use `--force` only if the user wants it replaced |

Never edit files in `data/` or `summary.md`.

### 3. Background
Read `seo-analysis/README.md` (data dictionary and traps), `CONTEXT.md` (business facts, hard limits), `ACTIONS.md`, the
previous run's `report.md`, `history.csv`, and anything new in `manual/`. Then this run's `summary.md`.

### 4. Analyse and verify
Query the CSVs with short `python3` scripts; don't eyeball long tables. Cover:

1. **Since last run:** totals, biggest page movers, and whether each check the last report set came true.
2. **Actions:** for every `done` item, did its number move?
3. **Near page one**, by topic rather than query by query.
4. **Demand against position:** volume we don't rank for; new terms in `keywords_ideas.csv`.
5. **Indexing:** anything not `PASS`, and pages last crawled before their `sitemap_lastmod`.
6. **Traffic quality:** separate bots and the owners' visits before describing visitors.
7. **Off-site:** reviews, links, listings, Business Profile, referral sources. Refresh the review count from the live homepage.

Before writing a claim, try to break it:
- Check surprising numbers with a second query (`gsc`, `ga` or `keyword-planner` skill).
- Clicks near 100% CTR at a poor position are rank checkers or testing, not demand.
- Under about 20 impressions or 10 clicks, call it noise.
- Look at `merged_with` before quoting a volume.
- If the cause isn't shown by the data, write "cause unknown" rather than a guess.

### 5. Write `report.md`
Follow [report-template.md](report-template.md). Plain words, conclusions first, dates on every number, about two pages.
Recommendations are for work outside the code; code ideas get one line each under "For the code".

### 6. Update the logs
- `ACTIONS.md`: add new rows with the next free ID, close finished ones with a result, never delete or renumber. Only
  mark something `done` if the data shows it or the user says so.
- `CONTEXT.md`: update facts that changed, with today's date.
- `keywords.csv`: add at most ten promising ideas so trends stay comparable. Don't remove rows without asking.

### 7. Finish
- Every figure in `report.md` matches a file in `data/`.
- `git status --short` shows nothing from `seo-analysis/` or the ignored scripts.
- Tell the user, briefly: what changed, the top three actions, and what needs their decision.

## Limits
- Analysis only. Don't contact anyone, post, spend, change Google settings, or edit site code as part of this skill.
- `delete-sitemap` always needs the user's explicit go-ahead.
- Monthly is the right rhythm. If the last run is under two weeks old, say the numbers will mostly be noise and ask.
