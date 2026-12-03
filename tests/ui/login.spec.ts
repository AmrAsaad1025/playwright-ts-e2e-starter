import { test } from '../../fixtures';

test.describe('Login', () => {
  test('valid user reaches the inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectError('locked out');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'wrong');
    await loginPage.expectError('do not match');
  });
});
