export class Helper {
    static async waitForPageLoad(page){
        await page.waitForLoadState('networkidle');
    }
}