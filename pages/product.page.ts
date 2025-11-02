import { Page } from "@playwright/test"

export class Product {
    private readonly page: Page
    private readonly addToCart: string = 'button[id="add-to-cart-sauce-labs-backpack"]'
    private readonly sortDropdown: string = 'select[data-test="product-sort-container"]'
    private readonly priceLocator: string = '.inventory_item_price'

    constructor(page: Page) {
        this.page = page;
    }

    public async addBackPackToCart() {
        await this.page.locator(this.addToCart).click()
    }

    public async sortProductsBy(sortOption: string) {
        await this.page.locator(this.sortDropdown).selectOption({ label: sortOption });
    }

    public async validatePricesSorted() {
        const prices = await this.page.locator(this.priceLocator).allTextContents();
        const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
        const sortedHighToLow = [...numericPrices].sort((a, b) => b - a);
        const sortedLowToHigh = [...numericPrices].sort((a, b) => a - b);

        const isHighToLow = numericPrices.every((price, index) => price === sortedHighToLow[index]);
        const isLowToHigh = numericPrices.every((price, index) => price === sortedLowToHigh[index]);

        if (!isHighToLow && !isLowToHigh) {
            throw new Error('Prices are not sorted correctly');
        }
    }
}
