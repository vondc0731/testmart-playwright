import { test, expect, type Page } from '@playwright/test';
import { TestData } from './test-data';

async function enterTestMartHomepage(page: Page): Promise<void> {
  await page.goto(TestData.baseUrl);
}

async function searchForProduct(page: Page, productName: string): Promise<void> {
  await page.getByRole('textbox', { name: 'Search products' }).fill(productName);
  await page.getByRole('button', { name: 'Search', exact: true }).click();
}

test('TC-Web-Search-001 Invalid Search for Product Name', async ({ page }, testInfo) => {
  await test.step('Given the user is in the TestMart Homepage', async () => {
    await enterTestMartHomepage(page);
  });

  await test.step('When the user enters an invalid product name', async () => {
    await searchForProduct(page, TestData.search.invalidProductName);
  });

  await test.step('Then the no-products search message is displayed', async () => {
    await expect(page.getByText(TestData.search.noResultsMessage, { exact: true })).toBeVisible();

    await testInfo.attach('Invalid product search', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });
});

test('TC-Web-Search-002 Valid Search for Product Name - Complete', async ({ page }, testInfo) => {
  await test.step('Given the user is in the TestMart Homepage', async () => {
    await enterTestMartHomepage(page);
  });

  await test.step('When the user enters a valid complete product name', async () => {
    await searchForProduct(page, TestData.search.validProductName);
  });

  await test.step('Then the matching product is displayed', async () => {
    await expect(page.getByRole('link', { name: TestData.search.validProductName, exact: true })).toBeVisible();
    await expect(page.getByText('1 results', { exact: true })).toBeVisible();

    await testInfo.attach('Valid complete product search', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  });
});
