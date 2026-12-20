import assert from 'node:assert/strict';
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

async function takeScreenshot(title: string): Promise<void> {
  const directory = path.resolve('mobile-results/screenshots');
  fs.mkdirSync(directory, { recursive: true });
  const screenshotPath = path.join(directory, `${platform}-${screenshotName(title)}.png`);
  await browser.saveScreenshot(screenshotPath);
  await allure.attachment(title, fs.readFileSync(screenshotPath), { contentType: 'image/png' });
}

describe(`TestMart mobile homepage - ${platform}`, function () {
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

  it('TC-Mobile-Home-001 Open TestMart website', async () => {
    await browser.url(config.baseUrl as string);
    assert.equal(await browser.getTitle(), 'TestMart');
    assert.equal(await (await browser.$('a*=TestMart')).isDisplayed(), true);
    await takeScreenshot('TC-Mobile-Home-001-Open-TestMart');
  });

  it('TC-Mobile-Home-002 Login with valid credentials', async () => {
    await browser.url(config.baseUrl as string);
    await (await browser.$('a*=Sign in')).click();
    await (await browser.$('input[placeholder="Email"]')).setValue(MobileTestData.validCredentials.email);
    await (await browser.$('input[placeholder="Password"]')).setValue(MobileTestData.validCredentials.password);
    await (await browser.$('button*=Sign in')).click();

    await (await browser.$(`*=${MobileTestData.signedInUserName}`)).waitForDisplayed({ timeout: 10000 });
    await takeScreenshot('TC-Mobile-Home-002-Valid-Login');
  });

  it('TC-Mobile-Home-003 Login with invalid credentials', async () => {
    await browser.url(config.baseUrl as string);
    await (await browser.$('a*=Sign in')).click();
    await (await browser.$('input[placeholder="Email"]')).setValue(MobileTestData.invalidCredentials.email);
    await (await browser.$('input[placeholder="Password"]')).setValue(MobileTestData.invalidCredentials.password);
    await (await browser.$('button*=Sign in')).click();

    await (await browser.$(`*=${MobileTestData.invalidLoginMessage}`)).waitForDisplayed({ timeout: 10000 });
    await takeScreenshot('TC-Mobile-Home-003-Invalid-Login');
  });
});
