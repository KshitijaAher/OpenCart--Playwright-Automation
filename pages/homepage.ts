import { Page, expect, Locator } from "@playwright/test";
export class homepage{

    private readonly page: Page;
    //locators
    private readonly linkMyAccount: Locator;
    private readonly linkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly textSearch: Locator;
    private readonly btnSearch: Locator;

    //constructor
    constructor(page:Page)
    {
        this.page=page;
        this.linkMyAccount = page.locator('span:has-text("My Account")');
        this.linkRegister = page.locator('a:has-text("Register")');
        this.linkLogin = page.locator('a:has-text("Login")');
        this.textSearch = page.locator('input[placeholder="Search"]');
        this.btnSearch = page.locator('#search button[type="button"]'); 
    }
    //methods
    //checking if home page exist
    async isHomePageExist()
    {
        // dont use assertion in page object classes
        //await expect(this.page).toHaveTitle("Your Store");
        let title=await this.page.title()
        if(title)
        {
            return true;
        }
        return false;
    }

    //click "my account" link
    async clickMyAccount()
    {
        try{
        await this.linkMyAccount.click();
        }
        catch(error){
            console.log(`excpection occured while clicking my sccount: ${error}`)
            throw error;
        }
    }
    async clickRegister(){
        try {
            await this.linkRegister.click();
        } catch (error) {
            console.log(`Exception occurred while clicking 'Register': ${error}`);
            throw error;
        }
    }
    //click "login" link
    async clickLogin()
    {
        try{
        await this.linkLogin.click();
        }
        catch(error){
            console.log(`excpection occured while login: ${error}`)
            throw error;
        }
    }

    async enterProductName(pName:string)
    {
        await this.textSearch.fill(pName)
    }

    async clicksearch()
    {
        await this.btnSearch.click()
    }
}