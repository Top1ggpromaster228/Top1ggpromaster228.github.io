import { describe, expect, it } from 'vitest';
import { MENU_DISHES } from '../data/menu';
import { filterMenuDishes, formatPrice } from '../utils/menuFilter';

describe('filterMenuDishes', () => {
  it('returns all dishes when no filters are active', () => {
    const result = filterMenuDishes(MENU_DISHES, {
      category: 'all',
      activeTags: [],
      searchQuery: '',
      locale: 'ru',
    });
    expect(result).toHaveLength(MENU_DISHES.length);
  });

  it('filters by category and multiple dietary tags', () => {
    const result = filterMenuDishes(MENU_DISHES, {
      category: 'woodfire',
      activeTags: ['vegan', 'gluten-free', 'spicy'],
      searchQuery: '',
      locale: 'en',
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('charred-cauliflower-tahini');
  });

  it('searches across dish name and ingredients in both locales', () => {
    const ruResult = filterMenuDishes(MENU_DISHES, {
      category: 'all',
      activeTags: [],
      searchQuery: 'лисичк',
      locale: 'ru',
    });
    expect(ruResult.some((d) => d.id === 'tagliolini-chanterelles')).toBe(true);

    const enResult = filterMenuDishes(MENU_DISHES, {
      category: 'all',
      activeTags: [],
      searchQuery: 'cardamom',
      locale: 'en',
    });
    expect(enResult.some((d) => d.id === 'basque-cheesecake-pear')).toBe(true);
  });
});

describe('formatPrice', () => {
  it('formats rubles with currency symbol via Intl.NumberFormat', () => {
    expect(formatPrice(1280, 'ru')).toContain('₽');
    expect(formatPrice(980, 'ru')).toMatch(/980\s₽/);
    expect(formatPrice(1280, 'en')).toBe('1,280\u00A0₽');
  });
});
