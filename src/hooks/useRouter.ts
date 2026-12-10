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

export function normalizePath(pathname: string): RoutePath {
  const trimmed = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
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
    const targetUrl = hash ? `${nextPath}#${hash}` : nextPath;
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
