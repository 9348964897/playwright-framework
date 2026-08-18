export class Login{
    constructor(page){
       this.page=page;
       this.userNameField=page.getByPlaceholder('Username');
       this.passwordField=page.getByPlaceholder('Password');
       this.loginButton=page.getByRole('button',{'name':'Login'});
       this.invalidCredentialsMessage=page.locator("//p[text()='Invalid credentials']");
       this.requiredMessage=page.locator("//span[text()='Required']").nth(0);
    }
    async loginChecks(userName,password){
        await this.userNameField.fill(userName);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}