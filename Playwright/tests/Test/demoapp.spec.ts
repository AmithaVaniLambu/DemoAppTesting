
import { test } from '@playwright/test';
import { ShoppingPage } from '../../PageObjectsTest/demoapp';
import testData from '../../playwright-report/test-data/demoapp.json';
import { takeScreenshot } from '../../Utils/screenshotUtils';
//import testData from '../../test-data/demoapp.json';

test('Select products with price $14.90', async ({ page }) => {
  const shop = new ShoppingPage(page);
  await shop.goto();
  await shop.page.waitForLoadState('networkidle');
  await shop.selectProductsByPrice(testData.demoapp.price);
  
const expectedItemlist = testData.selectedproducts;
await takeScreenshot(page, 'cartPage');
await shop.VerifyCartitembyNameandTotalCartValue(expectedItemlist);

});

