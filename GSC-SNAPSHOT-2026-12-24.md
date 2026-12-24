# Search Console + Keyword Planner snapshot, 2026-12-24

Follow-up to `GSC-BASELINE-2026-09-22.md`. Pulled with `scripts/gsc/gsc` and `scripts/gads/gads`
(web search, state=all, so the last 2–3 days are partial). Volumes are GTA, monthly, and bucketed estimates.

## 28-day totals

| Window | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| 2026-08-24 → 09-20 (baseline) | 6 | 1,185 | 0.51% | 56.6 |
| 2026-10-29 → 11-25 | 8 | 6,569 | 0.12% | 53.3 |
| 2026-11-26 → 12-23 | 7 | 4,091 | 0.17% | 52.6 |

- 90 days: 18 of the clicks are from Canada. Four of the last 28 days' seven clicks are `/clinics` queries at
  position 60–80 with ~100% CTR, which looks like rank checking rather than customers.
- `/web-design/mississauga` caused most of the drop: 30–90 impressions a day until 2026-12-05, then 0–3 a day. It
  was at position ~55–60, so no clicks were lost. Still indexed (last crawl 2026-12-03); no other page took over
  its queries. Cause unknown. Re-check in January.
- `/web-design/markham` went the other way: ~10 a day in mid-December, 55–90 a day from 2026-12-16, position ~50.

## Pages (last 28 days)

| Page | Impr. | Pos. | Previous impr. | Previous pos. |
|---|---|---|---|---|
| `/web-design/markham` | 994 | 48.9 | 685 | 44.2 |
| `/web-design/vaughan` | 926 | 56.1 | 789 | 49.9 |
| `/web-design/mississauga` | 707 | 59.0 | 3,254 | 64.6 |
| `/web-design/richmond-hill` | 419 | 50.4 | 226 | 39.4 |
| `/web-design/toronto` | 187 | 65.3 | 366 | 66.0 |
| `/web-design/scarborough` | 181 | 34.6 | 196 | 24.9 |
| `/web-design/pickering` | 173 | 44.7 | 186 | 32.2 |
| `/blog/how-much-does-a-website-cost-toronto` | 12 | 17.3 | 165 | 17.7 |

## Closest to page one (last 90 days)

| Queries | Page | Position | Volume |
|---|---|---|---|
| website pricing toronto, website design toronto prices, web design toronto price | `/blog/how-much-does-a-website-cost-toronto` | 12–17 | 10–20 each |
| local seo services markham, seo services markham, affordable seo markham | `/services/seo` | 14–19 | 40 (seo services markham) |
| scarborough ecommerce web design, website design scarborough | `/web-design/scarborough` | 14–22 | 40 |
| gta website design | `/services/web-design` | 24 | 40 |
| law firm website(s) | `/resources/ontario-law-firm-website-checklist` | 26–30 | 40 |
| web design pickering | `/web-design/pickering` | 39 | 140 |
| local seo company markham | `/services/seo` | 37 | 140 |

## Volumes worth knowing

web design mississauga 320 · seo markham 170 · web design pickering 140 · web design oakville 140 ·
web design brampton 210 · web design oshawa 110 · web design vaughan 90 · web design markham 70 ·
law firm web design 50 · aoda website compliance 50 · web design scarborough 40 · web design richmond hill 40 ·
website maintenance toronto 40 · web design stouffville 0.

"website redesign toronto" shows 2,900, the same bucket as "website design toronto". Google is almost
certainly merging the two; plain "website redesign" is 90. Don't treat it as 2,900 redesign searches.

## Indexing

- `www` → apex is resolved: 308 live, Google's canonical is the apex, status "Page with redirect".
- `projectthree` and `projectfour` are now "Excluded by noindex". `projecttwo` serves noindex but Google last
  crawled it 2026-09-21, so it is still indexed; its temporary sitemap has to stay for now.

## Site changes made the same day

Quote form fixed (it had deleted spaces and garbled apostrophes since 2026-09-22), redesign and maintenance
titles retargeted at Toronto, city pages linked to the redesign page and cost guides. Judge these from late January.
