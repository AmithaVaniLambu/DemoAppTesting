import { test, expect } from '@playwright/test';
import { ToggleFiltersWhileProductsAddedPage } from '../pages/togglefilterswhileproductsadded';

test.describe('Scenario 1.4: Rapidly toggle filters while products are being added', () => {
  test('rapidly toggle filters while adding products', async ({ page }) => {
    const filterPage = new ToggleFiltersWhileProductsAddedPage(page);

    await filterPage.open();
    await filterPage.addProductAndToggleFilters(['M', 'S', 'L']);

    const productCount = await filterPage.getProductCount();
    const cartCount = await filterPage.getCartCount();

    expect(productCount).toBeGreaterThan(0);
    expect(cartCount === '' || /\d+/.test(cartCount)).toBeTruthy();
  });
});
