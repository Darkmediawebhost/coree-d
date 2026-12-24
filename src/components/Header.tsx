import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Network,
  Server,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ServiceId } from '../content';
import { buildHref, useRouter } from '../lib/router';
import { BrandMark } from './BrandMark';

const SERVICE_ICONS: Record<ServiceId, typeof Network> = {
  connect: Network,
  compute: Server,
  secure: ShieldCheck,
};

function CtaArrow() {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 18 10"
      fill="none"
      aria-hidden="true"
      className="relative z-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1 rtl:-scale-x-100 rtl:group-hover/cta:-translate-x-1"
    >
      <path
        d="M1 5h15M12 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Exact architectural clone of mtxfinance.com's navbar:
 * - Fixed top bar that morphs from a spacious 82px (max-w-1440) header into a
 *   floating 52px (max-w-1180) frosted rounded-[16px] bar on scroll.
 * - 3-column rounded-[24px] Services mega-menu with mist intro column,
 *   interactive capability list, and dark orbital-ring preview panel.
 * - Signature rounded-[14px] CTA button with animated arrow stroke.
 * - Smooth height-animated mobile dropdown drawer.
 */
export function Header() {
  const { locale, routeId, content, navigate, toggleLocale } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<ServiceId>('connect');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isServiceRoute = routeId === 'connect' || routeId === 'compute' || routeId === 'secure';

  const openMegaMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMenuOpen(false), 140);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
    if (isServiceRoute) setActiveService(routeId);
  }, [routeId, locale, isServiceRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [menuOpen, mobileOpen]);

  const isOverDarkHero =
    (routeId === 'home' || routeId === 'about' || isServiceRoute) && !scrolled;

  const previewItem =
    content.servicesMenu.find((s) => s.id === activeService) ?? content.servicesMenu[0];
  const PreviewIcon = SERVICE_ICONS[previewItem.id];

  const linkClass = (active: boolean) =>
    `inline-flex items-center whitespace-nowrap shrink-0 font-bold tracking-tight transition-colors duration-200 ${
      scrolled ? 'text-[12px] min-h-[44px]' : 'text-[13px] min-h-[44px]'
    } ${
      isOverDarkHero
        ? active
          ? 'text-white'
          : 'text-white/75 hover:text-white'
        : active
          ? 'text-ink'
          : 'text-[#454A52] hover:text-ink'
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-[8px] focus:bg-[#0F1114] focus:px-4 focus:py-2 focus:text-white"
      >
        {content.nav.skipToContent}
      </a>

      <motion.header
        ref={navRef}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? 'px-3 pt-2.5 md:px-5' : isOverDarkHero ? 'px-3 pt-4 md:px-5 md:pt-6' : 'px-0 pt-0'
          }`}
        >
          <div
            className={`relative mx-auto flex w-full items-center transition-[background-color,border-color,border-radius,height,max-width,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? 'h-[52px] max-w-[1180px] gap-8 rounded-[16px] border border-[#E3E7ED]/90 bg-white/95 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_18px_48px_-30px_rgba(23,25,29,0.42)] backdrop-blur-xl md:px-6'
                : isOverDarkHero
                  ? 'h-[82px] max-w-[1440px] gap-10 border border-transparent px-6 md:px-14'
                  : 'h-[82px] max-w-[1440px] gap-10 border border-transparent bg-white/95 px-5 backdrop-blur-md md:px-14'
            }`}
          >
            {/* Brand Logo */}
            <a
              href={buildHref('/', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              aria-label="CORE-D — home"
              aria-current={routeId === 'home' ? 'page' : undefined}
              className="inline-flex min-h-[44px] items-center shrink-0"
            >
              <span
                className={`inline-flex items-center rounded-[7px] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOverDarkHero
                    ? 'bg-transparent px-0 py-1 scale-100 origin-start'
                    : scrolled
                      ? 'bg-[#010109] px-2 py-1 scale-[0.86] origin-start'
                      : 'bg-[#010109] px-2.5 py-1.5 scale-100 origin-start'
                }`}
              >
                <BrandMark tone="dark" />
              </span>
            </a>

            {/* Primary Navigation */}
            <nav
              aria-label="Primary navigation"
              className={`ms-auto hidden items-center lg:flex ${
                scrolled ? 'gap-6' : 'gap-8'
              }`}
            >
              <div
                className="relative"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-haspopup="true"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  onFocus={openMegaMenu}
                  className={`${linkClass(isServiceRoute || menuOpen)} gap-1.5`}
                >
                  <span>{content.nav.services}</span>
                  <ChevronDown
                    size={13}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              <a
                href={buildHref('/about', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
                aria-current={routeId === 'about' ? 'page' : undefined}
                className={linkClass(routeId === 'about')}
              >
                {content.nav.about}
              </a>

              <a
                href={buildHref('/industries', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/industries');
                }}
                aria-current={routeId === 'industries' ? 'page' : undefined}
                className={linkClass(routeId === 'industries')}
              >
                {content.nav.industries}
              </a>

              <a
                href={buildHref('/quality-safety', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/quality-safety');
                }}
                aria-current={routeId === 'quality-safety' ? 'page' : undefined}
                className={linkClass(routeId === 'quality-safety')}
              >
                {content.nav.qualitySafety}
              </a>

              <a
                href={buildHref('/contact', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                aria-current={routeId === 'contact' ? 'page' : undefined}
                className={linkClass(routeId === 'contact')}
              >
                {content.nav.contact}
              </a>
            </nav>

            {/* Primary CTA — MTX rounded-[14px] arrow button */}
            <a
              href={buildHref('/contact', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="hidden shrink-0 lg:block"
            >
              <span
                className={`group/cta relative inline-flex items-center gap-2.5 overflow-hidden rounded-[14px] font-bold bg-signal-gradient bg-signal-gradient-hover text-white shadow-[0_10px_24px_-12px_rgba(139,81,252,0.65)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_14px_28px_-12px_rgba(139,81,252,0.8)] ${
                  scrolled ? 'px-4 py-2 text-[12px]' : 'px-5 py-2.5 text-[13px]'
                }`}
              >
                <span className="relative z-10 whitespace-nowrap">{content.nav.discussProject}</span>
                <CtaArrow />
              </span>
            </a>

            {/* Mobile Menu Toggle with smooth icon morph */}
            <motion.button
              ref={menuButtonRef}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? content.nav.closeMenu : content.nav.openMenu}
              aria-expanded={mobileOpen}
              className={`ms-auto inline-flex h-[44px] w-[44px] items-center justify-center rounded-[12px] transition-colors lg:hidden ${
                isOverDarkHero && !mobileOpen
                  ? 'text-white hover:bg-white/10'
                  : 'text-ink hover:bg-paper'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="icon-close"
                    initial={{ opacity: 0, rotate: -65, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 65, scale: 0.75 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    <X size={22} strokeWidth={2.2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="icon-menu"
                    initial={{ opacity: 0, rotate: 65, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -65, scale: 0.75 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    <Menu size={22} strokeWidth={2.2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* MTX-exact 3-Column Services Mega Menu */}
            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 7, scale: 0.99 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={openMegaMenu}
                  onMouseLeave={scheduleCloseMegaMenu}
                  className="absolute start-14 end-14 top-full hidden pt-3 lg:block"
                >
                  <div className="mx-auto grid w-fit min-h-[360px] grid-cols-[220px_310px_320px] overflow-hidden rounded-[24px] border border-cloud bg-white p-2.5 shadow-[0_34px_90px_-42px_rgba(0,0,0,0.45)]">
                    {/* Left Mist Intro Column */}
                    <div className="flex flex-col rounded-[18px] bg-paper p-6">
                      <span className="text-[12px] font-bold text-slate-subtle">
                        {content.nav.services}
                      </span>
                      <p className="mt-4 font-display text-[22px] font-bold leading-[1.18] text-ink">
                        Explore CORE-D services.
                      </p>
                      <p className="mt-3 text-[13px] leading-relaxed text-slate-dark">
                        Physical infrastructure execution across connectivity, data centers, and
                        security.
                      </p>
                      <a
                        href={buildHref('/industries', locale)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/industries');
                          setMenuOpen(false);
                        }}
                        className="group/overview mt-auto flex items-center justify-between border-t border-cloud pt-5 text-[13px] font-bold text-blue-aa"
                      >
                        <span>{content.nav.industries}</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={2}
                          className="transition-transform duration-300 group-hover/overview:translate-x-0.5 group-hover/overview:-translate-y-0.5 rtl:-scale-x-100"
                        />
                      </a>
                    </div>

                    {/* Middle Interactive Capabilities List */}
                    <div className="flex flex-col justify-center px-3 py-4">
                      {content.servicesMenu.map((item) => {
                        const isHovered = item.id === previewItem.id;
                        const Icon = SERVICE_ICONS[item.id];
                        return (
                          <a
                            key={item.id}
                            href={buildHref(item.path, locale)}
                            onMouseEnter={() => setActiveService(item.id)}
                            onFocus={() => setActiveService(item.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(item.path);
                              setMenuOpen(false);
                            }}
                            aria-current={routeId === item.id ? 'page' : undefined}
                            className={`group/item flex items-start gap-3 rounded-[16px] p-4 transition-colors duration-300 ${
                              isHovered ? 'bg-paper' : 'hover:bg-paper/60'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300 ${
                                isHovered ? 'bg-blue-aa text-white' : 'bg-paper text-blue-aa'
                              }`}
                            >
                              <Icon size={18} strokeWidth={1.8} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center justify-between gap-3 text-[14px] font-bold text-ink">
                                <span>{item.label}</span>
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={2}
                                  className={`transition-[transform,opacity,color] duration-200 rtl:-scale-x-100 ${
                                    isHovered
                                      ? 'translate-x-0 translate-y-0 opacity-100 text-blue-aa'
                                      : '-translate-x-1 translate-y-1 opacity-0 group-hover/item:translate-x-0 group-hover/item:translate-y-0 group-hover/item:opacity-100'
                                  }`}
                                />
                              </span>
                              <span className="mt-1.5 block text-[12px] leading-[1.45] text-slate-dark">
                                {item.shortTitle}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>

                    {/* Right Dark Graphite Preview Panel with Dot Grid & Orbital Rings */}
                    <div className="relative m-0.5 overflow-hidden rounded-[18px] bg-[#0F1114]">
                      <div
                        className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_center,#5896F3_1px,transparent_1px)] [background-size:17px_17px]"
                        style={{
                          maskImage: 'radial-gradient(ellipse at center, black, transparent 72%)',
                          WebkitMaskImage:
                            'radial-gradient(ellipse at center, black, transparent 72%)',
                        }}
                      />
                      <motion.div
                        className="pointer-events-none absolute -end-16 -top-20 h-72 w-72 rounded-full border border-sky/30"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                      />
                      <motion.div
                        className="pointer-events-none absolute -end-2 top-5 h-48 w-48 rounded-full border border-white/10"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                      >
                        <span className="absolute start-5 top-4 h-2.5 w-2.5 rounded-full bg-sky" />
                      </motion.div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={previewItem.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="relative z-10 flex h-full flex-col justify-end p-7"
                        >
                          <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white text-blue-aa">
                            <PreviewIcon size={22} strokeWidth={1.8} />
                          </span>
                          <p className="mt-5 font-display text-[24px] font-bold leading-tight text-white">
                            {previewItem.label}
                          </p>
                          <p className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-white/70">
                            {previewItem.shortTitle}
                          </p>
                          <p className="mt-4 font-mono text-[12px] text-sky">
                            {previewItem.siteTags.split(' · ').slice(0, 3).join(' · ')}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer with Backdrop Scrim & Staggered Link Entrance */}
        <AnimatePresence>
          {mobileOpen ? (
            <>
              <motion.button
                key="mobile-backdrop"
                type="button"
                aria-label={content.nav.closeMenu}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 top-[56px] z-30 bg-black/45 backdrop-blur-xs lg:hidden"
              />
              <motion.div
                key="mobile-drawer"
                initial={{ opacity: 0, y: -16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-40 mx-2 mt-1 origin-top overflow-hidden rounded-[22px] border border-cloud bg-white shadow-[0_28px_64px_-24px_rgba(15,17,20,0.4)] lg:hidden"
              >
                <div className="flex max-h-[calc(100svh-88px)] flex-col gap-1 overflow-y-auto px-5 py-5">
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-slate-subtle"
                  >
                    {content.nav.services}
                  </motion.span>
                  {content.servicesMenu.map((item, idx) => (
                    <motion.a
                      key={item.id}
                      href={buildHref(item.path, locale)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.05 + idx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.path);
                      }}
                      className={`flex min-h-[48px] items-center justify-between rounded-[12px] px-3 py-2.5 text-[16px] font-bold transition-colors active:scale-[0.99] ${
                        routeId === item.id
                          ? 'bg-[#F2F0FF] text-blue-aa'
                          : 'text-ink hover:bg-paper'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[12px] font-normal text-slate-subtle">
                        {item.siteTags.split(' · ')[0]}
                      </span>
                    </motion.a>
                  ))}

                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-1.5 mt-4 font-mono text-[12px] uppercase tracking-[0.06em] text-slate-subtle"
                  >
                    Company
                  </motion.span>
                  {[
                    { id: 'about', href: '/about', label: content.nav.about },
                    { id: 'industries', href: '/industries', label: content.nav.industries },
                    { id: 'quality-safety', href: '/quality-safety', label: content.nav.qualitySafety },
                    { id: 'contact', href: '/contact', label: content.nav.contact },
                  ].map((link, idx) => (
                    <motion.a
                      key={link.id}
                      href={buildHref(link.href, locale)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.18 + idx * 0.03,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.href);
                      }}
                      className={`flex min-h-[46px] items-center rounded-[12px] px-3 py-2 text-[16px] font-bold transition-colors active:scale-[0.99] ${
                        routeId === link.id
                          ? 'bg-[#F2F0FF] text-blue-aa'
                          : 'text-ink hover:bg-paper'
                      }`}
                    >
                      {link.label}
                    </motion.a>
                  ))}

                  <motion.a
                    href={buildHref('/contact', locale)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.26, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact');
                    }}
                    className="mt-5"
                  >
                    <span className="group/cta relative inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-[14px] bg-signal-gradient bg-signal-gradient-hover px-7 py-3.5 text-[14px] font-bold text-white shadow-[0_12px_26px_-12px_rgba(139,81,252,0.7)] transition-transform duration-150 active:scale-[0.98]">
                      <span className="relative z-10">{content.nav.discussProject}</span>
                      <CtaArrow />
                    </span>
                  </motion.a>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.24, delay: 0.32 }}
                    className="mt-4 flex items-center justify-between border-t border-cloud pt-4 text-[0.875rem] text-slate-dark"
                  >
                    <a
                      href={content.meta.profilePdfUrl}
                      download
                      className="inline-flex min-h-[44px] items-center font-medium text-ink underline underline-offset-4"
                    >
                      {content.nav.downloadProfile}
                    </a>
                    <button
                      type="button"
                      onClick={toggleLocale}
                      className="inline-flex min-h-[44px] items-center font-bold text-blue-aa"
                    >
                      {content.nav.languageToggleLabel}
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
