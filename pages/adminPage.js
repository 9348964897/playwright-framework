export class Admin{
    constructor(page){
this.page=page;
this.adminModule=page.locator("//span[text()='Admin']");
this.userName=page.locator('//input[@class="oxd-input oxd-input--active"]').nth(1);
this.searchButton=page.locator("//button[text()=' Search ']");
this.tableRow=page.locator('//div[@role="row"]');
this.resetButton=page.locator("//button[text()=' Reset ']");
    }
    async searchByUser(user1){
        await this.adminModule.click();
        await this.userName.fill(user1);
        await this.searchButton.click();
    }
    async resetUser(user2){
        await this.adminModule.click();
        await this.userName.fill(user2);
        await this.resetButton.click();
    }
}