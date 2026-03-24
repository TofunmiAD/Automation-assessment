const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('input[placeholder="Search"]'); // Assuming
    this.priceFilterMin = page.locator('input[placeholder="Min Price"]');
    this.priceFilterMax = page.locator('input[placeholder="Max Price"]');
    this.applyFilterButton = page.locator('button:has-text("Apply Filter")');
    this.sortByName = page.locator('select').filter({ hasText: 'Name' }); // Assuming
    this.productCards = page.locator('.product-card'); // Assuming class
    this.addToCartButtons = page.locator('button:has-text("Add to Cart")');
    this.cartIcon = page.locator('.cart-icon'); // Assuming
  }

  async applyPriceFilter(min, max) {
    await this.priceFilterMin.fill(min.toString());
    await this.priceFilterMax.fill(max.toString());
    await this.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyFilteredItems(min, max) {
    const prices = await this.productCards.locator('.price').allTextContents();
    for (const price of prices) {
      const numPrice = parseFloat(price.replace('$', ''));
      expect(numPrice).toBeGreaterThanOrEqual(min);
      expect(numPrice).toBeLessThanOrEqual(max);
    }
  }

  async sortByName() {
    await this.sortByName.selectOption('name');
    await this.page.waitForLoadState('networkidle');
  }

  async addItemsToCart(items) {
    for (const item of items) {
      const [name, qty] = item.split(':');
      const productCard = this.productCards.filter({ hasText: name });
      await productCard.locator('button:has-text("Add to Cart")').click();
      // Assuming qty is handled by clicking multiple times or input
      for (let i = 1; i < parseInt(qty); i++) {
        await productCard.locator('button:has-text("+")').click(); // Assuming
      }
    }
  }

  async addSpecificItems(items) {
    for (const itemStr of items) {
      const [name, qty] = itemStr.split(':');
      const productCard = this.page.locator(`.product-card:has-text("${name}")`);
      await productCard.locator('button:has-text("Add to Cart")').click();
      // Handle quantity
      const qtyInput = productCard.locator('input[type="number"]');
      await qtyInput.fill(qty);
    }
  }

  async clearFilter() {
    await this.page.locator('button:has-text("Clear Filter")').click(); // Assuming
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

module.exports = HomePage;