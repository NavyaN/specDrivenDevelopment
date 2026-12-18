import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  
  // Clear all site data
  await page.context().clearCookies();
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  // Clear localStorage
  await page.evaluate(() => localStorage.clear());
  
  // Reload page
  await page.reload({ waitUntil: 'networkidle' });
  
  await page.screenshot({ path: '/tmp/invitation-header-updated.png', fullPage: true });
  console.log('Screenshot saved!');
  
  await browser.close();
})();
