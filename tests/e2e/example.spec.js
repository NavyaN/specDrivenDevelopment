import { test, expect } from '@playwright/test';

test.describe('Wedding Invitation E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should load homepage and display events', async ({ page }) => {
    // Check page loaded
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();

    // Check events are displayed
    const cards = page.locator('[class*="card"]');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display countdown timer', async ({ page }) => {
    // Check for countdown
    const countdown = page.locator('text=/d \\d+h \\d+m/');
    await expect(countdown.first()).toBeVisible();
  });

  test('should navigate to RSVP page', async ({ page }) => {
    // Find and click RSVP link or button
    const rsvpButton = page.locator('a, button').filter({ hasText: 'RSVP' }).first();
    if (await rsvpButton.isVisible()) {
      await rsvpButton.click();
      await page.waitForURL('**/rsvp');
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    const events = page.locator('[class*="card"]');
    await expect(events.first()).toBeVisible();
  });

  test('should load within performance budget', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    const loadTime = Date.now() - startTime;

    expect(loadTime).toBeLessThan(3000); // 3 seconds
  });
});
