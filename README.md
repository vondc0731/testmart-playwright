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
npm run test:ui
npm run test:headed
npm run test:debug
```

Set `TSTMART_BASE_URL` to test a local or deployed TstMart environment.

```bash
TSTMART_BASE_URL=http://localhost:3000 npm test
```

## Jenkins

Create a Jenkins Pipeline job and set **Pipeline script from SCM** to this repository. Jenkins will use the included `Jenkinsfile` and run Chromium with a visible browser.

Before building:

1. Ensure Node.js and npm are available on the Jenkins agent.
2. Keep TstMart running and reachable by the Jenkins agent at `http://localhost:3000`, or set the `TSTMART_BASE_URL` pipeline parameter.
3. For a visible macOS UI, run the Jenkins agent as an interactive macOS user in a logged-in desktop session.
4. For a Linux agent, headed mode requires an active desktop/X server. A standard Jenkins Linux service or container can run headed Chromium only with Xvfb or a remote graphical display.

The pipeline archives Playwright HTML reports, test output, screenshots, and videos. The Jenkins HTML Publisher plugin can optionally display `playwright-report/index.html`.

## Structure

- `tests/` — Playwright test suites
- `playwright.config.ts` — browser, timeout, reporting, and environment settings
- `.github/workflows/playwright.yml` — CI test workflow
- `Jenkinsfile` — Jenkins Pipeline configuration

Test results are written to `test-results/` and HTML reports to `playwright-report/`.
