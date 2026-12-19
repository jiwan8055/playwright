import { Locator, Page } from '@playwright/test';

export class PlaywrightDocsPage {
  private readonly searchButton: Locator;
  private readonly searchInput: Locator;

  constructor(private readonly page: Page) {
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchInput = page.getByPlaceholder('Search docs');
  }

  async open(): Promise<void> {
    await this.page.goto('https://playwright.dev/');
  }

  async search(query: string): Promise<void> {
    await this.searchButton.click();
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }
}
