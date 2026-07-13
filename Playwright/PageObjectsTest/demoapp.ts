
import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test'

export class ShoppingPage {

  readonly page: Page;
  readonly productCards: Locator;
  readonly AddtoCartButton: Locator;
  readonly cartitem: Locator;
  readonly cartcontents: Locator;
  readonly priceincart: Locator;
  readonly subtotalvalue: Locator;
  readonly closecartbutton: Locator;
  readonly cartbutton: Locator;
  readonly productnameCard: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator(".sc-124al1g-6.ljgnQL");
    this.productnameCard = page.locator("//p[@class='sc-124al1g-4 eeXMBo']");
    this.AddtoCartButton = page.locator("//button[contains(@class,'sc-124al1g-0 jCsgpZ')]");
    this.cartitem = page.locator(".sc-11uohgb-2.elbkhN");
    this.cartcontents = page.locator('.sc-11uohgb-0.hDmOrM');
    this.priceincart = page.locator('.sc-11uohgb-4.bnZqjD');
    this.subtotalvalue = page.locator("(//p[contains(text(),'SUBTOTAL')]/following-sibling::div//p)[1]");
    this.closecartbutton = page.locator("//button//span[contains(text(),'X')]");
    this.cartbutton = page.locator("//div[@title='Products in cart quantity']");

  }

  async goto() {
    await this.page.goto('https://react-shopping-cart-67954.firebaseapp.com/');
  }

  async selectProductsByPrice(targetPrice: string) {
    const count = await this.productCards.count();
    const selectedProducts: string[] = [];
    for (let i = 0; i < count; i++) {
      const product = await this.productCards.nth(i).textContent();
      //const rawProductPrice = await this.pro.nth(i).textContent();

      // const cleanedPrice = product?.replace(/[^0-9.]/g, '') || "0";
      // const ProductPrice = parseFloat(cleanedPrice);
      const FinalPrice = product;
      console.log(`FinalPrice ${i + 1} price:`, FinalPrice);
      if (targetPrice === FinalPrice) {
        const prodName = await this.productnameCard.nth(i).textContent()
        if (prodName) {
          selectedProducts.push(prodName.trim());
          
        }
        await this.AddtoCartButton.nth(i).click();

      }
      if (await this.closecartbutton.isVisible()){
        await this.closecartbutton.click();
      }
    }
    console.log(selectedProducts);
    return selectedProducts;

  }


  async VerifyCartitembyNameandTotalCartValue(expectedItems: string[]) {
    if (await this.cartbutton.isVisible()){
      await this.cartbutton.click();
    }
    const count = await this.cartcontents.count();
    const prices: number[] = [];
    for (let i = 0; i < count; i++) {

      const cartitem = this.cartcontents.nth(i);

      await expect(cartitem).toBeVisible();
      await expect(cartitem).toContainText(expectedItems[i]);

      const rawPrice = await this.priceincart.nth(i).textContent();

      const cleanedPrice = rawPrice?.replace(/[^0-9.]/g, '') || "0";
      const price = parseFloat(cleanedPrice);  // ✅ number

      prices.push(price);  // ✅ correct

      console.log(`Item ${i + 1} price:`, price);
    }

    // ✅ total calculation
    const total = prices.reduce((sum, val) => sum + val, 0);

    console.log("All prices:", prices);
    console.log("Total price:", total);
    const subtotalvaluecontent = await this.subtotalvalue.textContent();

    const subtotalNumber = parseFloat(
      subtotalvaluecontent?.replace(/[^0-9.]/g, '') || "0");
    console.log("Subtotal from UI:", subtotalNumber);
    // ✅ Assertion
    await expect(total).toBeCloseTo(subtotalNumber, 2);

  }
}
