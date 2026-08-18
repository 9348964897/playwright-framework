export class Leave{
    constructor(page){
this.page=page;
this.leaveModule=page.locator("//span[text()='Leave']");
this.assignLeaveTab=page.locator("//a[text()='Assign Leave']");
this.employeeName=page.getByPlaceholder("Type for hints...");
this.option=page.getByRole('option',{name:'Ranga Akunuri'});
this.leaveTypeDropdown=page.locator("//div[text()='-- Select --']");
this.leaveOption=page.getByRole('option',{name:"CAN - Personal"});
this.fromDate=page.locator('//input[@class="oxd-input oxd-input--active"]').nth(1);
this.dayOne=page.getByText('18');
this.toDate=page.locator('//input[@placeholder="yyyy-dd-mm"]').nth(1);
this.dayTwo=page.getByText('19').nth(0);
this.commentField=page.locator('//textarea[@class="oxd-textarea oxd-textarea--active oxd-textarea--resize-vertical"]');
this.assignButton=page.getByRole('button',{name:'Assign'});
this.okButton=page.getByRole('button',{name:'Ok'});
this.applyTab=page.getByText('Apply');
}
async assignLeave(employee,comment){
    await this.leaveModule.click();
    await this.assignLeaveTab.click();
    await this.employeeName.fill(employee);
    await this.option.click();
    await this.leaveTypeDropdown.click();
    await this.leaveOption.click();
    await this.fromDate.click();
    await this.dayOne.click();
    await this.toDate.click();
    await this.dayTwo.waitFor({state:'visible'});
    await this.dayTwo.click();
    await this.commentField.fill(comment);
    await this.assignButton.click();
    await this.okButton.click();
}
async apply(){
    await this.applyTab.click();
}
}