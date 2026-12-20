export type MobilePlatform = 'android' | 'ios';

export function getMobileCapabilities(platform: MobilePlatform): Record<string, unknown> {
  const baseUrl = platform === 'android'
    ? process.env.ANDROID_TESTMART_URL || 'http://10.0.2.2:3000'
    : process.env.IOS_TESTMART_URL || 'http://localhost:3000';
  const isHeadless = (process.env.MOBILE_UI_MODE || 'headless') === 'headless';

  if (platform === 'android') {
    return {
      protocol: 'http',
      hostname: '127.0.0.1',
      port: 4723,
      path: '/',
      logLevel: 'error',
      capabilities: {
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
        'appium:avd': process.env.ANDROID_AVD || undefined,
        'appium:isHeadless': isHeadless,
        'appium:chromedriverAutodownload': true,
        'wdio:enforceWebDriverClassic': true,
        browserName: 'Chrome',
        'appium:newCommandTimeout': 240,
      },
      baseUrl,
    };
  }

  return {
    protocol: 'http',
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    logLevel: 'error',
    capabilities: {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 17',
      'appium:platformVersion': process.env.IOS_PLATFORM_VERSION,
      'appium:udid': process.env.IOS_UDID,
      'appium:isHeadless': isHeadless,
      'appium:noReset': false,
      'appium:useNewWDA': true,
      'appium:wdaStartupRetries': 3,
      'appium:wdaStartupRetryInterval': 5000,
      'appium:wdaLaunchTimeout': 120000,
      'appium:wdaConnectionTimeout': 120000,
      browserName: 'Safari',
      'appium:newCommandTimeout': 240,
    },
    baseUrl,
  };
}
