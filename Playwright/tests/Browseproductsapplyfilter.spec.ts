import { test, expect } from '@playwright/test';
import { BrowseProductsApplyFilterPage } from '../pages/Browseproductsapplyfilter';

test.describe('Scenario 1.1: Browse products and apply a size filter', () => {
  test('browse products and apply a size filter', async ({ page }) => {
    const browsePage = new BrowseProductsApplyFilterPage(page);

    await browsePage.open();

    const initialCount = await browsePage.getProductCount();
    expect(initialCount).toBeGreaterThan(0);

    await browsePage.selectSizeFilter('M');

    const filteredCount = await browsePage.getProductCount();
    expect(filteredCount).toBeLessThan(initialCount);

    const visibleProducts = await browsePage.getVisibleProductCardsCount();
    expect(visibleProducts).toBeGreaterThan(0);
  });
});
