import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { fileToOptimizedDataUrl } from '../../utils/image';
import type { DietaryTag, Dish, DishCategory, Locale } from '../../types/restaurant';

const IMAGE_PRESETS = [
  '/images/dish-starter.jpg',
  '/images/dish-woodfire.jpg',
  '/images/dish-dessert.jpg',
  '/images/dish-drink.jpg',
  '/images/chef-kitchen.jpg',
  '/images/hero-bistro.jpg',
];

const CATEGORIES: { id: DishCategory; label: string }[] = [
  { id: 'starters', label: 'Закуски' },
  { id: 'mains', label: 'Основные блюда' },
  { id: 'woodfire', label: 'Из печи' },
  { id: 'desserts', label: 'Десерты' },
  { id: 'drinks', label: 'Напитки' },
];

const TAGS: { id: DietaryTag; label: string }[] = [
  { id: 'chef-choice', label: 'Выбор шефа' },
  { id: 'vegan', label: 'Веган' },
  { id: 'gluten-free', label: 'Без глютена' },
  { id: 'spicy', label: 'Острое' },
];

const LOCALES: { id: Locale; label: string }[] = [
  { id: 'ru', label: 'RU' },
  { id: 'en', label: 'EN' },
  { id: 'kk', label: 'KZ' },
];

type LocalizedField = 'name' | 'description' | 'ingredients' | 'pairing';

function TextField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'url';
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm text-[#1F2421] focus:border-[#C85A32]"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block md:col-span-2">
      <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
        {label}
      </span>
      <textarea
        rows={2}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm text-[#1F2421] focus:border-[#C85A32]"
      />
    </label>
  );
}

function DishEditor({
  dish,
  editLocale,
  expanded,
  onToggle,
}: {
  dish: Dish;
  editLocale: Locale;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { dishes, updateDish, removeDish, moveDish } = useSiteData();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const index = dishes.findIndex((item) => item.id === dish.id);

  const setLocalized = (field: LocalizedField, value: string) => {
    updateDish(dish.id, {
      [field]: { ...dish[field], [editLocale]: value },
    } as Partial<Dish>);
  };

  const toggleTag = (tag: DietaryTag) => {
    const tags = dish.tags.includes(tag)
      ? dish.tags.filter((item) => item !== tag)
      : [...dish.tags, tag];
    updateDish(dish.id, { tags });
  };

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await fileToOptimizedDataUrl(file);
      updateDish(dish.id, { image: dataUrl });
    } catch {
      setUploadError('Не удалось загрузить изображение.');
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-[#E2D9C8] bg-white">
      <div className="flex flex-wrap items-center gap-3 p-3 sm:p-4">
        <img
          src={dish.image}
          alt=""
          className="h-14 w-14 shrink-0 rounded-xl border border-[#EFE8DC] object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-[#1F2421]">
            {dish.name.ru || dish.name.en || 'Без названия'}
          </p>
          <p className="text-xs text-[#5C5B57]">
            {CATEGORIES.find((item) => item.id === dish.category)?.label ?? dish.category} ·{' '}
            <span className="tabular-nums">{dish.price} ₽</span>
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Переместить выше"
            disabled={index <= 0}
            onClick={() => moveDish(dish.id, -1)}
            className="rounded-lg border border-[#E2D9C8] p-2 text-[#5C5B57] transition hover:text-[#1F2421] disabled:opacity-30"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Переместить ниже"
            disabled={index < 0 || index >= dishes.length - 1}
            onClick={() => moveDish(dish.id, 1)}
            className="rounded-lg border border-[#E2D9C8] p-2 text-[#5C5B57] transition hover:text-[#1F2421] disabled:opacity-30"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Удалить блюдо"
            onClick={() => {
              if (window.confirm(`Удалить «${dish.name.ru || dish.name.en}»?`)) {
                removeDish(dish.id);
              }
            }}
            className="rounded-lg border border-[#E2D9C8] p-2 text-[#5C5B57] transition hover:border-red-300 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={expanded ? 'Свернуть' : 'Развернуть'}
            onClick={onToggle}
            className="rounded-lg bg-[#EFE8DC] p-2 text-[#1F2421] transition hover:bg-[#E2D9C8]"
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-[#EFE8DC] bg-[#FCFAF6] p-4">
          {/* Image */}
          <div className="grid gap-4 sm:grid-cols-[160px_minmax(0,1fr)]">
            <img
              src={dish.image}
              alt=""
              className="h-32 w-full rounded-xl border border-[#E2D9C8] object-cover sm:w-40"
            />
            <div className="space-y-2">
              <select
                aria-label="Готовое фото"
                value={IMAGE_PRESETS.includes(dish.image) ? dish.image : ''}
                onChange={(event) => {
                  if (event.target.value) updateDish(dish.id, { image: event.target.value });
                }}
                className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm"
              >
                <option value="">Выбрать готовое фото…</option>
                {IMAGE_PRESETS.map((src) => (
                  <option key={src} value={src}>
                    {src.replace('/images/', '')}
                  </option>
                ))}
              </select>
              <TextField
                label="URL изображения"
                type="url"
                value={dish.image.startsWith('data:') ? '' : dish.image}
                placeholder="https://… или /images/dish.jpg"
                onChange={(value) => updateDish(dish.id, { image: value })}
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-xs font-semibold text-[#1F2421] transition hover:border-[#C85A32]">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Загрузить фото с компьютера
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(event) => void handleUpload(event.target.files?.[0])}
                />
              </label>
              {uploadError && <p className="text-xs font-medium text-red-700">{uploadError}</p>}
            </div>
          </div>

          {/* Localized content */}
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <TextField
              label={`Название · ${editLocale.toUpperCase()}`}
              value={dish.name[editLocale] ?? ''}
              onChange={(value) => setLocalized('name', value)}
            />
            <TextField
              label={`Ингредиенты · ${editLocale.toUpperCase()}`}
              value={dish.ingredients[editLocale] ?? ''}
              onChange={(value) => setLocalized('ingredients', value)}
            />
            <TextAreaField
              label={`Описание · ${editLocale.toUpperCase()}`}
              value={dish.description[editLocale] ?? ''}
              onChange={(value) => setLocalized('description', value)}
            />
            <TextAreaField
              label={`Рекомендация к блюду · ${editLocale.toUpperCase()}`}
              value={dish.pairing[editLocale] ?? ''}
              onChange={(value) => setLocalized('pairing', value)}
            />
          </div>

          {/* Attributes */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <TextField
              label="Цена, ₽"
              type="number"
              value={dish.price}
              onChange={(value) => updateDish(dish.id, { price: Number(value) || 0 })}
            />
            <TextField
              label="Вес / объём"
              value={dish.weight}
              onChange={(value) => updateDish(dish.id, { weight: value })}
            />
            <TextField
              label="Калории"
              type="number"
              value={dish.calories}
              onChange={(value) => updateDish(dish.id, { calories: Number(value) || 0 })}
            />
            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
                Раздел
              </span>
              <select
                value={dish.category}
                onChange={(event) =>
                  updateDish(dish.id, { category: event.target.value as DishCategory })
                }
                className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm"
              >
                {CATEGORIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
              Метки
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {TAGS.map((tag) => {
                const active = dish.tags.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTag(tag.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-[#C85A32] bg-[#C85A32] text-white'
                        : 'border-[#E2D9C8] bg-white text-[#5C5B57] hover:border-[#C85A32]/50'
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function MenuAdmin() {
  const { dishes, addDish, resetDishes } = useSiteData();
  const [editLocale, setEditLocale] = useState<Locale>('ru');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return dishes;
    return dishes.filter((dish) =>
      [dish.name.ru, dish.name.en, dish.name.kk, dish.id]
        .join(' ')
        .toLowerCase()
        .includes(normalized),
    );
  }, [dishes, query]);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif-display text-3xl font-semibold text-[#1F2421]">Меню</h1>
          <p className="mt-1 text-sm text-[#5C5B57]">
            Названия, цены, фото и остальные поля. Изменения сразу видны на сайте.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5C5B57]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Найти блюдо…"
              aria-label="Найти блюдо"
              className="w-56 rounded-full border border-[#E2D9C8] bg-white py-2 pr-3 pl-9 text-sm focus:border-[#C85A32]"
            />
          </div>
          <button
            type="button"
            onClick={addDish}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A32] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#AD4925]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Добавить блюдо
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Вернуть исходное меню?')) resetDishes();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white px-4 py-2 text-sm font-semibold text-[#5C5B57] transition hover:text-[#1F2421]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Сбросить
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
          Язык редактирования
        </span>
        <div className="inline-flex rounded-full border border-[#E2D9C8] bg-white p-0.5 text-xs font-semibold">
          {LOCALES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setEditLocale(item.id)}
              aria-pressed={editLocale === item.id}
              className={`rounded-full px-3 py-1.5 transition ${
                editLocale === item.id
                  ? 'bg-[#1F2421] text-white'
                  : 'text-[#5C5B57] hover:text-[#1F2421]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#5C5B57]">
          Показано {filtered.length} из {dishes.length}
        </span>
      </div>

      <div className="mt-6 space-y-3">
        {filtered.map((dish) => (
          <DishEditor
            key={dish.id}
            dish={dish}
            editLocale={editLocale}
            expanded={expandedId === dish.id}
            onToggle={() => setExpandedId((current) => (current === dish.id ? null : dish.id))}
          />
        ))}
        {filtered.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[#D6CBB8] bg-white p-8 text-center text-sm text-[#5C5B57]">
            Ничего не найдено.
          </p>
        )}
      </div>
    </div>
  );
}
