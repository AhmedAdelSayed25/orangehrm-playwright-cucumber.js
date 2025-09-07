const {selectDropdown}= require('../helpers/dropdown')
class AdminPage {
  constructor(page) {
    this.page = page;
  }

  async gotoAdminTab() {
    //await this.page.click('a[href*="viewAdminModule"]');
    await this.page.locator('a[href*="viewAdminModule"]').click();

    await this.page.waitForSelector('h6:has-text("User Management")');
  }

async getUserCount() {
  const locator = this.page.locator("span.oxd-text.oxd-text--span", { hasText: "Records Found" });
  await locator.waitFor({ state: "visible", timeout: 5000 });

  const text = await locator.innerText();
  console.error("Record count text:", text);

  const match = text.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}







  async addUser(username) {
    await this.page.click('xpath=//*[@id="app"]//button[.=" Add "]');
    await selectDropdown(this.page, "User Role", "Admin");

    await this.page.fill('//input[@placeholder="Type for hints..."]', 'Ranga  Akunuri');
    await this.page.waitForSelector('//div[@role="option"]', { timeout: 5000 });

    await this.page.getByText('Ranga Akunuri').click();


    await selectDropdown(this.page, "Status", "Enabled");


    await this.page.locator('//label[text()="Username"]/../..//input').fill(username);


    await this.page.locator('//label[text()="Password"]/../..//input').fill('Test@1234');


    await this.page.locator('//label[text()="Confirm Password"]/../..//input').fill('Test@1234');


    await this.page.getByRole('button', { name: 'Save' }).click();

        
   
    await this.page.waitForTimeout(2000);



  }

  async searchUser(username) {
    await this.page.locator('//label[text()="Username"]/../..//input').fill(username);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
  }

  async deleteUser(username) {
    const row = this.page.locator(`//div[contains(@class,"oxd-table-row")]//div[text()="${username}"]/ancestor::div[contains(@class,"oxd-table-row")]`);

    await row.locator('button:has(i.oxd-icon.bi-trash)').click();

    await this.page.locator('//button[normalize-space()="Yes, Delete"]').click();
  

    await this.page.waitForTimeout(1000);

  }
}

module.exports = AdminPage;
