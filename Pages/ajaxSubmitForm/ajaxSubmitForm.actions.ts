import {Page} from 'playwright/test';
import {AjaxSubmitFormLocators} from '../ajaxSubmitForm/ajaxSubhmitForm.locators';
import { HomePageActions } from '../HomePage/homePage.actions';

export class AjaxSubmitFormActions extends HomePageActions{
    locators: AjaxSubmitFormLocators;

    constructor(page: Page) {
        super(page);
        this.locators = new AjaxSubmitFormLocators(page);
    }
    async isAjaxFormSubmitHeadingisVisible(): Promise<boolean> {
        await this.waitForPageToLoad();
        return await this.locators.ajaxformHeading.isVisible();
    }
    async FillNameField(name: string) {
        await this.waitForPageToLoad();
        await this.locators.nameField.fill(name);
    }
    async FillMessageField(message: string){
        await this.waitForPageToLoad();
        await this.locators.messageField.fill(message);
    }
    async clickOnSubmitButton(){
        await this.waitForPageToLoad();
        await this.locators.submitButton.click();
    }
    async isAjaxImageVisible(): Promise<boolean> {
        await this.waitForPageToLoad();
        return await this.locators.ajaxImage.isVisible();
    }
}