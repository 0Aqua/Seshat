// Renders the PNG versions of the Seshat logo from seshat-mark.svg (needs Playwright and network for the Sora font).
// Usage: node render.js
const { chromium } = require('playwright');
const fs = require('fs');
const mark = fs.readFileSync(__dirname + '/seshat-mark.svg', 'utf8');
const sized = (px) => mark.replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`);
const page = (body, bg) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:${bg}}body{width:100vw;height:100vh;display:flex;align-items:center;justify-content:center}
.w{font:600 200px Sora;letter-spacing:-5px}</style></head><body>${body}</body></html>`;
const lockup = (color, px = 300, fs = 200) => `<div style="display:flex;align-items:center;gap:44px">${sized(px)}<span class="w" style="color:${color};font-size:${fs}px">seshat</span></div>`;
const jobs = [
  ['seshat-mark.png', 1024, 1024, sized(1024), 'transparent'],
  ['seshat-lockup-light.png', 1600, 560, lockup('#12151d'), 'transparent'],
  ['seshat-lockup-dark.png', 1600, 560, lockup('#eef0f6'), 'transparent'],
  ['social-preview.png', 1280, 640, lockup('#eef0f6', 260, 170), '#0e1118'],
];
(async () => {
  const b = await chromium.launch();
  for (const [file, w, h, body, bg] of jobs) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(page(body, bg));
    await p.waitForLoadState('networkidle');
    await p.waitForTimeout(500);
    await p.screenshot({ path: __dirname + '/' + file, omitBackground: bg === 'transparent' });
    await p.close();
  }
  await b.close();
})();
