import type { Locale } from '../types/restaurant';
import { toIntlLocale } from './locale';

export const BOOKING_HORIZON_DAYS = 90;
export const MIN_LEAD_MINUTES = 30;
export const OPENING_MINUTES = 12 * 60;
export const CLOSING_MINUTES = 23 * 60 + 30;

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayIsoDate(now = new Date()): string {
  return toIsoDate(now);
}

export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year || 1970, (month || 1) - 1, day || 1, 12, 0, 0, 0);
}

export function addDaysIso(iso: string, days: number): string {
  const date = parseIsoDate(iso);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

export function getMaxBookingDateIso(now = new Date(), days = BOOKING_HORIZON_DAYS): string {
  return addDaysIso(getTodayIsoDate(now), days);
}

export function parseTimeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return Number.NaN;
  return hours * 60 + minutes;
}

export function formatDisplayDate(iso: string, locale: Locale): string {
  if (!iso) return '';
  const date = parseIsoDate(iso);
  if (Number.isNaN(date.getTime())) return iso;

  return new Intl.DateTimeFormat(toIntlLocale(locale), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatDisplayWeekday(iso: string, locale: Locale): string {
  if (!iso) return '';
  const date = parseIsoDate(iso);
  if (Number.isNaN(date.getTime())) return iso;

  return new Intl.DateTimeFormat(toIntlLocale(locale), {
    weekday: 'long',
  }).format(date);
}

export function isSlotInPast(
  dateIso: string,
  timeSlot: string,
  now = new Date(),
  leadMinutes = MIN_LEAD_MINUTES,
): boolean {
  const today = getTodayIsoDate(now);
  if (dateIso < today) return true;
  if (dateIso > today) return false;

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return parseTimeToMinutes(timeSlot) < nowMinutes + leadMinutes;
}

export function isPickupTimeValid(
  dateIso: string,
  time: string,
  now = new Date(),
): boolean {
  const minutes = parseTimeToMinutes(time);
  if (!Number.isFinite(minutes)) return false;
  if (minutes < OPENING_MINUTES || minutes > CLOSING_MINUTES - 30) return false;
  return !isSlotInPast(dateIso, time, now);
}

export function getMinPickupTime(now = new Date()): string {
  const today = getTodayIsoDate(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const rounded = Math.ceil((nowMinutes + MIN_LEAD_MINUTES) / 30) * 30;
  const clamped = Math.min(Math.max(rounded, OPENING_MINUTES), CLOSING_MINUTES - 30);
  const hours = String(Math.floor(clamped / 60)).padStart(2, '0');
  const minutes = String(clamped % 60).padStart(2, '0');
  return isSlotInPast(today, `${hours}:${minutes}`, now, 0) ? '19:00' : `${hours}:${minutes}`;
}
