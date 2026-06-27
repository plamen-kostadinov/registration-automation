# Registration Test Cases

## TC-REG-001

- **Name:** Navigate from login to registration step 1
- **Type:** Positive
- **Description:** Verify that a user can open the login page and navigate to the first registration step using the Join link.
- **Preconditions:** Staging application is available.
- **Test Steps:**
  1. Open `/login`.
  2. Click the `Join` link.
  3. Verify the browser navigates to `/signup/1`.
  4. Verify the registration form is visible.
- **Expected Result:** The registration step 1 page is displayed with email, password, terms checkbox, and Register button visible.
- **Automated Test Reference:** `tests/registration/registration-positive.spec.ts` - `navigates from login to the first registration step`

## TC-REG-002

- **Name:** Submit valid registration details
- **Type:** Positive
- **Description:** Verify that valid registration details trigger the activation-code popup.
- **Preconditions:** Staging application is available and a unique email address is generated.
- **Test Steps:**
  1. Open `/signup/1`.
  2. Enter a unique email address.
  3. Enter a valid password.
  4. Accept terms and conditions.
  5. Click `REGISTER`.
- **Expected Result:** The activation-code popup appears, includes the submitted email, and displays five code input fields.
- **Automated Test Reference:** `tests/registration/registration-positive.spec.ts` - `submits valid registration details and shows the activation popup`

## TC-REG-003

- **Name:** Submit empty registration form
- **Type:** Negative
- **Description:** Verify that submitting the form without any input shows required-field validation.
- **Preconditions:** Staging application is available and the user is on `/signup/1`.
- **Test Steps:**
  1. Leave all registration fields empty.
  2. Click `REGISTER`.
- **Expected Result:** A `Required field` validation message is displayed and the activation-code popup is not shown.
- **Automated Test Reference:** `tests/registration/registration-negative.spec.ts` - `shows required validation when submitting an empty form`

## TC-REG-004

- **Name:** Submit malformed email
- **Type:** Negative
- **Description:** Verify that an invalid email format is rejected.
- **Preconditions:** Staging application is available and the user is on `/signup/1`.
- **Test Steps:**
  1. Enter `not-an-email` in the email field.
  2. Enter a valid password.
  3. Accept terms and conditions.
  4. Click `REGISTER`.
- **Expected Result:** An `Invalid e-mail` validation message is displayed and the activation-code popup is not shown.
- **Automated Test Reference:** `tests/registration/registration-negative.spec.ts` - `shows invalid email validation`

## TC-REG-005

- **Name:** Submit without email
- **Type:** Negative
- **Description:** Verify that email is required when the other required inputs are valid.
- **Preconditions:** Staging application is available and the user is on `/signup/1`.
- **Test Steps:**
  1. Leave the email field empty.
  2. Enter a valid password.
  3. Accept terms and conditions.
  4. Click `REGISTER`.
- **Expected Result:** A `Required field` validation message is displayed and the activation-code popup is not shown.
- **Automated Test Reference:** `tests/registration/registration-negative.spec.ts` - `shows required validation when email is missing`

## TC-REG-006

- **Name:** Submit without password
- **Type:** Negative
- **Description:** Verify that password is required when email and terms are valid.
- **Preconditions:** Staging application is available and the user is on `/signup/1`.
- **Test Steps:**
  1. Enter a unique email address.
  2. Leave the password field empty.
  3. Accept terms and conditions.
  4. Click `REGISTER`.
- **Expected Result:** A `Required field` validation message is displayed and the activation-code popup is not shown.
- **Automated Test Reference:** `tests/registration/registration-negative.spec.ts` - `shows required validation when password is missing`

## TC-REG-007

- **Name:** Submit without accepting terms
- **Type:** Negative
- **Description:** Verify that terms acceptance is required when email and password are valid.
- **Preconditions:** Staging application is available and the user is on `/signup/1`.
- **Test Steps:**
  1. Enter a unique email address.
  2. Enter a valid password.
  3. Leave terms and conditions unchecked.
  4. Click `REGISTER`.
- **Expected Result:** A `Required field` validation message is displayed, the terms checkbox remains unchecked, and the activation-code popup is not shown.
- **Automated Test Reference:** `tests/registration/registration-negative.spec.ts` - `shows required validation when terms are not accepted`

## TC-REG-008

- **Name:** Submit already registered email
- **Type:** Negative
- **Description:** Verify that the application rejects an email that has already been registered.
- **Preconditions:** Staging application is available and an email has already completed registration step 1.
- **Test Steps:**
  1. Register a unique email once with valid password and accepted terms.
  2. Return to `/signup/1`.
  3. Enter the same email address.
  4. Enter a valid password.
  5. Accept terms and conditions.
  6. Click `REGISTER`.
- **Expected Result:** A `User with this email already exist` validation message is displayed and the activation-code popup is not shown.
- **Automated Test Reference:** `tests/registration/registration-negative.spec.ts` - `shows duplicate email validation for an already registered email`
