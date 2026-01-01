import {Page, Locator} from '@playwright/test';

export class DragAndDropSliderLocators {
    dragAndDraopHeading: Locator;
    sliderHandle: Locator;
    sliderValue: Locator;

    constructor(page: Page) {
        this.dragAndDraopHeading = page.locator("//h1[@class='text-size-48 font-bold text-black text-center leading-none text-shadow md:w-full leading-height-70 mx-auto smtablet:text-size-30 smtablet:leading-height-42']");
        this.sliderHandle = page.locator("//div[@class='sp__range']//input[@class='sp__range']");
        this.sliderValue = page.locator("//div[@class='sp__range']//output[@id='range']");
    }
}