import { test, expect } from '@playwright/test';
import { AddToCartPage } from '../../PageObjectsTest/AddToCartPage';

const baseUrl = 'https://react-shopping-cart-67954.firebaseapp.com/products';

test.describe('React Shopping Cart', () => {
  test('Add a single product to cart and verify subtotal', async ({ page }) => {
    const addToCartPage = new AddToCartPage(page);
    
    await addToCartPage.navigateToProductsPage();
    await addToCartPage.verifyAddToCartButtonVisible();
    await addToCartPage.addFirstProductToCart();
    await addToCartPage.verifyCartCountIsOne();
    await addToCartPage.verifyCartPanelVisible();
    await addToCartPage.verifyFirstItemNameContains('Cropped Stay Groovy off white');
    await addToCartPage.verifySubtotalPrice(/\$\s*10\.90/);
  });

  test('Add multiple products and verify cart contents and total', async ({ page }) => {
    const addToCartPage = new AddToCartPage(page);
    
    await addToCartPage.navigateToProductsPage();
    await addToCartPage.addMultipleProductsByIndices([0, 1]);
    await addToCartPage.verifyCartCountText('2');
    await addToCartPage.openCartPanel();
    await addToCartPage.verifyCartPanelVisible();
    await addToCartPage.verifyCartItemsCount(2);
    await addToCartPage.verifyItemNameAtIndex(0, 'Cropped Stay Groovy off white');
    await addToCartPage.verifyItemNameAtIndex(1, 'Basic Cactus White T-shirt');
    await addToCartPage.verifySubtotalPrice(/\$\s*24\.15/);
  });

  test('Update item quantity in cart and verify subtotal updates', async ({ page }) => {
    const addToCartPage = new AddToCartPage(page);
    
    await addToCartPage.navigateToProductsPage();
    await addToCartPage.addFirstProductToCart();
    await addToCartPage.addFirstProductToCart();
    await addToCartPage.verifyCartCountText('2');
    await addToCartPage.openCartPanel();
    await addToCartPage.closeCartPanel();
    await addToCartPage.verifyCartPanelVisible();
    await addToCartPage.verifyItemQuantityContains('Quantity: 2');
    await addToCartPage.verifySubtotalPrice(/\$\s*21\.80/);
  });

  test('Remove a product from cart and verify cart is empty', async ({ page }) => {
    const addToCartPage = new AddToCartPage(page);
    
    await addToCartPage.navigateToProductsPage();
    await addToCartPage.addFirstProductToCart();
    await addToCartPage.verifyCartCountIsOne();
    await addToCartPage.openCartPanel();
    await addToCartPage.closeCartPanel();
    await addToCartPage.verifyCartPanelVisible();
    await addToCartPage.verifyRemoveButtonVisible();
    await addToCartPage.clickRemoveButton();
    await addToCartPage.verifyCartIsEmpty();
    await addToCartPage.openCartPanel();
    await addToCartPage.verifyCartCountIsZero();
  });

  test('Filter products by size XS and reset the filter', async ({ page }) => {
    await page.goto(baseUrl);

    const productCount = page.locator('main p', { hasText: 'Product(s) found' });
    await expect(productCount).toHaveText('16 Product(s) found');

    const xsFilter = page.locator('label:has-text("XS")');
    await expect(xsFilter).toBeVisible();
    await xsFilter.click();

    await expect(productCount).not.toHaveText('16 Product(s) found');
    await expect(productCount).toHaveText(/Product\(s\) found/);

    await xsFilter.click();
    await expect(productCount).toHaveText('16 Product(s) found');
  });

  test('Verify sort controls are not present on products page', async ({ page }) => {
    await page.goto(baseUrl);
    const sortControl = page.locator('text=Sort');
    await expect(sortControl).toHaveCount(0);
  });

  test('Adding the same product twice increments cart quantity correctly', async ({ page }) => {
    await page.goto(baseUrl);

    const firstAddButton = page.locator('button:has-text("Add to cart")').first();
    await firstAddButton.click();
    await firstAddButton.click();

    const cartToggle = page.locator('button.sc-1h98xa9-0.gFkyvN').first();
    const cartCount = cartToggle.locator('div.sc-1h98xa9-3.VLMSP');
    await expect(cartCount).toHaveText('2');
    await cartToggle.click();

    const quantityText = page.locator('div.sc-1h98xa9-1.kQlqIC p.sc-11uohgb-3.gKtloF').first();
    await expect(quantityText).toContainText('Quantity: 2');

    const subtotalValue = page.locator('div.sc-1h98xa9-1.kQlqIC p.sc-1h98xa9-9.jzywDV').first();
    await expect(subtotalValue).toHaveText(/\$\s*21\.80/);
  });
});