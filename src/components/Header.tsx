import { useEffect, useState } from 'react';
import { CalendarCheck, Menu, ShoppingBag, X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useCart } from '../context/CartContext';
import { useReservations } from '../context/ReservationContext';
import { Link, useRoute } from '../router/RouterContext';

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const { totalCount, openDrawer } = useCart();
  const { reservations } = useReservations();
  const { path } = useRoute();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/menu', label: t.nav.menu },
    { href: '/booking', label: t.nav.booking },
    { href: '/contacts', label: t.nav.contacts },
  ].map((link) => ({ ...link, isActive: path === link.href }));

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2D9C8]/80 bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-baseline gap-2" translate="no">
          <span className="font-serif-display text-2xl font-bold tracking-[0.14em] text-[#1F2421] sm:text-3xl">
            TERRÀ
          </span>
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#C85A32] transition-transform group-hover:scale-125"
            aria-hidden="true"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.isActive ? 'page' : undefined}
              className={`relative text-sm font-medium transition-colors ${
                link.isActive ? 'text-[#1F2421]' : 'text-[#5C5B57] hover:text-[#1F2421]'
              }`}
            >
              {link.label}
              {link.isActive && (
                <span
                  className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C85A32]"
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div
            className="inline-flex rounded-full border border-[#E2D9C8] bg-[#EFE8DC]/70 p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale('ru')}
              aria-pressed={locale === 'ru'}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === 'ru'
                  ? 'bg-[#1F2421] text-[#FAF7F2]'
                  : 'text-[#5C5B57] hover:text-[#1F2421]'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === 'en'
                  ? 'bg-[#1F2421] text-[#FAF7F2]'
                  : 'text-[#5C5B57] hover:text-[#1F2421]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('kk')}
              aria-pressed={locale === 'kk'}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === 'kk'
                  ? 'bg-[#1F2421] text-[#FAF7F2]'
                  : 'text-[#5C5B57] hover:text-[#1F2421]'
              }`}
            >
              KZ
            </button>
          </div>

          {/* Active bookings indicator */}
          {reservations.length > 0 && (
            <Link
              href="/booking#my-bookings"
              className="hidden items-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#1F2421] transition hover:border-[#C85A32] sm:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
              <span>{t.nav.myBookings}</span>
              <span className="rounded-full bg-[#C85A32]/15 px-1.5 py-0.5 text-[11px] tabular-nums text-[#C85A32]">
                {reservations.length}
              </span>
            </Link>
          )}

          {/* Cart Button */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label={totalCount > 0 ? `${t.cart.title}: ${totalCount}` : t.cart.title}
            className="relative inline-flex items-center gap-2 rounded-full border border-[#E2D9C8] bg-white px-3 py-2 text-sm font-medium text-[#1F2421] shadow-xs transition hover:border-[#8C6D46]"
          >
            <ShoppingBag className="h-4 w-4 text-[#C85A32]" aria-hidden="true" />
            {totalCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C85A32] px-1.5 text-xs font-semibold tabular-nums text-white">
                {totalCount}
              </span>
            )}
          </button>

          {/* Book CTA */}
          <Link
            href="/booking"
            className="hidden rounded-full bg-[#C85A32] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#AD4925] sm:inline-flex"
          >
            {t.nav.bookBtn}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex rounded-full border border-[#E2D9C8] p-2 text-[#1F2421] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-[#E2D9C8] bg-[#FAF7F2] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={link.isActive ? 'page' : undefined}
                className={`rounded-lg px-2 py-1.5 text-base font-medium hover:bg-[#EFE8DC] ${
                  link.isActive ? 'bg-[#EFE8DC] text-[#1F2421]' : 'text-[#1F2421]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {reservations.length > 0 && (
              <Link
                href="/booking#my-bookings"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-base font-medium text-[#C85A32] hover:bg-[#EFE8DC]"
              >
                {t.nav.myBookings} ({reservations.length})
              </Link>
            )}
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex justify-center rounded-full bg-[#C85A32] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t.nav.bookBtn}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
