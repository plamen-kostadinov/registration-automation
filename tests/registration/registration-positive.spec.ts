import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { RegistrationPage } from '../../pages/RegistrationPage';
import { registrationUser } from '../../test-data/registrationUsers';
import { generateStagingEmail } from '../../utils/emailGenerator';

test.describe('Registration step 1 - positive scenarios', () => {
  let loginPage: LoginPage;
  let registrationPage: RegistrationPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registrationPage = new RegistrationPage(page);
  });

  test('navigates from login to the first registration step', async ({ page }) => {
    await test.step('Open the login page', async () => {
      await loginPage.open();
      await expect(page).toHaveURL(/\/login$/);
    });

    await test.step('Navigate to registration using the Join link', async () => {
      await loginPage.goToRegistration();
      await expect(page).toHaveURL(/\/signup\/1$/);
    });

    await test.step('Verify the registration form is visible', async () => {
      await expect(page.getByText('REGISTRATION')).toBeVisible();
      await expect(registrationPage.emailInput).toBeVisible();
      await expect(registrationPage.passwordInput).toBeVisible();
      await expect(registrationPage.termsCheckbox).toBeVisible();
      await expect(registrationPage.registerButton).toBeVisible();
    });
  });

  test('submits valid registration details and shows the activation popup', async ({ page }) => {
    const email = generateStagingEmail();

    await test.step('Open the first registration step directly', async () => {
      await registrationPage.open();
      await expect(page).toHaveURL(/\/signup\/1$/);
    });

    await test.step('Fill valid registration details', async () => {
      await registrationPage.fillEmail(email);
      await registrationPage.fillPassword(registrationUser.validPassword);
      await registrationPage.acceptTerms();
      await expect(registrationPage.termsCheckbox).toHaveAttribute('aria-checked', 'true');
    });

    await test.step('Submit registration', async () => {
      await registrationPage.submit();
    });

    await test.step('Verify the activation-code popup appears', async () => {
      await expect(registrationPage.activationDialog).toBeVisible();
      await expect(registrationPage.activationDialog).toContainText('Verification code sent');
      await expect(registrationPage.activationDialog).toContainText(email);
      await expect(registrationPage.activationCodeInputs).toHaveCount(5);
    });
  });
});
