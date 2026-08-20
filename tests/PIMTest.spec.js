import {test,expect} from '@playwright/test';
import {PIMTest} from '../pages/PIMPage';
import PIMModuleData from '../testData/PIMModuleData.json';
test.beforeEach(async({page})=>{
    await page.goto('/');
});
for(const data of PIMModuleData){
    test(data.testCase,async({page})=>{
        const pimTest=new PIMTest(page);
        if(data.testCase === "searchByEmployeeName"){
            await pimTest.searchByEmployeeName(data.employeeName);
        
        if(data.expected === "Success"){
            await expect.soft(pimTest.tableRow).toHaveCount(0);
        }
    }
        else if(data.testCase === "searchByEmployeeId"){
            await pimTest.searchByEmployeeId(data.employeeId);
        if(data.expected === "matchingEmployeeRecordShouldVisible"){
          await expect(pimTest.empId).toHaveCount(0);  
        }
        }
        else if(data.testCase === "resetEmployeeNameField"){
            await pimTest.resetTheSearch(data.employeeName);
        if(data.expected === "employeeNameShouldClear"){
            await expect(pimTest.employeeNameField).toHaveValue('');
        }
    }
    else if(data.testCase === "addEmployee"){
        await pimTest.addNewEmployee(data.firstName,data.lastName);
        if(data.expected === "employeeAdded"){
            await expect(pimTest.addedUser).toBeVisible();
        }
    }

        
        
    })
}