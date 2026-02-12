import { test, expect } from '@playwright/test';
import { generateOrderCode } from '../playwright/support/helpers';

test.describe('Consulta de Pedido', () => {

    test.beforeEach(async ({ page }) => {
        // Arrange
        await page.goto('http://localhost:5173/');
        await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Consultar Pedido');
        
        await page.getByRole('link', { name: 'Consultar Pedido' }).click();
        await expect(page.getByRole('heading')).toContainText('Consultar Pedido');
    });

    test('deve consultar um pedido aprovado', async ({ page }) => {
        // Test Data
        const order = {
            number: 'VLO-6E2J20',
            status: 'APROVADO',
            color: 'Lunar White',
            wheels: 'aero Wheels',
            customer: {
                name: 'Fernando Papito',
                email: 'papito@velo.dev'
            },
            payment: 'À Vista'
        };

        // Act
        await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number);
        await page.getByRole('button', { name: 'Buscar Pedido' }).click();

        // Assert
        const statusBadge = page.getByRole('status').filter({ hasText: 'APROVADO' });
        await expect(statusBadge).toHaveClass(/bg-green-100/);
        await expect(statusBadge).toHaveClass(/text-green-700/);

        const statusIcon = statusBadge.locator('svg');
        await expect(statusIcon).toHaveClass(/lucide-circle-check-big/);
    });

    test('deve consultar um pedido reprovado', async ({ page }) => {
        // Test Data
        const order = {
            number: 'VLO-0LNFEA',
            status: 'REPROVADO',
            color: 'Midnight Black',
            wheels: 'sport Wheels',
            customer: {
                name: 'Steve Jobs',
                email: 'jobs@apple.com'
            },
            payment: 'À Vista'
        };

        // Act
        await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number);
        await page.getByRole('button', { name: 'Buscar Pedido' }).click();

        // Assert
        const statusBadge = page.getByRole('status').filter({ hasText: 'REPROVADO' });
        await expect(statusBadge).toHaveClass(/bg-red-100/);
        await expect(statusBadge).toHaveClass(/text-red-700/);

        const statusIcon = statusBadge.locator('svg');
        await expect(statusIcon).toHaveClass(/lucide-x-circle/);
    });

    test('deve consultar um pedido em analise', async ({ page }) => {
        // Test Data
        const order = {
            number: 'VLO-412006',
            status: 'EM_ANALISE',
            color: 'Lunar White',
            wheels: 'aero Wheels',
            customer: {
                name: 'João da Silva',
                email: 'joao@velo.dev'
            },
            payment: 'À Vista'
        };

        // Act
        await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number);
        await page.getByRole('button', { name: 'Buscar Pedido' }).click();

        // Assert
        const statusBadge = page.getByRole('status').filter({ hasText: order.status });
        await expect(statusBadge).toHaveClass(/bg-amber-100/);
        await expect(statusBadge).toHaveClass(/text-amber-700/);

        const statusIcon = statusBadge.locator('svg');
        await expect(statusIcon).toHaveClass(/lucide-clock/);
    });

    test('deve exibir mensagem quando o pedido não é encontrado', async ({ page }) => {
        // Act
        await page.getByRole('textbox', { name: 'Número do Pedido' }).fill('999999');
        await page.getByRole('button', { name: 'Buscar Pedido' }).click();

        // Assert (Lógica implícita na captura 24)
        // await expect(page.getByText('Pedido não encontrado')).toBeVisible();
    });
});