import { Page, Locator } from '@playwright/test';

export class SubtotalRepeatedQtyPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly cartDrawer: Locator;
  readonly increaseQuantityButton: Locator;
  readonly decreaseQuantityButton: Locator;
  readonly quantityValue: Locator;
  readonly cartItemPrice: Locator;
  readonly subtotalLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
    this.cartButton = page.getByText('Cart').first();
    this.cartDrawer = page.getByText('SUBTOTAL').first();
    this.increaseQuantityButton = page.getByRole('button', { name: '+' }).first();
    this.decreaseQuantityButton = page.getByRole('button', { name: '-' }).first();
    this.quantityValue = page.getByText(/Quantity:/).first();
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

  async increaseQuantityRepeatedly(times: number) {
    for (let i = 0; i < times; i++) {
      await this.increaseQuantityButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.increaseQuantityButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  async decreaseQuantityRepeatedly(times: number) {
    for (let i = 0; i < times; i++) {
      await this.decreaseQuantityButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.decreaseQuantityButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  async getQuantityText(): Promise<string> {
    await this.quantityValue.waitFor({ state: 'visible', timeout: 10000 });
    return (await this.quantityValue.textContent())?.trim() ?? '';
  }

  async getCartItemPriceText(): Promise<string> {
    return (await this.cartItemPrice.textContent())?.trim() ?? '';
  }

  async getSubtotalText(): Promise<string> {
    return (await this.subtotalLabel.textContent())?.trim() ?? '';
  }
}
