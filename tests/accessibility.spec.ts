import { test, expect } from '@playwright/test';

test('AppInput has correct accessibility attributes on ComponentsPage', async ({ page }) => {
  // Navigate to ComponentsPage
  await page.goto('http://localhost:5173/components');

  // Find the Identity Code input which has a label
  const label = page.locator('label', { hasText: 'Identity Code' });
  await expect(label).toBeVisible();

  const forAttr = await label.getAttribute('for');
  expect(forAttr).toBeTruthy();

  const input = page.locator(`#${forAttr}`);
  await expect(input).toBeVisible();

  // Verify it has the correct ID
  const inputId = await input.getAttribute('id');
  expect(inputId).toBe(forAttr);

  // Verify left icon exists next to it (it's inside a relative wrapper now)
  const wrapper = input.locator('..');
  const icon = wrapper.locator('svg');
  await expect(icon).toBeVisible();
});
