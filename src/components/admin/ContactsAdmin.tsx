import { RotateCcw } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleContext';
import { useSiteData, type SiteSettings } from '../../context/SiteDataContext';

const FIELDS: { key: keyof SiteSettings; label: string }[] = [
  { key: 'address', label: 'Адрес' },
  { key: 'phone', label: 'Телефон' },
  { key: 'email', label: 'Email' },
  { key: 'hours', label: 'Часы работы' },
];

export function ContactsAdmin() {
  const { settings, updateSettings, resetSettings } = useSiteData();
  const { t } = useLocale();

  const placeholders: Record<keyof SiteSettings, string> = {
    address: t.footer.address,
    phone: t.footer.phone,
    email: t.footer.email,
    hours: t.footer.hours,
  };

  return (
    <div className="max-w-3xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif-display text-3xl font-semibold text-[#1F2421]">Контакты</h1>
          <p className="mt-1 text-sm text-[#5C5B57]">
            Адрес, телефон и часы работы на странице контактов и в шапке сайта.
          </p>
        </div>
        <button
          type="button"
          onClick={resetSettings}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white px-4 py-2 text-sm font-semibold text-[#5C5B57] transition hover:text-[#1F2421]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Сбросить
        </button>
      </div>

      <div className="mt-6 space-y-4 rounded-2xl border border-[#E2D9C8] bg-white p-5">
        {FIELDS.map((field) => (
          <label key={field.key} className="block">
            <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
              {field.label}
            </span>
            <input
              type="text"
              value={settings[field.key] ?? ''}
              placeholder={placeholders[field.key]}
              onChange={(event) =>
                updateSettings({
                  [field.key]: event.target.value || undefined,
                } as Partial<SiteSettings>)
              }
              className="w-full rounded-lg border border-[#E2D9C8] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1F2421] focus:border-[#C85A32]"
            />
          </label>
        ))}

        <p className="text-xs leading-relaxed text-[#5C5B57]">
          Пустое поле означает перевод по умолчанию для выбранного языка. Заполненное значение
          показывается на всех языках сайта.
        </p>
      </div>
    </div>
  );
}
