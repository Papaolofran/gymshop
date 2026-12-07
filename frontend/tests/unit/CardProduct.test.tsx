import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CardProduct } from '../../src/components/products/CardProduct';
import type { VariantProduct } from '../../src/interfaces';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('react-hot-toast', () => {
  const toastFn = vi.fn();
  return {
    default: Object.assign(toastFn, {
      error: vi.fn(),
      success: vi.fn(),
    }),
  };
});

const baseVariant: VariantProduct = {
  id: 'var-1',
  stock: 10,
  price: 25000,
  color: '#000000',
  color_name: 'Negro',
  size: 'M',
  flavor: null,
  weight: null,
};

describe('CardProduct - Test unitario de componente', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza nombre, precio formateado y badge DESTACADO cuando corresponde', () => {
    render(
      <MemoryRouter>
        <CardProduct
          img="https://example.com/remera.png"
          name="Remera Oversize Gym"
          price={25000}
          slug="remera-oversize-gym"
          colors={[{ name: 'Negro', color: '#000000' }]}
          variants={[baseVariant]}
          highlighted={true}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Remera Oversize Gym')).toBeInTheDocument();
    expect(screen.getByText(/25\.000,00/)).toBeInTheDocument();
    expect(screen.getByText('DESTACADO')).toBeInTheDocument();
    expect(screen.getByAltText('Remera Oversize Gym')).toBeInTheDocument();
  });

  it('navega al detalle del producto al hacer clic cuando hay stock', () => {
    render(
      <MemoryRouter>
        <CardProduct
          img=""
          name="Creatina 300g"
          price={22500}
          slug="creatina-300g"
          colors={[]}
          variants={[baseVariant]}
          highlighted={false}
        />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('Sin imagen'));
    expect(mockNavigate).toHaveBeenCalledWith('/productos/creatina-300g');
  });

  it('muestra tag Agotado y bloquea la navegación cuando el stock total es 0', () => {
    const outOfStockVariant: VariantProduct = { ...baseVariant, stock: 0 };

    render(
      <MemoryRouter>
        <CardProduct
          img=""
          name="Producto Sin Stock"
          price={15000}
          slug="producto-sin-stock"
          colors={[]}
          variants={[outOfStockVariant]}
          highlighted={false}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Agotado')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Sin imagen'));
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
