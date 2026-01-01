import {Page, expect} from '@playwright/test';
import { JavascriptAlertsLocators } from '../javascriptAlerts/javascriptAlerts.locators';
import { HomePageActions } from '../HomePage/homePage.actions';

export class JavascriptAlertsActions extends HomePageActions{
    locators: JavascriptAlertsLocators;

    constructor(page:Page){
        super(page);
        this.locators= new JavascriptAlertsLocators(page);
    }
    async isJavascriptAlertsHeadingVisible():Promise<boolean>{
        await this.waitForPageToLoad();
        return await this.locators.javascriptAlertsHeading.isVisible();
    }
    async handleJavascriptAlert(){
        await this.waitForPageToLoad();
        this.page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('alert');
            expect(dialog.message()).toBe('I am an alert box!');
            await dialog.accept();
        });
        await this.locators.javascriptAlertLocator.click();

    }
    async handleConfirmAlert(){
        await this.waitForPageToLoad();
        this.page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toBe('Press a button!');
            // await dialog.dismiss();
            await dialog.accept();
        });
        await this.locators.confirmBoxLocator.click();
        await expect(this.locators.confirmBoxText).toHaveText('You pressed OK!');
}

async handlePromptAlert(inputText: string){
    await this.waitForPageToLoad();
    this.page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toContain('Please enter your name');
        await dialog.accept(inputText);
    });
    await this.locators.promptBoxLocator.click();
    await expect(this.locators.promptBoxText).toHaveText(`You have entered '${inputText}' !`);
}
}