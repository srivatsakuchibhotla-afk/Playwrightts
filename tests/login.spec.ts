import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mouser-sit.emagia.com/ee/login');
  await page.getByRole('textbox', { name: 'USER NAME' }).fill('srivatsa.kuchibhotla');
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('emagia**');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByText('Receipt Summary', { exact: true }).click();
  await page.getByRole('link', { name: 'Gia' }).dblclick();
  await page.getByRole('heading', { name: '$' }).nth(2).click();
  await page.getByText('ON ACCOUNT').nth(2).click();
  await page.getByRole('checkbox', { name: 'Toggle Row Selected' }).check();
  await page.locator('.w-auto.d-flex.align-items-center.pr-0.pl-0.mre-1.justify-content-md-start.new-theader > .MuiButtonBase-root').click();
  await page.locator('.tableWrap.new-tableWrap.new-rightdrawer-tableWrap').click();
  await page.getByRole('cell', { name: 'Toggle Row Selected ✖' }).click();
  await page.locator('div').filter({ hasText: /^APPLY MATCH$/ }).click();
  await page.locator('div').filter({ hasText: /^APPLY MATCH$/ }).click();
  await page.getByTestId('CloseIcon').click();
  await page.locator('.col-6.pr-0.pl-0.d-flex.align-items-center.justify-content-end').click();
  await page.locator('.w-auto.d-flex.align-items-center.pr-0.pl-0.mre-1.justify-content-md-start.new-theader > .MuiButtonBase-root').click();
  await page.getByRole('columnheader', { name: 'Toggle All Rows Selected' }).click();
  await page.getByRole('checkbox', { name: 'Toggle All Rows Selected' }).check();
  page.once('dialog', (dialog: any) => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.getByTestId('CloseIcon').click();
  await page.getByRole('listitem').filter({ hasText: 'ssrivatsa.kuchibhotla' }).getByRole('link').click();
  await page.getByText('Logout').click();
});
