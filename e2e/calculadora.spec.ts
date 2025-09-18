import { test, expect } from '@playwright/test';

test.describe('Test e2e calculator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  })

  test('Should set input in 0 if the user press button "C"', async ({ page }) => {
    await page.locator('text=7').click()
    await page.locator('text=8').click()
    await page.locator('text=C').click()

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText(/^(0)?$/)
  })

  test('Should delete last character in the input if the user press button "←"', async ({ page }) => {
    await page.locator('text=7').click()
    await page.locator('text=8').click()
    await page.locator('text=←').click()

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText('7')
  })

  test('Should calculate operation if the user press button "="', async ({ page }) => {
    const op = 7 + 8;

    await page.locator('text=7').click()
    await page.locator('text=+').click()
    await page.locator('text=8').click()
    await page.getByRole('button', { name: '=' }).click()

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText(String(op))
  })

  test('should be able to go back in history up to 3 times', async ({ page }) => {
    await page.locator('text=1').click()
    await page.locator('text=+').click()
    await page.locator('text=2').click()
    await page.getByRole('button', { name: '=' }).click()

    await page.locator('text=+').click()
    await page.locator('text=4').click()
    await page.getByRole('button', { name: '=' }).click()

    await page.locator('text=+').click()
    await page.locator('text=5').click()
    await page.getByRole('button', { name: '=' }).click()

    await page.locator('text=his').click()
    await page.locator('text=his').click()
    await page.locator('text=his').click()

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText('7+5')
  })

  test('if it ends in a symbol, another symbol cannot be added.', async ({ page }) => {
    await page.locator('text=7').click()
    await page.locator('text=+').click()
    await page.locator('text=-').click()

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText('7+')
  })

  test('if is symbols does class bg-pink-700 text-white', async ({ page }) => {
    const symbol = page.locator('text=+')
    await expect(symbol).toContainClass('text-white');
    await expect(symbol).toContainClass('bg-pink-700');
  })

  test('if is symbols does class col-span-2', async ({ page }) => {
    const symbol = page.locator('text=C')
    await expect(symbol).toContainClass('col-span-[2]')
  })

  test('Should handle multiple consecutive operations', async ({ page }) => {
    const result = page.locator('[data-testid="result"]');

    await page.getByRole('button', { name: '5' }).click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '5' }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(result).toHaveText('10');

    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '5' }).click();
    await page.getByRole('button', { name: '=' }).click();
    await expect(result).toHaveText('15');
  });

  test('Should handle decimal numbers', async ({ page }) => {

    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '.' }).click();
    await page.getByRole('button', { name: '5' }).click(); // 2.5
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '.' }).click();
    await page.getByRole('button', { name: '5' }).click(); // 2.5 + 2.5
    await page.getByRole('button', { name: '=' }).click();

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText('5');
  });

  test('Should show error when dividing by zero', async ({ page }) => {
    await page.getByRole('button', { name: '1' }).click();
    await page.getByRole('button', { name: '/' }).click();
    await page.getByRole('button', { name: '0' }).click();
    await page.getByRole('button', { name: '=' }).click();

    const result = page.locator('[data-testid="result"]');
    await expect(result).toHaveText('Infinity');
  });

})