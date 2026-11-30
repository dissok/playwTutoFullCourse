import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.qwant.com/?q=jocelyndissok&t=web');
  //await page.getByRole('button', { name: 'Jocelyn DISSOK' }).click();
  //await page.getByRole('searchbox', { name: 'Enter your search term' }).fill('jocelyndissok');
  //await expect(page.getByTitle('Jocelyn DISSOK')).toBeVisible();
  //await page.getByRole('button', { name: 'Search the web' }).click();

});