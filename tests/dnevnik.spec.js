const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

async function dodaj(page, naziv, datum, lokacija = '') {
  await page.getByLabel('Naziv').fill(naziv);
  await page.getByLabel('Datum').fill(datum);
  await page.getByLabel('Lokacija').fill(lokacija);
  await page.getByRole('button', { name: 'Dodaj' }).click();
}

test('obrazec ima sloge in prikaže prvi dogodek', async ({ page }) => {
  await expect(page.locator('form')).toHaveCSS('display', 'grid');
  await expect(page.locator('#prazno')).toBeVisible();
  await dodaj(page, 'Vaje', '2026-12-19');
  await expect(page.locator('#stevec')).toHaveText('(1)');
  await expect(page.locator('#prazno')).toBeHidden();
  await expect(page.locator('li span')).toHaveText('19. 12. 2026 – Vaje');
});

test('lokacija in izbris se ohranita po osvežitvi', async ({ page }) => {
  await dodaj(page, 'Izpit', '2026-12-20', 'Maribor');
  await page.reload();
  await expect(page.locator('li span')).toHaveText('20. 12. 2026 – Izpit – Maribor');
  await page.getByRole('button', { name: 'Izbriši dogodek Izpit' }).click();
  await page.reload();
  await expect(page.locator('li')).toHaveCount(0);
  await expect(page.locator('#stevec')).toHaveText('(0)');
});

test('najzgodnejši dogodek je prvi', async ({ page }) => {
  await dodaj(page, 'A', '2026-12-20');
  await dodaj(page, 'Z', '2026-12-19');
  await expect(page.locator('li span')).toHaveText(['19. 12. 2026 – Z', '20. 12. 2026 – A']);
});
