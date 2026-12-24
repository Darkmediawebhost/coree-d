import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getContent, type Locale, type RouteId, type SiteContent } from '../content';

interface ParsedRoute {
  locale: Locale;
  routeId: RouteId;
  path: string;
  query: URLSearchParams;
}

const PATH_TO_ROUTE: Record<string, RouteId> = {
  '/': 'home',
  '/about': 'about',
  '/services/connect': 'connect',
  '/services/compute': 'compute',
  '/services/secure': 'secure',
  '/industries': 'industries',
  '/quality-safety': 'quality-safety',
  '/contact': 'contact',
};

function parseLocation(pathname: string, search: string): ParsedRoute {
  let clean = pathname.replace(/\/+$/, '') || '/';
  let locale: Locale = 'en';

  if (clean === '/ar' || clean.startsWith('/ar/')) {
    locale = 'ar';
    clean = clean.slice(3) || '/';
  }

  const routeId = PATH_TO_ROUTE[clean] ?? 'not-found';
  return {
    locale,
    routeId,
    path: clean,
    query: new URLSearchParams(search),
  };
}

export function buildHref(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ar') {
    return normalized === '/' ? '/ar' : `/ar${normalized}`;
  }
  return normalized;
}

interface RouterContextValue {
  locale: Locale;
  routeId: RouteId;
  path: string;
  query: URLSearchParams;
  content: SiteContent;
  prefersReducedMotion: boolean;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  toggleLocale: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined'
      ? parseLocation(window.location.pathname, window.location.search)
      : { locale: 'en', routeId: 'home', path: '/', query: new URLSearchParams() },
  );

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const content = useMemo(() => getContent(route.locale), [route.locale]);

  useEffect(() => {
    document.documentElement.lang = route.locale;
    document.documentElement.dir = route.locale === 'ar' ? 'rtl' : 'ltr';

    const pageTitles: Record<RouteId, string> = {
      home: `${content.meta.siteName} — Building Digital Infrastructure | Al-Khobar, Saudi Arabia`,
      about: `${content.about.title} | ${content.meta.siteName}`,
      connect: `Connect — ${content.connect.title} | ${content.meta.siteName}`,
      compute: `Compute — ${content.compute.title} | ${content.meta.siteName}`,
      secure: `Secure — ${content.secure.title} | ${content.meta.siteName}`,
      industries: `${content.industries.title} | ${content.meta.siteName}`,
      'quality-safety': `${content.qualitySafety.title} | ${content.meta.siteName}`,
      contact: `${content.contact.title} | ${content.meta.siteName}`,
      'not-found': `404 — ${content.notFound.title} | ${content.meta.siteName}`,
    };

    document.title = pageTitles[route.routeId];
  }, [route.locale, route.routeId, content]);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const [pathnameAndSearch, hash] = to.split('#');
      const [rawPath, rawSearch] = pathnameAndSearch.split('?');
      const targetHref = buildHref(rawPath || '/', route.locale) + (rawSearch ? `?${rawSearch}` : '') + (hash ? `#${hash}` : '');

      if (options?.replace) {
        window.history.replaceState({}, '', targetHref);
      } else {
        window.history.pushState({}, '', targetHref);
      }

      setRoute(parseLocation(buildHref(rawPath || '/', route.locale), rawSearch ? `?${rawSearch}` : ''));

      if (hash) {
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [route.locale, prefersReducedMotion],
  );

  const toggleLocale = useCallback(() => {
    const nextLocale: Locale = route.locale === 'en' ? 'ar' : 'en';
    const searchStr = route.query.toString();
    const target = buildHref(route.path, nextLocale) + (searchStr ? `?${searchStr}` : '');
    window.history.pushState({}, '', target);
    setRoute(parseLocation(buildHref(route.path, nextLocale), searchStr ? `?${searchStr}` : ''));
  }, [route]);

  const value = useMemo(
    () => ({
      locale: route.locale,
      routeId: route.routeId,
      path: route.path,
      query: route.query,
      content,
      prefersReducedMotion,
      navigate,
      toggleLocale,
    }),
    [route, content, prefersReducedMotion, navigate, toggleLocale],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
