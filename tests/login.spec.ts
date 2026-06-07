//steps
//1.url
//2. click on login on homepage
//3.enter valid creds
//verify successful login
import {expect, test} from '@playwright/test'
import {homepage} from '../pages/homepage'
import {LoginPage} from '../pages/LoginPage'
import {MyAccountPage} from '../pages/myAccountPage'
import {TestConfig} from '../test.config'

let config:TestConfig;
let homepg:homepage;
let loginpg:LoginPage;
let myAccountPg:MyAccountPage;

test.beforeEach(async({page})=>{
    config=new TestConfig();
    await page.goto(config.appUrl);
    //initialize
    homepg=new homepage(page);
    loginpg=new LoginPage(page);
    myAccountPg=new MyAccountPage(page);

})

test.afterEach(async({page})=>{
    await page.close()
})

test("user test login @master @regression",async({page})=>{
    await homepg.clickMyAccount();
    await homepg.clickLogin();

    //enter creds
    await loginpg.setEmail(config.email)
    await loginpg.setPassword(config.password);
    await loginpg.clickLogin();

    //verify successful login by presence of my account page
    const check=await myAccountPg.isMyAccountPageExists();
    expect(check).toBe(true)


    //get the error msg
})