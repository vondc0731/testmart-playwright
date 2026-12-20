# TstMart Automation

Playwright + TypeScript test automation project for TstMart.

## Setup

```bash
npm install
npx playwright install
```

## Run tests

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

## Allure Reports

Tests generate Allure result files and attach screenshots. Generate and open the report with:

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

Create a Jenkins Pipeline job and set **Pipeline script from SCM** to this repository. Jenkins uses the included `Jenkinsfile`, runs Chromium, Firefox, and WebKit in headed mode, generates an Allure report, and archives it as a build artifact.

Before building:

1. Ensure Node.js and npm are available on the Jenkins agent.
2. Keep TstMart running and reachable by the Jenkins agent at `http://localhost:3000`, or set the `TSTMART_BASE_URL` pipeline parameter.
3. For visible browser UI, run Jenkins as an interactive macOS user in a logged-in desktop session.
4. Linux agents require Xvfb or another graphical display for headed browsers.

Open archived `allure-report/index.html` from Jenkins to view test results and screenshots. Install the Jenkins Allure plugin for a direct build report link.

## Run from GitHub

Open the repository in GitHub and select **Actions**, then open **Playwright Tests** and click **Run workflow**. Enter a publicly accessible TestMart URL.

GitHub-hosted runners cannot reach `http://localhost:3000` on your Mac. Use a deployed TestMart URL such as:

```text
https://testmart.example.com
```

The workflow runs the homepage and search suites headlessly in Chromium, Firefox, and WebKit. Download the reports from the completed run's **Artifacts**:

- `playwright-report`
- `allure-report`
- `allure-results`

## Structure

- `tests/` — Playwright test suites
- `playwright.config.ts` — browser, timeout, reporting, and environment settings
- `.github/workflows/playwright.yml` — CI test workflow
- `Jenkinsfile` — Jenkins Pipeline configuration

Test results are written to `test-results/`, Playwright HTML reports to `playwright-report/`, Allure raw results to `allure-results/`, and Allure HTML reports to `allure-report/`.
