import { ArrowRight, Clock, Flame, MapPin, Star } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useSiteSettings } from '../context/SiteDataContext';
import { Link } from '../router/RouterContext';

export function HeroSection() {
  const { t } = useLocale();
  const settings = useSiteSettings();
  const addressValue = settings.address ?? t.hero.addressValue;
  const hoursValue = settings.hours ?? t.hero.hoursValue;

  return (
    <section className="relative overflow-hidden border-b border-[#E2D9C8] bg-[#FAF7F2] pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#C85A32]/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D9C8] bg-[#EFE8DC]/80 px-3.5 py-1.5 text-xs font-semibold text-[#6F5433]">
            <Flame className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="font-serif-display mt-6 text-4xl leading-[1.06] font-semibold tracking-tight text-[#1F2421] sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5B57] sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD4925]"
            >
              <span>{t.hero.ctaBook}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F2421]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#1F2421] transition hover:border-[#1F2421]"
            >
              <span>{t.hero.ctaMenu}</span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#5C5B57]">
            <span
              className="flex items-center gap-0.5 text-[#C85A32]"
              role="img"
              aria-label={t.hero.ratingAria}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ))}
            </span>
            <span>{t.hero.ratingText}</span>
          </div>

          {/* Info strip */}
          <div className="mt-8 grid max-w-lg grid-cols-2 gap-4 border-t border-[#E2D9C8] pt-6">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A32]" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#5C5B57]">{t.hero.hoursLabel}</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#1F2421]">
                  {hoursValue}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A32]" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#5C5B57]">{t.hero.addressLabel}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#1F2421]">{addressValue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Column */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E2D9C8] bg-[#EFE8DC] shadow-xl">
            <img
              src="/images/hero-bistro.jpg"
              alt="TERRÀ Bistro interior"
              width={1200}
              height={900}
              fetchPriority="high"
              decoding="async"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#1F2421]/70 via-[#1F2421]/25 to-transparent p-5 sm:p-6">
              <p className="text-xs font-medium text-[#FAF7F2]/95">
                {t.hero.openKitchenNote}
              </p>
            </div>
          </div>

          {/* Floating dish card */}
          <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#E2D9C8] bg-white/95 p-3 shadow-md backdrop-blur-sm sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-xs">
            <img
              src="/images/dish-woodfire.jpg"
              alt="Wood-fired signature dish"
              width={128}
              height={128}
              decoding="async"
              className="h-16 w-16 shrink-0 rounded-xl object-cover"
            />
            <div>
              <p className="text-[11px] font-semibold text-[#C85A32]">
                {t.menu.tags['chef-choice']}
              </p>
              <p className="font-serif-display text-base font-semibold text-[#1F2421]" translate="no">
                TERRÀ Wood Hearth
              </p>
              <p className="text-xs text-[#5C5B57]">{t.brandTagline}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
