import { Page, Locator } from '@playwright/test';

export class ResilienceCartEmptyPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly cartDrawer: Locator;
  readonly removeItemButton: Locator;
  readonly cartItemName: Locator;
  readonly emptyCartState: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
    this.cartButton = page.getByText('Cart').first();
    this.cartDrawer = page.getByText('SUBTOTAL').first();
    this.removeItemButton = page.getByRole('button', { name: 'remove product from cart' }).first();
    this.cartItemName = page.getByText(/Quantity:/).first();
    this.emptyCartState = page.getByText('SUBTOTAL').locator('..').first();
    this.emptyCartMessage = page.getByText('Add some products in the cart').first();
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

  async removeOnlyItemFromCart() {
    await this.removeItemButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.removeItemButton.click();
    await this.page.waitForTimeout(500);
  }

  async getVisibleCartItemName(): Promise<string> {
    return (await this.cartItemName.count()) > 0 ? (await this.cartItemName.textContent())?.trim() ?? '' : '';
  }

  async getCartButtonText(): Promise<string> {
    return (await this.cartButton.textContent())?.trim() ?? '';
  }

  async getEmptyCartStateText(): Promise<string> {
    const stateText = await this.emptyCartState.textContent();
    const messageText = await this.emptyCartMessage.textContent();
    return `${stateText ?? ''}\n${messageText ?? ''}`.trim();
  }
}
