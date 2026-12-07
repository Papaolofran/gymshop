import { test, expect } from '@playwright/test';

const mockProduct = {
  id: 'prod-e2e-1',
  name: 'Proteína Whey Test',
  slug: 'proteina-whey-test',
  brand: 'ENA',
  features: ['24g de proteína por porción', 'Rápida absorción'],
  images: ['https://via.placeholder.com/300'],
  highlighted: true,
  created_at: '2026-01-01T00:00:00Z',
  category_id: 'cat-1',
  categories: { id: 'cat-1', name: 'Suplementos', slug: 'suplementos' },
  variants: [
    {
      id: 'var-e2e-1',
      price: 34500,
      stock: 10,
      color: null,
      color_name: null,
      size: null,
      flavor: 'Chocolate',
      weight: '1kg',
    },
  ],
};

test.describe('GymShop - Test End-to-End (E2E)', () => {
  test('flujo completo: catálogo, detalle de producto, agregar al carrito y acceso a login', async ({ page }) => {
    await page.route('**/rest/v1/products**', async (route) => {
      const accept = route.request().headers()['accept'] || '';
      const isSingle = accept.includes('application/vnd.pgrst.object+json');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: { 'content-range': '0-0/1' },
        body: JSON.stringify(isSingle ? mockProduct : [mockProduct]),
      });
    });

    await page.route('**/rest/v1/categories**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: 'cat-1', name: 'Suplementos', slug: 'suplementos' }]),
      });
    });

    await page.route('**/auth/v1/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ user: null, session: null }),
      });
    });

    // 1. Navegar al Home y verificar que cargan las secciones principales
    await page.goto('/');
    await expect(page.getByText('Nuevos productos')).toBeVisible();
    await expect(page.getByText('Productos Destacados')).toBeVisible();

    // 2. Ir al catálogo de Productos
    await page.getByRole('link', { name: 'Productos', exact: true }).first().click();
    await expect(page).toHaveURL(/\/productos$/);
    await expect(page.getByRole('heading', { name: 'Productos', exact: true })).toBeVisible();
    await expect(page.getByText('Proteína Whey Test').first()).toBeVisible();

    // 3. Entrar al detalle del producto y agregar al carrito
    await page.getByAltText('Proteína Whey Test').first().click();
    await expect(page).toHaveURL(/\/productos\/proteina-whey-test$/);
    await expect(page.getByRole('button', { name: 'Agregar al carro' })).toBeEnabled();
    await page.getByRole('button', { name: 'Agregar al carro' }).click();

    // Verificar que se abre el carrito con el producto agregado
    await expect(page.getByText('1 artículo')).toBeVisible();
    await expect(page.getByText('Continuar con la compra')).toBeVisible();

    // 4. Navegar al formulario de Login y verificar controles
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
    await expect(page.getByPlaceholder('Ingresa tu correo electrónico')).toBeVisible();
    await expect(page.getByPlaceholder('Ingresa tu contraseña')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible();
  });
});
