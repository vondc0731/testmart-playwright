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

The mobile suite tests TstMart in Android Chrome and iOS Safari. Start Appium and the required simulator/emulator first.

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

Screenshots are written to `mobile-results/screenshots/`.

Android mobile web requirements:

- Android Studio and Android SDK
- Android emulator with Chrome installed
- `ANDROID_AVD` set to an available AVD name
- `ANDROID_TESTMART_URL=http://10.0.2.2:3000`

iOS mobile web requirements:

- Xcode and Command Line Tools
- iOS Simulator with Safari
- `IOS_DEVICE_NAME` set to a simulator name
- `IOS_TESTMART_URL=http://localhost:3000`

## Allure Reports

Tests generate Allure result files and attach screenshots.

```bash
npm run allure:generate
npm run allure:open
```

To generate a report after a run:

```bash
npm test
npm run allure:generate
npm run allure:open
```

## Jenkins

Create a Jenkins Pipeline job and set **Pipeline script from SCM** to this repository. The pipeline can run desktop browser tests plus Android and iOS mobile web tests.

Before building:

1. Run Jenkins interactively on macOS with access to Xcode and Android Studio.
2. Keep TstMart running and reachable by the Jenkins agent.
3. Create the configured Android AVD and iOS Simulator before choosing both mobile targets.
4. Set the `MOBILE_TARGET`, Android AVD, and iOS device parameters in Jenkins.

The pipeline archives desktop reports, mobile screenshots, Appium logs, and Allure results.

## Run from GitHub

Open **Actions → Playwright Tests → Run workflow**. GitHub-hosted runners can run desktop Playwright tests only unless configured with a cloud Appium provider.

## Structure

- `tests/` — desktop Playwright suites
- `mobile-tests/` — Appium Android/iOS mobile web suite
- `playwright.config.ts` — desktop browser configuration
- `.github/workflows/playwright.yml` — GitHub Actions workflow
- `Jenkinsfile` — Jenkins desktop and mobile pipeline configuration

Test results are written to `test-results/`, Playwright reports to `playwright-report/`, Allure results to `allure-results/`, Allure reports to `allure-report/`, and mobile screenshots to `mobile-results/screenshots/`.
