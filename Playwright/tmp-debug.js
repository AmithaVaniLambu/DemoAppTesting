const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://react-shopping-cart-67954.firebaseapp.com/', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
  console.log('title', await page.title());
  const buttons = page.locator('button');
  const count = await buttons.count();
  console.log('button count', count);
  for (let i = 0; i < Math.min(50, count); i++) {
    const text = await buttons.nth(i).textContent();
    if (text) console.log(i, JSON.stringify(text));
  }

  const addButton = page.locator('button').filter({ hasText: 'Add to cart' }).first();
  console.log('add visible', await addButton.isVisible());
  await addButton.click();
  await page.waitForTimeout(1000);
  const cartButton = page.locator('button').filter({ hasText: /^Cart$/ }).first();
  console.log('cart visible', await cartButton.isVisible());
  if (await cartButton.isVisible()) {
    await cartButton.click();
  }
  await page.waitForTimeout(1000);
  console.log('body snippet', (await page.locator('body').textContent())?.slice(0, 4000));
  await browser.close();
})();
