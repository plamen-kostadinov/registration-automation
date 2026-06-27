import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly joinLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.joinLink = page.getByRole('link', { name: 'Join', exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto('/login');
  }

  async goToRegistration(): Promise<void> {
    await this.joinLink.click();
  }
}
