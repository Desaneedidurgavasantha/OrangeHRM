//const { test,expect } = Require('@playwright/test');
//const { LoginAction } = Require('../PageActions/LoginPageAction.spec.js');
import { test,expect }  from '@playwright/test';
import { LoginAction } from '../PageAction/PageLoginAction.js';

test.describe('Login Tests', () => {
  test('Valid login test', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);
    try{
      console.info("try block started")
      await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
      await loginActionRef.enterusername('Admin');
      // await loginActionRef.waitforsometime(3000);
      await loginActionRef.enterpassword('admin123');
      // await loginActionRef.waitforsometime(3000);
      await loginActionRef.clickonloginbutton();
      // await loginActionRef.waitforsometime(3000);
      await expect(page).toHaveURL(/dashboard/);  
    }
    catch(error){
      console.error("Some Error occured during test")
      console.error(error.message)
      throw error;
    }
    finally{
      await loginActionRef.launchBrowserAndGoToUrl();
      console.log("closed sucessfully")
    }
  });
  
});