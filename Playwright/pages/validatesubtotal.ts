import { Page, Locator } from '@playwright/test';

export class ValidateSubtotalPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly cartItemName: Locator;
  readonly cartItemPrice: Locator;
  readonly subtotalLabel: Locator;
  readonly cartDrawer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
    this.cartButton = page.getByText('Cart').first();
    this.cartDrawer = page.getByText('SUBTOTAL').first();
    this.cartItemName = page.getByText(/Quantity:/).first();
    this.cartItemPrice = page.getByText(/\$\s*\d+\.\d{2}/).first();
    this.subtotalLabel = page.getByText('SUBTOTAL').locator('..').first();
  }

  async open() {
    await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('load', { timeout: 15000 }).catch(() => undefined);
    await this.addToCartButton.waitFor({ state: 'visible', timeout: 15000 });
  }

  async addFirstProductToCart() {
    await this.addToCartButton.click();
    await this.cartButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.cartDrawer.waitFor({ state: 'visible', timeout: 10000 });
  }

  async openCart() {
    await this.cartDrawer.waitFor({ state: 'visible', timeout: 10000 });
  }

  async getCartItemName(): Promise<string> {
    return (await this.cartItemName.textContent())?.trim() ?? '';
  }

  async getCartItemPrice(): Promise<string> {
    return (await this.cartItemPrice.textContent())?.trim() ?? '';
  }

  async getSubtotalText(): Promise<string> {
    return (await this.subtotalLabel.textContent())?.trim() ?? '';
  }
}
