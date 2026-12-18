const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1600 } });
  await page.goto('http://localhost:3001', { waitUntil: 'networkidle' });
  await page.screenshot({ path: '/tmp/invitation-app.png', fullPage: true });
  console.log('Screenshot saved!');
  await browser.close();
})();
