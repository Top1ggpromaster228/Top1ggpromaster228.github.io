import { CalendarCheck, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLocale } from '../i18n/LocaleContext';
import { formatPrice } from '../utils/menuFilter';
import { Link } from '../router/RouterContext';

export function MobileActionBar() {
  const { locale, t } = useLocale();
  const { totalCount, totalPrice, openDrawer } = useCart();

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2D9C8] bg-[#FAF7F2]/95 px-3 pt-2.5 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center gap-2">
        {totalCount > 0 ? (
          <button
            type="button"
            onClick={openDrawer}
            className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-[#E2D9C8] bg-white px-3 py-3 text-sm font-semibold text-[#1F2421] shadow-xs"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#C85A32]" aria-hidden="true" />
            <span className="truncate">{t.mobileBar.cart}</span>
            <span className="shrink-0 rounded-full bg-[#C85A32]/12 px-2 py-0.5 text-xs tabular-nums text-[#C85A32]">
              {totalCount}
            </span>
            <span className="hidden shrink-0 tabular-nums text-[#5C5B57] min-[430px]:inline">
              {formatPrice(totalPrice, locale)}
            </span>
          </button>
        ) : (
          <Link
            href="/menu"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E2D9C8] bg-white px-3 py-3 text-sm font-semibold text-[#1F2421] shadow-xs"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#C85A32]" aria-hidden="true" />
            <span>{t.mobileBar.menu}</span>
          </Link>
        )}

        <Link
          href="/booking"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C85A32] px-3 py-3 text-sm font-semibold text-white shadow-sm"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span className="truncate">{t.nav.bookBtn}</span>
        </Link>
      </div>
    </div>
  );
}
