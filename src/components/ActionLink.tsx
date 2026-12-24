import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { buildHref, useRouter } from '../lib/router';

interface ActionLinkProps {
  href: string;
  variant?: 'primary' | 'dark' | 'secondary-dark' | 'secondary-light' | 'ghost-dark' | 'ghost-light';
  external?: boolean;
  download?: boolean;
  size?: 'sm' | 'md';
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function ActionLink({
  href,
  variant = 'primary',
  external = false,
  download = false,
  size = 'md',
  children,
  className = '',
  onClick,
}: ActionLinkProps) {
  const { locale, navigate } = useRouter();
  const resolvedHref = external || download ? href : buildHref(href, locale);

  const sizeClass =
    size === 'sm'
      ? 'min-h-[44px] px-4 py-2 text-[0.875rem]'
      : 'min-h-[48px] px-6 py-3 text-[0.9375rem]';

  const variantClass = {
    primary:
      'rounded-[14px] bg-signal-gradient bg-signal-gradient-hover text-white font-bold shadow-[0_12px_28px_-14px_rgba(139,81,252,0.65)] transition-[transform,filter,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_16px_32px_-14px_rgba(139,81,252,0.75)] active:scale-[0.98]',
    dark:
      'rounded-[14px] bg-[#0F1114] text-white font-bold hover:bg-signal-gradient hover:shadow-[0_12px_28px_-14px_rgba(139,81,252,0.55)] transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]',
    'secondary-dark':
      'rounded-[14px] border border-white/25 bg-white/[0.04] text-white font-medium hover:border-[#AC6EF1]/60 hover:bg-white/10 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
    'secondary-light':
      'rounded-[14px] border border-[#C8CFD9] bg-white text-ink font-bold hover:border-[#375FE0] hover:text-[#375FE0] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
    'ghost-dark':
      'text-white hover:text-[#6DAFF1] font-bold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] px-0',
    'ghost-light':
      'text-[#375FE0] hover:text-[#6E35DC] font-bold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] px-0',
  }[variant];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick();
    if (external || download || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={resolvedHref}
      onClick={handleClick}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 leading-none ${
        variant.startsWith('ghost') ? 'min-h-[44px]' : sizeClass
      } ${variantClass} ${className}`}
    >
      <span>{children}</span>
      {download ? (
        <ArrowDownToLine
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-[2px]"
          aria-hidden="true"
        />
      ) : variant.startsWith('ghost') ? (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100"
          aria-hidden="true"
        />
      ) : null}
    </a>
  );
}
