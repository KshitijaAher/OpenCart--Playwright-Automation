# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> user test login @master @regression
- Location: tests\login.spec.ts:31:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Test source

```ts
  1  | //steps
  2  | //1.url
  3  | //2. click on login on homepage
  4  | //3.enter valid creds
  5  | //verify successful login
  6  | import {expect, test} from '@playwright/test'
  7  | import {homepage} from '../pages/homepage'
  8  | import {LoginPage} from '../pages/LoginPage'
  9  | import {MyAccountPage} from '../pages/myAccountPage'
  10 | import {TestConfig} from '../test.config'
  11 | 
  12 | let config:TestConfig;
  13 | let homepg:homepage;
  14 | let loginpg:LoginPage;
  15 | let myAccountPg:MyAccountPage;
  16 | 
  17 | test.beforeEach(async({page})=>{
  18 |     config=new TestConfig();
  19 |     await page.goto(config.appUrl);
  20 |     //initialize
  21 |     homepg=new homepage(page);
  22 |     loginpg=new LoginPage(page);
  23 |     myAccountPg=new MyAccountPage(page);
  24 | 
  25 | })
  26 | 
  27 | test.afterEach(async({page})=>{
  28 |     await page.close()
  29 | })
  30 | 
  31 | test("user test login @master @regression",async({page})=>{
  32 |     await homepg.clickMyAccount();
  33 |     await homepg.clickLogin();
  34 | 
  35 |     //enter creds
  36 |     await loginpg.setEmail(config.email)
  37 |     await loginpg.setPassword(config.password);
  38 |     await loginpg.clickLogin();
  39 | 
  40 |     //verify successful login by presence of my account page
  41 |     const check=await myAccountPg.isMyAccountPageExists();
> 42 |     expect(check).toBe(true)
     |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  43 | 
  44 | 
  45 |     //get the error msg
  46 | })
```