import type { HTMLAttributes } from 'react';

const LOGO_SRC = '/assets/aistudio/CORE-D_d9a1db28.jpg';

interface BrandMarkProps {
  tone: 'dark' | 'light';
  /** 'wordmark' crops cleanly to CORE-D for the top bar; 'full' includes the subtitle */
  variant?: 'wordmark' | 'full';
  showTodoNote?: boolean;
  className?: string;
}

/**
 * Official CORE-D logo image (/assets/aistudio/CORE-D_d9a1db28.jpg) embedded directly
 * without redrawing, stretching, or recoloring. Precision CSS crop trims outer black margin.
 */
export function BrandMark({
  tone,
  variant = 'wordmark',
  showTodoNote = false,
  className = '',
}: BrandMarkProps) {
  const isDark = tone === 'dark';
  const isFull = variant === 'full';

  const frameSize = isFull
    ? 'w-[196px] sm:w-[228px] aspect-[3.65/1]'
    : 'w-[126px] sm:w-[152px] aspect-[5.15/1]';

  const imageTransform = isFull
    ? 'translate(-50%, -51%)'
    : 'translate(-50%, -48.3%)';

  const logoElement = (
    <span className={`relative block overflow-hidden shrink-0 ${frameSize}`}>
      <img
        src={LOGO_SRC}
        alt="CORE-D — Digital Infrastructure Execution Partner"
        decoding="async"
        fetchPriority="high"
        className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[147.06%] max-w-none select-none mix-blend-lighten"
        style={{ transform: imageTransform }}
        draggable={false}
      />
    </span>
  );

  if (!isDark) {
    return (
      <span className={`inline-flex flex-col items-start shrink-0 ${className}`}>
        <span className="inline-flex items-center bg-void px-3 py-2">{logoElement}</span>
        {showTodoNote ? (
          <span className="mt-1.5 font-mono text-[12px] leading-snug tracking-[0.02em] text-slate-dark">
            TODO: official black-wordmark SVG for light surfaces
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col items-start shrink-0 ${className}`}>
      {logoElement}
      {showTodoNote ? (
        <span className="mt-2 font-mono text-[12px] leading-snug tracking-[0.02em] text-slate-light">
          TODO: vector SVG export (dark & light)
        </span>
      ) : null}
    </span>
  );
}

interface ThreeSquaresProps extends HTMLAttributes<HTMLSpanElement> {
  animated?: boolean;
  compact?: boolean;
  color?: 'gradient' | 'sky' | 'indigo' | 'violet' | 'current';
}

/**
 * Echoes the three stepped pixel squares above the O in the CORE-D logo.
 * Used exclusively as loading mark and list bullets.
 */
export function ThreeSquares({
  animated = false,
  compact = false,
  color = 'gradient',
  className = '',
  ...rest
}: ThreeSquaresProps) {
  const size = compact ? 'h-[5px] w-[5px]' : 'h-[7px] w-[7px]';
  const gap = compact ? 'gap-[2px]' : 'gap-[3px]';

  const fills =
    color === 'gradient'
      ? ['bg-sky', 'bg-indigo', 'bg-violet']
      : color === 'sky'
        ? ['bg-sky', 'bg-sky/75', 'bg-ice']
        : color === 'indigo'
          ? ['bg-indigo', 'bg-indigo/75', 'bg-sky']
          : color === 'violet'
            ? ['bg-violet', 'bg-violet/75', 'bg-orchid']
            : ['bg-current', 'bg-current opacity-70', 'bg-current opacity-45'];

  return (
    <span
      className={`inline-flex items-end ${gap} shrink-0 ${className}`}
      aria-hidden="true"
      {...rest}
    >
      <span className={`${size} ${fills[0]} ${animated ? 'animate-square-1' : ''}`} />
      <span
        className={`${size} ${fills[1]} -translate-y-[2px] ${animated ? 'animate-square-2' : ''}`}
      />
      <span
        className={`${size} ${fills[2]} -translate-y-[4px] ${animated ? 'animate-square-3' : ''}`}
      />
    </span>
  );
}

export function RouteLoader() {
  return (
    <div
      className="flex min-h-[40svh] items-center justify-center bg-void text-chalk"
      role="status"
      aria-live="polite"
    >
      <ThreeSquares animated />
      <span className="sr-only">Loading view</span>
    </div>
  );
}
