import { useEffect, useRef } from 'react';

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  size: number;
  hue: 'blue' | 'sky' | 'violet' | 'white';
}

interface ArcLink {
  a: number;
  b: number;
  phase: number;
  speed: number;
  color: string;
}

const ALPHA_LEVELS = 8;
const SKY_COLORS = Array.from({ length: ALPHA_LEVELS }, (_, i) => {
  const a = (0.12 + (i / (ALPHA_LEVELS - 1)) * 0.72).toFixed(2);
  return `rgba(88, 150, 243, ${a})`;
});
const BLUE_COLORS = Array.from({ length: ALPHA_LEVELS }, (_, i) => {
  const a = (0.12 + (i / (ALPHA_LEVELS - 1)) * 0.72).toFixed(2);
  return `rgba(55, 95, 224, ${a})`;
});
const VIOLET_COLORS = Array.from({ length: ALPHA_LEVELS }, (_, i) => {
  const a = (0.12 + (i / (ALPHA_LEVELS - 1)) * 0.72).toFixed(2);
  return `rgba(139, 81, 252, ${a})`;
});
const LIGHT_COLORS = Array.from({ length: ALPHA_LEVELS }, (_, i) => {
  const a = ((0.12 + (i / (ALPHA_LEVELS - 1)) * 0.72) * 0.75).toFixed(2);
  return `rgba(225, 234, 250, ${a})`;
});

/**
 * Lightweight pure Canvas 2D rotating 3D dot globe with pulsing logo-spectrum arcs.
 * Adaptive particle count, precomputed color buckets, capped DPR, and pauses offscreen/hidden.
 */
export function HeroGlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const host = canvas.parentElement;
    if (!host) return;

    const isMobile = window.innerWidth < 768;
    const POINT_COUNT = isMobile ? 380 : 620;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const points: SpherePoint[] = [];

    for (let i = 0; i < POINT_COUNT; i++) {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const band =
        Math.sin(x * 4.2 + z * 2.1) * Math.cos(y * 3.4 - x * 1.5) +
        Math.sin(z * 5.1 - y * 2.2) * 0.45;
      if (band < -0.58 && i % 2 === 0) continue;

      const pick = Math.abs(Math.sin(i * 12.9898));
      const hue: SpherePoint['hue'] =
        pick > 0.84 ? 'violet' : pick > 0.56 ? 'sky' : pick > 0.25 ? 'blue' : 'white';

      points.push({
        x,
        y,
        z,
        size: pick > 0.86 ? 2.2 : pick > 0.45 ? 1.55 : 1.1,
        hue,
      });
    }

    const arcs: ArcLink[] = [];
    const step = Math.max(10, Math.floor(points.length / 14));
    const arcColors = ['#5896F3', '#375FE0', '#8B51FC'];
    for (let i = 0; i < points.length - step * 3 && arcs.length < 8; i += step * 2) {
      arcs.push({
        a: i,
        b: (i + step * 3) % points.length,
        phase: (arcs.length * 0.37) % 1,
        speed: 0.22 + (arcs.length % 3) * 0.06,
        color: arcColors[arcs.length % arcColors.length],
      });
    }

    let width = 0;
    let height = 0;
    let cachedGlow: CanvasGradient | null = null;

    const draw = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.43;

      if (cachedGlow) {
        ctx.fillStyle = cachedGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = 'rgba(139, 81, 252, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      const rotY = timeSec * 0.14;
      const rotX = 0.28 + Math.sin(timeSec * 0.18) * 0.06;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const depth = 2.6;

      const project = (px: number, py: number, pz: number) => {
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;
        const scale = depth / (depth - z2 * 0.75);
        return { sx: cx + x1 * radius * scale, sy: cy + y2 * radius * scale, z: z2, scale };
      };

      for (const arc of arcs) {
        const pA = points[arc.a];
        const pB = points[arc.b];
        if (!pA || !pB) continue;

        const aProj = project(pA.x, pA.y, pA.z);
        const bProj = project(pB.x, pB.y, pB.z);
        const mx = (pA.x + pB.x) * 0.5;
        const my = (pA.y + pB.y) * 0.5;
        const mz = (pA.z + pB.z) * 0.5;
        const mLen = Math.hypot(mx, my, mz) || 1;
        const mProj = project((mx / mLen) * 1.28, (my / mLen) * 1.28, (mz / mLen) * 1.28);

        const visibility = Math.max(0, Math.min(1, (aProj.z + bProj.z) * 0.45 + 0.55));
        if (visibility < 0.08) continue;

        ctx.strokeStyle =
          arc.color === '#8B51FC'
            ? `rgba(139, 81, 252, ${(0.22 * visibility).toFixed(2)})`
            : `rgba(88, 150, 243, ${(0.22 * visibility).toFixed(2)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(aProj.sx, aProj.sy);
        ctx.quadraticCurveTo(mProj.sx, mProj.sy, bProj.sx, bProj.sy);
        ctx.stroke();

        const u = (timeSec * arc.speed + arc.phase) % 1;
        const inv = 1 - u;
        const bx = inv * inv * aProj.sx + 2 * inv * u * mProj.sx + u * u * bProj.sx;
        const by = inv * inv * aProj.sy + 2 * inv * u * mProj.sy + u * u * bProj.sy;

        ctx.fillStyle = arc.color;
        ctx.globalAlpha = visibility * 0.9;
        ctx.beginPath();
        ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const { sx, sy, z, scale } = project(p.x, p.y, p.z);
        const depthNorm = (z + 1) * 0.5;
        const bucket = Math.min(ALPHA_LEVELS - 1, Math.max(0, Math.floor(depthNorm * ALPHA_LEVELS)));
        const r = p.size * (0.65 + scale * 0.35);

        if (p.hue === 'sky') {
          ctx.fillStyle = SKY_COLORS[bucket];
        } else if (p.hue === 'blue') {
          ctx.fillStyle = BLUE_COLORS[bucket];
        } else if (p.hue === 'violet') {
          ctx.fillStyle = VIOLET_COLORS[bucket];
        } else {
          ctx.fillStyle = LIGHT_COLORS[bucket];
        }

        ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.43;
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.18);
      glow.addColorStop(0, 'rgba(55, 95, 224, 0.22)');
      glow.addColorStop(0.45, 'rgba(139, 81, 252, 0.11)');
      glow.addColorStop(0.8, 'rgba(88, 150, 243, 0.04)');
      glow.addColorStop(1, 'rgba(15, 17, 20, 0)');
      cachedGlow = glow;

      draw(2.4);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frameInterval = isMobile ? 1000 / 24 : 1000 / 40;
    let rafId = 0;
    let lastTime = 0;
    let visible = false;
    const startTime = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (now - lastTime < frameInterval) return;
      lastTime = now;
      draw(2.4 + (now - startTime) / 1000);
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

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}
