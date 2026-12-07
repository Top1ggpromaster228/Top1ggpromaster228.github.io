import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { App } from '../App';

function goToMenuPage() {
  const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
  fireEvent.click(within(primaryNav).getByRole('link', { name: 'Меню' }));
}

describe('Cart pre-order and RU/EN localization', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it('switches UI between Russian and English', () => {
    render(<App />);
    goToMenuPage();

    expect(screen.getByText('Сезонное меню')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByText('Seasonal Menu')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'RU' }));
    expect(screen.getByText('Сезонное меню')).toBeInTheDocument();
  });

  it('adds a dish to the cart drawer and updates quantities', () => {
    render(<App />);
    goToMenuPage();

    const addButtons = screen.getAllByRole('button', { name: /В заказ/i });
    fireEvent.click(addButtons[0]);

    const cartBtn = screen.getByRole('button', { name: /Ваш предзаказ/i });
    expect(cartBtn).toHaveTextContent('1');

    fireEvent.click(cartBtn);
    const drawer = screen.getByRole('dialog', { name: /Ваш предзаказ/i });
    expect(drawer).toBeInTheDocument();
    const drawerScope = within(drawer);

    fireEvent.click(drawerScope.getByRole('button', { name: /Увеличить количество/i }));
    expect(cartBtn).toHaveTextContent('2');

    fireEvent.click(drawerScope.getByRole('button', { name: /Очистить/i }));
    expect(drawerScope.getByText(/Корзина пока пуста/i)).toBeInTheDocument();

    // Closing drawer via Escape key
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /Ваш предзаказ/i })).not.toBeInTheDocument();
  });
});
