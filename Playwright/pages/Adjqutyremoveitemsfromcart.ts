import { Page, Locator } from '@playwright/test';

export class AdjustQuantityRemoveItemsPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly cartDrawer: Locator;
  readonly increaseQuantityButton: Locator;
  readonly decreaseQuantityButton: Locator;
  readonly quantityValue: Locator;
  readonly removeItemButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('button').filter({ hasText: 'Add to cart' }).first();
    this.cartButton = page.getByText(/^Cart$/).first();
    this.cartDrawer = page.getByText('SUBTOTAL').locator('..').first();
    this.increaseQuantityButton = page.getByRole('button', { name: '+' }).first();
    this.decreaseQuantityButton = page.getByRole('button', { name: '-' }).first();
    this.quantityValue = page.getByText(/Quantity:/).first();
    this.removeItemButton = page.getByRole('button', { name: /remove/i }).first();
    this.emptyCartMessage = page.getByText('Add some products in the cart').first();
  }

  async open() {
    await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('load', { timeout: 15000 }).catch(() => undefined);
    await this.addToCartButton.waitFor({ state: 'visible', timeout: 15000 });
  }

  async addFirstProductToCart() {
    await this.addToCartButton.click();
    await this.quantityValue.waitFor({ state: 'visible', timeout: 10000 }).catch(() => undefined);
    await this.removeItemButton.waitFor({ state: 'visible', timeout: 10000 }).catch(() => undefined);
  }

  async openCart() {
    await this.quantityValue.waitFor({ state: 'visible', timeout: 10000 }).catch(() => undefined);
    await this.removeItemButton.waitFor({ state: 'visible', timeout: 10000 }).catch(() => undefined);
  }

  async increaseQuantity() {
    await this.increaseQuantityButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.increaseQuantityButton.click();
  }

  async decreaseQuantity() {
    await this.decreaseQuantityButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.decreaseQuantityButton.click();
  }

  async getQuantityText(): Promise<string> {
    await this.quantityValue.waitFor({ state: 'visible', timeout: 10000 });
    return (await this.quantityValue.textContent())?.trim() ?? '';
  }

  async removeItem() {
    await this.removeItemButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.removeItemButton.click();
  }

  async getCartDrawerText(): Promise<string> {
    return (await this.cartDrawer.textContent())?.trim() ?? '';
  }

  async getEmptyCartMessageText(): Promise<string> {
    return (await this.emptyCartMessage.textContent())?.trim() ?? '';
  }
}
