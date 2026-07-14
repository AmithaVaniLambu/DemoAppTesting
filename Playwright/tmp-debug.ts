import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://react-shopping-cart-67954.firebaseapp.com/');
  await page.waitForLoadState('networkidle');
  console.log('loaded');
  console.log(await page.locator('body').innerText());
  await browser.close();
})();
