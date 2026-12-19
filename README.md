# Praying for Kentucky: county prayer map (Trinity Hill)

`index.html` is the whole site: one file, no dependencies. It shows the 120 Kentucky
counties, highlights **today's** county, shades those already prayed for, and hides any
future rows. The county list lives in a Google Sheet, so a weekly update means adding rows
to the sheet, with no change to the page or WordPress.

## 1. Set up the Google Sheet (once)
1. Make a new Google Sheet. Import `prayer-sheet-template.csv` (File → Import) or type the headers
   in row 1: `date | county | note`.
2. One row per day. `date` can be `2026-12-20` or `12/20/2026`. `county` is just the name ("Scott" or
   "Scott County" both work). `note` is optional.
3. File → Share → **Publish to web** → pick the tab → **Comma-separated values (.csv)** → Publish.
   Copy the link.
4. Paste that link into `SHEET_CSV_URL` near the top of the `<script>` in `index.html`.

The page re-reads the sheet each time someone opens it. Google caches published sheets for
about 5 minutes, so a new row can take a few minutes to appear.

## 2. Weekly routine
When the Wednesday email arrives, add the next 7 rows (dates + counties + notes). That's all.

## 3. Put it on trinityhill.org (WordPress)
Host `index.html` somewhere public (e.g. GitHub Pages), then add a **Custom HTML** block to the page:

```html
<iframe id="ky-prayer-map" src="https://spwoodall.github.io/ky-prayer-map/?embed"
        style="width:100%;border:0;min-height:900px" title="Praying for Kentucky map"></iframe>
<script>
window.addEventListener('message', function (e) {
  var frame = document.getElementById('ky-prayer-map');
  if (!e.data) return;
  if (e.data.kyPrayerMapHeight) frame.style.height = e.data.kyPrayerMapHeight + 'px';
  if (e.data.kyPrayerMapScrollTo != null) {
    window.scrollTo({ top: frame.getBoundingClientRect().top + window.scrollY + e.data.kyPrayerMapScrollTo, behavior: 'smooth' });
  }
});
</script>
```
The script resizes the frame to fit (no inner scrollbar) and lets the "How we pray" / "Back to today" links scroll the WordPress page.

## Handy URL switches
| | |
|---|---|
| `?embed` | tighter padding for the WordPress frame |
| `?screen` | large text, map only: for the sanctuary screen |
| `?date=2027-01-05` | preview how the map will look on that day |
| `?check` | show any sheet rows it couldn't read (bad date, misspelled county) |

## Rebuild (only if the template changes)
`src/build.sh` inlines `src/ky.json` (county shapes) into `src/template.html` → `index.html`.
`src/gen.mjs` regenerated `ky.json` from the public-domain us-atlas/Census county file.
