import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useCart } from '../context/CartContext';
import { useTakeaway } from '../context/TakeawayContext';
import { useToast } from '../context/ToastContext';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatPrice } from '../utils/menuFilter';
import { Link, useRoute } from '../router/RouterContext';
import {
  addDaysIso,
  formatDisplayDate,
  getMinPickupTime,
  getTodayIsoDate,
  isPickupTimeValid,
} from '../utils/date';

export function CartDrawer() {
  const { locale, t, pick } = useLocale();
  const {
    items,
    totalPrice,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeDish,
    clearCart,
  } = useCart();
  const { createOrder } = useTakeaway();
  const { showToast } = useToast();
  const { path, navigate } = useRoute();

  const today = getTodayIsoDate();
  const [mode, setMode] = useState<'table' | 'takeaway'>('table');
  const [pickupDate, setPickupDate] = useState(today);
  const [pickupTime, setPickupTime] = useState(() => getMinPickupTime());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [takeawayCode, setTakeawayCode] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const drawerRef = useRef<HTMLElement | null>(null);

  useScrollLock(isDrawerOpen);
  useFocusTrap(drawerRef, isDrawerOpen);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTakeawayCode(null);
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeDrawer, isDrawerOpen]);

  if (!isDrawerOpen) return null;

  const handleGoToBooking = () => {
    closeDrawer();
    if (path !== '/booking') {
      navigate('/booking');
      return;
    }
    document.getElementById('booking')?.scrollIntoView?.({ behavior: 'smooth' });
  };

  const handleTakeawaySubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);

    const phoneDigits = phone.replace(/\D/g, '');
    if (name.trim().length < 2 || phoneDigits.length < 10) {
      setFormError(t.cart.invalidContact);
      return;
    }

    if (!isPickupTimeValid(pickupDate, pickupTime)) {
      setFormError(t.cart.invalidPickupTime);
      return;
    }

    const order = createOrder({
      guestName: name,
      phone,
      pickupDate,
      pickupTime,
      items,
      total: totalPrice,
    });

    setTakeawayCode(order.code);
    clearCart();
    setName('');
    setPhone('');
    showToast({
      title: t.toast.takeawayCreatedTitle,
      description: t.toast.takeawayCreatedDescription,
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

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2421]/50 backdrop-blur-xs"
      onClick={() => {
        setTakeawayCode(null);
        closeDrawer();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <aside
        ref={drawerRef}
        className="flex h-full w-full max-w-md flex-col overscroll-contain border-l border-[#E2D9C8] bg-[#FAF7F2] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2D9C8] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C85A32]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-serif-display text-2xl font-semibold text-[#1F2421]"
            >
              {t.cart.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setTakeawayCode(null);
              closeDrawer();
            }}
            aria-label={t.menu.close}
            className="rounded-full p-2 text-[#5C5B57] transition-colors hover:bg-[#EFE8DC] hover:text-[#1F2421]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-6">
          {takeawayCode ? (
            <div
              className="rounded-3xl border border-[#E2D9C8] bg-white p-6 text-center"
              aria-live="polite"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" aria-hidden="true" />
              <h3 className="font-serif-display mt-3 text-2xl font-semibold text-[#1F2421]">
                {t.cart.takeawaySuccessTitle}
              </h3>
              <p className="mt-2 text-xs font-semibold text-[#5C5B57]">
                {t.cart.takeawaySuccessCode}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#C85A32]">
                {takeawayCode}
              </p>
              <p className="mt-2 text-xs text-[#5C5B57]">
                {formatDisplayDate(pickupDate, locale)} · {pickupTime}
              </p>
              <button
                type="button"
                onClick={() => handleCopyCode(takeawayCode)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6F5433] underline underline-offset-2 hover:text-[#1F2421]"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {t.cart.copyCode}
              </button>
              <p className="mt-3 text-xs text-[#5C5B57]">{t.cart.takeawayOrderSaved}</p>
              <button
                type="button"
                onClick={() => {
                  setTakeawayCode(null);
                  closeDrawer();
                }}
                className="mt-5 w-full rounded-full bg-[#1F2421] py-2.5 text-sm font-semibold text-white"
              >
                {t.menu.close}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="mx-auto h-10 w-10 text-[#8C6D46]/50" aria-hidden="true" />
              <h3 className="font-serif-display mt-4 text-2xl font-semibold text-[#1F2421]">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#5C5B57]">{t.cart.emptySubtitle}</p>
              <Link
                href="/menu"
                onClick={closeDrawer}
                className="mt-6 inline-flex rounded-full bg-[#1F2421] px-5 py-2.5 text-sm font-semibold text-white"
              >
                {t.cart.browseMenu}
              </Link>
            </div>
          ) : (
            <>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-semibold text-[#5C5B57] underline hover:text-red-700"
                >
                  {t.cart.clearCart}
                </button>
              </div>

              <ul className="mt-3 space-y-3">
                {items.map((item) => (
                  <li
                    key={item.dishId}
                    className="flex items-center gap-3 rounded-2xl border border-[#E2D9C8] bg-white p-3"
                  >
                    <img
                      src={item.image}
                      alt={pick(item.name)}
                      width={64}
                      height={64}
                      decoding="async"
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#1F2421]">
                        {pick(item.name)}
                      </p>
                      <p className="mt-0.5 text-xs font-bold tabular-nums text-[#C85A32]">
                        {formatPrice(item.price * item.quantity, locale)}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`${t.cart.decreaseQuantity}: ${pick(item.name)}`}
                          onClick={() => updateQuantity(item.dishId, -1)}
                          className="rounded-full border border-[#E2D9C8] p-2 text-[#1F2421] hover:bg-[#EFE8DC]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`${t.cart.increaseQuantity}: ${pick(item.name)}`}
                          onClick={() => updateQuantity(item.dishId, 1)}
                          className="rounded-full border border-[#E2D9C8] p-2 text-[#1F2421] hover:bg-[#EFE8DC]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`${t.cart.removeItem}: ${pick(item.name)}`}
                      onClick={() => removeDish(item.dishId)}
                      className="rounded-full p-2 text-[#5C5B57] hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>

              {/* Mode Switcher */}
              <div className="mt-6">
                <div className="grid grid-cols-2 rounded-full border border-[#E2D9C8] bg-[#EFE8DC]/70 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    aria-pressed={mode === 'table'}
                    onClick={() => setMode('table')}
                    className={`rounded-full py-2 transition-colors ${
                      mode === 'table' ? 'bg-[#1F2421] text-white' : 'text-[#5C5B57]'
                    }`}
                  >
                    {t.cart.modeTable}
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === 'takeaway'}
                    onClick={() => setMode('takeaway')}
                    className={`rounded-full py-2 transition-colors ${
                      mode === 'takeaway' ? 'bg-[#1F2421] text-white' : 'text-[#5C5B57]'
                    }`}
                  >
                    {t.cart.modeTakeaway}
                  </button>
                </div>

                {mode === 'table' ? (
                  <div className="mt-4 rounded-2xl border border-[#E2D9C8] bg-white p-4 text-sm">
                    <p className="text-[#5C5B57]">{t.cart.tableModeHint}</p>
                    <button
                      type="button"
                      onClick={handleGoToBooking}
                      className="mt-4 w-full rounded-full bg-[#C85A32] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD4925]"
                    >
                      {t.cart.goToBookingWithOrder}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleTakeawaySubmit}
                    className="mt-4 space-y-3 rounded-2xl border border-[#E2D9C8] bg-white p-4"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label
                          htmlFor="pickup-date"
                          className="mb-1 flex items-center gap-1 text-xs font-semibold text-[#5C5B57]"
                        >
                          <CalendarDays className="h-3 w-3 text-[#C85A32]" aria-hidden="true" />
                          {t.cart.pickupDateLabel}
                        </label>
                        <input
                          id="pickup-date"
                          name="pickupDate"
                          type="date"
                          min={today}
                          max={addDaysIso(today, 30)}
                          value={pickupDate}
                          onChange={(event) => {
                            setPickupDate(event.target.value);
                            setFormError(null);
                          }}
                          className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-2.5 py-2 text-xs tabular-nums"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="pickup-time"
                          className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                        >
                          {t.cart.pickupTimeLabel}
                        </label>
                        <input
                          id="pickup-time"
                          name="pickupTime"
                          type="time"
                          value={pickupTime}
                          onChange={(event) => {
                            setPickupTime(event.target.value);
                            setFormError(null);
                          }}
                          className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-2.5 py-2 text-xs tabular-nums"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="pickup-name"
                        className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                      >
                        {t.cart.nameLabel}
                      </label>
                      <input
                        id="pickup-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder={t.booking.guestNamePlaceholder}
                        className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pickup-phone"
                        className="mb-1 block text-xs font-semibold text-[#5C5B57]"
                      >
                        {t.cart.phoneLabel}
                      </label>
                      <input
                        id="pickup-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder={t.booking.phonePlaceholder}
                        className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3 py-2 text-sm"
                      />
                    </div>
                    {formError && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                      >
                        {formError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#C85A32] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD4925]"
                    >
                      {t.cart.submitTakeaway}
                    </button>
                  </form>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Total */}
        {items.length > 0 && !takeawayCode && (
          <div className="border-t border-[#E2D9C8] bg-white px-6 py-4">
            <div className="flex items-center justify-between text-base font-bold tabular-nums text-[#1F2421]">
              <span>{t.cart.total}</span>
              <span>{formatPrice(totalPrice, locale)}</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
