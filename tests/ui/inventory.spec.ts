import { test, expect } from '../../fixtures';

test.describe('Inventory', () => {
  test('adding a product updates the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart('Sauce Labs Backpack');
    expect(await loggedInInventory.cartCount()).toBe(1);
  });

  test('price sort low to high is ascending', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
