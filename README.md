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

The mobile suite tests TstMart in Android Chrome and iOS Safari.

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

## Allure Reports

```bash
npm run allure:generate
npm run allure:open
```

## Jenkins

The Jenkins pipeline runs desktop browser tests, Android mobile web tests, and iOS mobile web tests. Select `both`, `android`, or `ios` using the `MOBILE_TARGET` parameter.

## Run from GitHub

Open **Actions → Playwright Tests → Run workflow**. GitHub-hosted runners can run desktop Playwright suites only.

## Structure

- `web-tests/web-testmarthomepage.spec.ts` — desktop homepage tests
- `web-tests/web-testmartsearch.spec.ts` — desktop product search tests
- `web-tests/test-data.ts` — shared web test data
- `mobile-tests/web-testmarthomepage.spec.ts` — Android/iOS homepage tests
- `mobile-tests/web-testmartsearch.spec.ts` — Android/iOS product search tests
- `mobile-tests/test-data.ts` — shared mobile test data
- `mobile-tests/mobile.config.ts` — Appium Android/iOS capabilities
- `playwright.config.ts` — desktop browser configuration
- `.github/workflows/playwright.yml` — GitHub Actions workflow
- `Jenkinsfile` — Jenkins desktop and mobile pipeline configuration
