import { test,expect } from '@playwright/test';
test('edita texto, deshace y recupera proyecto local',async({page})=>{
  await page.goto('/');
  await expect(page.getByText('Guardado local')).toBeVisible();
  await page.frameLocator('iframe').getByText('Bienvenidos').dispatchEvent('click');
  await page.getByLabel('Texto visible').fill('Hola Chile');
  await expect(page.frameLocator('iframe').getByText('Hola Chile')).toHaveText('Hola Chile');
  await page.getByRole('button',{name:'↶ Deshacer'}).click();
  await expect(page.frameLocator('iframe').getByText('Bienvenidos')).toHaveText('Bienvenidos');
  await page.getByRole('button',{name:'↷ Rehacer'}).click();
  await expect(page.getByText('Guardado local')).toBeVisible();
  await page.reload();
  await expect(page.frameLocator('iframe').getByText('Hola Chile')).toHaveText('Hola Chile');
});
test('añade formulario y modifica distribución',async({page})=>{
  await page.goto('/');
  await page.getByRole('combobox',{name:'Elemento',exact:true}).selectOption('form');
  await page.getByRole('button',{name:'＋ Añadir',exact:true}).click();
  await expect(page.frameLocator('iframe').locator('form')).toHaveCount(1);
  await page.getByRole('button',{name:'Diseño',exact:true}).click();
  await page.getByRole('combobox',{name:'Distribución'}).selectOption('grid');
  await expect(page.frameLocator('iframe').locator('form')).toHaveCSS('display','grid');
  await page.getByRole('button',{name:'Capa',exact:true}).click();
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:'Eliminar capa'}).click();
  await expect(page.frameLocator('iframe').locator('form')).toHaveCount(0);
});
