import { describe, expect, it } from 'vitest';
import { getPageNumbers, paginate } from '../utils/pagination';

const items = Array.from({ length: 31 }, (_, index) => index + 1);

describe('menu pagination', () => {
  it('shows up to 30 dishes per page and continues on the next page', () => {
    const firstPage = paginate(items, 1, 30);
    expect(firstPage.items).toHaveLength(30);
    expect(firstPage.items[0]).toBe(1);
    expect(firstPage.totalPages).toBe(2);
    expect(firstPage.start).toBe(0);
    expect(firstPage.end).toBe(30);

    const secondPage = paginate(items, 2, 30);
    expect(secondPage.items).toEqual([31]);
    expect(secondPage.start).toBe(30);
  });

  it('keeps a single page when the menu has 30 dishes or fewer', () => {
    expect(paginate(items.slice(0, 30), 1, 30).totalPages).toBe(1);
    expect(paginate([], 1, 30)).toMatchObject({ page: 1, totalPages: 1, items: [] });
  });

  it('clamps out-of-range pages', () => {
    expect(paginate(items, 0, 30).page).toBe(1);
    expect(paginate(items, 99, 30).page).toBe(2);
    expect(paginate(items, Number.NaN, 30).page).toBe(1);
  });

  it('builds compact page numbers', () => {
    expect(getPageNumbers(1, 2)).toEqual([1, 2]);
    expect(getPageNumbers(1, 20)).toEqual([1, 2, 'ellipsis', 20]);
    expect(getPageNumbers(10, 20)).toEqual([1, 'ellipsis', 9, 10, 11, 'ellipsis', 20]);
    expect(getPageNumbers(20, 20)).toEqual([1, 'ellipsis', 19, 20]);
  });
});
