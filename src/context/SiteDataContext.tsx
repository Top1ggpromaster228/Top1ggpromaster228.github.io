import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { MENU_DISHES } from '../data/menu';
import { RESTAURANT_TABLES } from '../data/tables';
import type { Dish, TableNode } from '../types/restaurant';
import type { PersistedSiteData, SiteSettings } from '../types/site';
import { fetchSiteData, getAdminToken, saveSiteData } from '../utils/siteApi';
import { readStorageJson, writeStorageJson } from '../utils/storage';

export type { SiteSettings } from '../types/site';

interface SiteDataValue extends PersistedSiteData {
  updateDish: (id: string, patch: Partial<Dish>) => void;
  addDish: () => void;
  removeDish: (id: string) => void;
  moveDish: (id: string, direction: -1 | 1) => void;
  updateTable: (id: string, patch: Partial<TableNode>) => void;
  addTable: () => void;
  removeTable: (id: string) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  resetDishes: () => void;
  resetTables: () => void;
  resetSettings: () => void;
  resetAll: () => void;
}

const STORAGE_KEY = 'terra_site_data_v1';

const SiteDataContext = createContext<SiteDataValue | null>(null);

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function defaultSettings(): SiteSettings {
  return {};
}

function defaultState(): PersistedSiteData {
  return {
    dishes: clone(MENU_DISHES),
    tables: clone(RESTAURANT_TABLES),
    settings: defaultSettings(),
  };
}

/** Last known data cached in this browser, used until the server answers. */
function readCachedState(): PersistedSiteData {
  const saved = readStorageJson<Partial<PersistedSiteData>>(STORAGE_KEY, {});
  return {
    dishes: Array.isArray(saved.dishes) ? saved.dishes : clone(MENU_DISHES),
    tables: Array.isArray(saved.tables) ? saved.tables : clone(RESTAURANT_TABLES),
    settings:
      saved.settings && typeof saved.settings === 'object' ? saved.settings : defaultSettings(),
  };
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedSiteData>(readCachedState);
  const dirtyRef = useRef(false);

  // Load the shared data from the server once; it wins over the local cache.
  useEffect(() => {
    let cancelled = false;
    void fetchSiteData().then((remote) => {
      if (cancelled || !remote || dirtyRef.current) return;
      setState(remote);
      writeStorageJson(STORAGE_KEY, remote);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist changes: to the server when signed in as admin, otherwise locally.
  useEffect(() => {
    if (!dirtyRef.current) return;
    const snapshot = state;
    const timeout = window.setTimeout(() => {
      writeStorageJson(STORAGE_KEY, snapshot);
      if (getAdminToken()) {
        void saveSiteData(snapshot);
      }
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [state]);

  const mutate = useCallback((updater: (prev: PersistedSiteData) => PersistedSiteData) => {
    dirtyRef.current = true;
    setState(updater);
  }, []);

  const updateDish = useCallback(
    (id: string, patch: Partial<Dish>) => {
      mutate((prev) => ({
        ...prev,
        dishes: prev.dishes.map((dish) => (dish.id === id ? { ...dish, ...patch } : dish)),
      }));
    },
    [mutate],
  );

  const addDish = useCallback(() => {
    const dish: Dish = {
      id: makeId('dish'),
      name: { ru: 'Новое блюдо', en: 'New dish', kk: 'Жаңа тағам' },
      description: { ru: '', en: '', kk: '' },
      ingredients: { ru: '', en: '', kk: '' },
      pairing: { ru: '', en: '', kk: '' },
      price: 500,
      weight: '200 г',
      calories: 300,
      category: 'starters',
      tags: [],
      image: '/images/dish-starter.jpg',
    };
    mutate((prev) => ({ ...prev, dishes: [dish, ...prev.dishes] }));
  }, [mutate]);

  const removeDish = useCallback(
    (id: string) => {
      mutate((prev) => ({ ...prev, dishes: prev.dishes.filter((dish) => dish.id !== id) }));
    },
    [mutate],
  );

  const moveDish = useCallback(
    (id: string, direction: -1 | 1) => {
      mutate((prev) => {
        const index = prev.dishes.findIndex((dish) => dish.id === id);
        const target = index + direction;
        if (index < 0 || target < 0 || target >= prev.dishes.length) return prev;
        const dishes = [...prev.dishes];
        [dishes[index], dishes[target]] = [dishes[target], dishes[index]];
        return { ...prev, dishes };
      });
    },
    [mutate],
  );

  const updateTable = useCallback(
    (id: string, patch: Partial<TableNode>) => {
      mutate((prev) => ({
        ...prev,
        tables: prev.tables.map((table) => (table.id === id ? { ...table, ...patch } : table)),
      }));
    },
    [mutate],
  );

  const addTable = useCallback(() => {
    mutate((prev) => {
      const maxNumber = prev.tables.reduce(
        (max, table) => Math.max(max, Number.parseInt(table.number, 10) || 0),
        0,
      );
      const table: TableNode = {
        id: makeId('t'),
        number: String(maxNumber + 1),
        seats: 2,
        zone: 'main',
        shape: 'round',
        x: 420,
        y: 210,
        width: 64,
        height: 64,
      };
      return { ...prev, tables: [...prev.tables, table] };
    });
  }, [mutate]);

  const removeTable = useCallback(
    (id: string) => {
      mutate((prev) => ({ ...prev, tables: prev.tables.filter((table) => table.id !== id) }));
    },
    [mutate],
  );

  const updateSettings = useCallback(
    (patch: Partial<SiteSettings>) => {
      mutate((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
    },
    [mutate],
  );

  const resetDishes = useCallback(() => {
    mutate((prev) => ({ ...prev, dishes: clone(MENU_DISHES) }));
  }, [mutate]);

  const resetTables = useCallback(() => {
    mutate((prev) => ({ ...prev, tables: clone(RESTAURANT_TABLES) }));
  }, [mutate]);

  const resetSettings = useCallback(() => {
    mutate((prev) => ({ ...prev, settings: defaultSettings() }));
  }, [mutate]);

  const resetAll = useCallback(() => {
    mutate(defaultState);
  }, [mutate]);

  const value = useMemo<SiteDataValue>(
    () => ({
      ...state,
      updateDish,
      addDish,
      removeDish,
      moveDish,
      updateTable,
      addTable,
      removeTable,
      updateSettings,
      resetDishes,
      resetTables,
      resetSettings,
      resetAll,
    }),
    [
      state,
      updateDish,
      addDish,
      removeDish,
      moveDish,
      updateTable,
      addTable,
      removeTable,
      updateSettings,
      resetDishes,
      resetTables,
      resetSettings,
      resetAll,
    ],
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData(): SiteDataValue {
  const context = useContext(SiteDataContext);
  if (!context) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return context;
}

export function useMenuDishes(): Dish[] {
  return useContext(SiteDataContext)?.dishes ?? MENU_DISHES;
}

export function useRestaurantTables(): TableNode[] {
  return useContext(SiteDataContext)?.tables ?? RESTAURANT_TABLES;
}

export function useSiteSettings(): SiteSettings {
  return useContext(SiteDataContext)?.settings ?? {};
}
