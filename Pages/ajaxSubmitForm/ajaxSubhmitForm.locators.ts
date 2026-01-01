import {Page, Locator} from 'playwright';


export class AjaxSubmitFormLocators {
    ajaxformHeading:Locator;
    nameField:Locator;
    messageField:Locator;
    submitButton:Locator;
    ajaxImage:Locator;

    constructor(private page: Page) {
        this.ajaxformHeading= this.page.locator("//h1[@class='text-size-48 font-bold text-black text-center leading-none text-shadow md:w-full leading-height-70 mx-auto smtablet:text-size-30 smtablet:leading-height-42']");
        this.nameField= this.page.locator("//label[text()='Name:']/following-sibling::input[@name='title']");
        this.messageField= this.page.locator("//label[text()='Message:']/following-sibling::textarea[@name='description']");
        this.submitButton=this.page.locator("//input[@type='button']")
        this.ajaxImage=this.page.locator("//div[@id='submit-control']")
    };

}