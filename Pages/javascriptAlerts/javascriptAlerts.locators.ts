import {Page, Locator} from '@playwright/test';

export class JavascriptAlertsLocators {
    javascriptAlertsHeading: Locator;
    javascriptAlertLocator: Locator;
    confirmBoxLocator: Locator;
    promptBoxLocator: Locator;
    confirmBoxText: Locator;
    promptBoxText: Locator;

    constructor(page: Page) {
        this.javascriptAlertsHeading = page.locator("//h1[@class='text-size-64 font-bold text-black text-center leading-none md:w-full leading-height-70 mx-auto smtablet:text-size-30 smtablet:leading-height-42']");
        this.javascriptAlertLocator= page.locator("//p[text()='JavaScript Alerts']/button");
        this.confirmBoxLocator= page.locator("//p[text()='Confirm box:']/button");
        this.promptBoxLocator= page.locator("//p[text()='Prompt box:']/button");
        this.confirmBoxText= page.locator("//p[@id='confirm-demo']");
        this.promptBoxText= page.locator("//p[@id='prompt-demo']");
    }

}