import {test, expect} from '@playwright/test';
import { HomePageActions } from '../Pages/HomePage/homePage.actions';
import { JqueryDropdownsAction } from '../Pages/jQueryDropdowns/jqueryDropdowns.actions';


test("Verify jQuery Dropdowns functionality", async ({page}) => {
    const homePage = new HomePageActions(page);
    await homePage.navigateToHomePage("https://www.lambdatest.com/selenium-playground/");
    await homePage.clickOnLink('JQuery Select dropdown');

    let jqueryDropdowns = new JqueryDropdownsAction(page);
    await jqueryDropdowns.isjqueryDropdownsHeadingVisible();
    await jqueryDropdowns.searchCountry("Australia");
    await jqueryDropdowns.selectCountry("Australia");
    await jqueryDropdowns.searchState("Alaska");
    await jqueryDropdowns.selectState("Alaska");
    // await jqueryDropdowns.selectState("Arizona");
    await jqueryDropdowns.removeSelectedState();
    await jqueryDropdowns.searchDisabledCountry("Puerto Rico");
    await jqueryDropdowns.VerifyDisabledCountryNotSelectable("Guam");
    await jqueryDropdowns.selectFile("Java");



});