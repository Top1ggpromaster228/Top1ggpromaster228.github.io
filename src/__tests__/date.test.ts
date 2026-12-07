import { describe, expect, it } from 'vitest';
import {
  addDaysIso,
  formatDisplayDate,
  getMaxBookingDateIso,
  getTodayIsoDate,
  isPickupTimeValid,
  isSlotInPast,
} from '../utils/date';

describe('date and slot helpers', () => {
  const now = new Date(2026, 4, 10, 12, 0, 0); // 10 May 2026, 12:00 local time
  const today = getTodayIsoDate(now);

  it('formats and shifts ISO dates', () => {
    expect(today).toBe('2026-05-10');
    expect(addDaysIso(today, 7)).toBe('2026-05-17');
    expect(getMaxBookingDateIso(now, 90)).toBe('2026-08-08');
    expect(formatDisplayDate('2026-05-10', 'ru')).toContain('2026');
  });

  it('detects slots that are already in the past', () => {
    expect(isSlotInPast(today, '11:30', now)).toBe(true);
    expect(isSlotInPast(today, '12:20', now)).toBe(true);
    expect(isSlotInPast(today, '13:00', now)).toBe(false);
    expect(isSlotInPast(addDaysIso(today, 1), '12:00', now)).toBe(false);
    expect(isSlotInPast('2026-05-09', '20:00', now)).toBe(true);
  });

  it('validates pickup times inside opening hours', () => {
    expect(isPickupTimeValid(today, '13:00', now)).toBe(true);
    expect(isPickupTimeValid(today, '11:00', now)).toBe(false);
    expect(isPickupTimeValid(today, '23:15', now)).toBe(false);
    expect(isPickupTimeValid(addDaysIso(today, 1), '12:00', now)).toBe(true);
  });
});
