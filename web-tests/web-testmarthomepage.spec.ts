import { test, expect, type Page } from '@playwright/test';
import { TestData } from './test-data';

async function enterTestMartUrl(page: Page): Promise<void> {
  await page.goto(TestData.baseUrl);
}

async function openSignInPage(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Sign in' }).click();
}

async function enterCredentials(page: Page, email: string, password: string): Promise<void> {
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
}

test('TC-Web-Home-001 Open TestMart website', async ({ page }, testInfo) => {
  await test.step('Given the user enters http://localhost:3000 in the browser', async () => {
    await enterTestMartUrl(page);
  });

  await test.step('When the user presses Enter', async () => {
    await expect(page).toHaveURL(/localhost:3000/);
  });

  await test.step('Then the header is displayed as TestMart', async () => {
    await expect(page).toHaveTitle('TestMart');
    await expect(page.getByRole('link', { name: TestData.headerName, exact: true })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Search products' })).toBeVisible();

    await testInfo.attach('TestMart home page', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });
});

test('TC-Web-Home-002 Login with valid credentials', async ({ page }, testInfo) => {
  await test.step('Given the user is in the TestMart homepage', async () => {
    await enterTestMartUrl(page);
  });

  await test.step('When the user clicks Sign in', async () => {
    await openSignInPage(page);
  });

  await test.step('And the user enters valid credentials', async () => {
    await enterCredentials(
      page,
      TestData.validCredentials.email,
      TestData.validCredentials.password,
    );
  });

  await test.step('Then Test User is displayed in the upper right corner', async () => {
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.getByText(TestData.signedInUserName)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign out' })).toBeVisible();

    await testInfo.attach('Successful login', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });
});

test('TC-Web-Home-003 Login with invalid credentials', async ({ page }, testInfo) => {
  await test.step('Given the user is in the TestMart homepage', async () => {
    await enterTestMartUrl(page);
  });

  await test.step('When the user clicks Sign in', async () => {
    await openSignInPage(page);
  });

  await test.step('And the user enters invalid credentials', async () => {
    await enterCredentials(
      page,
      TestData.invalidCredentials.email,
      TestData.invalidCredentials.password,
    );
  });

  await test.step('Then Incorrect email or password is displayed', async () => {
    await expect(page.getByText(TestData.invalidLoginMessage, { exact: true })).toBeVisible();

    await testInfo.attach('Invalid login error', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });
});
