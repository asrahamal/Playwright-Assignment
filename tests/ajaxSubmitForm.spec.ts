import { HomePageActions } from './../Pages/HomePage/homePage.actions';
import {test, expect} from '@playwright/test';
import { AjaxSubmitFormActions } from '../Pages/ajaxSubmitForm/ajaxSubmitForm.actions';

test("Verify Ajax Form Submit functionality", async ({page}) => {
    const homePage = new HomePageActions(page);
    await homePage.navigateToHomePage("https://www.lambdatest.com/selenium-playground/");
    await homePage.clickOnLink('Ajax Form Submit');

    let ajaxForm = new AjaxSubmitFormActions(page);
    expect(await ajaxForm.isAjaxFormSubmitHeadingisVisible()).toBeTruthy();
    await ajaxForm.FillNameField("Asrah Amal");
    await ajaxForm.FillMessageField("Message 123");
    await ajaxForm.clickOnSubmitButton();
    expect(await ajaxForm.isAjaxFormSubmitHeadingisVisible()).toBe(true)
});