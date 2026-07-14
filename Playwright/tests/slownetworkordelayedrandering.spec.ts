import { test, expect } from '@playwright/test';
import { SlowNetworkRenderingPage } from '../pages/slownetworkordelayedrandering';

test.describe('Scenario 1.8: Assess behavior under slow network or delayed rendering', () => {
  test('assess behavior under slow network or delayed rendering', async ({ page }) => {
    const slowNetworkPage = new SlowNetworkRenderingPage(page);

    await slowNetworkPage.applySlowNetworkStyle();
    await slowNetworkPage.open();
    await slowNetworkPage.selectSizeFilter('M');

    const productCount = await slowNetworkPage.getProductCount();
    const visibleProducts = await slowNetworkPage.getVisibleProductCardsCount();

    expect(productCount).toBeGreaterThan(0);
    expect(visibleProducts).toBeGreaterThan(0);
  });
});
