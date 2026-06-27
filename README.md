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

- Activation-code email delivery.
- Correct, incorrect, expired and resent activation-code behavior.
- Registration steps 2-4: personal info, payment details and proof of employment.
- Payment provider behavior.
- Production URL validation.
- Full accessibility audit.
- Full responsive/mobile coverage.
- External legal link content validation.

## Design Decisions

- Page Object Model is used for maintainability and readability.
- Semantic Playwright locators are preferred over XPath.
- Assertions remain in the spec files to keep test intent visible.
- Unique emails are generated for each test run to avoid collisions in staging.
- The framework is intentionally lightweight due to the limited assignment scope.
- AI-assisted development tools were used to accelerate boilerplate generation, implementation iteration, and documentation updates. Final design decisions, test scenarios, and validation were reviewed manually.

## Assumptions and Limitations

- Tests target staging only: `https://code-staging-web.on.dev-craft.tech`.
- Happy-path and duplicate-email tests create throwaway staging users.
- Unique emails are generated with a `qa+...@example.com` pattern.
- Dynamic app-generated input IDs are intentionally avoided.
- The terms checkbox is a custom Quasar component, so the tests click its visible checkbox box rather than the hidden native input.
