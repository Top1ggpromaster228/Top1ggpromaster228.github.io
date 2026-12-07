import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LocaleProvider } from '../i18n/LocaleContext';
import { ToastProvider } from '../context/ToastContext';
import { CartProvider } from '../context/CartContext';
import { MenuSection } from '../components/MenuSection';

// More than 30 dishes so the menu has to offer a second page.
vi.mock('../data/menu', () => ({
  MENU_DISHES: Array.from({ length: 31 }, (_, index) => ({
    id: `dish-${index + 1}`,
    name: { ru: `Блюдо ${index + 1}`, en: `Dish ${index + 1}` },
    description: { ru: 'Описание блюда', en: 'Dish description' },
    ingredients: { ru: 'Ингредиенты', en: 'Ingredients' },
    pairing: { ru: 'Пара к блюду', en: 'Pairing' },
    price: 100 + index,
    weight: '200 г',
    calories: 100,
    category: 'starters',
    tags: [],
    image: '/images/dish-starter.jpg',
  })),
}));

function renderMenu() {
  return render(
    <LocaleProvider>
      <ToastProvider>
        <CartProvider>
          <MenuSection />
        </CartProvider>
      </ToastProvider>
    </LocaleProvider>,
  );
}

describe('menu page pagination', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows 30 dishes on the first page and lets the guest flip to the next one', () => {
    renderMenu();

    expect(screen.getAllByRole('button', { name: /В заказ/i })).toHaveLength(30);
    expect(screen.getByText('Показано 1–30 из 31')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Страницы меню' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Страница 2' }));

    expect(screen.getAllByRole('button', { name: /В заказ/i })).toHaveLength(1);
    expect(screen.getByText('Блюдо 31')).toBeInTheDocument();
    expect(screen.getByText('Показано 31–31 из 31')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Назад' }));

    expect(screen.getByText('Блюдо 1')).toBeInTheDocument();
    expect(screen.getByText('Показано 1–30 из 31')).toBeInTheDocument();
  });

  it('hides pagination when filters leave a single page', () => {
    renderMenu();

    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Поиск по названию или ингредиенту…' }),
      { target: { value: 'Блюдо 3' } },
    );

    expect(screen.getByText('3 блюда')).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Страницы меню' })).not.toBeInTheDocument();
  });
});
