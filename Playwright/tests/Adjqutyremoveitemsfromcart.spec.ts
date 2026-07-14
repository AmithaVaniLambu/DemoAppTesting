import { test, expect } from '@playwright/test';
import { AdjustQuantityRemoveItemsPage } from '../pages/Adjqutyremoveitemsfromcart';

test.describe('Scenario 1.3: Adjust quantity and remove items from the cart', () => {
  test('adjust quantity and remove an item from the cart', async ({ page }) => {
    const cartPage = new AdjustQuantityRemoveItemsPage(page);

    await cartPage.open();
    await cartPage.addFirstProductToCart();
    await cartPage.openCart();

    await cartPage.increaseQuantity();
    await expect.poll(async () => cartPage.getQuantityText()).toContain('2');

    await cartPage.decreaseQuantity();
    await expect.poll(async () => cartPage.getQuantityText()).toContain('1');

    await cartPage.removeItem();
    await expect.poll(async () => cartPage.getCartDrawerText()).toContain('$ 0.00');
    await expect(page.getByText('Add some products in the cart')).toBeVisible();
  });
});
