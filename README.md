# Automation Assessment - Playwright with POM

This project demonstrates automated testing skills using Playwright, focusing on registration, login, filtering, cart management, and checkout with Page Object Model (POM) and environment-based configuration.

## Features

- **Page Object Model (POM)**: Encapsulated page interactions in separate classes.
- **Environment Configuration**: All test data and configurations stored in `.env` file.
- **Dynamic Data Generation**: Uses Faker library for generating registration data.
- **Reusable Code**: Dynamic item addition and deletion logic configurable via environment.
- **Human-like Behavior**: Random delays in typing to simulate human interaction.
- **Comprehensive Test Coverage**: Includes negative and positive test cases.

## Test Scenarios

### Negative Test Cases
- Duplicate Email Registration
- Invalid Login Credentials
- Missing Required Fields
- Email Required on Login

### Positive Test Cases
- Successful Registration & Login

### Core Tasks
1. User Authentication
2. Item Filtering ($1000-$20000)
3. Cart Management (Two Scenarios)
4. Cart Verification
5. Dynamic Item Deletion
6. Checkout & Payment
7. Order Confirmation & CSV Export

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env` file (already provided).

3. Run tests:
   ```bash
   npm test
   ```

4. Run tests in headed mode:
   ```bash
   npm run test:headed
   ```

5. Run tests with UI:
   ```bash
   npm run test:ui
   ```

## Project Structure

- `pages/`: Page Object Model classes
  - `LoginPage.js`
  - `RegisterPage.js`
  - `HomePage.js`
  - `CartPage.js`
  - `CheckoutPage.js`
- `utils/`: Utility functions
  - `testDataGenerator.js`
- `tests/`: Test files
  - `example.spec.js`
- `.env`: Environment configuration
- `playwright.config.js`: Playwright configuration
- `package.json`: Dependencies and scripts

## Dependencies

- `@playwright/test`: Testing framework
- `@faker-js/faker`: Fake data generation
- `dotenv`: Environment variable loading

## Notes

- Selectors are based on provided information; may need adjustment if site changes.
- Tests are designed to run sequentially; parallel execution may require adjustments.
- Human-like delays are added to typing for realism.