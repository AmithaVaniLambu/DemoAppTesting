const { test } = require('@playwright/test');

test('debug cart', async ({ page }) => {
  await page.goto('https://react-shopping-cart-67954.firebaseapp.com/');
  await page.waitForLoadState('load', { timeout: 20000 }).catch(() => undefined);
  const buttons = page.locator('button');
  console.log('button count', await buttons.count());
  for (let i = 0; i < Math.min(20, await buttons.count()); i++) {
    const text = await buttons.nth(i).textContent();
    console.log(i, JSON.stringify(text));
  }

  const addButtons = page.locator('button').filter({ hasText: 'Add to cart' });
  console.log('add button count', await addButtons.count());
  await addButtons.first().click();
  await page.getByText('Cart').first().click();
  await page.waitForTimeout(1000);
  console.log('cart text', await page.locator('body').textContent());
});