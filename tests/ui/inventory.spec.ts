import { test, expect } from '../../fixtures/uiFixtures';
import { LoginPage } from '../../pages/loginpage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Inventory Module', () => {

test.beforeEach(async ({ page, testData }) => {
const loginPage = new LoginPage(page);

await loginPage.navigate();

await loginPage.login(
  testData.credentials?.username ?? 'standard_user',
  testData.credentials?.password ?? 'secret_sauce'
);
console.log('[inventory.spec] beforeEach -> logged in as', testData.credentials?.username ?? 'standard_user');

});

test('Verify all products load correctly', async ({ page }) => {

const inventoryPage = new InventoryPage(page);

const count = await inventoryPage.getProductCount();

console.log('[inventory.spec] Verify all products load correctly -> product count =', count);
expect(count).toBeGreaterThan(0);

const names =
  await inventoryPage.getProductNames();

const descriptions =
  await inventoryPage.getProductDescriptions();

const prices =
  await inventoryPage.getProductPrices();

console.log('[inventory.spec] Verify all products load correctly -> names, descriptions, prices counts', names.length, descriptions.length, prices.length);
expect(names.length).toBe(count);
expect(descriptions.length).toBe(count);
expect(prices.length).toBe(count);

});

test('Sort products Name A-Z', async ({ page }) => {

const inventoryPage = new InventoryPage(page);

await inventoryPage.sortProducts('az');

const actual =
  await inventoryPage.getProductNames();

const expected = [...actual].sort();

expect(actual).toEqual(expected);
console.log('[inventory.spec] Sort products Name A-Z -> verified order');

});

test('Sort products Name Z-A', async ({ page }) => {

const inventoryPage = new InventoryPage(page);

await inventoryPage.sortProducts('za');

const actual =
  await inventoryPage.getProductNames();

const expected =
  [...actual].sort().reverse();

expect(actual).toEqual(expected);
console.log('[inventory.spec] Sort products Name Z-A -> verified order');

});

test('Sort products Price Low to High', async ({ page }) => {

const inventoryPage = new InventoryPage(page);

await inventoryPage.sortProducts('lohi');

const actual =
  await inventoryPage.getProductPrices();

const expected =
  [...actual].sort((a, b) => a - b);

expect(actual).toEqual(expected);
console.log('[inventory.spec] Sort products Price Low to High -> verified order');

});

test('Sort products Price High to Low', async ({ page }) => {

const inventoryPage = new InventoryPage(page);

await inventoryPage.sortProducts('hilo');

const actual =
  await inventoryPage.getProductPrices();

const expected =
  [...actual].sort((a, b) => b - a);

expect(actual).toEqual(expected);
console.log('[inventory.spec] Sort products Price High to Low -> verified order');

});

test('Verify Product Details Page', async ({ page, testData }) => {

const inventoryPage = new InventoryPage(page);

const productName = testData.products?.[0]?.name ?? 'Sauce Labs Backpack';

const listing = await inventoryPage.getProductDetailsFromListing(productName);

await inventoryPage.openProductDetails(productName);

console.log('[inventory.spec] Verify Product Details Page -> opened product details for', productName);

await expect(
  page.locator('.inventory_details_name')
).toHaveText(listing.name ?? '');

await expect(
  page.locator('.inventory_details_desc')
).toHaveText(listing.description ?? '');

await expect(
  page.locator('.inventory_details_price')
).toHaveText(listing.price ?? '');

console.log('[inventory.spec] Verify Product Details Page -> compared listing values');

});
});