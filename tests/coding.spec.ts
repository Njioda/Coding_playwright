import { test, expect } from '@playwright/test';
import assert from 'assert';

test('Benzinreichweiten Rechner Testseite', async ({ page }) => {
  await page.goto('https://seleniumkurs.codingsolo.de');


   //await page.getByPlaceholder('Benutzername').fill('selenium42');
   await page.locator('input[name="__ac_name"]').fill('selenium42');
   await page.getByPlaceholder('Passwort').fill('R5vxI0j60');
   await page.click('input[name="buttons.login"]');
   await page.locator('#portaltab-burger-menu').click()
   await page.locator('.menu-item-title').filter({hasText: 'Selenium Testapplikationen'}).click()
   await page.locator('a.summary.url').filter({hasText: 'Benzinreichweiten Rechner Testseite'}).click()


   //await page.locator('input.btn.btn-primary').click()
   //await page.click('input[name="buttons.login"]');
   
   
   //await expect(page.locator('.portalMessage.info', { hasText: 'Willkommen! Sie sind nun angemeldet.'})).toBeVisible();
   //const statusMessage = page.locator('#global_statusmessage .portalMessage.info');
   //const statusMessage = page.locator('.portalMessage.info')
   //await expect(statusMessage).toContainText('Willkommen! Sie sind nun angemeldet.')
   await expect(page.locator('h1.documentFirstHeading', { hasText: 'Benzinreichweiten Rechner Testseite'})).toBeVisible();


   await page.locator('#kilometerstandAktuell').fill('1500')
   await page.locator('#kilometerstandBevor').fill('1000')
   await page.locator('#benzinmenge').fill('50')
   await page.getByRole('button', { name: 'Berechnen' }).click();

   const reichweiteText = await page.locator('#reichweite').textContent();
  assert.ok(reichweiteText?.includes('10.00'), 'Reichweite sollte 10.00 km/L sein');
   const entfernung = await page.locator('text=500.00 Kilometer').textContent();
  assert.ok(entfernung, 'Entfernung sollte 500.00 Kilometer sein');

  const tankkosten = await page.locator('text=70.00 Euro').textContent();
  assert.ok(tankkosten, 'Tankkosten sollten 70.00 Euro sein');

  const kostenProKm = await page.locator('text=7.00 Euro').textContent();
  assert.ok(kostenProKm, 'Kosten pro Kilometer sollten 7.00 Euro sein');

  await page.locator('#portaltab-burger-menu').click()
  await page.locator('.menu-item-title').filter({hasText:'Drag and Drop Beispiel'}).click()
    // Locate elements
  const source = page.locator('#green-logo');     // draggable image
  const target = page.locator('#droppable');      // yellow drop area
  //const source1 = page.locator('#blue-logo')
  //const target1 = page.locator('#droppable'); 
 // Perform drag and drop
  await source.dragTo(target);
  //await source.dragTo(target1);
  //await source.dragTo(source1)
  await expect(target).toContainText('green-logo abgelegt!');
  //await expect(target1).toContainText('blue-logo abgelegt!');
  await page.locator('#portaltab-burger-menu').click()
  await page.locator('.menu-item-title').filter({hasText:'Katzensuche Testseite (AJAX)'}).click()
  await expect(page.locator('h1.documentFirstHeading', { hasText: 'Katzensuche Testseite (AJAX)'})).toBeVisible();
  //await page.selectOption('#sortSelect', { label: 'Aufsteigend' });
  await page.selectOption('#anzahlSelect', { value: '6' });

 

   

   

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});

//test('get started link', async ({ page }) => {
  //await page.goto('https://playwright.dev/');

  // Click the get started link.
  //await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
//});
