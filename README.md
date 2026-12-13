# QAOpsPlaywright

### Playwright Automation Framework | JavaScript & TypeScript

A hands-on Playwright automation project covering UI testing, API testing, Page Object Model (POM), Cucumber BDD, fixtures, and cross-browser automation using JavaScript and TypeScript.

## Project Overview

This repository contains reusable Playwright automation components and test examples, including JavaScript and TypeScript page objects, UI and API tests, Cucumber feature files, custom fixtures, and GitHub Actions workflow configuration.

## Tech Stack

- Playwright
- JavaScript
- TypeScript
- Node.js and npm
- Cucumber BDD
- Allure Reporting
- Git and GitHub

## Automation Coverage

- **UI Automation:** Locators, dropdowns, checkboxes, radio buttons, dialogs, frames, popups and navigation.
- **Page Object Model:** Reusable page classes and POManager.
- **API Testing:** API requests, authentication and API-UI integration.
- **Cucumber BDD:** Feature files, Gherkin syntax, step definitions and hooks.
- **Fixtures:** Built-in and custom fixtures.
- **Cross-Browser Testing:** Chromium, Firefox and WebKit.
- **Network Handling:** Request and response interception.
- **Visual Testing:** Screenshots and visual comparisons.
- **File Handling:** Upload and download.
- **Reporting:** Playwright HTML and Allure reporting.

## Project Structure

```text
QAOpsPlaywright/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── PageObject/
├── PageObject_Ts/
├── features/
│   ├── Ecommerce.feature
│   ├── ErrorValidation.feature
│   ├── step-definations/
│   └── support/
├── tests/
├── utils/
├── utils_Ts/
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

**Clone the repository**

```bash
git clone https://github.com/Priyanka6176/QAOpsPlaywright.git
cd QAOpsPlaywright
```

**Install dependencies**

```bash
npm install
```

**Install Playwright browsers**

```bash
npx playwright install
```

## Test Execution

**Run all tests**

```bash
npx playwright test
```

**Run in headed mode**

```bash
npx playwright test --headed
```

**Run in UI mode**

```bash
npx playwright test --ui
```

**Run a specific test**

```bash
npx playwright test tests/BasicNewTest.spec.js
```

**View HTML report**

```bash
npx playwright show-report
```

## Author

**Priyanka**

GitHub: [Priyanka6176](https://github.com/Priyanka6176)

**Repository:** [QAOpsPlaywright](https://github.com/Priyanka6176/QAOpsPlaywright)
