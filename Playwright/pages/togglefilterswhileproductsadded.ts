import { Page, Locator } from '@playwright/test';

export class ToggleFiltersWhileProductsAddedPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly cartCount: Locator;
  readonly cartDrawer: Locator;
  readonly sizeFilterOption: (size: string) => Locator;
  readonly productCards: Locator;
  readonly productCountLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
    this.cartButton = page.locator('button').filter({ has: page.locator('div[title="Products in cart quantity"]') }).first();
    this.cartCount = page.locator('div[title="Products in cart quantity"]').first();
    this.cartDrawer = page.locator('text=Cart').first();
    this.productCards = page.getByRole('button', { name: 'Add to cart' });
    this.productCountLabel = page.getByText(/Product\(s\) found/).first();
    this.sizeFilterOption = (size: string) => page.locator(`input[type="checkbox"][value="${size}"]`).first();
  }

  async open() {
    await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('load', { timeout: 15000 }).catch(() => undefined);
    await this.productCards.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async addProductAndToggleFilters(sizeSequence: string[]) {
    for (const size of sizeSequence) {
      await this.sizeFilterOption(size).check({ force: true });
      await this.addToCartButton.first().click();
      await this.page.waitForTimeout(300);
    }
  }

  async getProductCount(): Promise<number> {
    const countText = await this.productCountLabel.textContent();
    const match = countText?.match(/(\d+)/);
    return match ? Number(match[1]) : 0;
  }

  async getCartCount(): Promise<string> {
    if (await this.cartDrawer.count().catch(() => 0)) {
      const drawerText = await this.cartDrawer.textContent();
      const countMatch = drawerText?.match(/(\d+)/);
      if (countMatch) {
        return countMatch[1];
      }
    }
    return '';
  }
}
