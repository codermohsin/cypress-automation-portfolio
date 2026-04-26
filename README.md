# Cypress Automation Portfolio

End-to-end test automation framework demonstrating modern QA engineering practices. This project showcases automated testing for both **web UI flows** and **REST APIs** using Cypress, integrated with GitHub Actions CI/CD.

> **About this project:** Built as a public portfolio piece to demonstrate test automation skills. Tests target [automationexercise.com](https://automationexercise.com) (a public demo e-commerce site) and [reqres.in](https://reqres.in) (a public REST API).

---

## 🎯 What This Project Demonstrates

- **End-to-End UI Automation** — Real user flows on a live e-commerce site
- **REST API Testing** — Full CRUD operations with response validation
- **Page Object–style abstractions** via custom commands
- **Data-Driven Testing** with JSON fixtures
- **CI/CD Integration** with GitHub Actions (multi-browser matrix)
- **Cross-browser Testing** — Chrome and Firefox
- **Best Practices** — Retries, custom commands, fixtures, environment configuration

---

## 🛠️ Tech Stack

| Category | Tools |
|---|---|
| Test Framework | Cypress 13 |
| Language | JavaScript (ES6+) |
| Test Runner | Cypress Test Runner |
| CI/CD | GitHub Actions |
| API Testing | Cypress `cy.request()` |
| Reporting | Cypress built-in + screenshots on failure |

---

## 📂 Project Structure

```
cypress-automation-portfolio/
├── .github/
│   └── workflows/
│       └── cypress.yml          # CI/CD pipeline
├── cypress/
│   ├── e2e/
│   │   ├── 01-user-registration.cy.js
│   │   ├── 02-user-login.cy.js
│   │   ├── 03-product-search.cy.js
│   │   ├── 04-add-to-cart.cy.js
│   │   ├── 05-remove-from-cart.cy.js
│   │   ├── 06-contact-us.cy.js
│   │   ├── 07-newsletter.cy.js
│   │   ├── 08-homepage-navigation.cy.js
│   │   └── api/
│   │       ├── 01-api-get.cy.js
│   │       └── 02-api-post-put-delete.cy.js
│   ├── fixtures/
│   │   ├── users.json
│   │   └── products.json
│   └── support/
│       ├── commands.js          # Custom reusable commands
│       └── e2e.js               # Global hooks & config
├── cypress.config.js            # Cypress configuration
├── package.json
├── .gitignore
└── README.md
```

---

## 🧪 Test Coverage

### Web UI Tests (8 spec files, 30+ test cases)

| Spec File | What It Tests |
|---|---|
| `01-user-registration.cy.js` | Signup form, validation, duplicate email handling |
| `02-user-login.cy.js` | Login flow, invalid credentials, format validation |
| `03-product-search.cy.js` | Search, filters, product details navigation |
| `04-add-to-cart.cy.js` | Adding single/multiple products, cart contents |
| `05-remove-from-cart.cy.js` | Removing items, empty cart state |
| `06-contact-us.cy.js` | Contact form, required fields, email validation |
| `07-newsletter.cy.js` | Newsletter subscription, validation |
| `08-homepage-navigation.cy.js` | Menu navigation, links, scroll behavior |

### API Tests (2 spec files, 12+ test cases)

| Spec File | What It Tests |
|---|---|
| `01-api-get.cy.js` | GET requests, schema validation, pagination, 404 handling |
| `02-api-post-put-delete.cy.js` | POST, PUT, PATCH, DELETE, login/register endpoints |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/cypress-automation-portfolio.git
cd cypress-automation-portfolio

# Install dependencies
npm install
```

### Running Tests

```bash
# Open Cypress Test Runner (interactive mode)
npm run cy:open

# Run all tests in headless mode
npm run cy:run

# Run on a specific browser
npm run cy:run:chrome
npm run cy:run:firefox

# Run only API tests
npm run test:api

# Run all tests in headed mode (see the browser)
npm run cy:run:headed
```

---

## 🔁 CI/CD Pipeline

GitHub Actions runs the entire test suite on every push and pull request. The workflow:

1. ✅ Sets up Node.js 20
2. ✅ Installs dependencies
3. ✅ Runs Cypress tests on **Chrome and Firefox** in parallel
4. ✅ Runs API tests as a separate job
5. ✅ Uploads screenshots and videos as artifacts on failure

See `.github/workflows/cypress.yml` for the full configuration.

---

## 💡 Key Engineering Practices Demonstrated

### 1. Custom Commands (DRY Principle)
Reusable commands like `cy.login()`, `cy.addProductToCart()`, and `cy.startSignup()` keep specs clean and maintainable.

### 2. Fixtures for Test Data
All test data lives in `cypress/fixtures/*.json` — separating data from test logic.

### 3. Environment Configuration
Base URLs and API endpoints are configured via `cypress.config.js` and `Cypress.env()` — easy to swap between environments.

### 4. Retry Strategy
Failed tests retry twice in CI mode to handle flaky network/UI conditions.

### 5. Smart Selectors
Tests use `data-qa` attributes where available, falling back to stable selectors — avoiding brittle CSS/XPath chains.

### 6. Multi-Browser Matrix
CI runs tests on Chrome and Firefox simultaneously to catch browser-specific issues.

---

## 📊 What Makes This Suite Production-Ready

- **Independent tests** — each spec can run alone, no shared state
- **Failure artifacts** — screenshots + videos uploaded automatically on CI failure
- **Configurable timeouts** — tuned for real-world network conditions
- **Exception handling** — third-party errors on demo sites don't fail tests
- **Logging** — custom `cy.task('log')` for richer CI output

---

## 👤 About the Author

**Mohsin Ali** — QA Engineer with 2.5+ years of experience testing AI products, voice SDKs, IoT hardware, mobile apps, and web platforms. Specialized in Cypress automation, API testing, and CI/CD integration.

📧 mohsinalilkl@gmail.com
🔗 [LinkedIn](https://linkedin.com/in/mohsinali6268)

---

## 📜 License

MIT — feel free to use this as a reference for your own portfolio projects.
