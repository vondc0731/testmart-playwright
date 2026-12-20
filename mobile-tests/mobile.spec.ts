import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { remote, type Browser } from 'webdriverio';
import { getMobileCapabilities, type MobilePlatform } from './mobile.config';

const platform = (process.env.MOBILE_PLATFORM || 'android') as MobilePlatform;
const config = getMobileCapabilities(platform);

let browser: Browser;

function screenshotName(testTitle: string): string {
  return testTitle.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function enterHomepage(): Promise<void> {
  await browser.url(config.baseUrl as string);
}

async function search(productName: string): Promise<void> {
  const searchInput = await browser.$('input[placeholder="Search products"]');
  await searchInput.waitForDisplayed({ timeout: 10000 });
  await searchInput.setValue(productName);
  const searchButton = await browser.$('button*=Search');
  await searchButton.click();
}

async function takeScreenshot(testTitle: string): Promise<void> {
  const directory = path.resolve('mobile-results/screenshots');
  fs.mkdirSync(directory, { recursive: true });
  await browser.saveScreenshot(path.join(directory, `${platform}-${screenshotName(testTitle)}.png`));
}

describe(`TestMart mobile web - ${platform}`, function () {
  this.timeout(60000);

  before(async () => {
    browser = await remote(config as any);
  });

  after(async () => {
    await browser?.deleteSession();
  });

  it('TC-Mobile-001 Open TestMart website', async () => {
    await enterHomepage();
    assert.equal(await browser.getTitle(), 'TestMart');
    const header = await browser.$('a*=TestMart');
    assert.equal(await header.isDisplayed(), true);
    await takeScreenshot('TC-Mobile-001-Open-TestMart');
  });

  it('TC-Mobile-002 Login with valid credentials', async () => {
    await enterHomepage();
    await (await browser.$('a*=Sign in')).click();
    await (await browser.$('input[placeholder="Email"]')).setValue('test@example.com');
    await (await browser.$('input[placeholder="Password"]')).setValue('Passw0rd!');
    await (await browser.$('button*=Sign in')).click();

    const username = await browser.$('*=Test User');
    await username.waitForDisplayed({ timeout: 10000 });
    await takeScreenshot('TC-Mobile-002-Valid-Login');
  });

  it('TC-Mobile-003 Login with invalid credentials', async () => {
    await enterHomepage();
    await (await browser.$('a*=Sign in')).click();
    await (await browser.$('input[placeholder="Email"]')).setValue('test@example.com');
    await (await browser.$('input[placeholder="Password"]')).setValue('Password!');
    await (await browser.$('button*=Sign in')).click();

    const error = await browser.$('*=Incorrect email or password');
    await error.waitForDisplayed({ timeout: 10000 });
    await takeScreenshot('TC-Mobile-003-Invalid-Login');
  });

  it('TC-Mobile-004 Invalid product search', async () => {
    await enterHomepage();
    await search('aaa');

    const message = await browser.$('*=No products match your search. Try a different word or clear the filters.');
    await message.waitForDisplayed({ timeout: 10000 });
    await takeScreenshot('TC-Mobile-004-Invalid-Search');
  });

  it('TC-Mobile-005 Valid product search', async () => {
    await enterHomepage();
    await search('Blanket 122');

    const product = await browser.$('a*=Blanket 122');
    await product.waitForDisplayed({ timeout: 10000 });
    await takeScreenshot('TC-Mobile-005-Valid-Search');
  });
});
