import { HomePageActions } from './../HomePage/homePage.actions';
import {Page, expect} from 'playwright/test';
import { JqueryDropdownsLocators } from './jqueryDropdowns.locators';


export class JqueryDropdownsAction extends HomePageActions{
    locators: JqueryDropdownsLocators;

    constructor(page:Page){
        super(page);
        this.locators= new JqueryDropdownsLocators(page);
    }

    async isjqueryDropdownsHeadingVisible():Promise<boolean>{
        await this.waitForPageToLoad();
        return await (this.locators.jqueryDropdownsHeading).isVisible();
    }

    async searchCountry(countryName:string){
        await this.waitForPageToLoad();
        await this.locators.countryDropdown.click();
        await this.locators.searchCountry.fill(countryName);
        await expect(this.page.locator(`//ul[@class='select2-results__options']/li[text()='${countryName}']`)).toBeVisible();
    }
    async selectCountry(countryName:string){
        await this.waitForPageToLoad();
        // await this.locators.countryDropdown.click();
        await this.page.locator(`//ul[@class='select2-results__options']/li[text()='${countryName}']`).click();
    }
    async searchState(StateName:string){
        await this.waitForPageToLoad();
        await this.locators.multiselectDropdown.click();
        await this.locators.multiselectDropdown.fill(StateName);
        await expect(this.page.locator(`//ul[@class='select2-results__options']/li[text()='${StateName}']`)).toBeVisible();
    }

    async selectState(StateName:string){
        await this.waitForPageToLoad();
        // await this.locators.multiselectDropdown.click();
        await this.page.locator(`//ul[@class='select2-results__options']/li[text()='${StateName}']`).click(); 
    }
    async removeSelectedState(){
        await this.waitForPageToLoad();
        await this.locators.multiselectRemoveButton.click();
    }

    async searchDisabledCountry(countryName:string){
        await this.waitForPageToLoad();
        await this.locators.disabledDropdown.click();
        await this.locators.searchDisabled.fill(countryName);
        await expect(this.page.locator(`//ul[@class='select2-results__options']/li[text()='${countryName}']`)).toBeVisible();
        await this.locators.searchDisabled.fill(''); 
    }
    async VerifyDisabledCountryNotSelectable(countryName:string){
        await this.waitForPageToLoad();
        const isDisabled= await this.page.locator(`//ul[@class='select2-results__options']/li[text()='${countryName}']`).getAttribute('aria-disabled');
        expect(isDisabled).toBe('true');
    }
    async selectFile(fileName:string){
        await this.waitForPageToLoad();
        await this.locators.selectFilesDropdown.click();
        await this.locators.selectFilesDropdown.selectOption({ label: fileName });
    }

}