const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://react-shopping-cart-67954.firebaseapp.com/', { waitUntil: 'networkidle' });
  console.log('title', await page.title());
  console.log('body contains cart', await page.locator('body').textContent());
  const buttons = page.locator('button');
  console.log('button count', await buttons.count());
  for (let i = 0; i < Math.min(20, await buttons.count()); i++) {
    const text = await buttons.nth(i).innerText();
    console.log(i, JSON.stringify(text));
  }
  await browser.close();
})();