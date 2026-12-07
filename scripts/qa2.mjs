import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.click('#start-btn');
const pad = await page.locator('#pad').boundingBox();
let x = pad.x + 30;
for (let i = 0; i < 25; i++) {
  x += 8;
  if (x > pad.x + pad.width - 30) x = pad.x + 30;
  await page.mouse.move(x, pad.y + 60 + (i % 2) * 30);
  await page.waitForTimeout(4);
}
await page.waitForTimeout(250);
const polling = await page.evaluate(() => document.querySelector('#polling')?.textContent);
console.log('POLLING', polling);
await page.screenshot({ path: 'C:/Users/mdabd/AppData/Local/Temp/opencode/mlt/06-polling.png', clip: { x: 700, y: 320, width: 620, height: 520 } });
await browser.close();
