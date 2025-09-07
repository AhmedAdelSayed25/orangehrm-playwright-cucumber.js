const path = require('path');
const resolvedPath = require.resolve('../pages/admin.page');
console.log("DEBUG require.resolve ->", resolvedPath);

//console.log("DEBUG typeof AdminPage:", typeof AdminPage);
//console.log("DEBUG AdminPage value:", AdminPage);

const { Given, When, Then,setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(60 * 1000);
const { chromium } = require('playwright');
const {selectDropdown} = require('../helpers/dropdown');
const AdminPage = require('../pages/admin.page');
const LoginPage = require('../pages/login.page');
const { expect } = require('chai');




let browser, page, loginPage, adminPage;
let initialCount, newUser = 'testuser' + Date.now();

Given('I am logged into OrangeHRM as Admin', async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
  loginPage = new LoginPage(page);
  adminPage = new AdminPage(page);

  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');
});

When('I navigate to the Admin tab', async function () {
  await adminPage.gotoAdminTab();
});


When('I capture the current number of records', async function () {
  this.initialCount = await adminPage.getUserCount();
  console.error('Initial count:', this.initialCount);
});


When ('I select User Role as Admin', async function () {
    await selectDropdown (page,"User Role", "Admin");
    
});

When('I add a new user in the Admin module', async function () {
  await adminPage.addUser(newUser);
});

Then('the number of records should increase by 1', async function () {

  await page.waitForSelector('.oxd-toast', { state: 'visible', timeout: 10000 });

  const count = await adminPage.getUserCount();
  console.error('Initial count:', this.initialCount, 'New count:', count);

  expect(count).to.equal(this.initialCount + 1);
});





When('I search for the newly created user', async function () {
  await adminPage.searchUser(newUser);
});

When('I delete the newly created user', async function () {
  await adminPage.deleteUser(newUser);
});

Then('the number of records should return to the original value', async function () {
  // اضغط زر Reset
  await page.locator('//*[@id="app"]//button[normalize-space()="Reset"]').click();

  // انتظر لحد ما toast أو نص يشير إن الصفحة اتحدثت
  await page.waitForSelector('.oxd-toast', { state: 'visible', timeout: 10000 }).catch(() => {
    // لو مفيش toast ممكن نتخطى
  });

  // احصل على عدد المستخدمين الحالي
  const count = await adminPage.getUserCount();
  console.error('Initial count:', this.initialCount, 'Current count after reset:', count);

  // تحقق إن العدد رجع زي ما كان
  expect(count).to.equal(this.initialCount);

  // أغلق المتصفح
  await browser.close();
});



