import {test as setup} from '@playwright/test';
import {Login} from '../pages/loginPage';
setup('authenticate',async({page})=>{
await page.goto('/');
const login=new Login(page);
await login.loginChecks('Admin','admin123');
await page.context().storageState({
        path: 'auth.json'
    });
});