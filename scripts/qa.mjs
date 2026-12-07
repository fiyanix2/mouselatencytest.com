import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const out = 'C:/Users/mdabd/AppData/Local/Temp/opencode/mlt';
await mkdir(out, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.screenshot({ path: `${out}/01-home.png`, fullPage: false });
await page.screenshot({ path: `${out}/01-home-full.png`, fullPage: true });

// interact with pad
const pad = await page.locator('#pad').boundingBox();
await page.mouse.move(pad.x + 40, pad.y + 40);
await page.mouse.move(pad.x + pad.width - 60, pad.y + pad.height - 60, { steps: 40 });
await page.mouse.move(pad.x + 40, pad.y + 40, { steps: 40 });
for (let i = 0; i < 8; i++) {
  await page.mouse.click(pad.x + pad.width / 2 + (i % 3) * 20, pad.y + pad.height / 2 + (i % 2) * 20);
  await page.waitForTimeout(110);
}
await page.waitForTimeout(400);
const stats = await page.evaluate(() => ({
  last: document.querySelector('#last-latency')?.textContent,
  avg: document.querySelector('#avg-latency')?.textContent,
  best: document.querySelector('#best-latency')?.textContent,
  cps: document.querySelector('#cps')?.textContent,
  polling: document.querySelector('#polling')?.textContent,
  badge: document.querySelector('#rating-badge')?.textContent,
  progress: document.querySelector('#progress-count')?.textContent,
}));
console.log('STATS', JSON.stringify(stats));
await page.locator('#test').screenshot({ path: `${out}/02-test-filled.png` });

// reset
await page.click('#reset-btn');
await page.waitForTimeout(200);
const reset = await page.evaluate(() => ({
  last: document.querySelector('#last-latency')?.textContent,
  status: document.querySelector('#status-label')?.textContent,
  progress: document.querySelector('#progress-count')?.textContent,
}));
console.log('RESET', JSON.stringify(reset));

// mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await mobile.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await mobile.screenshot({ path: `${out}/03-mobile.png`, fullPage: false });
await mobile.click('#menu-toggle');
await mobile.waitForTimeout(250);
await mobile.screenshot({ path: `${out}/04-mobile-menu.png` });
const menuVisible = await mobile.locator('#mobile-menu').isVisible();
console.log('MENU', menuVisible);

// other pages
for (const [name, path] of [['privacy', '/privacy-policy'], ['contact', '/contact'], ['about', '/about'], ['disclaimer', '/disclaimer'], ['404', '/nope']]) {
  const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto('http://localhost:4321' + path, { waitUntil: 'networkidle' });
  await p.screenshot({ path: `${out}/05-${name}.png`, fullPage: false });
  await p.close();
}

console.log('ERRORS', JSON.stringify(errors));
await browser.close();
