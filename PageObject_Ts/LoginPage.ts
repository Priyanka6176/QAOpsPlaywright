
import{test, expect, Locator,Page} from '@playwright/test';

export class LoginPage{
page: Page;
userName: Locator;
password: Locator;
login: Locator;
constructor(page: Page){
    console.log("Constructor page:", page);
this.page= page;
 console.log("this.page:", this.page);
this.userName= page.locator('#userEmail');
this.password= page.locator('#userPassword');
this.login= page.locator('[name="login"]');

}
async goTo(){
 console.log("Inside goTo:", this.page);
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
}

async validLogin(username:string,password:string){

await this.userName.fill(username);
await this.password.fill(password);
await this.login.click();


}
}

