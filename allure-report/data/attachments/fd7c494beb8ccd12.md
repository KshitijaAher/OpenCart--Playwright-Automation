# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> User registration test
- Location: tests\AccountRegistration.spec.ts:7:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | import{test, expect} from '@playwright/test'
  2  | import{homepage} from '../pages/homepage'
  3  | import {RegistrationPage} from '../pages/registrationpage'
  4  | import { RandomDataUtil } from '../utils/randomdatageretor'
  5  | import{TestConfig} from '../test.config'
  6  | 
  7  | test('User registration test', async({page})=>{
  8  | 
  9  |     let config=new TestConfig();
> 10 |     await page.goto(config.appUrl);
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  11 | 
  12 |     //go to myaccount and click register
  13 |     const homepageobj=new homepage(page)
  14 |     homepageobj.clickMyAccount();
  15 |     homepageobj.clickRegister();
  16 |     
  17 |     //fill registration details with random data
  18 |     const registrationpageobj= new RegistrationPage(page);
  19 |     await registrationpageobj.setFirstName(RandomDataUtil.getRandomfirstname())
  20 |     await registrationpageobj.setLastName(RandomDataUtil.getRandomLastName())
  21 |     await registrationpageobj.setEmail(RandomDataUtil.getRandomEmail())
  22 |     await registrationpageobj.setTelephone(RandomDataUtil.getRandomPhone())
  23 |     
  24 |     const Password=RandomDataUtil.getRandomPassword()
  25 |     await registrationpageobj.setPassword(Password)
  26 |     await registrationpageobj.setConfirmPassword(Password)
  27 | 
  28 |     await registrationpageobj.setPrivacyPolicy();
  29 |     await registrationpageobj.clickContinue();
  30 | 
  31 |     //validate confirmation msg
  32 |     const conformationmsg=await registrationpageobj.getConfirmationMsg();
  33 |     await expect(conformationmsg).toContain("Your Account Has Been Created!");
  34 |     await page.waitForTimeout(3000);
  35 | })
  36 | 
```