# playwright-ts-e2e-starter

[![E2E](https://github.com/AmrAsaad1025/playwright-ts-e2e-starter/actions/workflows/e2e.yml/badge.svg)](https://github.com/AmrAsaad1025/playwright-ts-e2e-starter/actions/workflows/e2e.yml)

**[Live test report](https://amrasaad1025.github.io/playwright-ts-e2e-starter/)** (Playwright HTML report, republished after every push to main)

A small Playwright + TypeScript E2E starter: Page Object Model, custom fixtures, UI and API tests, and a GitHub Actions run with the HTML report as an artifact.

Tests run against public practice targets ([saucedemo.com](https://www.saucedemo.com) for UI, [jsonplaceholder](https://jsonplaceholder.typicode.com) for API), so there is nothing private in here.

## Structure

```
pages/       Page Objects (LoginPage, InventoryPage)
fixtures/    Custom fixtures (page objects, logged-in state)
tests/ui/    UI specs
tests/api/   API specs
.github/     CI workflow
```

## Run

```bash
npm install
npx playwright install chromium
npm test            # everything
npm run test:ui     # UI only
npm run test:api    # API only
npm run report      # open the HTML report
```

## What it shows

- Page Objects keep selectors out of the specs.
- A `loggedInInventory` fixture gives tests a ready state instead of repeating login steps.
- Role, placeholder and text locators first, CSS only where the demo site gives nothing better.
- Retries, traces and screenshots on failure in CI.

## Ideas to extend

Cucumber/BDD layer, visual comparisons, data-driven specs from JSON, sharding in CI.
