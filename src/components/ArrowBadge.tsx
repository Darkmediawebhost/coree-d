import { ArrowUpRight } from 'lucide-react';

interface ArrowBadgeProps {
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Signature square rounded arrow badge cloned from mtxfinance.com.
 */
export function ArrowBadge({ size = 'md', className = '' }: ArrowBadgeProps) {
  const box = size === 'sm' ? 'h-8 w-8 rounded-[10px]' : 'h-10 w-10 rounded-[12px]';
  const icon = size === 'sm' ? 'h-[15px] w-[15px]' : 'h-[17px] w-[17px]';

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center border border-black/10 bg-white text-black shadow-[0_2px_10px_rgba(23,25,29,0.08)] transition-[transform,border-color,background-color,color] duration-500 ${box} ${className}`}
    >
      <ArrowUpRight
        className={`${icon} transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100`}
        strokeWidth={2}
      />
    </span>
  );
}
