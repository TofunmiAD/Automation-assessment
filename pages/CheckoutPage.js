const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.creditCardInput = page.locator('input[placeholder="Credit Card Number"]');
    this.expiryInput = page.locator('input[placeholder="Expiry Date"]');
    this.cvvInput = page.locator('input[placeholder="CVV"]');
    this.cardholderInput = page.locator('input[placeholder="Cardholder Name"]');
    this.countrySelect = page.locator('select[name="country"]');
    this.placeOrderButton = page.locator('button:has-text("Place Order")');
    this.successMessage = page.locator('text=Checkout Successful');
    this.downloadButton = page.locator('button:has-text("Download CSV")');
  }

  async fillPaymentDetails(details) {
    await this.humanType(this.creditCardInput, details.cardNumber);
    await this.humanType(this.expiryInput, details.expiry);
    await this.humanType(this.cvvInput, details.cvv);
    await this.humanType(this.cardholderInput, details.name);
    await this.countrySelect.selectOption(details.country);
  }

  async placeOrder() {
    await this.placeOrderButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifySuccess() {
    await expect(this.successMessage).toBeVisible();
  }

  async downloadOrderCSV() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.downloadButton.click()
    ]);
    const path = await download.path();
    return path;
  }

  async humanType(locator, text) {
    for (const char of text) {
      await locator.type(char, { delay: Math.random() * 100 + 50 });
    }
  }
}

module.exports = CheckoutPage;