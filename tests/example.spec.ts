import { test, expect } from '@playwright/test';

test('opens the TestMart website', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page).toHaveTitle('TestMart');
  await expect(page.getByRole('link', { name: 'TestMart', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Search products' })).toBeVisible();
});

test('logs in with valid credentials', async ({ page }) => {
  await page.goto('http://localhost:3000/#/login');

  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Passw0rd!');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByText('Hi, Test User')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign out' })).toBeVisible();
});
