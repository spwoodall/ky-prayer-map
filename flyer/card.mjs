// Square graphic for the /prayer page section (matches the 300x300 vigil graphic slot). node card.mjs
import { readFileSync, writeFileSync } from 'fs';
import pw from '/Users/stephenwoodall/payhoa/ui/node_modules/playwright/index.js';
const here = new URL('.', import.meta.url).pathname;
const KY = JSON.parse(readFileSync(here + '../src/ky.json', 'utf8'));
const fay = KY.counties.find(c => c.name === 'Fayette');
const map = `<svg viewBox="0 0 ${KY.w} ${KY.h}">${KY.counties.map(c => `<path d="${c.d}"/>`).join('')}<path class="f" d="${fay.d}"/></svg>`;
const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Maven+Pro:ital,wght@1,500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0}
body{width:600px;height:600px;overflow:hidden;position:relative;font-family:Poppins,sans-serif;color:#313567;background:#fff}
.photo{position:absolute;inset:0 0 auto 0;height:270px;background:url(../assets/hero.jpg) 60% 45%/cover}
.photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,0) 40%,#fff 100%)}
svg{position:absolute;left:30px;top:205px;width:540px}
svg path{fill:#e9ecf1;stroke:#fff;stroke-width:1.4} svg .f{fill:#096db7}
.t{position:absolute;left:0;right:0;top:400px;text-align:center}
.t p{margin:0;font-weight:600;font-size:26px} .t h1{margin:2px 0 4px;font-weight:600;font-size:50px;letter-spacing:-1.5px;line-height:1.05}
.t em{display:block;margin-top:10px;font:italic 500 21px "Maven Pro",sans-serif;color:#096db7}
</style></head><body><div class="photo"></div>${map}
<div class="t"><p>Praying for the</p><h1>State of Kentucky</h1><p>One County at a Time</p><em>trinityhill.org/pray</em></div></body></html>`;
writeFileSync(here + 'prayer-card.html', html);
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 600, height: 600 } });
await p.goto('file://' + here + 'prayer-card.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: here + 'prayer-card.png' }); await b.close(); console.log('prayer-card.png written');
