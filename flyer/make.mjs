// Builds flyer.html (US Letter) from the map geometry, then renders flyer.pdf and flyer.png.
// Run from this folder: node make.mjs   (uses the ui repo's Playwright)
import { readFileSync, writeFileSync } from 'fs';
import pw from '/Users/stephenwoodall/payhoa/ui/node_modules/playwright/index.js';
const here = new URL('.', import.meta.url).pathname;
const KY = JSON.parse(readFileSync(here + '../src/ky.json', 'utf8'));
const qr = readFileSync(here + 'qr-pray.svg', 'utf8').replace(/<\?xml[^>]*>/, '');
const counties = KY.counties.map(c => `<path d="${c.d}"/>`).join('');

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Praying for Kentucky flyer</title>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&family=Poppins:wght@600&family=Maven+Pro:ital,wght@0,500;1,400;1,500&display=swap" rel="stylesheet">
<style>
  @page{size:8.5in 11in;margin:0}
  *{box-sizing:border-box}
  html,body{margin:0}
  body{width:8.5in;height:11in;overflow:hidden;font-family:"Open Sans",sans-serif;color:#3a3b48;background:#fff;position:relative;
    -webkit-print-color-adjust:exact;print-color-adjust:exact}
  .photo{position:absolute;inset:0 0 auto 0;height:4.1in;background:url(../assets/hero.jpg) 60% 45%/cover}
  .photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,0) 55%,#fff 100%)}
  .logo{position:absolute;top:.38in;left:.45in;height:.95in;padding:.12in .2in;background:rgba(255,255,255,.92);border-radius:.14in}
  .map{position:absolute;left:.25in;right:.25in;top:3.15in;width:8in;height:auto}
  .map path{fill:#f1f3f6;stroke:#dfe3ea;stroke-width:1.1}
  .words{position:absolute;top:4.05in;left:0;right:0;text-align:center}
  .pre,.post{font:600 25pt/1.1 Poppins,sans-serif;color:#313567;margin:0}
  h1{font:600 52pt/1 Poppins,sans-serif;color:#313567;margin:.06in 0 .08in;letter-spacing:-2px}
  .tag{font:italic 400 15pt/1.4 "Maven Pro",sans-serif;color:#575b6b;margin:.16in 0 0}
  .rule{width:.7in;height:4px;border-radius:2px;background:#096db7;margin:.22in auto 0}
  .body{position:absolute;top:6.8in;left:.8in;right:.8in;display:flex;gap:.45in;align-items:center}
  .how{flex:1}
  .how h2{font:600 11pt Poppins,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#313567;margin:0 0 .1in}
  .how p{margin:0 0 .12in;font-size:11.5pt;line-height:1.55}
  .how ul{margin:0;padding:0;list-style:none}
  .how li{font:500 13pt/1.5 "Maven Pro",sans-serif;color:#313567;padding-left:.24in;position:relative}
  .how li::before{content:"";position:absolute;left:0;top:.09in;width:.11in;height:.11in;border-radius:50%;background:#096db7}
  .qr{width:2.15in;text-align:center;flex:none}
  .qr .box{width:2.15in;height:2.15in;border:2px dashed #a4d0ef;border-radius:.12in;display:grid;place-items:center;
    color:#9aa3b5;font:600 10pt Poppins,sans-serif;letter-spacing:.1em;text-transform:uppercase;background:#fafcfe}
  .qr .code{width:2.15in;height:2.15in;border:2px solid #a4d0ef;border-radius:.12in;padding:.06in;background:#fff}
  .qr .code svg{display:block;width:100%;height:100%}
  .qr .url{margin-top:.02in !important;font:600 11pt Poppins,sans-serif !important;font-style:normal !important}
  .qr p{margin:.1in 0 0;font:italic 500 12pt/1.35 "Maven Pro",sans-serif;color:#313567}
  .verse{position:absolute;top:9.55in;left:1in;right:1in;text-align:center;font:italic 500 12.5pt/1.45 "Maven Pro",sans-serif;color:#313567}
  .verse cite{display:block;font-size:10.5pt;color:#575b6b;margin-top:.04in}
  .foot{position:absolute;bottom:0;left:0;right:0;height:.62in;background:#313567;color:#fff;display:flex;align-items:center;justify-content:center;
    gap:.14in;font-size:9pt;padding:0 .4in;white-space:nowrap}
  .foot b{font:600 9.5pt Poppins,sans-serif}
  .foot span{opacity:.55}
</style></head><body>
  <div class="photo"></div>
  <img class="logo" src="../assets/th-logo.png" alt="Trinity Hill Methodist Church">
  <svg class="map" viewBox="0 0 ${KY.w} ${KY.h}" aria-hidden="true">${counties}</svg>
  <div class="words">
    <p class="pre">Praying for the</p>
    <h1>State of Kentucky,</h1>
    <p class="post">One County at a Time</p>
    <p class="tag">One county each day, until we've prayed for all 120.</p>
    <div class="rule"></div>
  </div>
  <div class="body">
    <div class="how">
      <h2>Pray with us</h2>
      <p>Each day Trinity Hill lifts up one Kentucky county. Scan the code to see today's county, the week ahead, and a guide for praying over</p>
      <ul><li>its elected officials</li><li>its youth and schools</li><li>its churches and leaders</li></ul>
    </div>
    <div class="qr"><div class="code">${qr}</div><p>Scan for today's county</p><p class="url">trinityhill.org/pray</p></div>
  </div>
  <div class="verse">"Ask of Me, and I will make the nations your heritage,<br>and the ends of the earth your possession."<cite>Psalm 2:8</cite></div>
  <div class="foot"><b>Trinity Hill Methodist Church</b><span>|</span>3600 Tates Creek Road, Lexington, KY 40517<span>|</span>859.272.3456<span>|</span>trinityhill.org</div>
</body></html>`;
writeFileSync(here + 'flyer.html', html);

const b = await pw.chromium.launch();
const p = await b.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2.5 });
await p.goto('file://' + here + 'flyer.html', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: here + 'flyer.png' });
await p.pdf({ path: here + 'flyer.pdf', width: '8.5in', height: '11in', printBackground: true, pageRanges: '1' });
await b.close();
console.log('flyer.html, flyer.png, flyer.pdf written');
