import{test, expect} from '@playwright/test';
import {Admin} from '../pages/adminPage';
import adminModuleData from '../testData/adminModuleData.json';
test.beforeEach(async({page})=>{
    await page.goto('/');
});
for(const data of adminModuleData){
    test(data.testCase,async({page})=>{
const admin=new Admin(page);
if(data.testCase === "searchForUser"){
    await admin.searchByUser(data.user1);
    if(data.expected === "Success"){
        await expect(admin.tableRow).toHaveCount(1);
    }
}
else if(data.testCase === "resetTheSearch"){
    await admin.resetUser(data.user2);
    if(data.expected === "userNameFieldBlank"){
        await expect(admin.userName).toHaveValue('');
    }
}
    })
}