import { test, expect } from '@playwright/test'
import { homepage } from '../pages/homepage'
import { RegistrationPage } from '../pages/registrationpage'
import { RandomDataUtil } from '../utils/randomdatageretor'
import { TestConfig } from '../test.config'

let homepageobj: homepage;
let registrationpageobj: RegistrationPage;
let config: TestConfig;

test.beforeEach(async ({ page }) => {
    config = new TestConfig();
    await page.goto(config.appUrl);
    homepageobj = new homepage(page);
    registrationpageobj = new RegistrationPage(page);
})

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.close();
})

test('User registration test @master @sanity @regression', async () => {

    //go to myaccount and click register
    homepageobj.clickMyAccount();
    homepageobj.clickRegister();

    //fill registration details with random data
    await registrationpageobj.setFirstName(RandomDataUtil.getRandomfirstname())
    await registrationpageobj.setLastName(RandomDataUtil.getRandomLastName())
    await registrationpageobj.setEmail(RandomDataUtil.getRandomEmail())
    await registrationpageobj.setTelephone(RandomDataUtil.getRandomPhone())

    const Password = RandomDataUtil.getRandomPassword()
    await registrationpageobj.setPassword(Password)
    await registrationpageobj.setConfirmPassword(Password)

    await registrationpageobj.setPrivacyPolicy();
    await registrationpageobj.clickContinue();

    //validate confirmation msg
    const conformationmsg = await registrationpageobj.getConfirmationMsg();
    await expect(conformationmsg).toContain("Your Account Has Been Created!");
})
