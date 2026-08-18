import {test,expect} from '@playwright/test';
import {Login} from '../pages/loginPage';
import loginData from '../testData/loginData.json';
test.beforeEach(async({page})=>{
await page.goto('/');
});
for(const data of loginData){
    test(data.testCase,async({page})=>{
        const login=new Login(page);
        await login.loginChecks(data.userName, data.password);
        if(data.expected === "success"){
            await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
        }
        else if(data.expected === "InvalidCredentialsError"){
            await expect(login.invalidCredentialsMessage).toBeVisible();
        }
        else if (data.expected === "RequiredMessage"){
            await expect(login.requiredMessage).toBeVisible();
        }
    })
}