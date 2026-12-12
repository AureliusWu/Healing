import { test, expect } from '@playwright/test';

test('reading shortcuts survive toolbar focus without stealing button activation', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('moist-healing:v1:settings', JSON.stringify({
    textSpeed: 0, music: false, voiceEnabled: false,
  })));
  await page.goto('/');
  await page.getByRole('button', { name: '开始阅读', exact: true }).click();
  const auto = page.getByRole('button', { name: '自动', exact: true });
  const screen = page.locator('.game-screen');
  await auto.focus();
  await page.keyboard.press('l');
  await expect(page.getByRole('dialog', { name: '已读文字' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(auto).toBeFocused();
  await page.keyboard.press('s');
  await expect(page.getByRole('dialog', { name: '存档' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(auto).toBeFocused();

  // Repeating a letter must not alternate modes. Enter and Space activate the button.
  await page.keyboard.down('a');
  await page.keyboard.down('a');
  await page.keyboard.up('a');
  await expect(auto).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Enter');
  await expect(auto).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('Space');
  await expect(auto).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('a');
  await expect(auto).toHaveAttribute('aria-pressed', 'false');
  await expect(screen).toHaveAttribute('data-line', '0');
  await page.keyboard.press('ArrowRight');
  await expect(screen).toHaveAttribute('data-line', '1');
});
