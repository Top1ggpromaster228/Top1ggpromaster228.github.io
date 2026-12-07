import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  TrainFront,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { Link } from '../router/RouterContext';
import { useSiteSettings } from '../context/SiteDataContext';

const TELEGRAM_URL = 'https://t.me/terra_bistro';
const WHATSAPP_URL = 'https://wa.me/74958421930';

export function ContactsSection() {
  const { t } = useLocale();
  const settings = useSiteSettings();

  const address = settings.address ?? t.footer.address;
  const phone = settings.phone ?? t.footer.phone;
  const email = settings.email ?? t.footer.email;
  const hours = settings.hours ?? t.footer.hours;
  const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(address)}`;

  return (
    <section
      id="contacts"
      className="scroll-mt-24 border-b border-[#E2D9C8] bg-[#1F2421] py-16 text-[#FAF7F2] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#E57A52]">{t.footer.eyebrow}</p>
            <h1 className="font-serif-display mt-1.5 text-3xl font-semibold sm:text-5xl">
              {t.footer.title}
            </h1>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E57A52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F2]/65">
                    {t.footer.addressTitle}
                  </p>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.footer.openMap}: ${address}`}
                    className="mt-1 inline-flex items-start gap-1 text-sm font-medium underline-offset-4 hover:text-[#E57A52] hover:underline"
                  >
                    <span>{address}</span>
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#E57A52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F2]/65">
                    {t.footer.hoursTitle}
                  </p>
                  <p className="mt-1 text-sm font-medium tabular-nums">{hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#E57A52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F2]/65">
                    {t.footer.phoneTitle}
                  </p>
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="mt-1 inline-block text-sm font-medium tabular-nums underline-offset-4 hover:text-[#E57A52] hover:underline"
                  >
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#E57A52]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#FAF7F2]/65">
                    {t.footer.emailTitle}
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-1 inline-block text-sm font-medium underline-offset-4 hover:text-[#E57A52] hover:underline"
                  >
                    {email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#AD4925]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {t.footer.bookCta}
              </Link>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={t.footer.telegram}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2.5 text-sm font-medium text-[#FAF7F2]/90 transition hover:border-[#E57A52] hover:text-[#E57A52]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Telegram</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={t.footer.whatsapp}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2.5 text-sm font-medium text-[#FAF7F2]/90 transition hover:border-[#E57A52] hover:text-[#E57A52]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Stylized Neighborhood Map */}
          <div className="lg:col-span-6">
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.footer.openMap}: ${address}`}
              className="group block rounded-3xl border border-white/10 bg-[#2A302C] p-5 transition hover:border-[#E57A52]/60"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-[#FAF7F2]">{t.footer.mapTitle}</p>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#FAF7F2]/75">
                  <TrainFront className="h-3.5 w-3.5 text-[#E57A52]" aria-hidden="true" />
                  {t.footer.mapMetro}
                </span>
              </div>

              <svg
                viewBox="0 0 520 190"
                className="w-full rounded-2xl bg-[#222724]"
                role="img"
                aria-label={t.footer.mapTitle}
              >
                {/* Streets grid */}
                <path
                  d="M 0 60 L 520 60 M 0 135 L 520 135 M 130 0 L 130 190 M 360 0 L 360 190"
                  stroke="#363D38"
                  strokeWidth="12"
                />
                <path d="M 0 100 Q 260 85 520 105" stroke="#424B45" strokeWidth="16" fill="none" />
                {/* Park green patch */}
                <rect x="20" y="15" width="95" height="35" rx="8" fill="#354A39" />
                {/* Metro pins */}
                <circle cx="130" cy="60" r="8" fill="#7EA172" />
                <text x="144" y="64" fill="#FAF7F2" fontSize="11" fontWeight="600">
                  M
                </text>
                <circle cx="430" cy="135" r="8" fill="#7EA172" />
                <text x="444" y="139" fill="#FAF7F2" fontSize="11" fontWeight="600">
                  M
                </text>
                {/* TERRÀ Pin */}
                <circle cx="265" cy="94" r="22" fill="#C85A32" opacity="0.28" />
                <circle cx="265" cy="94" r="10" fill="#C85A32" stroke="#FAF7F2" strokeWidth="2.5" />
                <rect x="218" y="42" width="94" height="26" rx="13" fill="#FAF7F2" />
                <text
                  x="265"
                  y="59"
                  textAnchor="middle"
                  fill="#1F2421"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.5"
                >
                  TERRÀ
                </text>
              </svg>

              <p className="mt-3 text-xs text-[#FAF7F2]/65">{t.footer.mapParking}</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
