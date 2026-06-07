# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> User registration test
- Location: tests\AccountRegistration.spec.ts:7:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('a:has-text("Register")') resolved to 2 elements:
    1) <a href="https://www.opencart.com/index.php?route=account/register">Register</a> aka getByText('Register').first()
    2) <a class="btn btn-black navbar-btn" href="https://www.opencart.com/index.php?route=account/register">Register</a> aka getByRole('link', { name: 'Register' })

Call log:
  - waiting for locator('a:has-text("Register")')

```

```
Error: locator.fill: Test ended.
Call log:
  - waiting for locator('#input-firstname')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner:
    - navigation [ref=e2]:
      - generic [ref=e3]:
        - link "OpenCart - Demo" [ref=e5] [cursor=pointer]:
          - /url: https://www.opencart.com/index.php?route=common/home
          - img "OpenCart - Demo" [ref=e6]
        - generic [ref=e7]:
          - list [ref=e8]:
            - listitem [ref=e9]:
              - link "Features" [ref=e10] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/feature
            - listitem [ref=e11]:
              - link "Demo" [ref=e12] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/demo
            - listitem [ref=e13]:
              - link "Marketplace" [ref=e14] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=marketplace/extension
            - listitem [ref=e15]:
              - link "Blog" [ref=e16] [cursor=pointer]:
                - /url: https://www.opencart.com/blog
            - listitem [ref=e17]:
              - link "Download" [ref=e18] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/download
            - listitem [ref=e19]:
              - link "Resources" [ref=e20] [cursor=pointer]:
                - /url: "#"
                - text: Resources
          - generic [ref=e22]:
            - link "Login" [ref=e23] [cursor=pointer]:
              - /url: https://www.opencart.com/index.php?route=account/login
            - link "Register" [ref=e24] [cursor=pointer]:
              - /url: https://www.opencart.com/index.php?route=account/register
  - generic [ref=e25]:
    - generic [ref=e27]:
      - heading "OpenCart Demonstration" [level=1] [ref=e28]
      - paragraph [ref=e29]: You can try OpenCart without having to install by clicking on one of the demo links below for the frontend and adminstration demo.
    - generic [ref=e31]:
      - generic [ref=e33]:
        - link "View Store Front" [ref=e34] [cursor=pointer]:
          - /url: https://demo.opencart.com/
          - generic [ref=e35]: View Store Front
        - heading "Store Front" [level=2] [ref=e36]
        - img [ref=e37]
      - generic [ref=e39]:
        - 'link "View Administration Login & Password: demo" [ref=e40] [cursor=pointer]':
          - /url: https://demo.opencart.com/TlbeVW/
          - generic [ref=e41]:
            - text: View Administration
            - text: "Login & Password: demo"
        - heading "Administration" [level=2] [ref=e42]
        - img [ref=e43]
      - link "Official Documentation" [ref=e46] [cursor=pointer]:
        - /url: https://docs.opencart.com/en-gb/introduction/
  - contentinfo [ref=e47]:
    - generic [ref=e48]:
      - generic [ref=e49]:
        - generic [ref=e51]:
          - heading "OpenCart" [level=5] [ref=e52]
          - list [ref=e53]:
            - listitem [ref=e54]:
              - link "Features" [ref=e55] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/feature
            - listitem [ref=e56]:
              - link "Showcase" [ref=e57] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/showcase
            - listitem [ref=e58]:
              - link "Demo" [ref=e59] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/demo
            - listitem [ref=e60]:
              - link "Download" [ref=e61] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/download
            - listitem [ref=e62]:
              - link "Marketplace" [ref=e63] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=marketplace/extension
            - listitem [ref=e64]:
              - link "Login" [ref=e65] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=account/login
        - generic [ref=e67]:
          - heading "Company" [level=5] [ref=e68]
          - list [ref=e69]:
            - listitem [ref=e70]:
              - link "Contact Us" [ref=e71] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=support/contact
            - listitem [ref=e72]:
              - link "Extension Advertising" [ref=e73] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=support/advertise
            - listitem [ref=e74]:
              - link "Marketplace Advertising" [ref=e75] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=support/advertise
            - listitem [ref=e76]:
              - link "About Us" [ref=e77] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/company
            - listitem [ref=e78]:
              - link "Terms & Conditions" [ref=e79] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/terms
            - listitem [ref=e80]:
              - link "Privacy Policy" [ref=e81] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/privacy
            - listitem [ref=e82]:
              - link "Refund Policy" [ref=e83] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/refund
            - listitem [ref=e84]:
              - link "GDPR" [ref=e85] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/gdpr
            - listitem [ref=e86]:
              - link "Extension Developer" [ref=e87] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/information&information_id=2
        - generic [ref=e89]:
          - heading "Support" [level=5] [ref=e90]
          - list [ref=e91]:
            - listitem [ref=e92]:
              - link "Community Forum" [ref=e93] [cursor=pointer]:
                - /url: https://forum.opencart.com
            - listitem [ref=e94]:
              - link "Dedicated Support" [ref=e95] [cursor=pointer]:
                - /url: https://dedicated.opencart.com
            - listitem [ref=e96]:
              - link "OpenCart Partners" [ref=e97] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=support/partner
            - listitem [ref=e98]:
              - link "Marketplace Support" [ref=e99] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=support/support
            - listitem [ref=e100]:
              - link "Migrate to OpenCart" [ref=e101] [cursor=pointer]:
                - /url: https://www.opencart.com/index.php?route=cms/cart2cart
        - generic [ref=e103]:
          - heading "Resources" [level=5] [ref=e104]
          - list [ref=e105]:
            - listitem [ref=e106]:
              - link "OpenCart Blog" [ref=e107] [cursor=pointer]:
                - /url: https://www.opencart.com/blog
            - listitem [ref=e108]:
              - link "OpenCart Documentation" [ref=e109] [cursor=pointer]:
                - /url: https://docs.opencart.com
            - listitem [ref=e110]:
              - link "GitHub" [ref=e111] [cursor=pointer]:
                - /url: https://github.com/opencart/opencart
            - listitem [ref=e112]:
              - link "OpenCart Books" [ref=e113] [cursor=pointer]:
                - /url: https://docs.opencart.com/#additional-reading
            - listitem [ref=e114]:
              - link "Github Bug Tracker" [ref=e115] [cursor=pointer]:
                - /url: https://github.com/opencart/opencart/issues
            - listitem [ref=e116]:
              - link "Developer" [ref=e117] [cursor=pointer]:
                - /url: https://docs.opencart.com/developer/module/
        - generic [ref=e119]:
          - heading "Newsletter" [level=5] [ref=e120]
          - paragraph [ref=e121]: Subscribe to our newsletters and stay informed of new releases and other OpenCart events.
          - generic [ref=e122]:
            - textbox "Enter your email address" [ref=e123]
            - button "" [ref=e125] [cursor=pointer]:
              - generic [ref=e126]: 
      - generic [ref=e127]:
        - list [ref=e130]:
          - listitem [ref=e131]:
            - img "OpenCart" [ref=e132]
          - listitem [ref=e133]: © Copyright 2026 OpenCart
        - list [ref=e136]:
          - listitem [ref=e137]:
            - link "Facebook Marketing Partner" [ref=e138] [cursor=pointer]:
              - /url: https://www.facebook.com/fmp/commerce/partner-badge
              - img "Facebook Marketing Partner" [ref=e139]
          - listitem [ref=e140]:
            - link "Linkedin" [ref=e141] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/5224021/
          - listitem [ref=e142]:
            - link "Facebook" [ref=e143] [cursor=pointer]:
              - /url: https://www.facebook.com/opencart/?ref=aymt_homepage_panel
          - listitem [ref=e144]:
            - link "Twitter" [ref=e145] [cursor=pointer]:
              - /url: https://twitter.com/opencart
```

# Test source

```ts
  1   | import { Page, Locator, expect } from '@playwright/test';
  2   | 
  3   | export class RegistrationPage {
  4   |     private readonly page: Page;
  5   |     
  6   |     // Locators using CSS selectors
  7   |     private readonly txtFirstname: Locator;
  8   |     private readonly txtLastname: Locator;
  9   |     private readonly txtEmail: Locator;
  10  |     private readonly txtTelephone: Locator;
  11  |     private readonly txtPassword: Locator;
  12  |     private readonly txtConfirmPassword: Locator;
  13  |     private readonly chkdPolicy: Locator;
  14  |     private readonly btnContinue: Locator;
  15  |     private readonly msgConfirmation: Locator;
  16  | 
  17  |     constructor(page: Page) {
  18  |         this.page = page;
  19  |         
  20  |         // Initialize locators with CSS selectors
  21  |         this.txtFirstname = page.locator('#input-firstname');
  22  |         this.txtLastname = page.locator('#input-lastname');
  23  |         this.txtEmail = page.locator('#input-email');
  24  |         this.txtTelephone = page.locator('#input-telephone');
  25  |         this.txtPassword = page.locator('#input-password');
  26  |         this.txtConfirmPassword = page.locator('#input-confirm');
  27  |         this.chkdPolicy = page.locator('input[name="agree"]');
  28  |         this.btnContinue = page.locator('input[value="Continue"]');
  29  |         this.msgConfirmation = page.locator('h1:has-text("Your Account Has Been Created!")');
  30  |     }
  31  | 
  32  |     /**
  33  |      * Sets the first name in the registration form
  34  |      * @param fname - First name to enter
  35  |      */
  36  |     async setFirstName(fname: string): Promise<void> {
> 37  |         await this.txtFirstname.fill(fname);
      |                                 ^ Error: locator.fill: Test ended.
  38  |     }
  39  | 
  40  |     /**
  41  |      * Sets the last name in the registration form
  42  |      * @param lname - Last name to enter
  43  |      */
  44  |     async setLastName(lname: string): Promise<void> {
  45  |         await this.txtLastname.fill(lname);
  46  |     }
  47  | 
  48  |     /**
  49  |      * Sets the email in the registration form
  50  |      * @param email - Email to enter
  51  |      */
  52  |     async setEmail(email: string): Promise<void> {
  53  |         await this.txtEmail.fill(email);
  54  |     }
  55  | 
  56  |     /**
  57  |      * Sets the telephone number in the registration form
  58  |      * @param tel - Telephone number to enter
  59  |      */
  60  |     async setTelephone(tel: string): Promise<void> {
  61  |         await this.txtTelephone.fill(tel);
  62  |     }
  63  | 
  64  |     /**
  65  |      * Sets the password in the registration form
  66  |      * @param pwd - Password to enter
  67  |      */
  68  |     async setPassword(pwd: string): Promise<void> {
  69  |         await this.txtPassword.fill(pwd);
  70  |     }
  71  | 
  72  |     /**
  73  |      * Sets the confirm password in the registration form
  74  |      * @param pwd - Password to confirm
  75  |      */
  76  |     async setConfirmPassword(pwd: string): Promise<void> {
  77  |         await this.txtConfirmPassword.fill(pwd);
  78  |     }
  79  | 
  80  |     /**
  81  |      * Checks the privacy policy checkbox
  82  |      */
  83  |     async setPrivacyPolicy(): Promise<void> {
  84  |         await this.chkdPolicy.check();
  85  |     }
  86  | 
  87  |     /**
  88  |      * Clicks the Continue button
  89  |      */
  90  |     async clickContinue(): Promise<void> {
  91  |         await this.btnContinue.click();
  92  |     }
  93  | 
  94  |     /**
  95  |      * Gets the confirmation message text
  96  |      * @returns Promise<string> - Confirmation message text
  97  |      */
  98  |     async getConfirmationMsg(): Promise<string> {
  99  |         return await this.msgConfirmation.textContent() ?? '';
  100 |     }
  101 | 
  102 |     /**
  103 |      * Complete registration workflow
  104 |      * @param userData - Object containing registration data
  105 |      */
  106 |     async completeRegistration(userData: {
  107 |         firstName: string;
  108 |         lastName: string;
  109 |         email: string;
  110 |         telephone: string;
  111 |         password: string;
  112 |     }): Promise<void> {
  113 |         await this.setFirstName(userData.firstName);
  114 |         await this.setLastName(userData.lastName);
  115 |         await this.setEmail(userData.email);
  116 |         await this.setTelephone(userData.telephone);
  117 |         await this.setPassword(userData.password);
  118 |         await this.setConfirmPassword(userData.password);
  119 |         await this.setPrivacyPolicy();
  120 |         await this.clickContinue();
  121 |         await expect(this.msgConfirmation).toBeVisible();
  122 |     }
  123 | }
  124 | 
```