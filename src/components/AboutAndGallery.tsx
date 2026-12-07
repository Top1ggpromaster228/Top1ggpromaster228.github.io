import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Quote, Sprout, Star, Wine, X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';

const GALLERY_PHOTOS = [
  {
    src: '/images/hero-bistro.jpg',
    span: 'sm:col-span-2',
    alt: { ru: 'Зал бистро TERRÀ', en: 'TERRÀ dining room', kk: 'TERRÀ бистро залы' },
  },
  {
    src: '/images/dish-starter.jpg',
    span: '',
    alt: { ru: 'Закуска из бурраты', en: 'Burrata starter', kk: 'Буррата басытқысы' },
  },
  {
    src: '/images/dish-drink.jpg',
    span: '',
    alt: { ru: 'Ботанические коктейли', en: 'Botanical cocktails', kk: 'Ботаникалық коктейльдер' },
  },
  {
    src: '/images/dish-woodfire.jpg',
    span: '',
    alt: { ru: 'Утка из дровяной печи', en: 'Wood-fired duck', kk: 'Ағаш оттығындағы үйрек' },
  },
  {
    src: '/images/dish-dessert.jpg',
    span: '',
    alt: { ru: 'Баскский чизкейк', en: 'Basque cheesecake', kk: 'Баск чизкейкі' },
  },
  {
    src: '/images/chef-kitchen.jpg',
    span: 'sm:col-span-2',
    alt: { ru: 'Открытая кухня', en: 'Open kitchen plating', kk: 'Ашық ас үй' },
  },
];

const REVIEWS = [
  {
    id: 'rev-1',
    author: { ru: 'Екатерина М.', en: 'Ekaterina M.', kk: 'Екатерина М.' },
    date: { ru: 'Ноябрь 2026', en: 'November 2026', kk: 'Қараша 2026' },
    text: {
      ru: 'Уютнейший зал у открытой кухни, утиная грудка из печи — абсолютный восторг. Очень удобно, что можно выбрать конкретный столик прямо на схеме зала.',
      en: 'Coziest seating right by the open kitchen, and the wood-fired duck breast is unforgettable. Choosing our exact table on the floor map made planning effortless.',
      kk: 'Ашық ас үй жанындағы өте жайлы зал, оттықтағы үйрек төсі таңғажайып. Нақты үстелді зал схемасында таңдау мүмкіндігі жоспарлауды жеңілдетті.',
    },
  },
  {
    id: 'rev-2',
    author: { ru: 'Дмитрий К.', en: 'Dmitry K.', kk: 'Дмитрий К.' },
    date: { ru: 'Октябрь 2026', en: 'October 2026', kk: 'Қазан 2026' },
    text: {
      ru: 'Брали буррату, тальолини с лисичками и оранж-вайн. Тёплый сервис без лишнего пафоса — место, куда хочется возвращаться каждую пятницу.',
      en: 'Ordered the burrata, chanterelle tagliolini, and skin-contact orange wine. Warm, unpretentious service — our new go-to Friday dinner spot.',
      kk: 'Буррата, түлкіқұйрықты тальолини және оранж-вайн алдық. Артық сәнсіз жылы қызмет — әр жұма оралғың келетін орын.',
    },
  },
  {
    id: 'rev-3',
    author: { ru: 'Алина и Марк', en: 'Alina & Mark', kk: 'Алина мен Марк' },
    date: { ru: 'Октябрь 2026', en: 'October 2026', kk: 'Қазан 2026' },
    text: {
      ru: 'Оформили предзаказ к столику на террасе на годовщину — блюда вынесли идеально вовремя, а баскский чизкейк с грушей просто тает во рту.',
      en: 'Pre-ordered our dishes for a terrace table on our anniversary — everything arrived seamlessly, and the Basque cheesecake with cardamom pear is sublime.',
      kk: 'Мерейтойға террасадағы үстелге алдын ала тапсырыс бердік — тағамдар дәл уақытында келді, ал алмұрт қосылған баск чизкейкі ауызда ериді.',
    },
  },
];

const REVIEW_COUNT = 48;

export function AboutAndGallery() {
  const { t, pick } = useLocale();
  const pillarIcons = [Sprout, Flame, Wine];

  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  useScrollLock(activePhoto !== null);
  useFocusTrap(lightboxRef, activePhoto !== null);

  useEffect(() => {
    if (activePhoto === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      } else if (event.key === 'ArrowLeft') {
        setActivePhoto((current) =>
          current === null
            ? current
            : (current - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      } else if (event.key === 'ArrowRight') {
        setActivePhoto((current) =>
          current === null ? current : (current + 1) % GALLERY_PHOTOS.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  const active = activePhoto === null ? null : GALLERY_PHOTOS[activePhoto];

  return (
    <>
      {/* About & Chef */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-[#E2D9C8] bg-[#FAF7F2] py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#C85A32]">{t.about.eyebrow}</p>
            <h2 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#1F2421] sm:text-5xl">
              {t.about.title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#5C5B57] sm:text-base">{t.about.p1}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5B57] sm:text-base">{t.about.p2}</p>

            {/* Three Pillars */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {t.about.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#E2D9C8] bg-white p-4"
                  >
                    <Icon className="h-5 w-5 text-[#C85A32]" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-bold text-[#1F2421]">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5B57]">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chef Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E2D9C8] bg-white shadow-sm">
              <div className="grid sm:grid-cols-5">
                <div className="sm:col-span-2">
                  <img
                    src="/images/chef-kitchen.jpg"
                    alt={t.about.chefName}
                    width={480}
                    height={640}
                    className="h-full min-h-[260px] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-3">
                  <div>
                    <Quote className="h-7 w-7 text-[#C85A32]/40" aria-hidden="true" />
                    <p className="font-serif-display mt-3 text-xl leading-snug italic text-[#1F2421]">
                      {t.about.chefQuote}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#EFE8DC] pt-4">
                    <p className="text-sm font-bold text-[#1F2421]">{t.about.chefName}</p>
                    <p className="text-xs font-medium text-[#6F5433]">{t.about.chefRole}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery & Reviews */}
      <section
        id="gallery"
        className="scroll-mt-20 border-b border-[#E2D9C8] bg-[#EFE8DC]/45 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#C85A32]">{t.gallery.eyebrow}</p>
            <h2 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#1F2421] sm:text-5xl">
              {t.gallery.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-4">
            {GALLERY_PHOTOS.map((photo, index) => (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                onClick={() => setActivePhoto(index)}
                aria-label={`${t.gallery.openPhoto}: ${pick(photo.alt)}`}
                className={`group relative overflow-hidden rounded-2xl border border-[#E2D9C8] bg-white ${photo.span}`}
              >
                <img
                  src={photo.src}
                  alt={pick(photo.alt)}
                  width={800}
                  height={512}
                  className="h-64 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#1F2421]/45 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden="true"
                >
                  <span className="text-xs font-semibold text-white">{pick(photo.alt)}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Reviews */}
          <div className="mt-20">
            <div className="text-center">
              <p className="text-sm font-semibold text-[#6F5433]">{t.gallery.reviewsEyebrow}</p>
              <h3 className="font-serif-display mt-1.5 text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                {t.gallery.reviewsTitle}
              </h3>
            </div>

            <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-3 rounded-2xl border border-[#E2D9C8] bg-white px-5 py-4 text-center sm:text-left">
              <span
                className="flex items-center gap-1 text-[#C85A32]"
                role="img"
                aria-label={t.gallery.ratingAria}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </span>
              <span className="font-serif-display text-3xl leading-none font-bold text-[#1F2421]">
                5.0
              </span>
              <span className="text-sm font-semibold text-[#1F2421]">
                {t.gallery.reviewsCount(REVIEW_COUNT)}
              </span>
              <span className="basis-full text-xs leading-relaxed text-[#5C5B57] sm:basis-auto">
                {t.gallery.reviewsSummary} · {t.gallery.reviewsSource}
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2D9C8] bg-white p-6"
                >
                  <div>
                    <div className="flex gap-1 text-[#C85A32]" aria-label={t.gallery.ratingAria}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#1F2421]">
                      “{pick(review.text)}”
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#EFE8DC] pt-3 text-xs">
                    <span className="font-bold text-[#1F2421]">{pick(review.author)}</span>
                    <span className="text-[#5C5B57]">{pick(review.date)}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {active && activePhoto !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/92 p-4 backdrop-blur-xs"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.title}
        >
          <div
            ref={lightboxRef}
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-[#FAF7F2]">
              <span className="text-xs font-semibold tabular-nums opacity-80">
                {t.gallery.photoCounter(activePhoto + 1, GALLERY_PHOTOS.length)}
              </span>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label={t.gallery.closePhoto}
                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#2A302C]">
              <img
                src={active.src}
                alt={pick(active.alt)}
                width={1200}
                height={800}
                className="max-h-[72vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActivePhoto(
                    (activePhoto - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
                  )
                }
                aria-label={t.gallery.prevPhoto}
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-[#1F2421]/70 p-2.5 text-white transition hover:bg-[#1F2421]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActivePhoto((activePhoto + 1) % GALLERY_PHOTOS.length)}
                aria-label={t.gallery.nextPhoto}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-[#1F2421]/70 p-2.5 text-white transition hover:bg-[#1F2421]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-center text-sm font-medium text-[#FAF7F2]/90">
              {pick(active.alt)}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
