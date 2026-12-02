import { test, expect } from '@playwright/test';

declare global { interface Window { __settingsWrites: number } }

test('reading, panels and hiding do not rewrite unchanged settings; actual changes persist', async ({ page }) => {
  await page.addInitScript(() => {
    const key = 'moist-healing:v1:settings';
    localStorage.setItem(key, JSON.stringify({ textSpeed: 0, music: false, voiceEnabled: false, reducedMotion: true }));
    window.__settingsWrites = 0;
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) window.__settingsWrites++;
      return setItem.call(this, name, value);
    };
  });
  await page.goto('/');
  await expect(page.getByRole('button', { name: '开始阅读', exact: true })).toBeVisible();
  await page.evaluate(() => { window.__settingsWrites = 0; });
  await page.getByRole('button', { name: '开始阅读', exact: true }).click();
  await page.getByRole('button', { name: '显示下一段', exact: true }).click();
  await page.getByRole('button', { name: '阅读设置', exact: true }).click();
  await page.getByRole('button', { name: '关闭', exact: true }).click();
  await page.getByRole('button', { name: '隐藏界面', exact: true }).click();
  await page.getByRole('button', { name: '恢复阅读界面', exact: true }).click();
  expect(await page.evaluate(() => window.__settingsWrites)).toBe(0);
  await expect(page.locator('.game-screen')).toHaveAttribute('data-line', '1');
  await page.getByRole('button', { name: '阅读设置', exact: true }).click();
  await page.getByLabel('声音音量', { exact: true }).fill('0.3');
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('moist-healing:v1:settings')!).volume)).toBe(.3);
});
