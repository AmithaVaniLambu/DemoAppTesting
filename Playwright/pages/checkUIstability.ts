import { Page, Locator } from '@playwright/test';

export class CheckUIStabilityPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly productCountLabel: Locator;
  readonly sizeFilterOption: (size: string) => Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.getByRole('button', { name: 'Add to cart' });
    this.productCountLabel = page.getByText(/Product\(s\) found/).first();
    this.sizeFilterOption = (size: string) => page.locator(`input[type="checkbox"][value="${size}"]`).first();
  }

  async open() {
    await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('load', { timeout: 15000 }).catch(() => undefined);
    await this.productCards.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async clickRepeatedSizeFilters(sizes: string[]) {
    for (const size of sizes) {
      await this.sizeFilterOption(size).check({ force: true });
      await this.page.waitForTimeout(300);
    }
  }

  async clickDifferentSizeFilter(size: string) {
    await this.sizeFilterOption(size).check({ force: true });
    await this.page.waitForTimeout(300);
  }

  async getProductCount(): Promise<number> {
    const countText = await this.productCountLabel.textContent();
    const match = countText?.match(/(\d+)/);
    return match ? Number(match[1]) : 0;
  }

  async getVisibleProductCardsCount(): Promise<number> {
    return await this.productCards.count();
  }
}
