import { test, expect } from '@playwright/test';
import { CheckUIStabilityPage } from '../pages/checkUIstability';

test.describe('Scenario 1.7: Check for UI stability when selecting unsupported or repeated size combinations', () => {
  test('check UI stability for repeated and unsupported size combination selection', async ({ page }) => {
    const uiStabilityPage = new CheckUIStabilityPage(page);

    await uiStabilityPage.open();
    await uiStabilityPage.clickRepeatedSizeFilters(['M', 'M', 'L']);
    await uiStabilityPage.clickDifferentSizeFilter('S');

    const productCount = await uiStabilityPage.getProductCount();
    const visibleProducts = await uiStabilityPage.getVisibleProductCardsCount();

    expect(productCount).toBeGreaterThan(0);
    expect(visibleProducts).toBeGreaterThan(0);
  });
});
