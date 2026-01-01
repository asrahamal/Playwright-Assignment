import {test, expect} from '@playwright/test';
import { HomePageActions } from '../Pages/HomePage/homePage.actions';
import { JavascriptAlertsActions } from '../Pages/javascriptAlerts/javascriptAlerts.actions';
test("Verify Javascript Alerts functionality", async ({page}) => {
    const homePage = new HomePageActions(page);
    await homePage.navigateToHomePage("https://www.lambdatest.com/selenium-playground/");
    await homePage.clickOnLink('Javascript Alerts');
    let javascriptAlerts = new JavascriptAlertsActions(page);
    expect( await javascriptAlerts.isJavascriptAlertsHeadingVisible()).toBeTruthy();
    await javascriptAlerts.handleJavascriptAlert();
    await javascriptAlerts.handleConfirmAlert();
    await javascriptAlerts.handlePromptAlert("Playwright Test");
});