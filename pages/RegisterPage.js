const { expect } = require('@playwright/test');

class RegisterPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#userEmail');
    this.mobileInput = page.locator('#userMobile');
    this.occupationSelect = page.locator('body > app-root > app-register > div.banner > section:nth-child(2) > div > div.login-wrapper.my-auto.p-5.ng-star-inserted > form > div:nth-child(3) > div:nth-child(1) > select');
    this.genderMale = page.locator('body > app-root > app-register > div.banner > section:nth-child(2) > div > div.login-wrapper.my-auto.p-5.ng-star-inserted > form > div:nth-child(3) > div:nth-child(2) > label:nth-child(2) > input');
    this.genderFemale = page.locator('body > app-root > app-register > div.banner > section:nth-child(2) > div > div.login-wrapper.my-auto.p-5.ng-star-inserted > form > div:nth-child(3) > div:nth-child(2) > label:nth-child(3) > input');
    this.passwordInput = page.locator('#userPassword');
    this.confirmPasswordInput = page.locator('#confirmPassword');
    this.ageCheckbox = page.locator('body > app-root > app-register > div.banner > section:nth-child(2) > div > div.login-wrapper.my-auto.p-5.ng-star-inserted > form > div:nth-child(5) > div.col-md-1');
    this.registerButton = page.locator('#login');
  }

  async navigate() {
    await this.page.goto(process.env.BASE_URL + '/#/auth/register');
    await this.firstNameInput.waitFor({ state: 'visible' });
  }

  async register(userData) {
    await this.humanType(this.firstNameInput, userData.firstName);
    await this.humanType(this.lastNameInput, userData.lastName);
    await this.humanType(this.emailInput, userData.email);
    await this.humanType(this.mobileInput, userData.mobile);
    await this.occupationSelect.selectOption('Engineer'); // Assuming default
    await this.genderMale.check(); // Default to male
    await this.humanType(this.passwordInput, userData.password);
    await this.humanType(this.confirmPasswordInput, userData.password);
    await this.ageCheckbox.check();
    await this.registerButton.click();
    await this.page.waitForTimeout(2000); // Wait for registration to process
  }

  async verifyDuplicateEmail() {
    await expect(this.page.locator('text=User already exists')).toBeVisible();
  }

  async verifyMissingFields() {
    // Check for required field errors
    await expect(this.page.locator('text=First name is required')).toBeVisible(); // Assuming
  }

  async humanType(locator, text) {
    for (const char of text) {
      await locator.type(char, { delay: Math.random() * 100 + 50 });
    }
  }
}

module.exports = RegisterPage;