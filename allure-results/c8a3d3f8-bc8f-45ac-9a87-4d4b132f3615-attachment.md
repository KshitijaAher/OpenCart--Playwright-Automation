# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> user test login @master @regression
- Location: tests\login.spec.ts:31:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('input[value="login"]')

```

# Test source

```ts
  1  | import{Page, Locator} from '@playwright/test';
  2  | export class LoginPage {
  3  |     private readonly page:Page;
  4  | 
  5  |     //Locators
  6  |     private readonly txtEmailAddress: Locator;
  7  |     private readonly txtPassword:Locator;
  8  |     private readonly btnLogin:Locator;
  9  |     private readonly txtErrorMessage: Locator;
  10 | 
  11 |     constructor(page: Page)
  12 |     {
  13 |         this.page=page;
  14 | 
  15 |         //initialize locators with CSS selectors
  16 |         this.txtEmailAddress=page.locator('#input-email');
  17 |         this.txtPassword=page.locator('#input-password');
  18 |         this.btnLogin=page.locator('input[value="login"]');
  19 |         this.txtErrorMessage=page.locator('.alert.alert-danger.alert-dismissible');
  20 | 
  21 |     }
  22 | 
  23 |     //methods
  24 |     async setEmail(email:string)
  25 |     {
  26 |         await this.txtEmailAddress.fill(email)
  27 |     }
  28 | 
  29 |     async setPassword(password:string)
  30 |     {
  31 |         await this.txtPassword.fill(password)
  32 |     }
  33 | 
  34 |     async clickLogin()
  35 |     {
> 36 |         await this.btnLogin.click()
     |                             ^ Error: locator.click: Target page, context or browser has been closed
  37 |     }
  38 | 
  39 |     async Login(email:string,password:string)
  40 |     {
  41 |         await this.txtEmailAddress.fill(email)
  42 |         await this.txtPassword.fill(password)
  43 |         await this.btnLogin.click()
  44 |     }
  45 | 
  46 |     async getLoginErrorMsg()
  47 |     {
  48 |         return(this.txtErrorMessage.textContent());
  49 |     }
  50 | }
```