import { test, expect } from '@playwright/test';

test('takeAscreenshotWithPlaywright', async ({ page }) => {
  await page.goto('https://www.jocelyndissok.com');
  //ARRANGE, ACT & ASSERT
  //Elt screenshot
  
  //Page screenshot

  //Full page screenshot

  await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();

});