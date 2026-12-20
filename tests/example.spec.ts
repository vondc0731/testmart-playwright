import { test, expect } from '@playwright/test';

test('TC_00001 Open TestMart website', async ({ page }, testInfo) => {
  await page.goto('http://localhost:3000');

  await expect(page).toHaveTitle('TestMart');
  await expect(page.getByRole('link', { name: 'TestMart', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Search products' })).toBeVisible();

  await testInfo.attach('TestMart home page', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
});

test('TC_00002 Login with valid credentials', async ({ page }, testInfo) => {
  await page.goto('http://localhost:3000');

  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Passw0rd!');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByText('Hi, Test User')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign out' })).toBeVisible();

  await testInfo.attach('Successful login', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
});

test('TC_00003 Login with invalid credentials', async ({ page }, testInfo) => {
  await page.goto('http://localhost:3000');

  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password!');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await expect(page.getByText('Incorrect email or password')).toBeVisible();

  await testInfo.attach('Invalid login error', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
});
