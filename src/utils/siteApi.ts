import type { PersistedSiteData } from '../types/site';

const TOKEN_KEY = 'terra_admin_token';

export function getAdminToken(): string | null {
  try {
    return window.sessionStorage?.getItem(TOKEN_KEY) ?? null;
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null): void {
  try {
    if (token) window.sessionStorage?.setItem(TOKEN_KEY, token);
    else window.sessionStorage?.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export async function checkServer(): Promise<boolean> {
  if (typeof fetch !== 'function') return false;
  try {
    const response = await fetch('/api/health', { headers: { Accept: 'application/json' } });
    if (!response.ok) return false;
    const payload = await response.json();
    return Boolean(payload?.ok);
  } catch {
    return false;
  }
}

export async function loginAdmin(
  login: string,
  password: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, password }),
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload?.token) {
      return { ok: false, error: payload?.error ?? 'Не удалось войти.' };
    }
    setAdminToken(payload.token);
    return { ok: true };
  } catch {
    return { ok: false, error: 'Сервер недоступен.' };
  }
}

export async function registerAdmin(
  login: string,
  password: string,
  setupCode: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const response = await fetch('/api/admin/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, password, setupCode }),
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      return { ok: false, error: payload?.error ?? 'Не удалось создать администратора.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Сервер недоступен.' };
  }
}

export async function fetchSiteData(): Promise<PersistedSiteData | null> {
  if (typeof fetch !== 'function') return null;
  try {
    const response = await fetch('/api/site-data', { headers: { Accept: 'application/json' } });
    if (!response.ok) return null;
    const payload = (await response.json()) as PersistedSiteData | null;
    if (!payload || !Array.isArray(payload.dishes) || !Array.isArray(payload.tables)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function saveSiteData(data: PersistedSiteData): Promise<boolean> {
  const token = getAdminToken();
  if (!token || typeof fetch !== 'function') return false;
  try {
    const response = await fetch('/api/site-data', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.ok;
  } catch {
    return false;
  }
}
