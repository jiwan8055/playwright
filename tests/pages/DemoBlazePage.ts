import { Locator, Page } from '@playwright/test';

export class DemoBlazePage {
  private readonly loginLink: Locator;
  private readonly loginButton: Locator;
  private readonly loginSubmitButton: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly firstProductImage: Locator;
  private readonly addToCartButton: Locator;

  constructor(private readonly page: Page) {
    this.loginLink = page.locator('//a[@id="login2"]');
    this.loginButton = page.locator("(//*[text()='Log in'])[1]");
    this.loginSubmitButton = page.locator('//*[@onclick="logIn()"]');
    this.usernameInput = page.locator('//input[@id="loginusername"]');
    this.passwordInput = page.locator('//input[@id="loginpassword"]');
    this.firstProductImage = page.locator('(//*[@class="card-img-top img-fluid"])[1]');
    this.addToCartButton = page.locator('//*[@onclick="addToCart(1)"]');
  }

  async open(): Promise<void> {
    await this.page.goto('https://www.demoblaze.com/');
  }

  async openLoginForm(): Promise<void> {
    await this.loginLink.click();
  }

  async isLoginButtonDisabled(): Promise<boolean> {
    return this.loginButton.isDisabled();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginSubmitButton.click();
  }

  async openFirstProduct(): Promise<void> {
    await this.firstProductImage.click();
  }

  addToCartButtonLocator(): Locator {
    return this.addToCartButton;
  }

  async addFirstProductToCart(): Promise<void> {
    const dialogHandled = this.page.waitForEvent('dialog').then((dialog) => dialog.accept());

    await Promise.all([this.addToCartButton.click(), dialogHandled]);
  }

  productByTitle(title: string): Locator {
    return this.page.getByRole('link', { name: title });
  }

  async close(): Promise<void> {
    await this.page.close();
  }
}
