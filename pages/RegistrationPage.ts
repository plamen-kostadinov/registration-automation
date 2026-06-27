import { type Locator, type Page } from '@playwright/test';

export class RegistrationPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly termsCheckbox: Locator;
  readonly termsCheckboxBox: Locator;
  readonly registerButton: Locator;
  readonly activationDialog: Locator;
  readonly activationCodeInputs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByLabel('E-mail address');
    this.passwordInput = page.getByLabel('Password');
    this.termsCheckbox = page.locator('[role="checkbox"]');
    this.termsCheckboxBox = page.locator('[role="checkbox"] .q-checkbox__inner');
    this.registerButton = page.locator('#signupStep1Next');
    this.activationDialog = page
      .getByRole('dialog')
      .filter({ hasText: 'Verification code sent' });
    this.activationCodeInputs = page.locator('#verificationCodeDigits .verify_digit');
  }

  async open(): Promise<void> {
    await this.page.goto('/signup/1');
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async acceptTerms(): Promise<void> {
    await this.termsCheckboxBox.click();
  }

  async submit(): Promise<void> {
    await this.registerButton.click();
  }
}
