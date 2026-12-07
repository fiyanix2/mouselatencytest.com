import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const errors = [];
for (const width of [360, 390, 768, 1280, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.on('pageerror', (e) => errors.push(width + ' ' + e.message));
  for (const path of ['/', '/about', '/contact', '/privacy-policy', '/disclaimer', '/404']) {
    const res = await page.goto('http://localhost:4321' + path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) console.log('OVERFLOW', width, path, overflow);
    if (res.status() >= 400 && path !== '/404') console.log('STATUS', width, path, res.status());
  }
  await page.close();
}
// interaction sanity after the patch
const p = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
p.on('pageerror', (e) => errors.push('interact ' + e.message));
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
const box = await p.locator('#pad').boundingBox();
for (let i = 0; i < 6; i++) { await p.mouse.click(box.x + 100 + i * 10, box.y + 100); await p.waitForTimeout(90); }
await p.waitForTimeout(300);
console.log('AFTER', await p.evaluate(() => ({ last: document.querySelector('#last-latency').textContent, badge: document.querySelector('#rating-badge').textContent, n: document.querySelector('#progress-count').textContent })));
console.log('ERRORS', errors.length ? errors : 'none');
await browser.close();
