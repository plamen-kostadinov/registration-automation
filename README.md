# Registration Automation

Playwright + TypeScript test automation for the CODE Hospitality staging registration flow.

The scope follows `docs/assignment.pdf`: open the login page, navigate to registration, complete the first registration step with email, password and accepted terms, then stop when the activation-code popup appears.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- npm

## Repository Structure

```text
pages/
  LoginPage.ts
  RegistrationPage.ts

tests/
  registration/
    registration-positive.spec.ts
    registration-negative.spec.ts

test-data/
  registrationUsers.ts

utils/
  emailGenerator.ts

docs/
  assignment.pdf
  pom-guidelines.md
  test-cases.md

README.md
playwright.config.ts
```

## Prerequisites

- Node.js
- npm
- Playwright browser binaries

## Installation

```bash
npm install
npx playwright install
```

## Running the Tests

```bash
npm test
```

Run with a visible browser:

```bash
npm run test:headed
```

## Documentation

- [Test Cases](docs/test-cases.md)
- [Page Object Model Guidelines](docs/pom-guidelines.md)

## Future Improvements

- Integrate Allure Report to provide richer execution reporting, screenshots, and trend analysis.

## Automated Scenarios

### Positive Scenarios

- Navigate from `/login` to `/signup/1` using the `Join` link.
- Verify the first registration step form is visible.
- Submit valid registration details and verify the activation-code popup.

### Negative Scenarios

- Verify required-field validation for an empty form.
- Verify invalid email validation.
- Verify required email validation.
- Verify required password validation.
- Verify required terms validation.
- Verify duplicate email validation.

## TODO / Non-Automated Scenarios

- Verify Terms and Conditions link opens the expected page.
- Verify Membership Rules link opens the expected page.
- Verify Privacy Policy link opens the expected page.
- Verify password visibility toggle shows and hides the password value.
- Verify registration form cannot be submitted with whitespace-only email.
- Verify registration form cannot be submitted with whitespace-only password.

## Design Decisions

- Page Object Model is used for maintainability and readability.
- Semantic Playwright locators are preferred over XPath.
- Assertions remain in the spec files to keep test intent visible.
- Unique emails are generated for each test run to avoid collisions in staging.
- The framework is intentionally lightweight due to the limited assignment scope.
- AI-assisted development tools were used to accelerate boilerplate generation, implementation iteration, and documentation updates. Final design decisions, test scenarios, and validation were reviewed manually.

## Assumptions and Limitations

- Tests target the staging environment only: `https://code-staging-web.on.dev-craft.tech`.
- Happy-path and duplicate-email tests create temporary staging users.
- Unique emails are generated with a `qa+...@example.com` pattern.
- Dynamically generated element IDs are avoided in favor of stable locators.
- The terms checkbox is implemented as a custom Quasar component, so tests interact with the visible checkbox element rather than the hidden native input.
