import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

const mockGetUser = vi.fn();
const mockFrom = vi.fn();

vi.mock('../src/config/database.js', () => ({
  supabase: {
    auth: {
      getUser: mockGetUser,
    },
  },
  supabaseAdmin: {
    from: mockFrom,
    auth: {
      admin: {
        deleteUser: vi.fn(),
        updateUserById: vi.fn(),
      },
    },
    storage: {
      from: vi.fn(),
    },
  },
}));

const { default: app } = await import('../src/app.js');

function createQueryChain(result: { data?: unknown; error?: unknown; count?: number | null }) {
  const chain: Record<string, unknown> = {};
  chain.select = vi.fn(() => chain);
  chain.eq = vi.fn(() => chain);
  chain.order = vi.fn(() => chain);
  chain.limit = vi.fn(() => chain);
  chain.range = vi.fn(() => chain);
  chain.maybeSingle = vi.fn().mockResolvedValue(result);
  chain.single = vi.fn().mockResolvedValue(result);
  chain.then = (resolve: (val: unknown) => void) => Promise.resolve(result).then(resolve);
  return chain;
}

describe('Backend API - Tests de integración', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/health responde 200 con estado operativo', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('GymShop API funcionando correctamente');
  });

  it('GET /api/products devuelve productos transformados y paginación', async () => {
    const productsData = [
      {
        id: 'p-1',
        name: 'Creatina Monohidrato',
        slug: 'creatina-monohidrato',
        features: ['300g', 'Micronizada'],
        brand: 'ENA',
        images: ['https://example.com/creatina.png'],
        highlighted: false,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
        category: { id: 'c-1', name: 'Suplementos', slug: 'suplementos' },
        variants: [
          {
            id: 'v-1',
            product_id: 'p-1',
            sku: 'CRE-300',
            attributes: { weight: '300g' },
            price: 22500,
            stock: 10,
            is_active: true,
          },
        ],
      },
    ];

    let callCount = 0;
    mockFrom.mockImplementation(() => {
      callCount += 1;
      if (callCount === 1) {
        return createQueryChain({ data: productsData, error: null });
      }
      return createQueryChain({ count: 1, error: null });
    });

    const res = await request(app).get('/api/products');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].name).toBe('Creatina Monohidrato');
    expect(res.body.pagination.total).toBe(1);
  });

  it('GET /api/users/profile sin token devuelve 401', async () => {
    const res = await request(app).get('/api/users/profile');

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('GET /api/users/profile autenticado devuelve los datos del perfil', async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: 'auth-123', email: 'fran@test.com' } },
      error: null,
    });

    mockFrom.mockImplementation((table: string) => {
      if (table === 'users') {
        return createQueryChain({
          data: {
            id: 'u-1',
            user_id: 'auth-123',
            email: 'fran@test.com',
            full_name: 'Francisco Papaolo',
            phone: '3410000000',
            created_at: '2026-01-01T00:00:00Z',
            updated_at: '2026-01-01T00:00:00Z',
          },
          error: null,
        });
      }
      if (table === 'user_roles') {
        return createQueryChain({ data: { role: 'customer' }, error: null });
      }
      return createQueryChain({ data: null, error: null });
    });

    const res = await request(app)
      .get('/api/users/profile')
      .set('Authorization', 'Bearer fake-valid-jwt');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toMatchObject({
      email: 'fran@test.com',
      fullName: 'Francisco Papaolo',
      role: 'customer',
    });
  });

  it('GET /api/users con rol customer devuelve 403 Forbidden', async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: 'auth-123', email: 'fran@test.com' } },
      error: null,
    });

    mockFrom.mockImplementation((table: string) => {
      if (table === 'users') {
        return createQueryChain({
          data: { id: 'u-1', full_name: 'Francisco Papaolo' },
          error: null,
        });
      }
      if (table === 'user_roles') {
        return createQueryChain({ data: { role: 'customer' }, error: null });
      }
      return createQueryChain({ data: null, error: null });
    });

    const res = await request(app)
      .get('/api/users')
      .set('Authorization', 'Bearer fake-valid-jwt');

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/orders/webhook responde 200 OK ante notificación sin pago válido', async () => {
    const res = await request(app)
      .post('/api/orders/webhook')
      .send({ type: 'test', data: { id: '0' } });

    expect(res.status).toBe(200);
    expect(res.text).toBe('OK');
  });
});
