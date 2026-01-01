import { HomePageActions } from './../Pages/HomePage/homePage.actions';
import { BootstrapListBoxActions } from '../Pages/bootstarpListBox/bootstrapListBox.actions';
import {test, expect} from '@playwright/test';

test("Verify Bootstrap List Box functionality", async ({page}) => {
    const homePage = new HomePageActions(page);
    await homePage.navigateToHomePage("https://www.lambdatest.com/selenium-playground/");
    await homePage.clickOnLink('Bootstrap List Box');

    let bootstrapListBox = new BootstrapListBoxActions(page);
    expect( await bootstrapListBox.isBootstrapListBoxHeadingisVisible()).toBeTruthy();
    await bootstrapListBox.searchItemInLeftListBox("Ngodo");
    await bootstrapListBox.searchItemInRightListBox("Kedungjenar");
    await bootstrapListBox.moveItemToRight();
    await bootstrapListBox.moveItemToLeft();
    await bootstrapListBox.verifyAllButton();
    await bootstrapListBox.moveAllToRight();
    await bootstrapListBox.moveAllToLeft();
});