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

Mobile tests require an emulator or simulator. Mobile web tests do not use a browser UI unless the emulator/simulator is visible.

### Android

1. Complete the Android Studio setup wizard.
2. Open **Device Manager**.
3. Create an AVD named `Pixel_7_API_35`.
4. Install a Google APIs system image.
5. Ensure the Android SDK contains:
   - `~/Library/Android/sdk/emulator`
   - `~/Library/Android/sdk/platform-tools`

Run locally:

```bash
npm run mobile:server
npm run mobile:android
```

Set `MOBILE_UI_MODE=visible` to show the Android emulator window. The default mobile configuration is headless.

### iOS

Install full Xcode from the App Store, not only Command Line Tools. Then open Xcode and install an iOS Simulator.

```bash
xcodebuild -downloadPlatform iOS
open -a Xcode
```

Run locally:

```bash
npm run mobile:server
npm run mobile:ios
```

Set `MOBILE_UI_MODE=visible` to run Safari visibly. The default mobile configuration is headless. Jenkins must run in an interactive macOS desktop session; Jenkins launched as a background service cannot reliably display iOS Simulator or Xcode GUI windows. Xcode 27 may not expose a standalone `Simulator.app`, so visible builds open Xcode and the booted iOS simulator context instead.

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

## Jenkins build 15 diagnosis

Build 15 failed because Android SDK tools and an emulator were unavailable. The Jenkins pipeline now provides:

- `MOBILE_TARGET`: `both`, `android`, or `ios`
- `MOBILE_UI_MODE`: `headless` or `visible`
- Android SDK environment paths
- iOS Simulator discovery
- Mobile screenshots and Allure results

Visible mode requires Jenkins to run interactively in a logged-in macOS desktop session. A background/headless Jenkins service cannot display Android Emulator or iOS Simulator windows.
