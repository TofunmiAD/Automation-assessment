const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#userEmail');
    this.passwordInput = page.locator('#userPassword');
    this.loginButton = page.locator('#login');
    this.registerLink = page.locator('body > app-root > app-login > div.banner > section:nth-child(2) > div > div.login-wrapper.my-auto.p-5 > a');
    this.forgotPasswordLink = page.locator('body > app-root > app-login > div.banner > section:nth-child(1) > a');
    this.signOutButton = page.locator('text=Sign Out'); // Assuming this appears after login
  }

  async navigate() {
    await this.page.goto(process.env.BASE_URL + '/#/auth/login');
    await this.emailInput.waitFor({ state: 'visible' });
  }

  async login(email, password) {
    await this.humanType(this.emailInput, email);
    await this.humanType(this.passwordInput, password);
    await this.loginButton.click();
    await this.signOutButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyLoginSuccess() {
    await expect(this.signOutButton).toBeVisible();
  }

  async verifyInvalidLogin(message) {
    await expect(this.page.locator(`text=${message}`)).toBeVisible();
  }

  async verifyEmailRequired() {
    await expect(this.page.locator('text=email is required')).toBeVisible();
  }

  async humanType(locator, text) {
    for (const char of text) {
      await locator.type(char, { delay: Math.random() * 100 + 50 });
    }
  }
}

module.exports = LoginPage;