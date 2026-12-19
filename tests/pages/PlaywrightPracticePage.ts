import { Locator, Page } from '@playwright/test';

export class PlaywrightPracticePage {
  private readonly promptButton: Locator;
  private readonly popupButton: Locator;
  private readonly newTabButton: Locator;
  private readonly shadowDomHeading: Locator;
  private readonly shadowTextInput: Locator;
  private readonly shadowCheckbox: Locator;
  private readonly shadowFileInput: Locator;
  private readonly singleFileInput: Locator;
  private readonly multipleFilesInput: Locator;
  private readonly staticWebTableHeading: Locator;

  constructor(private readonly page: Page) {
    this.promptButton = page.locator('button[onclick="myFunctionPrompt()"]');
    this.popupButton = page.locator('button[onclick="return popup()"]');
    this.newTabButton = page.locator('button[onclick="myFunction()"]');
    this.shadowDomHeading = page.getByText('ShadowDOM');
    this.shadowTextInput = page.locator('#shadow_host input[type="text"]');
    this.shadowCheckbox = page.locator('#shadow_host input[type="checkbox"]');
    this.shadowFileInput = page.locator('#shadow_host input[type="file"]');
    this.singleFileInput = page.locator('#singleFileInput');
    this.multipleFilesInput = page.locator('#multipleFilesInput');
    this.staticWebTableHeading = page.locator('//h2[text()="Static Web Table"]');
  }

  async open(): Promise<void> {
    await this.page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  }

  async acceptPrompt(response: string): Promise<void> {
    const dialogHandled = this.page.waitForEvent('dialog').then((dialog) => dialog.accept(response));

    await Promise.all([this.promptButton.click(), dialogHandled]);
  }

  promptResponse(response: string): Locator {
    return this.page.getByText(response);
  }

  async openPopup(): Promise<Page> {
    const popupPromise = this.page.context().waitForEvent('page');
    await this.popupButton.click();
    return popupPromise;
  }

  async openNewTab(): Promise<Page> {
    const newTabPromise = this.page.context().waitForEvent('page');
    await this.newTabButton.click();
    return newTabPromise;
  }

  async scrollToShadowDom(): Promise<void> {
    await this.shadowDomHeading.scrollIntoViewIfNeeded();
  }

  async fillShadowText(value: string): Promise<void> {
    await this.shadowTextInput.fill(value);
  }

  shadowTextValue(): Promise<string> {
    return this.shadowTextInput.inputValue();
  }

  async checkShadowCheckbox(): Promise<void> {
    await this.shadowCheckbox.check();
  }

  shadowCheckboxIsChecked(): Promise<boolean> {
    return this.shadowCheckbox.isChecked();
  }

  async uploadShadowFile(filePath: string): Promise<void> {
    await this.shadowFileInput.setInputFiles(filePath);
  }

  shadowFileCount(): Promise<number> {
    return this.shadowFileInput.evaluate((input: HTMLInputElement) => input.files?.length ?? 0);
  }

  async uploadSingleFile(filePath: string): Promise<void> {
    await this.singleFileInput.setInputFiles(filePath);
  }

  async uploadMultipleFiles(filePaths: string[]): Promise<void> {
    await this.multipleFilesInput.setInputFiles(filePaths);
  }

  multipleFileCount(): Promise<number> {
    return this.multipleFilesInput.evaluate((input: HTMLInputElement) => input.files?.length ?? 0);
  }

  staticWebTable(): Locator {
    return this.staticWebTableHeading;
  }

  async clearMultipleFiles(): Promise<void> {
    await this.multipleFilesInput.setInputFiles([]);
  }
}
