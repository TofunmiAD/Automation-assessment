const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart-item');
    this.checkoutButton = page.locator('button:has-text("Checkout")');
    this.deleteButtons = page.locator('button:has-text("Delete")');
  }

  async verifyItemsInCart(expectedItems) {
    for (const item of expectedItems) {
      const [name, qty] = item.split(':');
      const cartItem = this.cartItems.filter({ hasText: name });
      await expect(cartItem).toBeVisible();
      const qtyText = await cartItem.locator('.quantity').textContent();
      expect(qtyText).toBe(qty);
    }
  }

  async deleteItem(itemName) {
    const itemToDelete = this.cartItems.filter({ hasText: itemName });
    await itemToDelete.locator('button:has-text("Delete")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;