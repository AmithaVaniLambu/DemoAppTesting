import { test, expect } from '@playwright/test';
import { ResilienceCartEmptyPage } from '../pages/resiliencetestingwhencartisemptied';

test.describe('Scenario 1.6: Validate resilience when the cart is emptied and reopened', () => {
  test('validate resilience when the cart is emptied and reopened', async ({ page }) => {
    const resiliencePage = new ResilienceCartEmptyPage(page);

    await resiliencePage.open();
    await resiliencePage.addFirstProductToCart();
    await resiliencePage.openCart();

    await resiliencePage.removeOnlyItemFromCart();

    const cartButtonText = await resiliencePage.getCartButtonText();
    const emptyCartStateText = await resiliencePage.getEmptyCartStateText();
    const visibleCartItemName = await resiliencePage.getVisibleCartItemName();

    expect(cartButtonText).not.toBe('');
    expect(emptyCartStateText).toContain('SUBTOTAL');
    expect(emptyCartStateText).toContain('$ 0.00');
    expect(visibleCartItemName).toBe('');
  });
});
