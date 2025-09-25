import { Given, When, Then } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { PurchasePage } from '../pages/purchase.page';

Then('I select the cart \\(top-right\\)', async function () {
  const purchasePage = new PurchasePage(getPage());
  await purchasePage.selectCart();
});

Then('I select Checkout', async function () {
  const purchasePage = new PurchasePage(getPage());
  await purchasePage.clickCheckout();
});

Then('I fill in the First Name, Last Name, and Zip\\/Postal Code', async function () {
  const purchasePage = new PurchasePage(getPage());
  await purchasePage.fillCheckoutDetails('John', 'Doe', '12345');
});

Then('I select Continue', async function () {
  const purchasePage = new PurchasePage(getPage());
  await purchasePage.clickContinue();
});

Then('I select Finish', async function () {
  const purchasePage = new PurchasePage(getPage());
  await purchasePage.clickFinish();
});

Then('I should see the text {string}', async function (expectedText) {
  const purchasePage = new PurchasePage(getPage());
  await purchasePage.validateOrderText(expectedText);
});
