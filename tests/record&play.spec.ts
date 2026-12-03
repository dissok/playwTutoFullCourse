import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.jocelyndissok.com');
  //XPATH va chercher l'élément ("Contact" dans notre cas, qui est ici un LIEN)
  const titre = page.locator('xpath=//a[normalize-space(.)="Contact"]');
  await expect(titre).toBeVisible();
  //OU BIEN ACTUELLEMENT
  await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
  //await page.getByRole('button', { name: 'Jocelyn DISSOK' }).click();
  //await page.getByRole('searchbox', { name: 'Enter your search term' }).fill('jocelyndissok');
  //await expect(page.getByTitle('Jocelyn DISSOK')).toBeVisible();
  //await page.getByRole('button', { name: 'Search the web' }).click();

});

//Now, tests locator by Text, Title, Alt, Role, TestId, ...
test('Locators test', async ({ page }) => {
  await page.goto('https://www.jocelyndissok.com');
  //On va utiliser un locator de type 'getByRole'
  //ARRANGE, ACT & ASSERT
  await page.getByRole('link', {name: 'profil'}).click();
  await page.getByRole('link', {name: 'Web3', exact:true}).click();
  await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
});

test('Locators testBis', async ({ page }) => {
  await page.goto('https://www.google.com');
  //On va utiliser un locator de type 'getByLabel'
  //ARRANGE, ACT & ASSERT
  await page.getByLabel('Rech.').fill('jocelyndissok.com');
  await page.getByLabel('Rech.').press('Enter');  
  //await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
});

test('Locators testBisAlt', async ({ page }) => {
  await page.goto('https://github.com/dissok');
  //On va utiliser un locator de type 'getByAltText' pour les images
  //ARRANGE, ACT & ASSERT
  await page.getByAltText("View dissok's full-sized avatar").click();
  //await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
});

test('Locators testBisTitle', async ({ page }) => {
  await page.goto('https://www.youtube.com/results?search_query=cameroon');
  //On va utiliser un locator de type 'getByAltText' pour les images
  //ARRANGE, ACT & ASSERT
  await page.getByRole('button', {name: 'Reject the use of cookies and'}).click();
  await page.getByTitle("CAMEROON is NOT for BEGINNERS! 🇨🇲").click();
  //await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
});