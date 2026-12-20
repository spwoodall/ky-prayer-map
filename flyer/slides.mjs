// 1920x1080 slides for the screens: slide-promo.png (QR to trinityhill.org/pray) and
// slide-week.png (this week's counties + small QR). Edit WEEK below each week and re-run: node slides.mjs
import { readFileSync, writeFileSync } from 'fs';
import pw from '/Users/stephenwoodall/payhoa/ui/node_modules/playwright/index.js';
const here = new URL('.', import.meta.url).pathname;
const WEEK = { label: 'Dec 20 – 26', counties: ['Bourbon', 'Montgomery', 'Powell', 'Estill', 'Jackson', 'Rockcastle', 'Garrard'] };

const KY = JSON.parse(readFileSync(here + '../src/ky.json', 'utf8'));
const map = `<svg class="map" viewBox="0 0 ${KY.w} ${KY.h}" aria-hidden="true">${KY.counties.map(c => `<path d="${c.d}"/>`).join('')}</svg>`;
const qr = readFileSync(here + 'qr-pray.svg', 'utf8').replace(/<\?xml[^>]*>/, '');
const list = WEEK.counties.slice(0, -1).join(', ') + ', and ' + WEEK.counties.at(-1) + ' counties';

const page = (body) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&family=Maven+Pro:ital,wght@0,500;1,400;1,500&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box} html,body{margin:0}
  body{width:1920px;height:1080px;overflow:hidden;position:relative;background:#fff;font-family:Poppins,sans-serif;color:#313567}
  .photo{position:absolute;top:0;right:0;width:1030px;height:1080px;background:url(../assets/hero.jpg) 62% 50%/cover}
  .photo::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fff 0,rgba(255,255,255,.6) 60px,rgba(255,255,255,0) 150px)}
  .left{position:absolute;top:0;left:0;width:890px;height:1080px;text-align:center}
  .map{position:absolute;left:10px;top:60px;width:870px;height:auto}
  .map path{fill:#e9ecf1;stroke:#fff;stroke-width:1.2}
  .title{position:absolute;top:118px;left:0;right:0}
  .pre,.post{font-weight:600;font-size:60px;line-height:1.1;margin:0}
  h1{font-weight:600;font-size:96px;line-height:1.05;margin:4px 0 8px;letter-spacing:-3px}
  .logo{position:absolute;top:34px;left:40px;height:92px}
  .qr .code{background:#fff;border:3px solid #a4d0ef;border-radius:22px;padding:10px}
  .qr svg{display:block;width:100%;height:100%}
  .url{font-weight:600}
  .rule{width:120px;height:6px;border-radius:3px;background:#096db7;margin:30px auto 0}
</style></head><body>
  <div class="photo"></div>
  <div class="left">${map}<img class="logo" src="../assets/th-logo.png" alt="">
    <div class="title"><p class="pre">Praying for the</p><h1>State of Kentucky,</h1><p class="post">One County at a Time</p></div>
    ${body}
  </div>
</body></html>`;

const promo = page(`
  <style>.title{top:150px} .promo{position:absolute;top:560px;left:70px;right:70px;display:flex;align-items:center;gap:44px;text-align:left}
  .promo .qr .code{width:380px;height:380px} .promo h2{font-weight:600;font-size:54px;margin:0 0 14px;letter-spacing:-1px}
  .promo p{font:italic 400 34px/1.35 "Maven Pro",sans-serif;color:#575b6b;margin:0 0 26px} .promo .url{font-size:40px;color:#096db7}</style>
  <div class="promo"><div class="qr"><div class="code">${qr}</div></div>
    <div><h2>Pray with us</h2><p>Scan to see today's county, the week ahead, and how we pray.</p><div class="url">trinityhill.org/pray</div></div></div>`);

const week = page(`
  <style>.title{top:150px} .wk{position:absolute;top:600px;left:40px;right:40px} .wk .lbl{font-weight:500;font-size:56px;margin:0}
  .wk .lbl span{font-size:34px;color:#575b6b;font-weight:500}
  .wk .names{font-weight:600;font-size:58px;line-height:1.3;margin:18px 0 0;letter-spacing:-1px}
  .corner{position:absolute;right:52px;bottom:46px;display:flex;align-items:center;gap:20px;background:rgba(255,255,255,.94);
    padding:16px 22px 16px 16px;border-radius:24px;box-shadow:0 10px 30px rgba(20,22,60,.25)}
  .corner .code{width:190px;height:190px;padding:6px;border-width:2px;border-radius:14px}
  .corner p{margin:0;font:italic 500 28px/1.3 "Maven Pro",sans-serif;color:#313567} .corner .url{font:600 30px Poppins,sans-serif;color:#096db7;font-style:normal;margin-top:6px}</style>
  <div class="wk"><p class="lbl">Pray for this week: <span>${WEEK.label}</span></p><p class="names">${list}</p></div>
  </div><div class="corner qr"><div class="code">${qr}</div><div><p>Follow along<br>each day</p><p class="url">trinityhill.org/pray</p></div>`);

writeFileSync(here + 'slide-promo.html', promo); writeFileSync(here + 'slide-week.html', week);
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const n of ['slide-promo', 'slide-week']) {
  await p.goto('file://' + here + n + '.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: here + n + '.png' });
}
await b.close(); console.log('slide-promo.png, slide-week.png written');
