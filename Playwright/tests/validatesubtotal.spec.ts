import { test, expect } from '@playwright/test';
import { ValidateSubtotalPage } from '../pages/validatesubtotal';

test.describe('Scenario 1.2: Add a product to the cart and validate subtotal', () => {
  test('add a product to the cart and validate subtotal', async ({ page }) => {
    const subtotalPage = new ValidateSubtotalPage(page);

    await subtotalPage.open();
    await subtotalPage.addFirstProductToCart();
    await subtotalPage.openCart();

    const cartItemName = await subtotalPage.getCartItemName();
    const cartItemPrice = await subtotalPage.getCartItemPrice();
    const subtotalText = await subtotalPage.getSubtotalText();

    expect(cartItemName).not.toBe('');
    expect(cartItemPrice).toContain('$');
    expect(subtotalText).toContain('SUBTOTAL');
    expect(subtotalText).toContain(cartItemPrice.replace('$', '').trim());
  });
});
