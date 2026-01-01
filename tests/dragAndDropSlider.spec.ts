import {test,expect} from 'playwright/test';
import { DragAndDropSliderActions } from '../Pages/dragAndDropSlider/dragAndDropSlider.actions';
import { HomePageActions } from '../Pages/HomePage/homePage.actions';


test("Verify Drag and Drop Slider Functionality", async ({page})=>{

    const homePage = new HomePageActions(page);
    await homePage.navigateToHomePage("https://www.lambdatest.com/selenium-playground/");
    await homePage.clickOnLink('Drag & Drop Sliders');

    let dragAndDropSlider = new DragAndDropSliderActions(page);
    expect( await dragAndDropSlider.isDragAndDropSliderHeadingVisible()).toBeTruthy();
    await dragAndDropSlider.locateSliderHandle();
    await dragAndDropSlider.locateSliderValue();
    await dragAndDropSlider.dragSliderToValue(95);
});