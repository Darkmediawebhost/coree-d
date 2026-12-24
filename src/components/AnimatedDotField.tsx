import { useEffect, useRef } from 'react';

const GRID_STEP = 18;
const DOT_BASE = 0.65;
const DOT_SCALE = 0.55;
const BUCKETS = 4;
const BUCKET_COLORS = [
  'rgba(208, 212, 218, 0.22)',
  'rgba(190, 195, 203, 0.34)',
  'rgba(170, 176, 186, 0.46)',
  'rgba(150, 158, 170, 0.56)',
];

interface AnimatedDotFieldProps {
  className?: string;
}

/**
 * Ambient undulating dot-matrix wave background optimized for low CPU/GPU overhead.
 * Uses fast batched rects, coarser grid spacing, capped DPR, and pauses offscreen/hidden tabs.
 */
export function AnimatedDotField({ className = '' }: AnimatedDotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const host = canvas.parentElement;
    if (!host) return;

    let width = 0;
    let height = 0;

    const wave = (x: number, y: number, t: number) => {
      const a = Math.sin(x * 0.011 + t * 0.55 + Math.cos(y * 0.02 + t * 0.3) * 0.8);
      const b = Math.sin(y * 0.016 - t * 0.4 + Math.cos(x * 0.008 - t * 0.22) * 0.7);
      return a * 0.55 + b * 0.45;
    };

    const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const rx = width * 0.58;
      const ry = height * 0.62;

      for (let i = 0; i < BUCKETS; i++) buckets[i].length = 0;

      for (let y = GRID_STEP / 2; y < height; y += GRID_STEP) {
        const ny = (y - cy) / ry;
        const ny2 = ny * ny;
        for (let x = GRID_STEP / 2; x < width; x += GRID_STEP) {
          const nx = (x - cx) / rx;
          const dist2 = nx * nx + ny2;
          if (dist2 > 1) continue;

          const norm = (wave(x, y, t) + 1) * 0.5;
          const falloff = 1 - Math.max(0, (dist2 - 0.55) / 0.45);
          if (norm * falloff < 0.08) continue;

          const b = Math.min(BUCKETS - 1, Math.floor(norm * falloff * BUCKETS));
          buckets[b].push(x, y, DOT_BASE + norm * DOT_SCALE);
        }
      }

      for (let i = 0; i < BUCKETS; i++) {
        const list = buckets[i];
        if (!list.length) continue;
        ctx.fillStyle = BUCKET_COLORS[i];
        ctx.beginPath();
        for (let j = 0; j < list.length; j += 3) {
          const x = list[j];
          const y = list[j + 1];
          const s = list[j + 2] * 2;
          ctx.rect(x - list[j + 2], y - list[j + 2], s, s);
        }
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(4000);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frameInterval = window.innerWidth < 768 ? 1000 / 15 : 1000 / 24;
    let rafId = 0;
    let lastTime = 0;
    let visible = false;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (now - lastTime < frameInterval) return;
      lastTime = now;
      draw(4000 + now);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (!prefersReduced) {
          if (visible && !rafId && !document.hidden) {
            rafId = window.requestAnimationFrame(tick);
          } else if (!visible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0 },
    );
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && visible && !rafId && !prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
