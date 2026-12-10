import { useCallback, useEffect, useState } from 'react';
import type { RoutePath } from '../types/business';

const VALID_ROUTES = new Set<RoutePath>([
  '/',
  '/carta',
  '/ambiente',
  '/reservas',
  '/termos',
  '/privacidade',
  '/cookies',
  '/litigios',
]);

export function getBasePrefix(baseUrl = import.meta.env.BASE_URL || '/'): string {
  const cleaned = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return cleaned === '' || cleaned === '/' ? '' : cleaned;
}

export function withBase(route: RoutePath, baseUrl = import.meta.env.BASE_URL || '/'): string {
  const prefix = getBasePrefix(baseUrl);
  if (!prefix) return route;
  return route === '/' ? `${prefix}/` : `${prefix}${route}`;
}

export function normalizePath(
  pathname: string,
  baseUrl = import.meta.env.BASE_URL || '/',
): RoutePath {
  const prefix = getBasePrefix(baseUrl);
  let relative = pathname || '/';

  if (prefix && (relative === prefix || relative.startsWith(`${prefix}/`))) {
    relative = relative.slice(prefix.length) || '/';
  }

  const trimmed =
    relative.length > 1 && relative.endsWith('/') ? relative.slice(0, -1) : relative;

  if (VALID_ROUTES.has(trimmed as RoutePath)) {
    return trimmed as RoutePath;
  }
  return '/';
}

export function useRouter() {
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  useEffect(() => {
    const syncToHashOrTop = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    if (window.location.hash) {
      syncToHashOrTop();
    }

    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
      syncToHashOrTop();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath: RoutePath, hash?: string) => {
    const basePath = withBase(nextPath);
    const targetUrl = hash ? `${basePath}#${hash}` : basePath;
    const currentFull = `${window.location.pathname}${window.location.hash}`;

    if (currentFull !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    setRoute(nextPath);

    window.requestAnimationFrame(() => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      const main = document.getElementById('main-content');
      main?.focus({ preventScroll: true });
    });
  }, []);

  return { route, navigate };
}
