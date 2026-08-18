import{test,expect} from '@playwright/test';
import{Leave} from '../pages/leavePage';
import leaveModuleData from '../testData/leaveModuleData.json';
test.beforeEach(async({page})=>{
    await page.goto('/');
})
for(const data of leaveModuleData){
    test(data.testCase,async({page})=>{
        const leave=new Leave(page);
        if(data.testCase === "assignLeaveForAnEmployee"){
            await leave.assignLeave(data.employee,data.comment);
            if(data.expected === "Success"){
                await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave');
            }
        }
        if(data.testCase === "navigateToApplyTab"){
            await leave.apply();
            if(data.expected === "Success2"){
                await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
            }
        }

    })
}