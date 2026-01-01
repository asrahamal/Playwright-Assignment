import {Page, Locator} from 'playwright';


export class CheckboxDemoLocators {
    checkBoxDemoHeading:Locator;
    singleCheckBox:Locator;
    disabledCheckBox:Locator;
    multipleCheckBox:Locator
    checkedText:Locator;
    CheckAllButton:Locator;
    UncheckAllButton:Locator;

    constructor(private page: Page){
        this.checkBoxDemoHeading = this.page.locator("//h1[@class='text-size-48 font-bold text-black text-center text-shadow md:w-full leading-height-70 mx-auto smtablet:text-size-30 smtablet:leading-height-42']");
        this.singleCheckBox = this.page.locator("//h2[text()='Single Checkbox Demo']/following-sibling::label[text()='Click on check box']");
        this.disabledCheckBox = this.page.locator("(//h2[text()='Disabled Checkbox Demo']/following-sibling::div/label)[3]");
        this.multipleCheckBox= this.page.locator("//h2[text()='Multiple Checkbox Demo']/following-sibling::div//label");
        this.checkedText= this.page.locator("//p[text()='Checked!']");
        this.CheckAllButton= this.page.locator("//div[@class='flex gap-30 flex-wrap']/following-sibling::button[text()='Check All']");
        this.UncheckAllButton= this.page.locator("//div[@class='flex gap-30 flex-wrap']/following-sibling::button[text()='Uncheck All']");
    }
}