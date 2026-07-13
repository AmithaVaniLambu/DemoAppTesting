import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddToCartPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly addToCartButtons: Locator;
  readonly cartToggle: Locator;
  readonly cartCount: Locator;
  readonly cartPanel: Locator;
  readonly cartItemName: Locator;
  readonly cartItemNames: Locator;
  readonly cartSubtotalValue: Locator;
  readonly cartItemQuantity: Locator;
  readonly removeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // First add to cart button on the page
    this.addToCartButton = page.locator('//button[contains(text(), "Add to cart")]').first();
    
    // All add to cart buttons
    this.addToCartButtons = page.locator('//button[contains(text(), "Add to cart")]');
    
    // Cart toggle button
    this.cartToggle = page.locator('//button[contains(@class, "sc-1h98xa9-0")]').first();
    
    // Cart count display element
    this.cartCount = page.locator('//div[contains(@class, "sc-1h98xa9-3")]');
    
    // Cart panel container
    this.cartPanel = page.locator('//div[contains(@class, "sc-1h98xa9-1")]').first();
    
    // First cart item name within cart panel
    this.cartItemName = this.cartPanel.locator('[class*="sc-11uohgb-2"]').first();
    
    // All cart item names within cart panel
    this.cartItemNames = this.cartPanel.locator('[class*="sc-11uohgb-2"]');
    
    // Cart subtotal value
    this.cartSubtotalValue = this.cartPanel.locator('[class*="sc-1h98xa9-9"]').first();
    
    // Cart item quantity text
    this.cartItemQuantity = this.cartPanel.locator('[class*="sc-11uohgb-3"]').first();
    
    // Remove button within cart panel
    this.removeButton = this.cartPanel.locator('button[class*="sc-11uohgb-5"]').first();
  }

  async navigateToProductsPage() {
    await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/products');
  }

  async addFirstProductToCart() {
    await this.addToCartButton.click();
  }

  async verifyCartCountIsOne() {
    await expect(this.cartCount).toHaveText('1');
  }

  async verifyCartCountText(expectedCount: string) {
    await expect(this.cartCount).toHaveText(expectedCount);
  }

  async openCartPanel() {
    await this.cartToggle.click();
    await this.cartPanel.waitFor({ state: 'visible' });
  }

  async verifyCartPanelVisible() {
    await expect(this.cartPanel).toBeVisible();
  }

  async verifyFirstItemNameContains(expectedText: string) {
    await expect(this.cartItemName).toContainText(expectedText);
  }

  async verifySubtotalPrice(expectedPrice: string | RegExp) {
    await expect(this.cartSubtotalValue).toHaveText(expectedPrice);
  }

  async verifyAddToCartButtonVisible() {
    await expect(this.addToCartButton).toBeVisible();
  }

  async addProductByIndex(index: number) {
    await this.addToCartButtons.nth(index).click();
  }

  async addMultipleProductsByIndices(indices: number[]) {
    for (const index of indices) {
      await this.addProductByIndex(index);
    }
  }

  async verifyCartItemsCount(expectedCount: number) {
    await this.cartItemNames.first().waitFor({ state: 'visible', timeout: 10000 });
    await this.page.waitForTimeout(500);
    await expect(this.cartItemNames).toHaveCount(expectedCount);
  }

  async verifyItemNameAtIndex(index: number, expectedText: string) {
    await expect(this.cartItemNames.nth(index)).toContainText(expectedText);
  }

  async closeCartPanel() {
    await this.cartToggle.click();
  }

  async verifyItemQuantityContains(expectedText: string) {
    await expect(this.cartItemQuantity).toContainText(expectedText);
  }

  async verifyRemoveButtonVisible() {
    await expect(this.removeButton).toBeVisible();
  }

  async clickRemoveButton() {
    await this.removeButton.click();
  }

  async verifyCartIsEmpty() {
    await expect(this.cartItemNames).toHaveCount(0);
  }

  async verifyCartCountIsZero() {
    await expect(this.cartCount).toHaveText('0');
  }
}
