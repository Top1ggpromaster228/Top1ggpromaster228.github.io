import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface RouteContextValue {
  path: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouteContext = createContext<RouteContextValue | null>(null);

function normalizePath(value: string): string {
  const raw = (value || '/').split(/[?#]/)[0] || '/';
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  if (withSlash.length > 1) {
    return withSlash.replace(/\/+$/, '') || '/';
  }
  return withSlash;
}

function getCurrentPath(): string {
  if (typeof window === 'undefined') return '/';
  return normalizePath(window.location.pathname);
}

function scrollToHash(hash: string): void {
  if (!hash || hash === '#') {
    if (typeof window !== 'undefined' && window.scrollY > 0) {
      window.scrollTo({ top: 0 });
    }
    return;
  }

  let target: Element | null = null;
  try {
    target = document.querySelector(hash);
  } catch {
    target = null;
  }
  target?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
}

export function RouteProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(getCurrentPath);

  useEffect(() => {
    const onPopState = () => setPath(getCurrentPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const next = normalizePath(to);
    if (next === getCurrentPath()) return;

    if (options?.replace) {
      window.history.replaceState({}, '', next);
    } else {
      window.history.pushState({}, '', next);
    }
    setPath(next);
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0 });
    }
  }, []);

  const value = useMemo(() => ({ path, navigate }), [navigate, path]);

  return <RouteContext.Provider value={value}>{children}</RouteContext.Provider>;
}

export function useRoute(): RouteContextValue {
  const context = useContext(RouteContext);
  if (!context) {
    throw new Error('useRoute must be used inside RouteProvider');
  }
  return context;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Anchor that keeps internal navigation inside the SPA:
 * - "/menu"-style paths go through history.pushState;
 * - "#section" hashes scroll on the home page or navigate home first;
 * - external, tel:, mailto: links behave like normal anchors.
 */
export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const { path, navigate } = useRoute();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const isHashLink = href.startsWith('#');
    if (!isHashLink && !href.startsWith('/')) return;

    event.preventDefault();

    if (isHashLink) {
      if (path !== '/') {
        navigate('/');
        window.setTimeout(() => scrollToHash(href), 120);
      } else {
        scrollToHash(href);
      }
      return;
    }

    const url = new URL(href, window.location.origin);
    const targetPath = normalizePath(url.pathname);

    if (targetPath === path) {
      scrollToHash(url.hash);
      return;
    }

    navigate(targetPath);
    if (url.hash) {
      window.setTimeout(() => scrollToHash(url.hash), 120);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
