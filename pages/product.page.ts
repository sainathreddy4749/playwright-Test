import { Page, expect } from '@playwright/test';

export class Product {
    private readonly page: Page
    private readonly addToCart: string = 'button[id="add-to-cart-sauce-labs-backpack"]'

    constructor(page: Page) {
        this.page = page;
    }

    public async addBackPackToCart() {
        await this.page.locator(this.addToCart).click()
    }

    public async sortBy(sortOption: string) {
        await this.page.selectOption('.product_sort_container', sortOption);
    }

    public async validateSort(sortOption: string) {
        const prices = await this.page.locator('.inventory_item_price').allTextContents();
        const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
        const sortedPrices = [...numericPrices].sort((a, b) => sortOption === 'Price (low to high)' ? a - b : b - a);
        expect(numericPrices).toEqual(sortedPrices);
    }
}