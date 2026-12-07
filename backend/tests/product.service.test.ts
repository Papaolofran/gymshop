import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductService } from '../src/services/product.service.js';
import { ProductRepository } from '../src/repositories/product.repository.js';
import { ApiError } from '../src/middlewares/errorHandler.js';

describe('ProductService - Tests unitarios', () => {
  let productService: ProductService;

  beforeEach(() => {
    vi.restoreAllMocks();
    productService = new ProductService();
  });

  it('debe listar productos transformados con paginación correcta', async () => {
    vi.spyOn(ProductRepository.prototype, 'findAll').mockResolvedValue([
      {
        id: 'prod-1',
        name: 'Proteína Whey 1kg',
        slug: 'proteina-whey-1kg',
        features: ['24g proteína', 'Sin azúcar agregada'],
        brand: 'Star Nutrition',
        images: ['https://example.com/whey.jpg'],
        highlighted: true,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
        category: { id: 'cat-1', name: 'Suplementos', slug: 'suplementos' },
        variants: [
          {
            id: 'var-1',
            product_id: 'prod-1',
            sku: 'WHEY-CHOC',
            attributes: { flavor: 'Chocolate' },
            price: 34500,
            stock: 15,
            is_active: true,
          },
        ],
      },
    ] as never);
    vi.spyOn(ProductRepository.prototype, 'count').mockResolvedValue(25);

    const result = await productService.getAllProducts(2, 10);

    expect(ProductRepository.prototype.findAll).toHaveBeenCalledWith(10, 10);
    expect(result.products).toHaveLength(1);
    expect(result.products[0]).toMatchObject({
      id: 'prod-1',
      name: 'Proteína Whey 1kg',
      description: '24g proteína\nSin azúcar agregada',
      basePrice: 34500,
      isFeatured: true,
    });
    expect(result.pagination).toEqual({
      page: 2,
      limit: 10,
      total: 25,
      totalPages: 3,
    });
  });

  it('debe lanzar ApiError 400 si el término de búsqueda tiene menos de 2 caracteres', async () => {
    await expect(productService.searchProducts('a')).rejects.toMatchObject({
      statusCode: 400,
      message: 'El término de búsqueda debe tener al menos 2 caracteres',
    });
  });

  it('debe lanzar ApiError 404 cuando el producto por ID no existe', async () => {
    vi.spyOn(ProductRepository.prototype, 'findById').mockResolvedValue(null as never);

    await expect(productService.getProductById('inexistente')).rejects.toBeInstanceOf(ApiError);
    await expect(productService.getProductById('inexistente')).rejects.toMatchObject({
      statusCode: 404,
      message: 'Producto no encontrado',
    });
  });
});
