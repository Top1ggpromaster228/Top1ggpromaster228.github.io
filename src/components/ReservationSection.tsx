import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  LayoutGrid,
  List,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import {
  getSlotAvailability,
  getTableStatus,
  getTodayIsoDate,
  TIME_SLOTS,
} from '../data/tables';
import { useLocale } from '../i18n/LocaleContext';
import { useReservations } from '../context/ReservationContext';
import { useCart } from '../context/CartContext';
import { useTakeaway } from '../context/TakeawayContext';
import { useToast } from '../context/ToastContext';
import { useRestaurantTables } from '../context/SiteDataContext';
import type { Reservation, TableAvailabilityStatus, TableNode } from '../types/restaurant';
import { formatPrice } from '../utils/menuFilter';
import {
  addDaysIso,
  formatDisplayDate,
  getMaxBookingDateIso,
} from '../utils/date';
import { FloorPlanSVG } from './FloorPlanSVG';

type FieldErrors = Partial<
  Record<'table' | 'name' | 'phone' | 'email' | 'consent', string>
>;

const TABLE_STATUS_ORDER: Record<TableAvailabilityStatus, number> = {
  available: 0,
  selected: 1,
  'too-small': 2,
  occupied: 3,
};

export function ReservationSection() {
  const { locale, t, pick } = useLocale();
  const { reservations, createReservation, cancelReservation } = useReservations();
  const { items: cartItems, totalPrice: cartTotal, clearCart } = useCart();
  const { orders, cancelOrder } = useTakeaway();
  const { showToast } = useToast();
  const tables = useRestaurantTables();

  const today = getTodayIsoDate();
  const maxDate = getMaxBookingDateIso();

  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState<string>('18:30');
  const [guests, setGuests] = useState<number>(2);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'plan' | 'list'>('plan');

  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [attachCart, setAttachCart] = useState(true);
  const [consent, setConsent] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Reservation | null>(null);
  const [cancelConfirmId, setCancelConfirmId] = useState<string | null>(null);
  const [cancelOrderConfirmId, setCancelOrderConfirmId] = useState<string | null>(null);

  const formCardRef = useRef<HTMLDivElement | null>(null);

  const slotAvailability = useMemo(
    () =>
      TIME_SLOTS.map((slot) =>
        getSlotAvailability(date, slot, guests, reservations, tables),
      ),
    [date, guests, reservations, tables],
  );

  const availableSlots = slotAvailability.filter(
    (slot) => !slot.isPast && slot.availableTables > 0,
  );
  const allSlotsFull = availableSlots.length === 0;

  // Pick the next available slot when the current one becomes unavailable.
  useEffect(() => {
    const current = getSlotAvailability(date, timeSlot, guests, reservations, tables);
    if (!current.isPast && current.availableTables > 0) return;

    const next = TIME_SLOTS.find((slot) => {
      const availability = getSlotAvailability(date, slot, guests, reservations, tables);
      return !availability.isPast && availability.availableTables > 0;
    });

    if (next) setTimeSlot(next);
  }, [date, guests, reservations, tables, timeSlot]);

  // Clear selection if current table becomes unavailable or too small.
  useEffect(() => {
    if (!selectedTableId) return;
    const table = tables.find((item) => item.id === selectedTableId);
    if (!table) {
      setSelectedTableId(null);
      return;
    }
    const status = getTableStatus(table, date, timeSlot, guests, selectedTableId, reservations);
    if (status === 'occupied' || status === 'too-small') {
      setSelectedTableId(null);
    }
  }, [date, guests, reservations, selectedTableId, tables, timeSlot]);

  useEffect(() => {
    if (Object.keys(fieldErrors).length === 0) return;
    const firstError = formCardRef.current?.querySelector<HTMLElement>('[data-error="true"]');
    firstError?.focus();
  }, [fieldErrors]);

  const selectedTable = tables.find((item) => item.id === selectedTableId) ?? null;
  const preOrderCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSelectTable = (table: TableNode) => {
    const isNewSelection = selectedTableId !== table.id;
    setSelectedTableId(isNewSelection ? table.id : null);
    setErrorMsg(null);
    setConfirmedBooking(null);
    clearFieldError('table');

    if (
      isNewSelection &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(max-width: 1023px)').matches
    ) {
      window.setTimeout(() => {
        formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};

    if (!selectedTable) errors.table = t.booking.validationTable;
    if (guestName.trim().length < 2) errors.name = t.booking.validationName;
    if (phone.replace(/\D/g, '').length < 10) errors.phone = t.booking.validationPhone;
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = t.booking.validationEmail;
    }
    if (!consent) errors.consent = t.booking.validationConsent;

    return errors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    if (!selectedTable) return;

    const shouldAttachCart = attachCart && cartItems.length > 0;
    const result = createReservation({
      tableId: selectedTable.id,
      date,
      timeSlot,
      guests,
      guestName,
      phone,
      email,
      notes,
      preOrderItems: shouldAttachCart ? cartItems : [],
    });

    if (!result.ok) {
      setErrorMsg(t.booking.conflictError);
      return;
    }

    if (shouldAttachCart) {
      clearCart();
    }

    setConfirmedBooking(result.reservation);
    setSelectedTableId(null);
    setGuestName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setConsent(false);
    setFieldErrors({});
    showToast({
      title: t.toast.bookingCreatedTitle,
      description: t.toast.bookingCreatedDescription,
      tone: 'success',
    });
  };

  const handleCopyCode = async (code: string) => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(code);
      showToast({ title: t.toast.copiedTitle, tone: 'success' });
    } catch {
      showToast({ title: t.toast.copyFailedTitle, tone: 'error' });
    }
  };

  const handleNextDay = () => {
    if (date >= maxDate) return;
    setDate(addDaysIso(date, 1));
    setConfirmedBooking(null);
    setSelectedTableId(null);
  };

  const handleCancelBooking = (booking: Reservation) => {
    cancelReservation(booking.id);
    setCancelConfirmId(null);
    showToast({
      title: t.toast.bookingCancelledTitle,
      description: t.toast.bookingCancelledDescription,
      tone: 'info',
    });
  };

  const tableStatusLabel = (status: TableAvailabilityStatus) => {
    if (status === 'occupied') return t.booking.legendOccupied;
    if (status === 'too-small') return t.booking.legendTooSmall;
    if (status === 'selected') return t.booking.legendSelected;
    return t.booking.legendAvailable;
  };

  const sortedTables = [...tables].sort((a, b) => {
    const statusA = getTableStatus(a, date, timeSlot, guests, selectedTableId, reservations);
    const statusB = getTableStatus(b, date, timeSlot, guests, selectedTableId, reservations);
    return TABLE_STATUS_ORDER[statusA] - TABLE_STATUS_ORDER[statusB];
  });

  return (
    <section
      id="booking"
      className="scroll-mt-24 border-b border-[#E2D9C8] bg-[#EFE8DC]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C85A32]">{t.booking.eyebrow}</p>
          <h2 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#1F2421] sm:text-5xl">
            {t.booking.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5B57] sm:text-base">
            {t.booking.subtitle}
          </p>
        </div>

        {/* Date / Time / Guests Controls */}
        <div className="mt-8 grid gap-4 rounded-3xl border border-[#E2D9C8] bg-white p-5 shadow-xs lg:grid-cols-12 lg:items-center">
          {/* Date */}
          <div className="lg:col-span-3">
            <label
              htmlFor="booking-date"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#5C5B57] uppercase"
            >
              <Calendar className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
              <span>{t.booking.dateLabel}</span>
            </label>
            <input
              id="booking-date"
              name="date"
              type="date"
              min={today}
              max={maxDate}
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setConfirmedBooking(null);
                setSelectedTableId(null);
              }}
              className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-medium tabular-nums text-[#1F2421] focus:border-[#C85A32]"
            />
          </div>

          {/* Time Slots */}
          <div className="lg:col-span-6">
            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#5C5B57] uppercase">
              <Clock className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
              <span>{t.booking.timeLabel}</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {slotAvailability.map((slot) => {
                const isActive = timeSlot === slot.timeSlot;
                const isDisabled = slot.isPast || slot.availableTables === 0;
                const hint = slot.isPast
                  ? t.booking.slotPast
                  : slot.availableTables === 0
                    ? t.booking.slotFull
                    : undefined;

                return (
                  <button
                    key={slot.timeSlot}
                    type="button"
                    disabled={isDisabled}
                    title={hint}
                    onClick={() => {
                      setTimeSlot(slot.timeSlot);
                      setConfirmedBooking(null);
                      setSelectedTableId(null);
                    }}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? 'bg-[#1F2421] text-white'
                        : isDisabled
                          ? 'cursor-not-allowed border border-[#E2D9C8] bg-[#EFE8DC]/40 text-[#A9A091] line-through'
                          : 'border border-[#E2D9C8] bg-[#FAF7F2] text-[#1F2421] hover:border-[#C85A32]'
                    }`}
                  >
                    {slot.timeSlot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guests */}
          <div className="lg:col-span-3">
            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#5C5B57] uppercase">
              <Users className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
              <span>{t.booking.guestsLabel}</span>
            </p>
            <div className="flex items-center justify-between rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3 py-1.5">
              <button
                type="button"
                aria-label={t.booking.decreaseGuests}
                onClick={() => setGuests((value) => Math.max(1, value - 1))}
                className="rounded-lg p-1.5 text-[#1F2421] hover:bg-[#EFE8DC] disabled:opacity-40"
                disabled={guests <= 1}
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-sm font-bold text-[#1F2421]">
                {guests} {t.booking.guestsSuffix}
              </span>
              <button
                type="button"
                aria-label={t.booking.increaseGuests}
                onClick={() => setGuests((value) => Math.min(8, value + 1))}
                className="rounded-lg p-1.5 text-[#1F2421] hover:bg-[#EFE8DC] disabled:opacity-40"
                disabled={guests >= 8}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {guests >= 8 && (
              <p className="mt-2 text-xs leading-relaxed text-[#5C5B57]">
                {t.booking.groupInquiry}{' '}
                <a
                  href="mailto:hello@terra-bistro.ru"
                  className="font-semibold text-[#C85A32] underline underline-offset-2"
                >
                  {t.booking.groupInquiryLink}
                </a>
              </p>
            )}
          </div>
        </div>

        {allSlotsFull && (
          <div
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
            role="status"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <p className="font-semibold text-amber-950">{t.booking.noSlotsTitle}</p>
                <p className="mt-0.5 text-xs text-amber-900/80">{t.booking.noSlotsSubtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleNextDay}
              disabled={date >= maxDate}
              className="shrink-0 rounded-full bg-amber-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-950 disabled:opacity-50"
            >
              {t.booking.nextDayBtn}
            </button>
          </div>
        )}

        {/* Main Interactive Split: Floor Plan + Booking Form */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Floor Plan */}
          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-3xl border border-[#E2D9C8] bg-white p-4 shadow-xs sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif-display text-2xl font-semibold text-[#1F2421]">
                  {t.booking.floorTitle}
                </h3>

                {/* Legend */}
                <div className="hidden flex-wrap items-center gap-4 text-xs font-medium text-[#5C5B57] md:flex">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border-2 border-[#8C6D46] bg-white" />
                    {t.booking.legendAvailable}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border-2 border-[#8E3819] bg-[#C85A32]" />
                    {t.booking.legendSelected}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border-2 border-[#A9A091] bg-[#DDD6C9]" />
                    {t.booking.legendOccupied}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border-2 border-dashed border-[#C5BBA8] bg-[#FAF7F2]" />
                    {t.booking.legendTooSmall}
                  </span>
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between gap-3 md:hidden">
                <p className="text-xs text-[#5C5B57]">
                  {viewMode === 'plan' ? t.booking.swipeHint : t.booking.tableListTitle}
                </p>
                <div className="inline-flex shrink-0 rounded-full border border-[#E2D9C8] bg-[#EFE8DC]/70 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    aria-pressed={viewMode === 'plan'}
                    onClick={() => setViewMode('plan')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 ${
                      viewMode === 'plan' ? 'bg-[#1F2421] text-white' : 'text-[#5C5B57]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.booking.viewPlan}
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'list'}
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 ${
                      viewMode === 'list' ? 'bg-[#1F2421] text-white' : 'text-[#5C5B57]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.booking.viewList}
                  </button>
                </div>
              </div>

              {viewMode === 'plan' ? (
                <FloorPlanSVG
                  date={date}
                  timeSlot={timeSlot}
                  guests={guests}
                  selectedTableId={selectedTableId}
                  reservations={reservations}
                  onSelectTable={handleSelectTable}
                />
              ) : (
                <div className="space-y-2">
                  {sortedTables.map((table) => {
                    const status = getTableStatus(
                      table,
                      date,
                      timeSlot,
                      guests,
                      selectedTableId,
                      reservations,
                    );
                    const isInteractive = status === 'available' || status === 'selected';
                    const statusLabel = tableStatusLabel(status);

                    return (
                      <button
                        key={table.id}
                        type="button"
                        disabled={!isInteractive}
                        aria-pressed={status === 'selected'}
                        aria-label={`#${table.number}, ${table.seats} ${t.booking.seatsShort}, ${t.booking.zones[table.zone]} — ${statusLabel}`}
                        onClick={() => handleSelectTable(table)}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                          status === 'selected'
                            ? 'border-[#C85A32] bg-[#C85A32]/10'
                            : status === 'available'
                              ? 'border-[#E2D9C8] bg-[#FAF7F2] hover:border-[#C85A32]'
                              : 'cursor-not-allowed border-[#E2D9C8] bg-[#EFE8DC]/40 opacity-70'
                        }`}
                      >
                        <span className="flex items-baseline gap-2">
                          <span className="font-serif-display text-xl font-bold text-[#1F2421]">
                            №{table.number}
                          </span>
                          <span className="text-xs font-medium text-[#5C5B57]">
                            {table.seats} {t.booking.seatsShort}
                          </span>
                        </span>
                        <span className="flex flex-col items-end gap-0.5">
                          <span className="text-xs text-[#5C5B57]">
                            {t.booking.zones[table.zone]}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              status === 'selected'
                                ? 'bg-[#C85A32] text-white'
                                : status === 'available'
                                  ? 'bg-emerald-700/10 text-emerald-900'
                                  : 'bg-[#1F2421]/8 text-[#5C5B57]'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Booking Form Card */}
          <div className="min-w-0 lg:col-span-4">
            <div
              ref={formCardRef}
              className="scroll-mt-24 rounded-3xl border border-[#E2D9C8] bg-white p-6 shadow-xs"
            >
              {confirmedBooking ? (
                <div className="py-4 text-center" aria-live="polite">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif-display mt-4 text-2xl font-semibold text-[#1F2421]">
                    {t.booking.successTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C5B57]">{t.booking.successSubtitle}</p>

                  <div className="mt-5 rounded-2xl border border-[#E2D9C8] bg-[#FAF7F2] p-4 text-left text-sm">
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2D9C8] pb-2">
                      <span className="text-xs font-semibold text-[#5C5B57] uppercase">
                        {t.booking.bookingCodeLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(confirmedBooking.code)}
                        className="inline-flex items-center gap-1 font-mono text-base font-bold text-[#C85A32] hover:text-[#AD4925]"
                      >
                        {confirmedBooking.code}
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2 font-semibold text-[#1F2421]">
                      №{confirmedBooking.tableNumber} · {t.booking.zones[confirmedBooking.zone]}
                    </p>
                    <p className="mt-1 tabular-nums text-[#5C5B57]">
                      {formatDisplayDate(confirmedBooking.date, locale)} ·{' '}
                      {confirmedBooking.timeSlot} · {confirmedBooking.guests}{' '}
                      {t.booking.guestsSuffix}
                    </p>
                    {confirmedBooking.preOrderItems.length > 0 && (
                      <p className="mt-2 text-xs font-semibold tabular-nums text-[#6F5433]">
                        {t.booking.attachedPreOrder}:{' '}
                        {formatPrice(confirmedBooking.preOrderTotal, locale)}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedBooking(null);
                    }}
                    className="mt-6 w-full rounded-full bg-[#1F2421] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#343C37]"
                  >
                    {t.booking.newBookingBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Selected Table Banner */}
                  <div className="rounded-2xl border border-[#E2D9C8] bg-[#FAF7F2] p-4">
                    <p className="text-xs font-semibold text-[#8C6D46] uppercase">
                      {t.booking.selectedTableTitle}
                    </p>
                    {selectedTable ? (
                      <div className="mt-1.5">
                        <p className="font-serif-display text-xl font-bold text-[#1F2421]">
                          №{selectedTable.number} ({selectedTable.seats} {t.booking.seatsShort})
                        </p>
                        <p className="text-xs text-[#5C5B57]">
                          {t.booking.zones[selectedTable.zone]} ·{' '}
                          {formatDisplayDate(date, locale)} · {timeSlot}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-1.5">
                        <p className="text-sm font-semibold text-[#1F2421]">
                          {t.booking.noTableSelected}
                        </p>
                        <p className="text-xs text-[#5C5B57]">{t.booking.selectTablePrompt}</p>
                      </div>
                    )}
                    {fieldErrors.table && (
                      <p
                        data-error="true"
                        tabIndex={-1}
                        className="mt-2 rounded-lg bg-red-50 px-2 py-1 text-xs font-medium text-red-700"
                      >
                        {fieldErrors.table}
                      </p>
                    )}
                  </div>

                  {preOrderCount > 0 && (
                    <div className="flex items-center justify-between rounded-xl border border-[#C85A32]/25 bg-[#C85A32]/5 px-3 py-2 text-xs">
                      <span className="font-medium text-[#1F2421]">
                        {t.booking.preOrderCount(preOrderCount)}
                      </span>
                      <span className="font-bold tabular-nums text-[#C85A32]">
                        {formatPrice(cartTotal, locale)}
                      </span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="guest-name"
                      className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                    >
                      {t.booking.guestNameLabel} *
                    </label>
                    <input
                      id="guest-name"
                      name="guestName"
                      type="text"
                      autoComplete="name"
                      value={guestName}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'guest-name-error' : undefined}
                      onChange={(event) => {
                        setGuestName(event.target.value);
                        clearFieldError('name');
                      }}
                      placeholder={t.booking.guestNamePlaceholder}
                      required
                      className={`w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F2421] ${
                        fieldErrors.name ? 'border-red-300' : 'border-[#E2D9C8] focus:border-[#C85A32]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        id="guest-name-error"
                        data-error="true"
                        tabIndex={-1}
                        className="mt-1 text-xs font-medium text-red-700"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                    >
                      {t.booking.phoneLabel} *
                    </label>
                    <input
                      id="guest-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'guest-phone-error' : undefined}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        clearFieldError('phone');
                      }}
                      placeholder={t.booking.phonePlaceholder}
                      required
                      className={`w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F2421] ${
                        fieldErrors.phone ? 'border-red-300' : 'border-[#E2D9C8] focus:border-[#C85A32]'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p
                        id="guest-phone-error"
                        data-error="true"
                        tabIndex={-1}
                        className="mt-1 text-xs font-medium text-red-700"
                      >
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-email"
                      className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                    >
                      {t.booking.emailLabel}
                    </label>
                    <input
                      id="guest-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      value={email}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'guest-email-error' : undefined}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        clearFieldError('email');
                      }}
                      placeholder={t.booking.emailPlaceholder}
                      className={`w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F2421] ${
                        fieldErrors.email ? 'border-red-300' : 'border-[#E2D9C8] focus:border-[#C85A32]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="guest-email-error"
                        data-error="true"
                        tabIndex={-1}
                        className="mt-1 text-xs font-medium text-red-700"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-notes"
                      className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                    >
                      {t.booking.notesLabel}
                    </label>
                    <textarea
                      id="guest-notes"
                      name="notes"
                      rows={2}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#1F2421] focus:border-[#C85A32]"
                    />
                  </div>

                  {cartItems.length > 0 && (
                    <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#C85A32]/30 bg-[#C85A32]/5 p-3 text-xs">
                      <input
                        type="checkbox"
                        checked={attachCart}
                        onChange={(event) => setAttachCart(event.target.checked)}
                        className="mt-0.5 accent-[#C85A32]"
                      />
                      <span className="text-[#1F2421]">
                        <span className="font-semibold">{t.booking.attachCartLabel}</span>{' '}
                        <span className="text-[#C85A32]">({formatPrice(cartTotal, locale)})</span>
                      </span>
                    </label>
                  )}

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#5C5B57]">
                    <input
                      type="checkbox"
                      checked={consent}
                      aria-invalid={Boolean(fieldErrors.consent)}
                      aria-describedby={fieldErrors.consent ? 'consent-error' : undefined}
                      onChange={(event) => {
                        setConsent(event.target.checked);
                        clearFieldError('consent');
                      }}
                      required
                      className="mt-0.5 shrink-0 accent-[#C85A32]"
                    />
                    <span>
                      <ShieldCheck
                        className="mr-1 inline h-3.5 w-3.5 text-[#8C6D46]"
                        aria-hidden="true"
                      />
                      {t.booking.consentLabel}{' '}
                      <a
                        href="/privacy.html"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#C85A32] underline underline-offset-2"
                      >
                        {t.booking.consentLink}
                      </a>
                      .
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p
                      id="consent-error"
                      data-error="true"
                      tabIndex={-1}
                      className="text-xs font-medium text-red-700"
                    >
                      {fieldErrors.consent}
                    </p>
                  )}

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#C85A32] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#AD4925]"
                  >
                    {t.booking.submitBooking}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* User Active Bookings */}
        <div
          id="my-bookings"
          className="scroll-mt-24 mt-12 rounded-3xl border border-[#E2D9C8] bg-white p-6"
        >
          <h3 className="font-serif-display text-2xl font-semibold text-[#1F2421]">
            {t.booking.myBookingsTitle}
          </h3>

          {reservations.length === 0 ? (
            <p className="mt-2 text-sm text-[#5C5B57]">{t.booking.noBookingsYet}</p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reservations.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2D9C8] bg-[#FAF7F2] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#C85A32]/15 px-2.5 py-0.5 font-mono text-xs font-bold text-[#C85A32]">
                        {booking.code}
                      </span>
                      <span className="text-xs font-medium text-[#5C5B57]">
                        {formatDisplayDate(booking.date, locale)} · {booking.timeSlot}
                      </span>
                    </div>

                    <p className="font-serif-display mt-3 text-xl font-semibold text-[#1F2421]">
                      №{booking.tableNumber} · {booking.guests} {t.booking.guestsSuffix}
                    </p>
                    <p className="text-xs text-[#5C5B57]">{t.booking.zones[booking.zone]}</p>
                    <p className="mt-2 text-sm font-medium text-[#1F2421]">
                      {booking.guestName} · {booking.phone}
                    </p>

                    {booking.preOrderItems.length > 0 && (
                      <div className="mt-3 border-t border-[#E2D9C8] pt-2 text-xs text-[#5C5B57]">
                        <p className="font-semibold text-[#8C6D46]">
                          {t.booking.attachedPreOrder} ({formatPrice(booking.preOrderTotal, locale)}):
                        </p>
                        <ul className="mt-1 space-y-0.5">
                          {booking.preOrderItems.map((item) => (
                            <li key={item.dishId}>
                              {pick(item.name)} × {item.quantity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {cancelConfirmId === booking.id ? (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-2.5">
                      <p className="text-xs font-semibold text-red-800">
                        {t.booking.cancelConfirmTitle}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(booking)}
                          className="flex-1 rounded-full bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
                        >
                          {t.booking.cancelConfirmYes}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCancelConfirmId(null)}
                          className="flex-1 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
                        >
                          {t.booking.cancelConfirmNo}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCancelConfirmId(booking.id)}
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.booking.cancelBooking}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Takeaway orders */}
        <div className="mt-6 rounded-3xl border border-[#E2D9C8] bg-white p-6">
          <h3 className="font-serif-display text-2xl font-semibold text-[#1F2421]">
            {t.booking.myTakeawayTitle}
          </h3>

          {orders.length === 0 ? (
            <p className="mt-2 text-sm text-[#5C5B57]">{t.booking.noTakeawayYet}</p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2D9C8] bg-[#FAF7F2] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#8C6D46]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#6F5433]">
                        {order.code}
                      </span>
                      <span className="text-xs font-medium text-[#5C5B57]">
                        {formatDisplayDate(order.pickupDate, locale)} · {order.pickupTime}
                      </span>
                    </div>

                    <p className="font-serif-display mt-3 text-xl font-semibold text-[#1F2421]">
                      {order.guestName}
                    </p>
                    <p className="text-xs text-[#5C5B57]">{order.phone}</p>

                    <div className="mt-3 border-t border-[#E2D9C8] pt-2 text-xs text-[#5C5B57]">
                      <ul className="space-y-0.5">
                        {order.items.map((item) => (
                          <li key={item.dishId}>
                            {pick(item.name)} × {item.quantity}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2 font-bold tabular-nums text-[#C85A32]">
                        {formatPrice(order.total, locale)}
                      </p>
                    </div>
                  </div>

                  {cancelOrderConfirmId === order.id ? (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-2.5">
                      <p className="text-xs font-semibold text-red-800">
                        {t.booking.cancelConfirmTitle}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            cancelOrder(order.id);
                            setCancelOrderConfirmId(null);
                            showToast({ title: t.toast.orderCancelledTitle, tone: 'info' });
                          }}
                          className="flex-1 rounded-full bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
                        >
                          {t.booking.cancelConfirmYes}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCancelOrderConfirmId(null)}
                          className="flex-1 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
                        >
                          {t.booking.cancelConfirmNo}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCancelOrderConfirmId(order.id)}
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.booking.cancelTakeaway}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
