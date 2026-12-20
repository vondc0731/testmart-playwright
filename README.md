# TstMart Automation

Playwright + TypeScript test automation project for TstMart.

## Setup

```bash
npm install
npx playwright install
```

## Run browser tests

```bash
npm test
npm run test:chromium
npm run test:chromium:headed
npm run test:all:headed
npm run test:ui
npm run test:debug
```

Set `TSTMART_BASE_URL` to test a local or deployed TstMart environment.

```bash
TSTMART_BASE_URL=http://localhost:3000 npm test
```

## Appium mobile web tests

The mobile suite tests TstMart in headless Android Chrome and iOS Safari mobile web sessions.

```bash
npm run mobile:android:install
npm run mobile:ios:install
npm run mobile:server
```

In a second terminal:

```bash
npm run mobile:android
npm run mobile:ios
```

Mobile screenshots are saved to `mobile-results/screenshots/` and attached to Allure test results.

Android requirements:

- Android Studio and Android SDK
- Android emulator with Chrome
- Emulator launched with `-no-window`
- `ANDROID_TESTMART_URL=http://10.0.2.2:3000`

iOS requirements:

- Xcode and Command Line Tools
- iOS Simulator with Safari
- `IOS_DEVICE_NAME` set to a simulator name
- `IOS_TESTMART_URL=http://localhost:3000`

## Allure Reports

```bash
npm run allure:generate
npm run allure:open
```

## Jenkins

The Jenkins pipeline runs:

- Desktop browser tests from `web-tests/`
- Headless Android mobile web tests from `mobile-tests/`
- Headless iOS mobile web tests from `mobile-tests/`

Jenkins archives mobile screenshots, Appium logs, Allure results, and Allure HTML reports. Mobile tests do not open visible browser or emulator/simulator windows.

Before building:

1. Run Jenkins interactively on macOS with access to Xcode and Android SDK tools.
2. Keep TstMart running and reachable by the Jenkins agent.
3. Create the configured Android AVD and iOS Simulator.
4. Select `both`, `android`, or `ios` using the `MOBILE_TARGET` parameter.

## Run from GitHub

Open **Actions → Playwright Tests → Run workflow** and choose the mobile target. The manual workflow can run desktop tests on Ubuntu and mobile tests on a macOS runner.

GitHub-hosted mobile jobs require a publicly accessible TestMart URL. Mobile screenshots and Appium logs are uploaded as the `mobile-test-results` artifact.

## Structure

- `web-tests/web-testmarthomepage.spec.ts` — TC-Web-Home web tests
- `web-tests/web-testmartsearch.spec.ts` — TC-Web-Search web tests
- `mobile-tests/mobile-testmarthomepage.spec.ts` — TC-Mobile-Home mobile tests
- `mobile-tests/mobile-testmartsearch.spec.ts` — TC-Mobile-Search mobile tests
- `mobile-tests/test-data.ts` — shared mobile test data
- `mobile-tests/mobile.config.ts` — Appium Android/iOS capabilities
