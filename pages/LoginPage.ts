import{Page, Locator} from '@playwright/test';
export class LoginPage {
    private readonly page:Page;

    //Locators
    private readonly txtEmailAddress: Locator;
    private readonly txtPassword:Locator;
    private readonly btnLogin:Locator;
    private readonly txtErrorMessage: Locator;

    constructor(page: Page)
    {
        this.page=page;

        //initialize locators with CSS selectors
        this.txtEmailAddress=page.locator('#input-email');
        this.txtPassword=page.locator('#input-password');
        this.btnLogin=page.locator('input[value="Login"]');
        this.txtErrorMessage=page.locator('.alert.alert-danger.alert-dismissible');

    }

    //methods
    async setEmail(email:string)
    {
        await this.txtEmailAddress.fill(email)
    }

    async setPassword(password:string)
    {
        await this.txtPassword.fill(password)
    }

    async clickLogin()
    {
        await this.btnLogin.click()
    }

    async Login(email:string,password:string)
    {
        await this.txtEmailAddress.fill(email)
        await this.txtPassword.fill(password)
        await this.btnLogin.click()
    }

    async getLoginErrorMsg()
    {
        return(this.txtErrorMessage.textContent());
    }
}