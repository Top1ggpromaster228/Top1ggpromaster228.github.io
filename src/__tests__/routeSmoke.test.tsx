import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { App } from '../App';

const ROUTES = [
  { path: '/', heading: /Вкус земли, огня/i },
  { path: '/menu', heading: /Сезонное меню/i },
  { path: '/booking', heading: /Бронирование столика/i },
  { path: '/contacts', heading: /Ждём вас в гостях/i },
  { path: '/admin', heading: /Админ-панель|Меню/i },
  { path: '/admin/register', heading: /Регистрация администратора/i },
];

describe('route smoke tests', () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it.each(ROUTES)('renders $path without crashing', ({ path, heading }) => {
    window.history.replaceState({}, '', path);
    render(<App />);

    const headings = screen.getAllByRole('heading').map((element) => element.textContent ?? '');
    expect(headings.some((text) => heading.test(text))).toBe(true);
  });
});
