import { test, expect } from '@playwright/test';

const baseUrl = 'https://react-shopping-cart-67954.firebaseapp.com/products';

test.describe('Shopping Cart negative scenarios', () => {
  test('Cart count remains 0 when no items are added', async ({ page }) => {
    await page.goto(baseUrl);
    const cartToggle = page.locator('button.sc-1h98xa9-0.gFkyvN').first();
    const cartCount = cartToggle.locator('div.sc-1h98xa9-3.VLMSP');
    await expect(cartCount).toHaveText('0');
  });

  test('Cart panel shows empty state after removing single item', async ({ page }) => {
    await page.goto(baseUrl);

    await page.locator('button:has-text("Add to cart")').first().click();
    const cartToggle = page.locator('button.sc-1h98xa9-0.gFkyvN').first();
    await cartToggle.click();

    const removeButton = page.locator('button.sc-11uohgb-5.gBQuHE').first();
    await expect(removeButton).toBeVisible();
    await removeButton.click();

    const cartCount = page.locator('button.sc-1h98xa9-0.gFkyvN').locator('div.sc-1h98xa9-3.VLMSP');
    await expect(cartCount).toHaveText('0');
  });

  test('Adding the same product twice increases cart quantity instead of duplicate rows', async ({ page }) => {
    await page.goto(baseUrl);

    const addButton = page.locator('button:has-text("Add to cart")').first();
    await addButton.click();
    await addButton.click();

    const cartToggle = page.locator('button.sc-1h98xa9-0.gFkyvN').first();
    const cartCount = cartToggle.locator('div.sc-1h98xa9-3.VLMSP');
    await expect(cartCount).toHaveText('2');

    await cartToggle.click();
    const quantityText = page.locator('div.sc-1h98xa9-1.kQlqIC p.sc-11uohgb-3.gKtloF').first();
    await expect(quantityText).toContainText('Quantity: 2');
  });
});