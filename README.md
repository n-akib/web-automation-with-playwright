# Playwright JavaScript Automation Framework

Production-style Playwright automation framework for [Automation Exercise](https://automationexercise.com/) using JavaScript, Playwright Test, Page Object Model, reusable fixtures, external test data, API coverage, network mocking, file upload handling, iframe handling, retries, tagging, and CI execution.

## Folder structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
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

```bash
npm test
npm run test:smoke
npm run test:regression
npm run test:api
npm run report
```

## Design highlights

- JavaScript-only Playwright framework with Playwright Test Runner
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
