import { test, expect } from '@playwright/test';
import { SubtotalRepeatedQtyPage } from '../pages/subtotalremainscorrectafterrepeatedqtychngs';

test.describe('Scenario 1.5: Verify subtotal remains correct after repeated quantity changes', () => {
  test('verify subtotal remains correct after repeated quantity changes', async ({ page }) => {
    const subtotalPage = new SubtotalRepeatedQtyPage(page);

    await subtotalPage.open();
    await subtotalPage.addFirstProductToCart();
    await subtotalPage.openCart();

    await subtotalPage.increaseQuantityRepeatedly(2);
    const quantityAfterIncrease = await subtotalPage.getQuantityText();
    expect(quantityAfterIncrease).toContain('3');

    await subtotalPage.decreaseQuantityRepeatedly(2);
    const quantityAfterDecrease = await subtotalPage.getQuantityText();
    expect(quantityAfterDecrease).toContain('1');

    const cartItemPrice = await subtotalPage.getCartItemPriceText();
    const subtotalText = await subtotalPage.getSubtotalText();

    expect(cartItemPrice).toContain('$');
    expect(subtotalText).toContain('SUBTOTAL');
    expect(subtotalText).toContain(cartItemPrice.replace('$', '').trim());
  });
});
