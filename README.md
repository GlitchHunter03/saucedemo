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

Top-level layout:

- `config/`: Environment files and `env.ts` loader
- `data/`: Test data fixtures and payloads used by tests
- `fixtures/`: Playwright fixtures or test fixture helpers
- `pages/`: Page object models for UI tests
- `tests/`: All test specs, subdivided into `api/` and `ui/`
- `utils/`: Helper utilities and shared functions
- `playwright.config.ts`: Playwright configuration file
- `playwright-report/`: Generated HTML report (open `index.html`)
- `test-results/`: Raw test result artifacts and traces

Example test file: [tests/api/users-api.spec.ts](tests/api/users-api.spec.ts)

## Reporting Details

- Playwright generates an HTML report into `playwright-report/` by default. Open [playwright-report/index.html](playwright-report/index.html) in a browser to view results.
- Test artifacts (traces, screenshots, videos) and raw results are stored in `test-results/` per-run subfolders.
- To produce a CI-friendly JUnit report, configure the reporter in [playwright.config.ts](playwright.config.ts).

## Assumptions & Limitations

- Tests expect the target test environment to be reachable via URLs in the `config/*.env` files.
- Secrets (production credentials) must not be committed — use secure vaults or CI environment variables for sensitive values.
- The `env.ts` loader is a lightweight parser; for advanced use prefer `dotenv` if desired.
- This README assumes Playwright is used as the test runner; if you use a different runner, adjust commands accordingly.

## Next Steps / Tips

- Add CI pipeline steps to install dependencies, set `NODE_ENV`, run tests, and collect `playwright-report` as an artifact.
- Consider adding a `scripts` entry in `package.json` for common runs (e.g., `npm run test:qa`).

