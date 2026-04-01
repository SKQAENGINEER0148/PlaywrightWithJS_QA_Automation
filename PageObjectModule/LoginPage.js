export class LoginPage {
  constructor(page) {
    this.page = page;
    
    // Login form locators
    this.username = page.locator("#username");
    this.password = page.locator("input[type=password]");
    this.signInBtn = page.locator("#signInBtn");
    
    // Checkbox & Alert locators
    this.checkmark = page.locator(".checkmark");
    this.okayBtn = page.locator("#okayBtn");
    
    // Dropdown locator
    this.roleDropdown = page.locator("select[class='form-control']");
    
    // Terms checkbox locator
    this.termsCheckbox = page.locator("#terms");
    
    // Product title locator
    this.productTitle = page.locator(".card-body a");
  }
  
  // Reusable method for login
  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signInBtn.click();
  }
}

