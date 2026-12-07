import { useEffect, useState, type FormEvent } from 'react';
import { Lock, LogOut, ShieldAlert } from 'lucide-react';
import { Link } from '../../router/RouterContext';
import { useSiteData } from '../../context/SiteDataContext';
import { checkServer, getAdminToken, loginAdmin, setAdminToken } from '../../utils/siteApi';
import { MenuAdmin } from './MenuAdmin';
import { TablesAdmin } from './TablesAdmin';
import { ContactsAdmin } from './ContactsAdmin';

type AdminTab = 'menu' | 'tables' | 'contacts';
type ServerMode = 'checking' | 'server' | 'local';

const TABS: { id: AdminTab; label: string }[] = [
  { id: 'menu', label: 'Меню' },
  { id: 'tables', label: 'Схема зала' },
  { id: 'contacts', label: 'Контакты' },
];

function LoginCard({ onSuccess }: { onSuccess: () => void }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await loginAdmin(login, password);
    setBusy(false);
    if (result.ok) {
      setLogin('');
      setPassword('');
      onSuccess();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="mx-auto mt-16 max-w-md rounded-3xl border border-[#E2D9C8] bg-white p-8 shadow-sm">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C85A32]/12 text-[#C85A32]">
        <Lock className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="font-serif-display mt-4 text-center text-3xl font-semibold text-[#1F2421]">
        Админ-панель
      </h1>
      <p className="mt-2 text-center text-sm text-[#5C5B57]">
        Войдите с логином и паролем администратора, чтобы редактировать сайт.
      </p>
      <form onSubmit={(event) => void handleSubmit(event)} className="mt-6 space-y-3">
        <label className="block">
          <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
            Логин
          </span>
          <input
            type="text"
            autoComplete="username"
            required
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#C85A32]"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
            Пароль
          </span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#C85A32]"
          />
        </label>
        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-[#C85A32] py-3 text-sm font-semibold text-white transition hover:bg-[#AD4925] disabled:opacity-60"
        >
          {busy ? 'Проверяем…' : 'Войти'}
        </button>
      </form>
      <Link
        href="/"
        className="mt-4 block text-center text-xs font-semibold text-[#5C5B57] underline-offset-2 hover:text-[#1F2421] hover:underline"
      >
        ← Вернуться на сайт
      </Link>
    </div>
  );
}

export function AdminPage() {
  const [tab, setTab] = useState<AdminTab>('menu');
  const { resetAll } = useSiteData();
  const [mode, setMode] = useState<ServerMode>('checking');
  const [authed, setAuthed] = useState(() => Boolean(getAdminToken()));

  useEffect(() => {
    let cancelled = false;
    void checkServer().then((online) => {
      if (cancelled) return;
      setMode(online ? 'server' : 'local');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = () => {
    setAdminToken(null);
    setAuthed(false);
  };

  if (mode === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3EEE5] px-4">
        <div className="text-center">
          <h1 className="font-serif-display text-3xl font-semibold text-[#1F2421]">
            Админ-панель
          </h1>
          <p className="mt-2 text-sm text-[#5C5B57]">Проверяем соединение с сервером…</p>
        </div>
      </div>
    );
  }

  if (mode === 'server' && !authed) {
    return (
      <div className="min-h-screen bg-[#F3EEE5] px-4">
        <LoginCard onSuccess={() => setAuthed(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3EEE5]">
      <header className="sticky top-0 z-40 border-b border-[#E2D9C8] bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span
              className="font-serif-display text-2xl font-bold tracking-[0.14em] text-[#1F2421]"
              translate="no"
            >
              TERRÀ
            </span>
            <span className="rounded-full bg-[#1F2421] px-3 py-1 text-xs font-semibold text-[#FAF7F2]">
              Админ-панель
            </span>
          </div>

          <div className="flex items-center gap-2">
            {mode === 'server' && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C5B57] transition hover:border-[#8C6D46] hover:text-[#1F2421]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Выйти
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Сбросить все изменения и вернуть исходные данные?')) {
                  resetAll();
                }
              }}
              className="rounded-full border border-[#E2D9C8] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C5B57] transition hover:border-red-300 hover:text-red-700"
            >
              Сбросить всё
            </button>
            <Link
              href="/"
              className="rounded-full bg-[#C85A32] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#AD4925]"
            >
              На сайт →
            </Link>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-8">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === item.id
                  ? 'bg-[#1F2421] text-[#FAF7F2]'
                  : 'border border-[#E2D9C8] bg-white text-[#5C5B57] hover:border-[#8C6D46] hover:text-[#1F2421]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {mode === 'local' && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <p>
              Сервер не запущен, поэтому изменения сохранятся только в этом браузере. Запустите
              <code className="mx-1 rounded bg-amber-100 px-1.5 py-0.5 text-xs">npm run server</code>
              чтобы правки видели все посетители.
            </p>
          </div>
        )}
        {tab === 'menu' && <MenuAdmin />}
        {tab === 'tables' && <TablesAdmin />}
        {tab === 'contacts' && <ContactsAdmin />}
      </main>
    </div>
  );
}
