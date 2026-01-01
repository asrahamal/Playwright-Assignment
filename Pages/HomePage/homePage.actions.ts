import {Page} from 'playwright';

export class HomePageActions{
    constructor (protected page: Page) { }


    async waitForPageToLoad(): Promise<void> {
        await this.page.waitForLoadState('load');
    }
    async navigateToHomePage(url: string) {
        await this.page.goto(url);
    }

    async clickOnLink(linkText: string){
        await this.waitForPageToLoad();
        const linkLocator= this.page.locator(`//a[text()='${linkText}']`);
        await linkLocator.click();
    }
}