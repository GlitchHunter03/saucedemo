# saucedemo
Automation framework for the SauceDemo application

## Framework Setup

Prerequisites:

- Node.js v16+ installed
- Git (to clone the repo)

Setup steps:

```bash
# clone the repo (if not already)
git clone <repo-url>
cd saucedemo

# install dependencies
npm ci

# install Playwright browsers (if using Playwright)
npx playwright install --with-deps
```

Configuration:

- Environment files live in [config](config): [config/qa.env](config/qa.env), [config/uat.env](config/uat.env), [config/prod.env](config/prod.env)
- The loader is at [config/env.ts](config/env.ts). Set `NODE_ENV` to choose the environment.

## Execution Commands

Run all tests (Playwright):

```bash
npm test
# or directly with Playwright
npx playwright test
```

Run a specific spec or folder:

```bash
# run a single test file
npx playwright test tests/api/users-api.spec.ts

# run only UI tests
npx playwright test tests/ui
```

Switch environment (example for QA):

```bash
# Windows (cmd)
set NODE_ENV=qa&& npx playwright test

# PowerShell
$env:NODE_ENV='qa'; npx playwright test

# Unix/macOS
NODE_ENV=qa npx playwright test
```

Generate an HTML report (Playwright built-in):

```bash
npx playwright show-report playwright-report
```

## Folder Structure

Repository tree (top-level):

```text
saucedemo/
├─ config/                # env files and loader (env.ts)
│  ├─ qa.env
│  ├─ uat.env
│  ├─ prod.env
│  └─ env.ts
├─ data/                  # test data (JSON/CSV) used by UI tests
│  └─ products.json
├─ fixtures/              # Playwright fixture definitions
│  └─ uiFixtures.ts
├─ pages/                 # Page Object Models (POM) for UI tests
│  ├─ LoginPage.ts
│  └─ InventoryPage.ts
├─ tests/                 # Test specs
│  ├─ api/
│  │  └─ users-api.spec.ts
│  └─ ui/
│     ├─ inventory.spec.ts
│     └─ login.spec.ts
├─ utils/                 # Shared helpers/utilities
├─ playwright.config.ts   # Playwright config and project definitions
├─ playwright-report/     # HTML report output (open index.html)
└─ test-results/          # Raw artifacts (screenshots, traces, videos)
```

Short descriptions:

- **config/**: environment-specific values and a small loader at [config/env.ts](config/env.ts). Set `NODE_ENV` to pick an environment.
- **data/**: keep data files used by tests (e.g., [data/products.json](data/products.json)). Use JSON for structured data or CSV for simple tables.
- **fixtures/**: Playwright fixture files — see [fixtures/uiFixtures.ts](fixtures/uiFixtures.ts) which exposes `testData` to UI specs.
- **pages/**: Page object models encapsulating page interactions and UI locators.
- **tests/**: all test specs. Organized by `api` and `ui` subfolders. Example API test: [tests/api/users-api.spec.ts](tests/api/users-api.spec.ts). Example UI test: [tests/ui/inventory.spec.ts](tests/ui/inventory.spec.ts).
- **utils/**: helper functions, custom assertions, or shared utilities.
- **playwright.config.ts**: runner config, projects (`ui`, `api`), reporting, and runner options.
- **playwright-report/** and **test-results/**: output folders created by test runs — do not commit runtime artifacts.


## Reporting Details

- Playwright generates an HTML report into `playwright-report/` by default. Open [playwright-report/index.html](playwright-report/index.html) in a browser to view results.
- Test artifacts (traces, screenshots, videos) and raw results are stored in `test-results/` per-run subfolders.
- To produce a CI-friendly JUnit report, configure the reporter in [playwright.config.ts](playwright.config.ts).

## Next Steps / Tips

- Add CI pipeline steps to install dependencies, set `NODE_ENV`, run tests, and collect `playwright-report` as an artifact.
- Consider adding a `scripts` entry in `package.json` for common runs (e.g., `npm run test:qa`).

## Recent Changes (data-driven tests, fixtures, logging, scripts)

- Data-driven UI tests: UI tests can now read test data from [data/products.json](data/products.json) or a CSV `data/products.csv`. The sample file contains `credentials` and a `products` array used by UI specs.
- Playwright fixtures: a custom fixture is available at [fixtures/uiFixtures.ts](fixtures/uiFixtures.ts) which exposes a `testData` fixture to tests. To use it import `test` from the fixture in UI specs:

	```ts
	import { test, expect } from '../../fixtures/uiFixtures';
	// then use `testData` in test signatures: test.beforeEach(async ({ page, testData }) => { ... })
	```

- Logging: page objects and UI tests include concise `console.log` statements to print progress after each key step. Passwords are not logged (shown as `[HIDDEN]`). Look at `pages/LoginPage.ts` and `pages/InventoryPage.ts` for examples.

- NPM scripts: convenient scripts were added to `package.json`:

	- `npm test` — run Playwright tests
	- `npm run test:qa` — run UI tests with `NODE_ENV=qa`
	- `npm run test:uat` — run UI tests with `NODE_ENV=uat`
	- `npm run test:prod` — run UI tests with `NODE_ENV=production`
	- `npm run test:ui` — run UI tests only
	- `npm run test:api` — run API tests only
	- `npm run show-report` — open the HTML report

	Install dev deps (includes `cross-env` for cross-platform env setting) before running scripts:

	```bash
	npm ci
	```

## How the data flow works (quick)

- Fixture loads `data/products.json` (preferred) or `data/products.csv` (fallback) and exposes:
	- `testData.credentials.username` and `.password` for login
	- `testData.products[]` array for product selection and assertions
- Tests import the fixture `test` and accept `testData` in their fixture arguments. This avoids hard-coded credentials or product names in specs.

## Where to look in the repo

- Fixture: [fixtures/uiFixtures.ts](fixtures/uiFixtures.ts)
- Sample data: [data/products.json](data/products.json)
- Example UI spec using the fixture: [tests/ui/inventory.spec.ts](tests/ui/inventory.spec.ts)
- Page objects logging steps: [pages/LoginPage.ts](pages/LoginPage.ts), [pages/InventoryPage.ts](pages/InventoryPage.ts)


