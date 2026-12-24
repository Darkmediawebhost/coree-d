import { buildHref, useRouter } from '../lib/router';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
}

export function Breadcrumbs({ items, tone = 'dark' }: BreadcrumbsProps) {
  const { locale, navigate } = useRouter();
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className={`flex flex-wrap items-center gap-2 type-meta ${
          isDark ? 'text-slate-light' : 'text-slate-dark'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 ? (
                <span aria-hidden="true" className={isDark ? 'text-white/30' : 'text-ink/25'}>
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <a
                  href={buildHref(item.href, locale)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href!);
                  }}
                  className={`transition-colors duration-150 ${
                    isDark ? 'hover:text-white' : 'hover:text-blue-aa'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isDark ? 'text-chalk' : 'text-ink'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
