import { Then,When } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Login } from '../pages/login.page';

let loginPage: Login; 

Then('I should see the title {string}', async (expectedTitle) => {
  loginPage = new Login(getPage());
  await loginPage.validateTitle(expectedTitle);
});

When('I will login as {string}', async (userName) => {
  loginPage = new Login(getPage());
  await loginPage.loginAsUser(userName);
});

Then('I should see an error message {string}', async (expectedMessage) => {
  const actualMessage = await loginPage.getErrorMessage();
  if (actualMessage?.trim() !== expectedMessage) {
    throw new Error(`Expected error message "${expectedMessage}" but got "${actualMessage}"`);
  }

});
