import { Then, When } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Product } from '../pages/product.page';

Then('I will add the backpack to the cart', async () => {
  await new Product(getPage()).addBackPackToCart();
});

When('I sort the items by {string}', async (sortOption: string) => {
  await new Product(getPage()).sortProductsBy(sortOption);
});

Then('all 6 items should be sorted correctly by price', async () => {
  await new Product(getPage()).validatePricesSorted();
});