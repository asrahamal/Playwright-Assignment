import {Page, expect} from '@playwright/test';
import {DragAndDropSliderLocators} from './dragAndDropSlider.locators';
import { HomePageActions } from '../HomePage/homePage.actions';


export class DragAndDropSliderActions extends HomePageActions {
    locators: DragAndDropSliderLocators;

    constructor(page: Page) {
        super(page);
        this.locators = new DragAndDropSliderLocators(page);
    }

    async isDragAndDropSliderHeadingVisible():Promise<boolean>{
        await this.waitForPageToLoad();
        return await this.locators.dragAndDraopHeading.isVisible();
    }

    async locateSliderHandle(){
        await this.waitForPageToLoad();
        await this.locators.sliderHandle.isVisible();
    }
    async locateSliderValue(){
        await this.waitForPageToLoad();
        await this.locators.sliderValue.isVisible();
    }
    async dragSliderToValue(targetValue: number){
        await this.waitForPageToLoad();
        await this.locators.sliderHandle.fill(targetValue.toString());
        await expect(this.locators.sliderValue)
            .toHaveText(targetValue.toString());
    }
}