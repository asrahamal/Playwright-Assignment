import {test, expect} from '@playwright/test';
import { HomePageActions } from './../Pages/HomePage/homePage.actions';
import { CheckboxDemoActions } from '../Pages/checkboxDemo/checkboxDemo.actions';

test("Verify Checkbox Demo functionality", async ({page}) => {
    const homePage = new HomePageActions(page);
    await homePage.navigateToHomePage("https://www.lambdatest.com/selenium-playground/");
    await homePage.clickOnLink('Checkbox Demo');


    let checkboxDemo = new CheckboxDemoActions(page);
    expect( await checkboxDemo.isCheckboxDemoHeadingisVisible()).toBeTruthy();
    await checkboxDemo.selectSingleCheckbox();
    await checkboxDemo.selectDisableCheckbox();
    await checkboxDemo.selectMultipleCheckboxes();
    await checkboxDemo.unselectAllCheckboxes();
    await checkboxDemo.selectAllCheckboxes();
});