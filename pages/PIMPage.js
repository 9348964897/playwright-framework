export class PIMTest{
    constructor(page){
        this.page=page;
        this.navigateToPIMModule=page.locator("//span[text()='PIM']");
        this.employeeNameField=page.getByPlaceholder('Type for hints...').nth(0);
        this.searchButton=page.getByRole('button',{'name':' Search '});
        this.employeeTable=page.locator('.orangehrm-container');
        this.tableRow=this.employeeTable.locator("//div[text()='John ']");
        this.employeeIdField=page.locator('//input[@class="oxd-input oxd-input--active"]').nth(1);
        this.empId=page.locator("//div[text()='0566']");
        this.resetButton=page.getByRole('button',{'name':'Reset'});
        this.addEmployeeButton=page.getByRole('button',{'name':'Add'});
        this.firstNameField=page.getByPlaceholder('First Name');
        this.lastNameField=page.getByPlaceholder('Last Name');
        this.saveButton=page.locator('//button[@type="submit"]');
        this.addedUser=page.locator("//h6[@class='oxd-text oxd-text--h6 --strong']");
    }
    async searchByEmployeeName(employeeName){
        await this.navigateToPIMModule.click();
        await this.employeeNameField.fill(employeeName);
        await this.searchButton.click();
    };
    async searchByEmployeeId(employeeId){
        await this.navigateToPIMModule.click();
        await this.employeeIdField.fill(employeeId);
        await this.searchButton.click();
    };
    async resetTheSearch(employeeName){
        await this.navigateToPIMModule.click();
        await this.employeeNameField.fill(employeeName);
        await this.resetButton.click();
    }
    async addNewEmployee(firstName,lastName){
        await this.navigateToPIMModule.click();
        await this.addEmployeeButton.click();
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.saveButton.click();


    }
}