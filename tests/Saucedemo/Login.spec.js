import {test,expect} from '@playwright/test';
test('Login to SauceDemo',async({page})=>{
    await page.goto('https://www.saucedemo.com/');

});

