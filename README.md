# Praying for Kentucky, One County at a Time

Trinity Hill Methodist Church prays for one of Kentucky's 120 counties each day. This page shows
today's county, the week ahead, a map of the counties prayed for so far, and a short guide to praying.

- **Share this address:** https://trinityhill.org/pray (it forwards to the page)
- **The page itself:** https://spwoodall.github.io/ky-prayer-map/
- **Maintained by:** Stephen Woodall, with Trinity Hill Methodist Church. Questions go to the church office: 859.272.3456.

---

## Weekly update (the only regular task)

The county list lives in a **Google Sheet** (the church's account). When the week's list arrives (by Wednesday),
fill in the **county** column for those seven days, Sunday through Saturday. For example:

| date | county | note |
|---|---|---|
| 2026-12-27 | Lincoln | |
| 2026-12-28 | Boyle | |

- **date:** `2026-12-27` or `12/27/2026`.
- **county:** just the name. "Boyle" and "Boyle County" both work.
- **note:** optional. Leave **county** empty and write the note as `Theme: passages` for a day with no
  county, e.g. `Confession: Daniel 9 and Psalm 106`. The page links the passages to Bible Gateway.

Changes appear on the page within about 5 minutes. Nobody needs to touch code or WordPress.
The sheet already has a row for every day through April 12, 2027 (all 120 counties), so you only fill in county names.

Check your work by adding `?date=2026-12-27` to the page address (previews that day), or `?check`
(lists any rows it couldn't read, such as a misspelled county).

## The Google Sheet

- Columns: `date | county | note`. Keep the header row as is.
- It's published with **File → Share → Publish to web (CSV)**. That published link is set in `SHEET_CSV_URL` in
  `src/template.html`. If the sheet is ever replaced, publish the new one the same way, paste its link there,
  run `src/build.sh`, and push.
- Give editors (the church office, whoever sends the weekly list) access with the normal **Share** button.
- If the sheet can't be reached, the page falls back to a small built-in list (`BUILT_IN_CSV`), so it never shows blank.
  Opening `index.html` straight from your computer also uses that fallback, because Google only serves the sheet to web pages.

## Promotion materials (`flyer/`)

| File | Use |
|---|---|
| `flyer.pdf` / `flyer.png` | US Letter print flyer with QR code |
| `slide-promo.png` | 1920×1080 screen slide, large QR code. Also the home-page Announcements slide (link it to trinityhill.org/pray) |
| `slide-week.png` | 1920×1080 "Pray for this week" slide. Update the list at the top of `slides.mjs`, then run `node slides.mjs` |
| `prayer-card.png` + `prayer-section.md` | square graphic and text for the /prayer page section |
| `qr-pray.png` / `qr-pray.svg` | the QR code alone (points to trinityhill.org/pray) |

## How trinityhill.org/pray works

A small snippet in the WordPress **Code Snippets** plugin ("Prayer map short link (/pray)") forwards
`/pray` to this page. The website links to the page rather than embedding it.

> **If the church website moves** (e.g. to trinityhillmethodist.org), keep `trinityhill.org/pray` working.
> Every printed flyer's QR code points there.

## Page options

| Add to the address | What it does |
|---|---|
| `?screen` | Large text, map only, for the sanctuary screen |
| `?date=2027-01-05` | Preview the page as of that day |
| `?check` | List rows that couldn't be read |

## Files

- `index.html`: the published page. It's generated, so don't edit it directly.
- `src/template.html`: the page source (layout, text, built-in county list). `src/build.sh` turns it into `index.html`.
- `src/ky.json`, `src/facts.json`: county shapes (U.S. Census) and county facts (Census, NCES, Wikipedia).
- `assets/`: photos, logo, and icons.
