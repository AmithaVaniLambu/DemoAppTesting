import { Page, Locator } from '@playwright/test';

export class SlowNetworkRenderingPage {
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
    await this.page.waitForLoadState('load', { timeout: 20000 }).catch(() => undefined);
    await this.productCards.first().waitFor({ state: 'visible', timeout: 20000 });
  }

  async applySlowNetworkStyle() {
    await this.page.route('**/*', async route => {
      await new Promise(resolve => setTimeout(resolve, 200));
      await route.continue();
    });
  }

  async selectSizeFilter(size: string) {
    await this.sizeFilterOption(size).check({ force: true });
    await this.page.waitForTimeout(500);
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
