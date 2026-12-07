import type { Dish, TableNode } from './restaurant';

export interface SiteSettings {
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
}

export interface PersistedSiteData {
  dishes: Dish[];
  tables: TableNode[];
  settings: SiteSettings;
}
