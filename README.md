# TstMart Automation

Playwright + TypeScript desktop web test automation project for TstMart.

## Setup

```bash
npm install
npx playwright install
```

## Run web tests

```bash
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:ui
npm run test:headed
npm run test:debug
```

Set `TSTMART_BASE_URL` to test a local or deployed TstMart environment.

```bash
TSTMART_BASE_URL=http://localhost:3000 npm test
```

## Allure Reports

```bash
npm run allure:generate
npm run allure:open
```

## Jenkins

Create a Jenkins Pipeline job and set **Pipeline script from SCM** to this repository. Jenkins runs the desktop web suites for Chromium, Firefox, and WebKit and publishes Playwright and Allure reports.

Before building:

1. Ensure Node.js and npm are available on the Jenkins agent.
2. Keep TstMart running and reachable at `http://localhost:3000`, or set the `TSTMART_BASE_URL` pipeline parameter.

## Run from GitHub

Open **Actions → Web Playwright Tests → Run workflow** and provide a publicly accessible TestMart URL. Download the `web-test-results` artifact after completion.

## Structure

- `web-tests/web-testmarthomepage.spec.ts` — homepage, login, and invalid-login web tests
- `web-tests/web-testmartsearch.spec.ts` — invalid and valid product-search web tests
- `web-tests/test-data.ts` — shared web test data
- `playwright.config.ts` — browser configuration
- `.github/workflows/playwright.yml` — GitHub Actions workflow
- `Jenkinsfile` — Jenkins web test pipeline
