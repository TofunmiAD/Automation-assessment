const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const RegisterPage = require('../pages/RegisterPage');
const HomePage = require('../pages/HomePage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const { generateUserData } = require('../utils/testDataGenerator');
const fs = require('fs');
const path = require('path');

test.describe('Automation Assessment - Playwright POM', () => {
  let loginPage, registerPage, homePage, cartPage, checkoutPage;
  let userData;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    userData = generateUserData();
  });

  test('Negative: Duplicate Email Registration', async ({ page }) => {
    await registerPage.navigate();
    const duplicateUser = { ...userData, email: process.env.VALID_EMAIL };
    await registerPage.register(duplicateUser);
    await registerPage.verifyDuplicateEmail();
  });

  test('Negative: Invalid Login Credentials', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, 'wrongpassword');
    await loginPage.verifyInvalidLogin('incorrect email or password');
  });

  test('Negative: Missing Required Fields', async ({ page }) => {
    await registerPage.navigate();
    await registerPage.registerButton.click();
    await registerPage.verifyMissingFields();
  });

  test('Negative: Email Required on Login', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.passwordInput.fill(process.env.VALID_PASSWORD);
    await loginPage.loginButton.click();
    await loginPage.verifyEmailRequired();
  });

  test('Positive: Successful Registration & Login', async ({ page }) => {
    // Register
    await registerPage.navigate();
    await registerPage.register(userData);
    // Assuming registration redirects to login or success
    await loginPage.navigate();
    await loginPage.login(userData.email, userData.password);
    await loginPage.verifyLoginSuccess();
  });

  test('Core: User Authentication', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await loginPage.verifyLoginSuccess();
  });

  test('Core: Item Filtering', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await homePage.applyPriceFilter(process.env.MIN_PRICE, process.env.MAX_PRICE);
    await homePage.verifyFilteredItems(process.env.MIN_PRICE, process.env.MAX_PRICE);
  });

  test('Core: Cart Management - Scenario A', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await homePage.applyPriceFilter(process.env.MIN_PRICE, process.env.MAX_PRICE);
    await homePage.sortByName();
    // Assuming add first 2 items
    const items = ['Item1:1', 'Item2:1']; // Need to get actual items
    await homePage.addItemsToCart(items);
    await homePage.goToCart();
    await cartPage.verifyItemsInCart(items);
  });

  test('Core: Cart Management - Scenario B', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await homePage.clearFilter();
    const items = process.env.ITEMS_TO_ADD.split(',');
    await homePage.addSpecificItems(items);
    await homePage.goToCart();
    await cartPage.verifyItemsInCart(items);
  });

  test('Core: Cart Verification', async ({ page }) => {
    // Assuming after adding items
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await homePage.clearFilter();
    const items = process.env.ITEMS_TO_ADD.split(',');
    await homePage.addSpecificItems(items);
    await homePage.goToCart();
    await cartPage.verifyItemsInCart(items);
  });

  test('Core: Dynamic Item Deletion', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await homePage.clearFilter();
    const items = process.env.ITEMS_TO_ADD.split(',');
    await homePage.addSpecificItems(items);
    await homePage.goToCart();
    await cartPage.deleteItem(process.env.ITEM_TO_DELETE);
    // Verify deleted
    const remainingItems = items.filter(item => !item.startsWith(process.env.ITEM_TO_DELETE));
    await cartPage.verifyItemsInCart(remainingItems);
  });

  test('Core: Checkout & Payment', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
    await homePage.clearFilter();
    const items = process.env.ITEMS_TO_ADD.split(',');
    await homePage.addSpecificItems(items);
    await homePage.goToCart();
    await cartPage.proceedToCheckout();
    const paymentDetails = {
      cardNumber: process.env.CREDIT_CARD_NUMBER,
      expiry: process.env.EXPIRY_DATE,
      cvv: process.env.CVV,
      name: process.env.CARDHOLDER_NAME,
      country: process.env.COUNTRY
    };
    await checkoutPage.fillPaymentDetails(paymentDetails);
    await checkoutPage.placeOrder();
    await checkoutPage.verifySuccess();
  });

  test('Core: Order Confirmation & CSV Export', async ({ page }) => {
    // Assuming after checkout
    const csvPath = await checkoutPage.downloadOrderCSV();
    const csvContent = fs.readFileSync(csvPath, 'utf8');
    // Validate CSV contains item names, prices, date, quantities
    expect(csvContent).toContain('Zara Coat');
    expect(csvContent).toContain('iPhone 13 Pro');
    // Add more validations
  });
});
