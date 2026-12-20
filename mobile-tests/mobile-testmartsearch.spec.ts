import fs from 'node:fs';
import path from 'node:path';
import * as allure from 'allure-js-commons';
import { remote, type Browser } from 'webdriverio';
import { getMobileCapabilities, type MobilePlatform } from './mobile.config';
import { MobileTestData } from './test-data';

const platform = (process.env.MOBILE_PLATFORM || 'android') as MobilePlatform;
const config = getMobileCapabilities(platform);
let browser: Browser;

function screenshotName(title: string): string {
  return title.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function search(productName: string): Promise<void> {
  const searchInput = await browser.$('input[placeholder="Search products"]');
  await searchInput.waitForDisplayed({ timeout: 10000 });
  await searchInput.setValue(productName);
  await (await browser.$('button*=Search')).click();
}

async function takeScreenshot(title: string): Promise<void> {
  const directory = path.resolve('mobile-results/screenshots');
  fs.mkdirSync(directory, { recursive: true });
  const screenshotPath = path.join(directory, `${platform}-${screenshotName(title)}.png`);
  await browser.saveScreenshot(screenshotPath);
  await allure.attachment(title, fs.readFileSync(screenshotPath), { contentType: 'image/png' });
}

describe(`TestMart mobile search - ${platform}`, function () {
  this.timeout(60000);

  before(async () => {
    browser = await remote(config as any);
  });

  after(async () => {
    await browser?.deleteSession();
  });

  afterEach(async function () {
    if (browser?.sessionId && this.currentTest) {
      await takeScreenshot(`result-${this.currentTest.title}`);
    }
  });

  it('TC-Mobile-Search-001 Invalid product search', async () => {
    await allure.step('Given the user is in the TestMart mobile homepage', async () => {
      await browser.url(config.baseUrl as string);
    });

    await allure.step('When the user enters the invalid product name aaa', async () => {
      await search(MobileTestData.search.invalidProductName);
    });

    await allure.step('Then the no-products match message is displayed', async () => {
      await (await browser.$(`*=${MobileTestData.search.noResultsMessage}`)).waitForDisplayed({ timeout: 10000 });
      await takeScreenshot('TC-Mobile-Search-001-Invalid-Search');
    });
  });

  it('TC-Mobile-Search-002 Valid product search', async () => {
    await allure.step('Given the user is in the TestMart mobile homepage', async () => {
      await browser.url(config.baseUrl as string);
    });

    await allure.step('When the user enters the complete valid product name Blanket 122', async () => {
      await search(MobileTestData.search.validProductName);
    });

    await allure.step('Then the Blanket 122 product is displayed', async () => {
      await (await browser.$(`a*=${MobileTestData.search.validProductName}`)).waitForDisplayed({ timeout: 10000 });
      await takeScreenshot('TC-Mobile-Search-002-Valid-Search');
    });
  });
});
