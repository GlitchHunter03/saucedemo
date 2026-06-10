import { Page, Locator } from '@playwright/test';

export class InventoryPage {
readonly page: Page;

// Page Locators
readonly inventoryContainer: Locator;
readonly inventoryItems: Locator;
readonly productNames: Locator;
readonly productDescriptions: Locator;
readonly productPrices: Locator;
readonly addToCartButtons: Locator;
readonly sortDropdown: Locator;
readonly cartBadge: Locator;
readonly cartIcon: Locator;
readonly burgerMenu: Locator;
readonly logoutLink: Locator;

constructor(page: Page) {
this.page = page;


this.inventoryContainer = page.locator('#inventory_container');
this.inventoryItems = page.locator('.inventory_item');

this.productNames = page.locator('.inventory_item_name');
this.productDescriptions = page.locator('.inventory_item_desc');
this.productPrices = page.locator('.inventory_item_price');

this.addToCartButtons = page.locator('button[data-test*="add-to-cart"]');

this.sortDropdown = page.locator('.product_sort_container');

this.cartBadge = page.locator('.shopping_cart_badge');
this.cartIcon = page.locator('.shopping_cart_link');
this.burgerMenu = page.locator('#react-burger-menu-btn');
this.logoutLink = page.locator('#logout_sidebar_link');

}

async isInventoryPageDisplayed(): Promise<boolean> {
const visible = await this.inventoryContainer.isVisible();
console.log(`[InventoryPage] isInventoryPageDisplayed -> ${visible}`);
return visible;
}

async getProductCount(): Promise<number> {
const count = await this.inventoryItems.count();
console.log(`[InventoryPage] getProductCount -> ${count}`);
return count;
}

async getProductNames(): Promise<string[]> {
const names = await this.productNames.allTextContents();
console.log(`[InventoryPage] getProductNames -> count=${names.length}`);
return names;
}

async getProductDescriptions(): Promise<string[]> {
const desc = await this.productDescriptions.allTextContents();
console.log(`[InventoryPage] getProductDescriptions -> count=${desc.length}`);
return desc;
}

async getProductPrices(): Promise<number[]> {
const prices = await this.productPrices.allTextContents();
const nums = prices.map(price => Number(price.replace('$', '').trim()));
console.log(`[InventoryPage] getProductPrices -> values=${nums.join(',')}`);
return nums;


}

async addProductToCart(productName: string): Promise<void> {
await this.page
.locator(
`.inventory_item:has-text("${productName}") button`
)
.click();
console.log(`[InventoryPage] addProductToCart -> clicked add for ${productName}`);
}

async removeProductFromCart(productName: string): Promise<void> {
await this.page
.locator(
`.inventory_item:has-text("${productName}") button`
)
.click();
console.log(`[InventoryPage] removeProductFromCart -> clicked remove for ${productName}`);
}

async getCartBadgeCount(): Promise<number> {
if (!(await this.cartBadge.isVisible())) {
console.log('[InventoryPage] getCartBadgeCount -> badge not visible, returning 0');
return 0;
}


return Number(await this.cartBadge.textContent());


}

async openCart(): Promise<void> {
await this.cartIcon.click();
console.log('[InventoryPage] openCart -> clicked cart icon');
}

async openProductDetails(productName: string): Promise<void> {
await this.page
.locator('.inventory_item_name', {
hasText: productName
})
.click();
console.log(`[InventoryPage] openProductDetails -> opened details for ${productName}`);
}

async getProductDetailsFromListing(productName: string) {
const product = this.page.locator(
`.inventory_item:has-text("${productName}")`
);


return {
  name: await product.locator('.inventory_item_name').textContent(),
  description: await product.locator('.inventory_item_desc').textContent(),
  price: await product.locator('.inventory_item_price').textContent()
};

// Note: logging is done by caller where appropriate


}

async sortProducts(
option:
| 'az'
| 'za'
| 'lohi'
| 'hilo'
): Promise<void> {
await this.sortDropdown.selectOption(option);
}

 async openMenu(): Promise<void> {
    await this.burgerMenu.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
