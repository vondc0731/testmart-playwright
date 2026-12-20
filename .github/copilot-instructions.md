# TstMart Playwright Guidelines

- Use Playwright Test with TypeScript for browser and API automation.
- Place test suites in `tests/` and use descriptive test names.
- Read the application URL from `TSTMART_BASE_URL`; never hardcode a production URL.
- Prefer stable role and accessible-name locators over CSS or XPath selectors.
- Add test IDs or semantic locators only when accessible locators are unavailable.
- Keep tests independent and avoid shared mutable state.
- Capture and diagnose failures using Playwright traces, screenshots, and videos.
- Run `npm test` before committing changes.
