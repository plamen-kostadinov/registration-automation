import { expect, test } from '@playwright/test';
import { RegistrationPage } from '../../pages/RegistrationPage';
import {
  invalidRegistrationEmails,
  registrationUser,
  registrationValidationMessages,
} from '../../test-data/registrationUsers';
import { generateStagingEmail } from '../../utils/emailGenerator';

test.describe('Registration step 1 - negative scenarios', () => {
  let registrationPage: RegistrationPage;

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    await registrationPage.open();
  });

  test('shows required validation when submitting an empty form', async ({ page }) => {
    await test.step('Submit without filling any registration fields', async () => {
      await registrationPage.submit();
    });

    await test.step('Verify required validation is displayed', async () => {
      await expect(page.getByText(registrationValidationMessages.requiredField)).toBeVisible();
      await expect(registrationPage.activationDialog).toBeHidden();
    });
  });

  test('shows invalid email validation', async ({ page }) => {
    await test.step('Submit a malformed email address', async () => {
      await registrationPage.fillEmail(invalidRegistrationEmails.malformed);
      await registrationPage.fillPassword(registrationUser.validPassword);
      await registrationPage.acceptTerms();
      await registrationPage.submit();
    });

    await test.step('Verify invalid email validation is displayed', async () => {
      await expect(page.getByText(registrationValidationMessages.invalidEmail)).toBeVisible();
      await expect(registrationPage.activationDialog).toBeHidden();
    });
  });

  test('shows required validation when email is missing', async ({ page }) => {
    await test.step('Submit valid password and terms without an email', async () => {
      await registrationPage.fillPassword(registrationUser.validPassword);
      await registrationPage.acceptTerms();
      await registrationPage.submit();
    });

    await test.step('Verify email required validation is displayed', async () => {
      await expect(page.getByText(registrationValidationMessages.requiredField)).toBeVisible();
      await expect(registrationPage.activationDialog).toBeHidden();
    });
  });

  test('shows required validation when password is missing', async ({ page }) => {
    await test.step('Submit valid email and terms without a password', async () => {
      await registrationPage.fillEmail(generateStagingEmail());
      await registrationPage.acceptTerms();
      await registrationPage.submit();
    });

    await test.step('Verify password required validation is displayed', async () => {
      await expect(page.getByText(registrationValidationMessages.requiredField)).toBeVisible();
      await expect(registrationPage.activationDialog).toBeHidden();
    });
  });

  test('shows required validation when terms are not accepted', async ({ page }) => {
    await test.step('Submit valid email and password without accepting terms', async () => {
      await registrationPage.fillEmail(generateStagingEmail());
      await registrationPage.fillPassword(registrationUser.validPassword);
      await registrationPage.submit();
    });

    await test.step('Verify terms required validation is displayed', async () => {
      await expect(page.getByText(registrationValidationMessages.requiredField)).toBeVisible();
      await expect(registrationPage.termsCheckbox).toHaveAttribute('aria-checked', 'false');
      await expect(registrationPage.activationDialog).toBeHidden();
    });
  });

  test('shows duplicate email validation for an already registered email', async ({ page }) => {
    const email = generateStagingEmail();

    await test.step('Register a new email once', async () => {
      await registrationPage.fillEmail(email);
      await registrationPage.fillPassword(registrationUser.validPassword);
      await registrationPage.acceptTerms();
      await registrationPage.submit();
      await expect(registrationPage.activationDialog).toBeVisible();
    });

    await test.step('Submit the same email again', async () => {
      await registrationPage.open();
      await registrationPage.fillEmail(email);
      await registrationPage.fillPassword(registrationUser.validPassword);
      await registrationPage.acceptTerms();
      await registrationPage.submit();
    });

    await test.step('Verify duplicate email validation is displayed', async () => {
      await expect(page.getByText(registrationValidationMessages.duplicateEmail).first()).toBeVisible();
      await expect(registrationPage.activationDialog).toBeHidden();
    });
  });
});
