import { useState, type FormEvent } from 'react';
import { KeyRound } from 'lucide-react';
import { Link } from '../../router/RouterContext';
import { registerAdmin } from '../../utils/siteApi';

const MIN_PASSWORD_LENGTH = 12;

export function RegisterAdmin() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [setupCode, setSetupCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError('Пароли не совпадают.');
      return;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Пароль должен быть не короче ${MIN_PASSWORD_LENGTH} символов.`);
      return;
    }
    setBusy(true);
    const result = await registerAdmin(login.trim(), password, setupCode);
    setBusy(false);
    if (result.ok) {
      setCreated(login.trim());
      setPassword('');
      setConfirm('');
      setSetupCode('');
    } else {
      setError(result.error);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#E2D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm focus:border-[#C85A32]';
  const labelClass = 'mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase';

  return (
    <div className="min-h-screen bg-[#F3EEE5] px-4">
      <div className="mx-auto mt-16 max-w-md rounded-3xl border border-[#E2D9C8] bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C85A32]/12 text-[#C85A32]">
          <KeyRound className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="font-serif-display mt-4 text-center text-3xl font-semibold text-[#1F2421]">
          Регистрация администратора
        </h1>
        <p className="mt-2 text-center text-sm text-[#5C5B57]">
          Создать учётную запись можно только с секретным кодом.
        </p>

        {created ? (
          <div className="mt-6 space-y-4">
            <p
              role="status"
              className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800"
            >
              Администратор «{created}» создан. Теперь можно войти.
            </p>
            <Link
              href="/admin"
              className="block w-full rounded-full bg-[#C85A32] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#AD4925]"
            >
              Перейти ко входу
            </Link>
          </div>
        ) : (
          <form onSubmit={(event) => void handleSubmit(event)} className="mt-6 space-y-3">
            <label className="block">
              <span className={labelClass}>Логин</span>
              <input
                type="text"
                autoComplete="off"
                required
                value={login}
                onChange={(event) => setLogin(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Пароль</span>
              <input
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Повторите пароль</span>
              <input
                type="password"
                autoComplete="new-password"
                required
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Секретный код</span>
              <input
                type="password"
                autoComplete="off"
                required
                value={setupCode}
                onChange={(event) => setSetupCode(event.target.value)}
                className={inputClass}
              />
            </label>
            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#C85A32] py-3 text-sm font-semibold text-white transition hover:bg-[#AD4925] disabled:opacity-60"
            >
              {busy ? 'Создаём…' : 'Создать администратора'}
            </button>
          </form>
        )}

        <Link
          href="/admin"
          className="mt-4 block text-center text-xs font-semibold text-[#5C5B57] underline-offset-2 hover:text-[#1F2421] hover:underline"
        >
          ← Ко входу в админ-панель
        </Link>
      </div>
    </div>
  );
}
