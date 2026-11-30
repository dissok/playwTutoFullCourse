import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://github.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill('5678HVJHKBKjb');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('jhvulln');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
});

test.only('test choix site jocelyndissok sur google', async ({ page }) => {
// Se positionner sur la page d'accueil de google
await page.goto('https://opensearch.org');

// ARRANGE & ACT: Création des variables qui vont bien et actions

// ASSERT: Vérifier les résultats obtenus vS attendus
});