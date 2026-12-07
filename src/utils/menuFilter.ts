import type { DietaryTag, Dish, DishCategory, Locale } from '../types/restaurant';
import { toIntlLocale } from './locale';

export interface MenuFilterParams {
  category: DishCategory | 'all';
  activeTags: DietaryTag[];
  searchQuery: string;
  locale: Locale;
}

export function filterMenuDishes(dishes: Dish[], params: MenuFilterParams): Dish[] {
  const normalizedQuery = params.searchQuery.trim().toLowerCase();

  return dishes.filter((dish) => {
    if (params.category !== 'all' && dish.category !== params.category) {
      return false;
    }

    if (params.activeTags.length > 0) {
      const hasAllTags = params.activeTags.every((tag) => dish.tags.includes(tag));
      if (!hasAllTags) return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack = [
        dish.name[params.locale],
        dish.description[params.locale],
        dish.ingredients[params.locale],
        dish.name.ru,
        dish.name.en,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function formatPrice(price: number, locale: Locale = 'ru'): string {
  const formatted = new Intl.NumberFormat(toIntlLocale(locale)).format(price);
  return `${formatted}\u00A0₽`;
}
