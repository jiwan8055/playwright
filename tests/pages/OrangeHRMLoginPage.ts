import { Locator, Page } from '@playwright/test';

export class OrangeHRMLoginPage {
  private readonly companyLogo: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  readonly userName: Locator;

  constructor(private readonly page: Page) {
    this.companyLogo = page.getByAltText('company-branding');
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.userName = page.locator('//p[@class="oxd-userdropdown-name"]');
  }

  async open(): Promise<void> {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  getCompanyLogo(): Locator {
    return this.companyLogo;
  }
}
