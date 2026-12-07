import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  Info,
  Leaf,
  Minus,
  Plus,
  Search,
  Sparkles,
  WheatOff,
  X,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useMenuDishes } from '../context/SiteDataContext';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';
import type { DietaryTag, Dish, DishCategory } from '../types/restaurant';
import { filterMenuDishes, formatPrice } from '../utils/menuFilter';
import { getPageNumbers, paginate } from '../utils/pagination';

const PAGE_SIZE = 30;

const CATEGORIES: (DishCategory | 'all')[] = [
  'all',
  'starters',
  'mains',
  'woodfire',
  'desserts',
  'drinks',
];

const DIETARY_TAGS: DietaryTag[] = ['chef-choice', 'vegan', 'gluten-free', 'spicy'];

type SortMode = 'recommended' | 'price-asc' | 'price-desc';

function TagBadge({ tag, label }: { tag: DietaryTag; label: string }) {
  const styles: Record<DietaryTag, string> = {
    'chef-choice': 'bg-[#C85A32]/12 text-[#B04822] border-[#C85A32]/25',
    vegan: 'bg-emerald-900/10 text-emerald-900 border-emerald-800/20',
    'gluten-free': 'bg-[#8C6D46]/12 text-[#6F5433] border-[#8C6D46]/25',
    spicy: 'bg-red-900/10 text-red-800 border-red-800/20',
  };

  const icons: Record<DietaryTag, typeof Sparkles> = {
    'chef-choice': Sparkles,
    vegan: Leaf,
    'gluten-free': WheatOff,
    spicy: Flame,
  };

  const Icon = icons[tag];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${styles[tag]}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function MenuSection() {
  const { locale, t, pick } = useLocale();
  const { items: cartItems, addDish, updateQuantity } = useCart();
  const { showToast } = useToast();
  const dishes = useMenuDishes();

  const [category, setCategory] = useState<DishCategory | 'all'>('all');
  const [activeTags, setActiveTags] = useState<DietaryTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('recommended');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [page, setPage] = useState(1);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const resultsTopRef = useRef<HTMLDivElement | null>(null);

  useScrollLock(Boolean(selectedDish));
  useFocusTrap(modalRef, Boolean(selectedDish));

  useEffect(() => {
    if (!selectedDish) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedDish(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDish]);

  const filteredDishes = useMemo(
    () =>
      filterMenuDishes(dishes, {
        category,
        activeTags,
        searchQuery,
        locale,
      }),
    [activeTags, category, dishes, locale, searchQuery],
  );

  const visibleDishes = useMemo(() => {
    const dishes = [...filteredDishes];
    if (sortBy === 'price-asc') {
      dishes.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      dishes.sort((a, b) => b.price - a.price);
    }
    return dishes;
  }, [filteredDishes, sortBy]);

  const paged = useMemo(() => paginate(visibleDishes, page, PAGE_SIZE), [visibleDishes, page]);

  const pageNumbers = useMemo(
    () => getPageNumbers(paged.page, paged.totalPages),
    [paged.page, paged.totalPages],
  );

  // Any filter/search/sort change starts from the first page again.
  useEffect(() => {
    setPage(1);
  }, [category, activeTags, searchQuery, sortBy]);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    resultsTopRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };

  const toggleTag = (tag: DietaryTag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const handleAdd = (dish: Dish) => {
    addDish(dish);
    showToast({
      title: t.toast.addedToCartTitle,
      description: t.toast.addedToCartDescription(pick(dish.name)),
      tone: 'success',
    });
  };

  const resetFilters = () => {
    setCategory('all');
    setActiveTags([]);
    setSearchQuery('');
    setSortBy('recommended');
  };

  const hasActiveFilters = category !== 'all' || activeTags.length > 0 || searchQuery.length > 0;

  return (
    <section
      id="menu"
      className="scroll-mt-24 border-b border-[#E2D9C8] bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#C85A32]">{t.menu.eyebrow}</p>
            <h1 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#1F2421] sm:text-5xl">
              {t.menu.title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C5B57] sm:text-base">
              {t.menu.subtitle}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C5B57]"
              aria-hidden="true"
            />
            <input
              type="search"
              name="menuSearch"
              autoComplete="off"
              aria-label={t.menu.searchPlaceholder}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full rounded-full border border-[#E2D9C8] bg-white py-2.5 pr-9 pl-10 text-sm text-[#1F2421] placeholder:text-[#5C5B57]/75 focus:border-[#C85A32]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menu.clearSearch}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#5C5B57] hover:text-[#1F2421]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Sticky filters */}
        <div className="sticky top-[63px] z-30 -mx-4 mt-8 border-y border-[#E2D9C8]/80 bg-[#FAF7F2]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:top-[68px] lg:px-8">
          <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible">
            <div className="flex shrink-0 gap-1.5" role="group" aria-label={t.menu.allCategories}>
              {CATEGORIES.map((cat) => {
                const label = cat === 'all' ? t.menu.allCategories : t.menu.categories[cat];
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(cat)}
                    className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1F2421] text-[#FAF7F2] shadow-xs'
                        : 'border border-[#E2D9C8] bg-white text-[#5C5B57] hover:border-[#8C6D46] hover:text-[#1F2421]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <span className="hidden h-5 w-px shrink-0 bg-[#E2D9C8] lg:block" aria-hidden="true" />

            <div className="flex shrink-0 gap-1.5" role="group" aria-label={t.menu.tags['chef-choice']}>
              {DIETARY_TAGS.map((tag) => {
                const active = activeTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTag(tag)}
                    className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#C85A32] bg-[#C85A32] text-white'
                        : 'border-[#E2D9C8] bg-[#EFE8DC]/60 text-[#5C5B57] hover:border-[#C85A32]/50'
                    }`}
                  >
                    {t.menu.tags[tag]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result count and sorting */}
        <div
          ref={resultsTopRef}
          className="mt-5 flex scroll-mt-32 flex-wrap items-center justify-between gap-3"
        >
          <p className="text-sm font-medium text-[#5C5B57]" aria-live="polite">
            {t.menu.resultsCount(visibleDishes.length)}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-3 text-xs font-semibold text-[#C85A32] underline underline-offset-2 hover:text-[#AD4925]"
              >
                {t.menu.resetFilters}
              </button>
            )}
          </p>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C5B57]">
            <ArrowUpDown className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
            <span>{t.menu.sortLabel}</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortMode)}
              className="rounded-full border border-[#E2D9C8] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F2421] focus:border-[#C85A32]"
            >
              <option value="recommended">{t.menu.sortRecommended}</option>
              <option value="price-asc">{t.menu.sortPriceAsc}</option>
              <option value="price-desc">{t.menu.sortPriceDesc}</option>
            </select>
          </label>
        </div>

        {/* Dish Grid */}
        {visibleDishes.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#D6CBB8] bg-[#EFE8DC]/40 p-12 text-center">
            <h3 className="font-serif-display text-2xl font-semibold text-[#1F2421]">
              {t.menu.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#5C5B57]">{t.menu.emptySubtitle}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#1F2421] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#343C37]"
            >
              {t.menu.resetFilters}
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paged.items.map((dish) => {
              const inCart = cartItems.find((item) => item.dishId === dish.id);

              return (
                <article
                  key={dish.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D9C8] bg-white transition-colors hover:border-[#8C6D46]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE8DC]">
                    <img
                      src={dish.image}
                      alt={pick(dish.name)}
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute right-3 bottom-3 rounded-full bg-[#1F2421]/85 px-2.5 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-xs">
                      {dish.weight}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    {dish.tags.length > 0 && (
                      <div className="mb-2.5 flex flex-wrap gap-1.5">
                        {dish.tags.map((tag) => (
                          <TagBadge key={tag} tag={tag} label={t.menu.tags[tag]} />
                        ))}
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif-display min-w-0 text-xl leading-snug font-semibold text-[#1F2421]">
                        {pick(dish.name)}
                      </h3>
                      <span className="shrink-0 text-base font-bold tabular-nums text-[#1F2421]">
                        {formatPrice(dish.price, locale)}
                      </span>
                    </div>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C5B57]">
                      {pick(dish.description)}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#EFE8DC] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedDish(dish)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6F5433] transition-colors hover:text-[#1F2421]"
                      >
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.menu.details}</span>
                      </button>

                      {inCart ? (
                        <div className="inline-flex items-center gap-1 rounded-full bg-[#1F2421] p-1 text-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(dish.id, -1)}
                            aria-label={`${t.menu.decreaseQuantity}: ${pick(dish.name)}`}
                            className="rounded-full p-1.5 transition hover:bg-white/10"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold tabular-nums">
                            {inCart.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(dish.id, 1)}
                            aria-label={`${t.menu.increaseQuantity}: ${pick(dish.name)}`}
                            className="rounded-full p-1.5 transition hover:bg-white/10"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAdd(dish)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1F2421] px-4 py-2 text-xs font-semibold tabular-nums text-white transition-colors hover:bg-[#C85A32]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.menu.addToOrder}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
            </div>

            {paged.totalPages > 1 && (
              <nav
                aria-label={t.menu.paginationLabel}
                className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E2D9C8] pt-6 sm:flex-row"
              >
                <p className="text-xs font-medium tabular-nums text-[#5C5B57]" aria-live="polite">
                  {t.menu.paginationShowing(paged.start + 1, paged.end, visibleDishes.length)}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(paged.page - 1)}
                    disabled={paged.page === 1}
                    aria-label={t.menu.prevPage}
                    className="inline-flex h-9 items-center gap-1 rounded-full border border-[#E2D9C8] bg-white px-3 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#8C6D46] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.menu.prevPage}</span>
                  </button>

                  {pageNumbers.map((pageNumber, index) =>
                    pageNumber === 'ellipsis' ? (
                      <span
                        key={`ellipsis-${index}`}
                        className="px-1 text-sm text-[#5C5B57]"
                        aria-hidden="true"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() => goToPage(pageNumber)}
                        aria-label={t.menu.pageNumber(pageNumber)}
                        aria-current={pageNumber === paged.page ? 'page' : undefined}
                        className={`h-9 min-w-9 rounded-full px-2 text-sm font-semibold tabular-nums transition-colors ${
                          pageNumber === paged.page
                            ? 'bg-[#1F2421] text-white'
                            : 'border border-[#E2D9C8] bg-white text-[#5C5B57] hover:border-[#8C6D46] hover:text-[#1F2421]'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    onClick={() => goToPage(paged.page + 1)}
                    disabled={paged.page === paged.totalPages}
                    aria-label={t.menu.nextPage}
                    className="inline-flex h-9 items-center gap-1 rounded-full border border-[#E2D9C8] bg-white px-3 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#8C6D46] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="hidden sm:inline">{t.menu.nextPage}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
          </>
        )}
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedDish(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          aria-describedby="dish-modal-description"
        >
          <div
            ref={modalRef}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-[#E2D9C8] bg-[#FAF7F2] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label={t.menu.close}
              className="absolute top-4 right-4 z-10 rounded-full bg-white/95 p-2 text-[#1F2421] shadow-sm hover:bg-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <img
              src={selectedDish.image}
              alt={pick(selectedDish.name)}
              width={640}
              height={400}
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />

            <div className="p-6">
              <div className="flex flex-wrap gap-1.5">
                {selectedDish.tags.map((tag) => (
                  <TagBadge key={tag} tag={tag} label={t.menu.tags[tag]} />
                ))}
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3
                  id="dish-modal-title"
                  className="font-serif-display text-2xl font-semibold text-[#1F2421]"
                >
                  {pick(selectedDish.name)}
                </h3>
                <span className="shrink-0 text-lg font-bold tabular-nums text-[#C85A32]">
                  {formatPrice(selectedDish.price, locale)}
                </span>
              </div>

              <p id="dish-modal-description" className="mt-3 text-sm leading-relaxed text-[#5C5B57]">
                {pick(selectedDish.description)}
              </p>

              <div className="mt-5 space-y-3 rounded-2xl border border-[#E2D9C8] bg-white p-4 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#6F5433]">
                    {t.menu.modalIngredients}
                  </p>
                  <p className="mt-1 text-[#1F2421]">{pick(selectedDish.ingredients)}</p>
                </div>
                <div className="border-t border-[#EFE8DC] pt-3">
                  <p className="text-xs font-semibold text-[#6F5433]">{t.menu.modalPairing}</p>
                  <p className="mt-1 text-[#1F2421]">{pick(selectedDish.pairing)}</p>
                </div>
                <div className="border-t border-[#EFE8DC] pt-3">
                  <p className="text-xs font-semibold text-[#6F5433]">{t.menu.modalNutrition}</p>
                  <p className="mt-1 tabular-nums text-[#1F2421]">
                    {selectedDish.weight} · {selectedDish.calories} kcal
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="rounded-full border border-[#E2D9C8] px-4 py-2.5 text-sm font-medium text-[#5C5B57] hover:text-[#1F2421]"
                >
                  {t.menu.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleAdd(selectedDish);
                    setSelectedDish(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD4925]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.menu.addToOrder}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
