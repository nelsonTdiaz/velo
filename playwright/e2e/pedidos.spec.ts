import { test, expect } from '@playwright/test';

test('deve consultar um pedido com sucesso', async ({ page }) => {
  await page.goto('http://localhost:5173', { timeout: 60000 });

  // Navegação para a consulta de pedido
  await expect(page).toHaveTitle(/Velô by Papito/)

  await page.getByRole('link', { name: 'Consultar Pedido' }).click();
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido');

  // Preenchimento e busca
  const searchInput = page.getByTestId('search-order-id');
  await searchInput.fill('VLO-ILCN2M');
  await page.getByRole('button', { name: 'Buscar Pedido' }).click();
  // await page.getByTestId('search-order-button').click();
  

  // Validação dos resultados

  await expect(page.getByText('VLO-ILCN2M')).toBeVisible();
  await expect(page.getByText('APROVADO')).toBeVisible()

  // usando snapshot

  await expect(page.getByTestId('order-result-VLO-ILCN2M')).toMatchAriaSnapshot(`
    - img
    - paragraph: Pedido
    - paragraph: VLO-ILCN2M
    - img
    - text: APROVADO
    `);


  // const resultId = page.getByTestId('order-result-id');
  // const resultStatus = page.getByTestId('order-result-status');

  // await expect(resultId).toBeVisible();
  // await expect(resultId).toContainText('VLO-ILCN2M');
  // await expect(resultStatus).toBeVisible();
  // await expect(resultStatus).toContainText('APROVADO');
});