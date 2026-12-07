export interface PageSlice<T> {
  items: T[];
  page: number;
  totalPages: number;
  start: number;
  end: number;
}

/**
 * Splits a list into pages and clamps the requested page into range,
 * so a filter that shrinks the list can never leave the user on an empty page.
 */
export function paginate<T>(items: readonly T[], page: number, pageSize: number): PageSlice<T> {
  const size = Math.max(1, Math.floor(pageSize) || 1);
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  const requested = Number.isFinite(page) ? Math.trunc(page) : 1;
  const safePage = Math.min(Math.max(1, requested), totalPages);
  const start = (safePage - 1) * size;
  const end = Math.min(start + size, items.length);

  return {
    items: items.slice(start, end),
    page: safePage,
    totalPages,
    start,
    end,
  };
}

/**
 * Compact page list for pagination controls: 1 … 4 5 6 … 20
 */
export function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);

  return pages;
}
