# Toolshop – Cypress Test Automation

## Overview

An end-to-end test automation project for the Toolshop web application, developed using Cypress and JavaScript.

The project focuses on functional UI testing, positive and negative scenarios, stable selectors, and reusable test setup.

## Technology Stack

- JavaScript
- Cypress
- Node.js
- npm
- Git & GitHub

## Application Under Test

https://practicesoftwaretesting.com/

## Test Coverage

### Product Search

- Search form visibility
- Search for Hammer
- Search for Pliers
- Search for a non-existing product
- Reset product search
- Search for Screwdriver

### Login

- Login form visibility
- Login with invalid credentials
- Login with empty credentials
- Login with invalid email format

### Registration

- Verify registration form visibility
- Verify visibility of all 13 registration form elements using JavaScript arrays and for...of loops
- Register a new user with valid data
- Generate dynamic email and password using JavaScript
- Verify redirection to the login page after registration
**Total: 12 automated test cases**

## Testing Approach

- Positive and negative test scenarios
- Independent test cases
- Stable selectors using `data-test` attributes
- Reusable test setup using `beforeEach()`
- UI interactions and assertions
- Loop-based assertions using JavaScript arrays and for...of
- Dynamic test data generation using template literals and Date.now()
- Date input and dropdown handling
- URL and form value assertions

## Installation

```bash
git clone https://github.com/MaciejMatch/cypress-toolshop-automation.git
cd cypress-toolshop-automation
npm ci
```

## Running Tests

Interactive mode:

```bash
npx cypress open
```

Headless mode:

```bash
npx cypress run
```

## Planned Improvements

- Login functionality testing
- Product filtering and sorting
- Shopping cart scenarios
- Data-driven testing
- API testing
- Network interception
- CI/CD integration

## Project Status

In active development.

## Author

Maciej Miszewski
