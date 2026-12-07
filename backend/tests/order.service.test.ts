import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OrderService } from '../src/services/order.service.js';
import { OrderRepository } from '../src/repositories/order.repository.js';
import { VariantRepository } from '../src/repositories/variant.repository.js';
import { AddressRepository } from '../src/repositories/address.repository.js';
import { UserRepository } from '../src/repositories/user.repository.js';
import { ApiError } from '../src/middlewares/errorHandler.js';

describe('OrderService - Tests unitarios', () => {
  let orderService: OrderService;

  beforeEach(() => {
    vi.restoreAllMocks();
    orderService = new OrderService();
  });

  it('debe crear una orden válida, calcular total y descontar stock', async () => {
    vi.spyOn(UserRepository.prototype, 'findByUserId').mockResolvedValue({
      id: 'user-db-1',
      user_id: 'auth-1',
      email: 'cliente@test.com',
      full_name: 'Cliente Test',
    } as never);
    vi.spyOn(AddressRepository.prototype, 'findById').mockResolvedValue({
      id: 'addr-1',
      user_id: 'user-db-1',
      address_line1: 'Av. Pellegrini 123',
      address_line2: null,
      city: 'Rosario',
      state: 'Santa Fe',
      postal_code: '2000',
      country: 'Argentina',
    } as never);
    vi.spyOn(VariantRepository.prototype, 'findById').mockResolvedValue({
      id: 'var-1',
      price: 13000,
      stock: 10,
    } as never);
    vi.spyOn(OrderRepository.prototype, 'create').mockResolvedValue({ id: 42 } as never);
    const createItemsSpy = vi
      .spyOn(OrderRepository.prototype, 'createOrderItems')
      .mockResolvedValue([] as never);
    const updateStockSpy = vi
      .spyOn(VariantRepository.prototype, 'updateStock')
      .mockResolvedValue({} as never);
    vi.spyOn(OrderRepository.prototype, 'findById').mockResolvedValue({
      id: 42,
      user_id: 'user-db-1',
      direction_id: 'addr-1',
      delivery_date: '2026-12-14T00:00:00Z',
      shipping_cost: 0,
      state: 'pending',
      created_at: '2026-12-07T00:00:00Z',
      updated_at: '2026-12-07T00:00:00Z',
      items: [
        {
          id: 'item-1',
          variant_id: 'var-1',
          quantity: 2,
          price: 13000,
        },
      ],
    } as never);

    const order = await orderService.createOrder('auth-1', {
      addressId: 'addr-1',
      items: [{ variantId: 'var-1', quantity: 2 }],
    });

    expect(createItemsSpy).toHaveBeenCalledWith([
      {
        order_id: 42,
        variant_id: 'var-1',
        quantity: 2,
        price: 13000,
      },
    ]);
    expect(updateStockSpy).toHaveBeenCalledWith('var-1', 8);
    expect(order.id).toBe(42);
    expect(order.totalAmount).toBe(26000);
    expect(order.status).toBe('pending');
  });

  it('debe lanzar ApiError 400 cuando no hay stock suficiente', async () => {
    vi.spyOn(UserRepository.prototype, 'findByUserId').mockResolvedValue({
      id: 'user-db-1',
      user_id: 'auth-1',
    } as never);
    vi.spyOn(AddressRepository.prototype, 'findById').mockResolvedValue({
      id: 'addr-1',
      user_id: 'user-db-1',
    } as never);
    vi.spyOn(VariantRepository.prototype, 'findById').mockResolvedValue({
      id: 'var-1',
      price: 13000,
      stock: 1,
    } as never);

    await expect(
      orderService.createOrder('auth-1', {
        addressId: 'addr-1',
        items: [{ variantId: 'var-1', quantity: 5 }],
      })
    ).rejects.toMatchObject({
      statusCode: 400,
      message: 'Stock insuficiente. Disponible: 1',
    });
  });

  it('debe rechazar un estado de orden inválido con ApiError 400', async () => {
    await expect(orderService.updateOrderStatus(42, 'estado_inexistente')).rejects.toBeInstanceOf(
      ApiError
    );
    await expect(orderService.updateOrderStatus(42, 'estado_inexistente')).rejects.toMatchObject({
      statusCode: 400,
      message: 'Estado de orden inválido',
    });
  });
});
