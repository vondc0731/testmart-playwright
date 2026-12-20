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
    await allure.step('Given the user enters http://localhost:3000 in the mobile browser', async () => {
      await browser.url(config.baseUrl as string);
    });

    await allure.step('When the user opens the TestMart URL', async () => {
      assert.equal(await browser.getTitle(), 'TestMart');
    });

    await allure.step('Then the TestMart homepage header is displayed', async () => {
      assert.equal(await (await browser.$('[data-testid="logo"]')).isDisplayed(), true);
      await takeScreenshot('TC-Mobile-Home-001-Open-TestMart');
    });
  });

  it('TC-Mobile-Home-002 Login with valid credentials', async () => {
    await allure.step('Given the user is in the TestMart mobile homepage', async () => {
      await browser.url(config.baseUrl as string);
    });

    await allure.step('When the user clicks Sign in', async () => {
      await (await browser.$('[data-testid="nav-login"]')).click();
    });

    await allure.step('And the user enters valid credentials', async () => {
      await (await browser.$('[data-testid="login-email"]')).waitForDisplayed({ timeout: 10000 });
      await (await browser.$('[data-testid="login-email"]')).setValue(MobileTestData.validCredentials.email);
      await (await browser.$('[data-testid="login-password"]')).setValue(MobileTestData.validCredentials.password);
      await (await browser.$('[data-testid="login-submit"]')).click();
    });

    await allure.step('Then Test User is displayed in the upper-right corner', async () => {
      await (await browser.$('[data-testid="user-name"]')).waitForDisplayed({ timeout: 10000 });
      await takeScreenshot('TC-Mobile-Home-002-Valid-Login');
    });
  });

  it('TC-Mobile-Home-003 Login with invalid credentials', async () => {
    await allure.step('Given the user is in the TestMart mobile login page', async () => {
      await browser.url(`${config.baseUrl as string}/#/login`);
    });

    await allure.step('When the user opens the login form', async () => {
      await (await browser.$('[data-testid="login-form"]')).waitForDisplayed({ timeout: 10000 });
    });

    await allure.step('And the user enters invalid credentials', async () => {
      await (await browser.$('[data-testid="login-email"]')).waitForDisplayed({ timeout: 10000 });
      await (await browser.$('[data-testid="login-email"]')).setValue(MobileTestData.invalidCredentials.email);
      await (await browser.$('[data-testid="login-password"]')).setValue(MobileTestData.invalidCredentials.password);
      await (await browser.$('[data-testid="login-submit"]')).click();
    });

    await allure.step('Then the Incorrect email or password message is displayed', async () => {
      await (await browser.$('[data-testid="error-message"]')).waitForDisplayed({ timeout: 10000 });
      await takeScreenshot('TC-Mobile-Home-003-Invalid-Login');
    });
  });
});
