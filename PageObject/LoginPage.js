


class LoginPage{

constructor(page){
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

async validLogin(username,password){

await this.userName.fill(username);
await this.password.fill(password);
await this.login.click();


}
}

module.exports = {LoginPage};