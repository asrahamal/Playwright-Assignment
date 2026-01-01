import {Page, Locator} from 'playwright';

export class JqueryDropdownsLocators {
    jqueryDropdownsHeading: Locator;
    searchCountry: Locator;
    searchDisabled: Locator;
    countryDropdown: Locator;
    multiselectDropdown: Locator;
    disabledDropdown: Locator;
    selectFilesDropdown:Locator;
    multiselectRemoveButton:Locator;

    constructor(page: Page) {
        this.jqueryDropdownsHeading = page.locator("//h1[@class='text-size-48 font-bold text-black text-center leading-none text-shadow md:w-full leading-height-70 mx-auto smtablet:text-size-30 smtablet:leading-height-42']"); 
        this.searchCountry = page.locator("(//input[@class='select2-search__field'])[1]");
        this.searchDisabled = page.locator("(//input[@class='select2-search__field'])[2]");
        this.countryDropdown = page.locator("(//span[@class='select2-selection select2-selection--single'])[1]");
        this.multiselectDropdown = page.locator("//span[@class='select2-selection select2-selection--multiple']//input[@class='select2-search__field']");
        this.disabledDropdown = page.locator("//span[@class='select2-selection__rendered' and @title='Puerto Rico']");
        this.selectFilesDropdown = page.locator("//select[@name='files']");
        this.multiselectRemoveButton= page.locator("(//span[@class='select2-selection__choice__remove'])[1]")
    }}