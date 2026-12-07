import { ShieldCheck } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { Link } from '../router/RouterContext';

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="bg-[#1F2421] py-8 pb-24 text-[#FAF7F2] md:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 text-xs text-[#FAF7F2]/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-2">
            <span
              className="font-serif-display text-lg font-bold tracking-[0.14em] text-[#FAF7F2]"
              translate="no"
            >
              TERRÀ
            </span>
            <span>· {t.brandTagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 hover:text-[#E57A52]"
            >
              Вход для сотрудников
            </Link>
            <a
              href="/privacy.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#E57A52]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t.footer.privacy}
            </a>
            <Link href="/admin/register" className="cursor-default select-text">
              {t.footer.copyright}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
