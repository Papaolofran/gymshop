import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from '../../src/components/shared/Pagination';

describe('Pagination - Test unitario de componente', () => {
  it('no renderiza paginación si todo entra en 1 página', () => {
    const { container } = render(
      <Pagination totalItems={8} page={1} setPage={vi.fn()} itemsPerPage={12} />
    );

    expect(container.firstChild).toBeNull();
  });

  it('muestra la página actual, deshabilita retroceder en página 1 y permite avanzar', () => {
    const setPage = vi.fn();

    render(<Pagination totalItems={30} page={1} setPage={setPage} itemsPerPage={12} />);

    expect(screen.getByText(/Página/)).toHaveTextContent('Página 1 de 3');
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toBeDisabled();
    expect(buttons[1]).not.toBeDisabled();

    fireEvent.click(buttons[1]);
    expect(setPage).toHaveBeenCalledTimes(1);
  });
});
