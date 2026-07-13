import { Locator } from '@playwright/test';
import { ShoppingPage } from '../../PageObjectsTest/demoapp';
import { test, expect } from '@playwright/test';

test('check', async ({ page }) => {
  const shop = new ShoppingPage(page);
  await shop.goto();
  const iframeCount = await page.locator('iframe').count(); 
 
console.log(`Total number of iframes: ${iframeCount}`); 
const totalFrames = page.frames().length; 
 
console.log(`Total frames (including main frame): ${totalFrames}`);

}
);

test('Add, Edit and Delete Web Table Entry', async ({ page }) => { 
 
 await page.goto('https://demoqa.com/webtables'); 
 
 // Test Data 
 const user = { 

   firstName: 'John', 
   lastName: 'Doe', 
   email: 'john.doe@test.com', 
   age: '30', 
   salary: '50000', 
   department: 'QA' 
 }; 
 
 const updatedUser = { 
   firstName: 'Johnny', 
   lastName: 'Smith', 
   email: 'johnny.smith@test.com', 
   age: '35', 
   salary: '70000', 
   department: 'Automation' 
 }; 
 
 // ------------------------ 
 // Add Entry 
 // ------------------------ 
 await page.getByRole('button', { name: 'Add' }).click(); 
 
 await page.locator('#firstName').fill(user.firstName); 
 await page.locator('#lastName').fill(user.lastName); 
 await page.locator('#userEmail').fill(user.email); 
 await page.locator('#age').fill(user.age); 
 await page.locator('#salary').fill(user.salary); 
 await page.locator('#department').fill(user.department); 
 
 await page.locator('#submit').click(); 
 
 // Verify entry added 
 await expect(page.getByText(user.firstName)).toBeVisible(); 
 await expect(page.getByText(user.lastName)).toBeVisible(); 
 await expect(page.getByText(user.email)).toBeVisible(); 
 
 // ------------------------ 
 // Edit Entry 
 // ------------------------ 
 await page.locator('span[title="Edit"]').last().click(); 
 
 await page.locator('#firstName').fill(updatedUser.firstName); 
 await page.locator('#lastName').fill(updatedUser.lastName); 
 await page.locator('#userEmail').fill(updatedUser.email); 
 await page.locator('#age').fill(updatedUser.age); 
 await page.locator('#salary').fill(updatedUser.salary); 
 await page.locator('#department').fill(updatedUser.department); 
 
 await page.locator('#submit').click(); 
 
 // Verify edited entry 
 await expect(page.getByText(updatedUser.firstName)).toBeVisible(); 
 await expect(page.getByText(updatedUser.lastName)).toBeVisible(); 
 await expect(page.getByText(updatedUser.email)).toBeVisible(); 
 
 // ------------------------ 
 // Delete Entry 
 // ------------------------ 
 await page.locator('span[title="Delete"]').last().click(); 
 
 // Verify deleted 
 await expect(page.getByText(updatedUser.email)).not.toBeVisible(); 
}); 

// function expect(arg0: Locator) {
//     throw new Error('Function not implemented.');
// }
