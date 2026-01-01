import {Page, Locator} from 'playwright';


export class BootstrapListBoxLocators {
    bootStrapListBoxHeading:Locator;
    searchLeft:Locator;
    searchRight:Locator;
    moveLeftButton:Locator;
    moveRightButton:Locator;
    allLeftButton:Locator;
    allRightButton:Locator;
    leftItemList:Locator;
    rightItemList:Locator;

    constructor(private page: Page) {
        this.bootStrapListBoxHeading= this.page.locator("//h1[@class='text-size-64 font-bold text-black text-center leading-none md:w-full leading-height-70 mx-auto smtablet:text-size-30 smtablet:leading-height-42']");
        this.searchLeft= this.page.locator("(//div[@class='input-group']/input[@name='SearchDualList'])[1]");
        this.searchRight= this.page.locator("(//div[@class='input-group']/input[@name='SearchDualList'])[2]");
        this.moveLeftButton= this.page.locator("//button[contains(@class,'move-left')]");
        this.moveRightButton= this.page.locator("//button[contains(@class,'move-right')]");
        this.allLeftButton= this.page.locator("(//div[@class='btn-group']/a[@type='checkbox'])[1]");
        this.allRightButton= this.page.locator("(//div[@class='btn-group']/a[@type='checkbox'])[2]");
        this.leftItemList= this.page.locator("(//ul[contains(@class,'list-group')])[1]//li");
        this.rightItemList= this.page.locator("(//ul[contains(@class,'list-group')])[2]//li");
    }
        

}