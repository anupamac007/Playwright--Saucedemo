//importing expect module

const{expect}=require('@playwright/test')
//creating loginpage class,export we can use any where

exports.LoginPage = class LoginPage {

    constructor(page){

        //page is passed into class

        this.page=page;
        
        //Locators are passed into class

        this.username="#user-name";
        this.password="#password";
        this.loginbutton="#login-button";
        this.producttitle=".title";
        }
        //1st method --gotologinpage
        async goToLoginPage(){
            await this.page.goto(process.env.URL)
        }
        //2nd method--login passing two arguments user and pass
        async login(user,pass){
            await this.page.fill(this.username,user);
            await this.page.fill(this.password,pass);
            await this.page.click(this.loginbutton);
        }
        //3rd method-title validation
        async validatetitle(){
            await expect(this.page.locator(this.producttitle)).toContainText("Products");
        }


    }