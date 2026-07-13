import { test, expect } from '@playwright/test';

const baseUrl = 'https://react-shopping-cart-67954.firebaseapp.com/products';

test.describe('Shopping Cart UI validation', () => {
  test('Product listing page shows product count and cards', async ({ page }) => {
    await page.goto(baseUrl);

    const productCount = page.locator('main p', { hasText: 'Product(s) found' });
    await expect(productCount).toHaveText('16 Product(s) found');

    const productCards = page.locator('div.sc-124al1g-2');
    await expect(productCards).toHaveCount(16);

    const firstCard = productCards.first();
    await expect(firstCard.locator('button:has-text("Add to cart")')).toBeVisible();
    await expect(firstCard.locator('p', { hasText: '$' })).toBeVisible();
  });

  test('Free shipping badge displays for eligible products', async ({ page }) => {
    await page.goto(baseUrl);

    const shippingBadge = page.locator('div:has-text("Free shipping")');
    await expect(shippingBadge).toHaveCountGreaterThan(0);
    await expect(shippingBadge.first()).toBeVisible();
  });

  test('Cart button updates after adding item and displays count', async ({ page }) => {
    await page.goto(baseUrl);

    await page.locator('button:has-text("Add to cart")').first().click();
    const cartToggle = page.locator('button.sc-1h98xa9-0.gFkyvN').first();
    const cartCount = cartToggle.locator('div.sc-1h98xa9-3.VLMSP');
    await expect(cartCount).toHaveText('1');
  });

  test('Product prices display with dollar symbol and two decimals', async ({ page }) => {
    await page.goto(baseUrl);

    const priceElements = page.locator('div.sc-124al1g-2 p:has-text("$")');
    await expect(priceElements.first()).toHaveText(/\$\d+\.\d{2}/);
  });
});