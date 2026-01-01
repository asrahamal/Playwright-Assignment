import {Page,expect} from 'playwright/test';
import { CheckboxDemoLocators } from '../checkboxDemo/checkboxDemo.locators';
import { HomePageActions } from '../HomePage/homePage.actions';

export class CheckboxDemoActions extends HomePageActions{
    locators: CheckboxDemoLocators;

    constructor(page: Page) {
        super(page);
        this.locators = new CheckboxDemoLocators(page);
    }

    async isCheckboxDemoHeadingisVisible(): Promise<boolean> {
        await this.waitForPageToLoad();
        return await this.locators.checkBoxDemoHeading.isVisible();
    }
    async selectSingleCheckbox(){
        await this.waitForPageToLoad();
        await this.locators.singleCheckBox.click();
        await expect(this.locators.checkedText).toBeVisible();
    }
    async selectDisableCheckbox(){
        await this.waitForPageToLoad();
        const isDisabled= await this.locators.disabledCheckBox.isDisabled();
        expect(isDisabled).toBeTruthy();
    }
    async selectMultipleCheckboxes(){
        await this.waitForPageToLoad();
        const count = await this.locators.multipleCheckBox.count();
        for(let i=0; i<count; i++){
            await this.locators.multipleCheckBox.nth(i).click();
        }
        for(let i=0; i<count; i++){
            expect(await this.locators.multipleCheckBox.nth(i).isChecked()).toBeTruthy();
        }
    }
    async selectAllCheckboxes(){
        await this.waitForPageToLoad();
        await this.locators.CheckAllButton.click();
        const count = await this.locators.multipleCheckBox.count();
        for(let i=0; i<count; i++){
            expect(await this.locators.multipleCheckBox.nth(i).isChecked()).toBeTruthy();
        }
    }
    async unselectAllCheckboxes(){
        await this.waitForPageToLoad();
        await this.locators.UncheckAllButton.click();
        const count = await this.locators.multipleCheckBox.count();
        for(let i=0; i<count; i++){
            expect(await this.locators.multipleCheckBox.nth(i).isChecked()).toBeFalsy();
        }
    }
}