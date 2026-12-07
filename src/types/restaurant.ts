export type Locale = 'ru' | 'en' | 'kk';

export interface LocalizedText {
  ru: string;
  en: string;
  kk?: string;
}

export type DishCategory = 'starters' | 'mains' | 'woodfire' | 'desserts' | 'drinks';

export type DietaryTag = 'vegan' | 'gluten-free' | 'spicy' | 'chef-choice';

export interface Dish {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  ingredients: LocalizedText;
  pairing: LocalizedText;
  price: number;
  weight: string;
  calories: number;
  category: DishCategory;
  tags: DietaryTag[];
  image: string;
}

export type HallZone = 'main' | 'window' | 'terrace';

export type TableShape = 'round' | 'rect' | 'long';

export interface TableNode {
  id: string;
  number: string;
  seats: number;
  zone: HallZone;
  shape: TableShape;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type TableAvailabilityStatus = 'available' | 'occupied' | 'selected' | 'too-small';

export interface PreOrderItem {
  dishId: string;
  name: LocalizedText;
  price: number;
  quantity: number;
  image: string;
}

export interface Reservation {
  id: string;
  code: string;
  tableId: string;
  tableNumber: string;
  zone: HallZone;
  date: string;
  timeSlot: string;
  guests: number;
  guestName: string;
  phone: string;
  email: string;
  notes: string;
  preOrderItems: PreOrderItem[];
  preOrderTotal: number;
  createdAt: string;
}

export interface TakeawayOrder {
  id: string;
  code: string;
  guestName: string;
  phone: string;
  pickupDate: string;
  pickupTime: string;
  items: PreOrderItem[];
  total: number;
  createdAt: string;
}
