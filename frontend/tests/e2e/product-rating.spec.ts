import { test, expect } from '@playwright/test';

test('SmartFeeder review changes from 4 to 1 without rating CatFlix', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'View details for SmartFeeder One' }).click();
  const review = page.getByRole('group', { name: 'Your review' });
  await expect(review.getByRole('button', { pressed: true })).toHaveCount(0);
  await review.getByRole('button', { name: 'Rate 4 out of 5 stars', exact: true }).click();
  await expect(review.getByRole('status')).toHaveText('Your rating: 4 out of 5 stars');
  await expect(review.locator('svg[fill="currentColor"]')).toHaveCount(4);
  await review.getByRole('button', { name: 'Rate 1 out of 5 stars', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(review.getByRole('status')).toHaveText('Your rating: 1 out of 5 stars');
  await expect(review.locator('svg[fill="currentColor"]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Close product details' }).click();
  await page.getByRole('button', { name: 'View details for CatFlix Entertainment Portal' }).click();
  await expect(review.getByRole('status')).toHaveText('Choose 1 to 5 stars');
  await expect(review.getByRole('button', { pressed: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Close product details' }).click();
  await page.getByRole('button', { name: 'View details for SmartFeeder One' }).click();
  await expect(review.getByRole('status')).toHaveText('Your rating: 1 out of 5 stars');
});

for (const width of [375, 768, 1280]) {
  for (const theme of ['light', 'dark']) {
    test(`5-star review has red selected targets of at least 48px at ${width}px in ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.addInitScript(value => localStorage.setItem('theme', value), theme);
      await page.goto('/products');
      await page.getByRole('button', { name: 'View details for SmartFeeder One' }).click();
      const review = page.getByRole('group', { name: 'Your review' });
      const stars = review.getByRole('button');
      await expect(stars).toHaveCount(5);
      await stars.last().click();
      await expect(review.getByRole('status')).toHaveText('Your rating: 5 out of 5 stars');
      await expect(stars.last()).toHaveAttribute('aria-pressed', 'true');
      await expect(review.locator('svg[fill="currentColor"]')).toHaveCount(5);
      for (const star of await stars.all()) {
        await expect(star).toBeInViewport();
        const box = await star.boundingBox();
        expect(box?.width).toBeGreaterThanOrEqual(48);
        expect(box?.height).toBeGreaterThanOrEqual(48);
        await expect(star).toHaveCSS('color', theme === 'dark' ? 'rgb(248, 113, 113)' : 'rgb(185, 28, 28)');
      }
      expect(await review.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    });
  }
}
