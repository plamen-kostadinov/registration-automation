# Page Object Model Guidelines

This project uses a lightweight Page Object Model to keep registration tests readable while avoiding unnecessary framework abstraction.

## Page Object Responsibilities

- Keep page objects focused on reusable locators and user actions.
- Avoid business assertions in page objects unless repeated use clearly justifies it.
- Expose meaningful actions such as `open`, `fillEmail`, `fillPassword`, `acceptTerms`, and `submit`.
- Keep page object methods small and directly tied to page behavior.

## Assertions

- Keep assertions mostly in spec files so test intent remains visible.
- Add shared assertion helpers only when meaningful duplication appears.
- Prefer readable `test.step` blocks in specs for reporting and debugging.

## Locator Strategy

- Prefer semantic Playwright locators:
  - `getByRole`
  - `getByLabel`
  - `getByText`
- Use stable IDs when they are specific to the element and not dynamically generated.
- Avoid XPath, generated IDs, and long CSS class chains.

## Locator Discovery

- Explore pages using Playwright MCP or browser inspection when available.
- Inspect the rendered DOM and accessibility tree before selecting locators.
- Prefer labels, roles, and visible text over CSS classes and generated attributes.
- Do not guess selectors when the page can be inspected directly.

## Abstraction Guidelines

- Do not add a `BasePage` unless multiple page objects develop a repeated need.
- Do not add custom fixtures, helpers, or utilities unless they remove real duplication.
- Keep the framework small enough for the current assignment scope.
- Prefer clear test code over clever abstractions.

## Naming Conventions

- Use `PascalCase` for page object classes, for example `LoginPage` and `RegistrationPage`.
- Use `camelCase` for methods, properties, variables, and utility functions.
- Use `kebab-case` for spec files, for example `registration-positive.spec.ts`.
- Use descriptive test names written in human-readable sentence style.
