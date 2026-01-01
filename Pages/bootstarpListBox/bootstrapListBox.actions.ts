import {Page, expect} from 'playwright/test';
import {BootstrapListBoxLocators} from '../bootstarpListBox/bootstarpListBox.locators';
import { HomePageActions } from '../HomePage/homePage.actions';

export class BootstrapListBoxActions extends HomePageActions{
    locators: BootstrapListBoxLocators;

    constructor(page: Page) {
        super(page);
        this.locators = new BootstrapListBoxLocators(page);
    }

    async isBootstrapListBoxHeadingisVisible(): Promise<boolean> {
        await this.waitForPageToLoad();
        return await this.locators.bootStrapListBoxHeading.isVisible();
    }
    async searchItemInLeftListBox(itemText: string){
        await this.waitForPageToLoad();
        await this.locators.searchLeft.fill(itemText);
    }
     async searchItemInRightListBox(itemText: string){
        await this.waitForPageToLoad();
        await this.locators.searchRight.fill(itemText);
    }
    async moveItemToRight(){
        await this.waitForPageToLoad();
        await this.locators.leftItemList.first().click();
        await this.locators.moveRightButton.click();
    }
    async moveItemToLeft(){
        await this.waitForPageToLoad();
        await this.locators.rightItemList.first().click();
        await this.locators.moveLeftButton.click();
    }

    async verifyAllButton() {
    await this.waitForPageToLoad();
    await this.locators.allLeftButton.click();
    const leftItems= this.locators.leftItemList;
        const count = await leftItems.count();
        for(let i=0; i<count; i++){
             const item = leftItems.nth(i);
             await expect(item).toHaveClass(/active/);
        }
    await this.locators.allLeftButton.click()
    for (let i = 0; i < count; i++) {
        const item = leftItems.nth(i);
        await expect(item).not.toHaveClass(/active/); 
    }
}

    async moveAllToRight(){
        await this.waitForPageToLoad();
        await this.locators.allLeftButton.click();
        await this.locators.moveRightButton.click();
    }
    async moveAllToLeft(){
        await this.waitForPageToLoad();
        await this.locators.allRightButton.click();     
        await this.locators.moveLeftButton.click();
    }
}