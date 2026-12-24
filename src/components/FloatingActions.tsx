import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from '../lib/router';

const EASE_LUX = [0.22, 1, 0.36, 1] as const;

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.55 2 2.09 6.46 2.09 11.95c0 1.75.46 3.47 1.33 4.98L2 22l5.21-1.36a9.9 9.9 0 0 0 4.83 1.24h.01c5.49 0 9.95-4.46 9.95-9.95C22 6.46 17.53 2 12.04 2Zm0 18.2h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.09.81.83-3.01-.2-.31a8.22 8.22 0 0 1-1.26-4.41c0-4.55 3.7-8.25 8.24-8.25 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.84c0 4.55-3.7 8.24-8.26 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.76-1.85-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

/**
 * Scroll-progress ring + scroll-to-top button + WhatsApp quick action.
 * - Desktop (lg+): Clean vertical bottom-end dock with expanding hover labels.
 * - Mobile (<lg): Compact single-row floating dock (44px high) with Call,
 *   WhatsApp, and Scroll-to-Top to stay well within the 15% mobile sticky cap.
 * Automatically mirrors side in Arabic RTL via logical `end-*` utilities.
 */
export function FloatingActions() {
  const { content, locale } = useRouter();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 240;
      setShowScrollTop((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  // Strip non-digits from the official PDF phone number for wa.me
  const waDigits = content.meta.phoneHref.replace(/\D/g, '');
  const waText =
    locale === 'ar'
      ? 'مرحباً فريق CORE-D، أود مناقشة مشروع بنية تحتية رقمية.'
      : 'Hello CORE-D team, I would like to discuss a digital infrastructure project.';
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`;

  const scrollTopLabel = locale === 'ar' ? 'العودة للأعلى' : 'Back to top';
  const whatsappLabel = locale === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp';
  const callLabel =
    locale === 'ar'
      ? `اتصل بـ CORE-D على ${content.meta.phoneDisplay}`
      : `Call CORE-D at ${content.meta.phoneDisplay}`;

  return (
    <>
      {/* ── Desktop (lg+): Bottom-end vertical floating dock ── */}
      <div className="pointer-events-none fixed bottom-6 end-6 z-40 hidden flex-col items-end gap-3 lg:flex">
        {/* Scroll to Top with animated CORE-D logo-gradient progress ring */}
        <AnimatePresence>
          {showScrollTop ? (
            <motion.div
              key="desktop-scroll-top"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              transition={{ duration: 0.24, ease: EASE_LUX }}
              className="pointer-events-auto group relative flex items-center"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute end-full me-3 whitespace-nowrap rounded-[10px] border border-white/15 bg-[#0F1114]/95 px-3 py-1.5 text-[12px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 rtl:-translate-x-1 rtl:group-hover:translate-x-0"
              >
                {scrollTopLabel}
              </span>

              <motion.button
                type="button"
                onClick={handleScrollTop}
                aria-label={scrollTopLabel}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#0F1114]/95 text-white shadow-[0_14px_30px_-10px_rgba(15,17,20,0.55)] backdrop-blur-md transition-colors hover:bg-[#17191D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5896F3] focus-visible:ring-offset-2"
              >
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 50 50"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cored-scroll-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6DAFF1" />
                      <stop offset="48%" stopColor="#375FE0" />
                      <stop offset="100%" stopColor="#8B51FC" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="25"
                    cy="25"
                    r="22.5"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="2.5"
                  />
                  <motion.circle
                    cx="25"
                    cy="25"
                    r="22.5"
                    fill="none"
                    stroke="url(#cored-scroll-ring)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                  />
                </svg>
                <ArrowUp
                  className="relative z-10 h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </motion.button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* WhatsApp Action Button */}
        <div className="pointer-events-auto group relative flex items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute end-full me-3 whitespace-nowrap rounded-[10px] border border-white/15 bg-[#0F1114]/95 px-3 py-1.5 text-[12px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 rtl:-translate-x-1 rtl:group-hover:translate-x-0"
          >
            {whatsappLabel}
          </span>

          <motion.a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={whatsappLabel}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            className="relative flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#19A851_0%,#128C43_100%)] text-white shadow-[0_14px_30px_-10px_rgba(18,140,67,0.65)] ring-2 ring-white/90 transition-shadow duration-200 hover:shadow-[0_18px_36px_-10px_rgba(18,140,67,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#375FE0] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-[26px] w-[26px]" />
          </motion.a>
        </div>
      </div>

      {/* ── Mobile & Tablet (<lg): Compact single-row floating dock (44px high) ── */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 lg:hidden"
        role="region"
        aria-label={locale === 'ar' ? 'إجراءات سريعة' : 'Quick contact actions'}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.15, ease: EASE_LUX }}
          className="pointer-events-auto inline-flex h-[48px] max-w-full items-center gap-1 rounded-full border border-white/15 bg-[#0F1114]/95 p-1 shadow-[0_16px_36px_-14px_rgba(15,17,20,0.65)] backdrop-blur-md"
        >
          {/* WhatsApp primary pill */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={whatsappLabel}
            className="inline-flex h-[40px] items-center gap-2 rounded-full bg-[linear-gradient(135deg,#19A851_0%,#128C43_100%)] px-4 text-[13px] font-bold text-white transition-transform active:scale-95 whitespace-nowrap"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            <span>{locale === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
          </a>

          {/* Tap-to-call button */}
          <a
            href={content.meta.phoneHref}
            aria-label={callLabel}
            className="inline-flex h-[40px] items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold text-white/95 transition-colors hover:bg-white/10 active:scale-95 whitespace-nowrap"
          >
            <Phone className="h-[15px] w-[15px] shrink-0 text-[#6DAFF1]" aria-hidden="true" />
            <span className="hidden sm:inline font-mono text-[12.5px] tabular-nums">
              {content.meta.phoneDisplay}
            </span>
            <span className="sm:hidden">{locale === 'ar' ? 'اتصال' : 'Call'}</span>
          </a>

          {/* Scroll-to-Top appears inside the dock smoothly when scrolled */}
          <AnimatePresence initial={false}>
            {showScrollTop ? (
              <motion.button
                key="mobile-scroll-top"
                type="button"
                onClick={handleScrollTop}
                aria-label={scrollTopLabel}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2, ease: EASE_LUX }}
                whileTap={{ scale: 0.9 }}
                className="relative flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-signal-gradient text-white shadow-[0_6px_16px_-6px_rgba(139,81,252,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6DAFF1]"
              >
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                >
                  <circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                  />
                </svg>
                <ArrowUp className="relative z-10 h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
              </motion.button>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}
