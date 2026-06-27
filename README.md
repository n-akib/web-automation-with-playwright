# Playwright JavaScript Automation Framework

Production-style Playwright automation framework for [Automation Exercise](https://automationexercise.com/) using JavaScript, Playwright Test, Page Object Model, reusable fixtures, external test data, API coverage, network mocking, file upload handling, iframe handling, retries, tagging, and CI execution.

Now with Cucumber BDD integration!

## Folder structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
├── features/               ← Gherkin feature files
│   ├── auth.feature
│   ├── cart-checkout.feature
│   └── products.feature
├── fixtures/
│   └── base.fixture.js
├── pages/
│   ├── BasePage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── ContactUsPage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── ProductDetailsPage.js
│   ├── ProductsPage.js
│   └── SignupPage.js
├── reports/                ← Generated reports (git-ignored)
├── step-definitions/       ← Step definitions and browser hooks
│   ├── auth.steps.js
│   ├── cart-checkout.steps.js
│   ├── hooks.js
│   └── products.steps.js
├── test-data/
│   ├── contact.json
│   ├── products.json
│   ├── uploads/
│   │   └── sample-upload.txt
│   └── users.json
├── tests/
│   ├── api/
│   │   └── products-api.spec.js
│   ├── auth.spec.js
│   ├── cart-checkout.spec.js
│   ├── form-validation.spec.js
│   ├── iframe.spec.js
│   ├── network-mocking.spec.js
│   └── products.spec.js
├── utils/
│   ├── apiClient.js
│   ├── env.js
│   ├── logger.js
│   └── testHelpers.js
├── .env.example
├── .gitignore
├── cucumber.json           ← Cucumber BDD configuration
├── package.json
├── playwright.config.js
└── README.md
```

## Setup

```bash
npm install
npx playwright install
cp .env.example .env
```

## Run tests

### Playwright Runner Tests
```bash
npm test
npm run test:smoke
npm run test:regression
npm run test:api
npm run report
```

### Cucumber BDD Tests
```bash
npm run test:bdd
```

To run scenarios matching a specific tag (e.g. `@smoke`):
```bash
npx cucumber-js --tags "@smoke"
```

## Test Reports

### Playwright HTML Report
```bash
npm run report
```

### Cucumber HTML Report
The Cucumber BDD runner generates an HTML report at `reports/cucumber-report.html`.

To open the Cucumber HTML report on Mac, run:
```bash
open reports/cucumber-report.html
```

Below is an example of the Cucumber HTML report interface showing passed and failed scenarios:

![Cucumber HTML Report](reports/cucumber-report.png)

## Design highlights

- JavaScript-only Playwright framework with Playwright Test Runner
- Cucumber BDD integration utilizing Gherkin feature files and hooks mapped to the Page Object Model
- POM-based page abstractions and reusable custom fixtures
- Parallel execution enabled globally and within suites where safe
- Multi-browser projects for Chromium, Firefox, and WebKit
- API validation using Playwright `request`
- Network interception and response mocking examples
- Dialog handling, iframe handling, file upload flow, and explicit readiness helpers
- JSON-driven test data and dynamic user generation for registration
- HTML reporting plus screenshots, videos, and traces on failure/retry
- CI-ready GitHub Actions workflow with headless execution

## Notes

- The sample login and checkout flow assumes a valid user exists for `USER_EMAIL` and `USER_PASSWORD`.
- Automation Exercise data can be stateful. Registration tests generate a unique email to avoid collisions.
- Some flows on the site can be intermittently slow, so retries and Playwright auto-waiting are configured intentionally.
