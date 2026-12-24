import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatedDotField } from '../components/AnimatedDotField';
import { ArrowBadge } from '../components/ArrowBadge';
import { BrandMark } from '../components/BrandMark';
import { HeroGlobeCanvas } from '../components/HeroGlobeCanvas';
import { buildHref, useRouter } from '../lib/router';
import { SECTOR_IMAGES, SERVICE_IMAGES as SHARED_SERVICE_IMAGES, SITE_IMAGES } from '../lib/siteImages';

const EASE_LUX = [0.22, 1, 0.36, 1] as const;
const CAROUSEL_GAP = 24;

type FlowTab = 'lifecycle' | 'telecom' | 'security';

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

const SERVICE_IMAGES: Record<'connect' | 'compute' | 'secure', { src: string; alt: string; glow: string }> = {
  connect: {
    ...SHARED_SERVICE_IMAGES.connect,
    glow: 'radial-gradient(circle at 70% 20%, rgba(0,153,255,0.16), transparent 55%)',
  },
  compute: {
    ...SHARED_SERVICE_IMAGES.compute,
    glow: 'radial-gradient(circle at 70% 20%, rgba(71,96,216,0.18), transparent 55%)',
  },
  secure: {
    ...SHARED_SERVICE_IMAGES.secure,
    glow: 'radial-gradient(circle at 70% 20%, rgba(140,81,254,0.16), transparent 55%)',
  },
};

function CapabilityVisualPlate({
  id,
  hovered,
}: {
  id: 'connect' | 'compute' | 'secure';
  hovered: boolean;
}) {
  const media = SERVICE_IMAGES[id];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0F1114]">
      <motion.img
        src={media.src}
        alt={media.alt}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ duration: 0.6, ease: EASE_LUX }}
      />
    </div>
  );
}

const EXECUTION_PILLARS = [
  {
    icon: Compass,
    label: 'Specialized Delivery',
    note: 'Multi-discipline, vendor-neutral field execution backed by certified scalable resources and equipment.',
    accent: 'text-sky',
    image: SITE_IMAGES.ospTrench,
    objectPos: 'object-center',
  },
  {
    icon: Wrench,
    label: 'Single Accountability',
    note: 'Fewer interfaces, better coordination, faster deployment, and greater accountability across the lifecycle.',
    accent: 'text-ice',
    image: SITE_IMAGES.aboutTeam,
    objectPos: 'object-top',
  },
  {
    icon: ShieldCheck,
    label: 'Quality & Safety',
    note: 'Mission-critical discipline with ITPs, risk assessments, certified testing, and complete final quality records.',
    accent: 'text-orchid',
    image: SITE_IMAGES.qualityInspection,
    objectPos: 'object-center',
  },
];

const FLOW_BACKDROPS = {
  lifecycle: [
    SITE_IMAGES.khobarHq,
    SITE_IMAGES.qualityInspection,
    SITE_IMAGES.aboutTeam,
    SITE_IMAGES.ospTrench,
    SITE_IMAGES.connect,
    SITE_IMAGES.qualityInspection,
    SITE_IMAGES.compute,
    SITE_IMAGES.socRoom,
  ],
  telecom: [
    SITE_IMAGES.ospTrench,
    SITE_IMAGES.connect,
    SITE_IMAGES.aboutTeam,
    SITE_IMAGES.compute,
  ],
  security: [
    SITE_IMAGES.secure,
    SITE_IMAGES.connect,
    SITE_IMAGES.oilGas,
    SITE_IMAGES.socRoom,
  ],
};

export function HomePage() {
  const { content, locale, navigate } = useRouter();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [flowTab, setFlowTab] = useState<FlowTab>('lifecycle');

  // Carousel state matching mtxfinance.com "From first payment to final settlement."
  const viewportRef = useRef<HTMLDivElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [stride, setStride] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);

  const flowCards =
    flowTab === 'lifecycle'
      ? content.home.lifecycleSteps.map((s, idx) => ({
          step: s.index,
          title: s.label,
          detail: s.summary,
          hue: '#5896F3',
          image: FLOW_BACKDROPS.lifecycle[idx % FLOW_BACKDROPS.lifecycle.length],
        }))
      : flowTab === 'telecom'
        ? content.connect.flowSteps.map((s, idx) => ({
            step: s.step,
            title: s.label,
            detail: s.detail,
            hue: '#375FE0',
            image: FLOW_BACKDROPS.telecom[idx % FLOW_BACKDROPS.telecom.length],
          }))
        : content.secure.layers.map((s, idx) => ({
            step: s.index,
            title: s.name.replace(' layer', ''),
            detail: s.items.join(' · '),
            hue: '#8B51FC',
            image: FLOW_BACKDROPS.security[idx % FLOW_BACKDROPS.security.length],
          }));

  const measureCarousel = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-flow-card]');
    if (card) setStride(card.offsetWidth + CAROUSEL_GAP);
    setViewportWidth(el.clientWidth);
  }, []);

  useEffect(() => {
    measureCarousel();
    window.addEventListener('resize', measureCarousel);
    return () => window.removeEventListener('resize', measureCarousel);
  }, [measureCarousel, flowTab]);

  useEffect(() => {
    setSlideIndex(0);
  }, [flowTab]);

  const maxOffset = Math.max(0, stride * flowCards.length - CAROUSEL_GAP - viewportWidth);
  const maxIndex =
    stride > 0 ? Math.max(0, Math.min(flowCards.length - 1, Math.ceil(maxOffset / stride))) : 0;

  const goToSlide = (next: number) => {
    setSlideIndex(Math.max(0, Math.min(maxIndex, next)));
  };

  const translateX = -Math.min(slideIndex * stride, maxOffset);

  const serviceCards: {
    id: 'connect' | 'compute' | 'secure';
    title: string;
    body: string;
    path: string;
  }[] = [
    {
      id: 'connect',
      title: 'Connect',
      body: 'Building the fiber, copper, and telecommunications infrastructure that connects facilities, networks, equipment, and users.',
      path: '/services/connect',
    },
    {
      id: 'compute',
      title: 'Compute',
      body: 'Building and deploying the physical white-space environment supporting enterprise, cloud, colocation, and AI computing infrastructure.',
      path: '/services/compute',
    },
    {
      id: 'secure',
      title: 'Secure',
      body: 'Deploying integrated physical security infrastructure protecting critical facilities, assets, people, and operations.',
      path: '/services/secure',
    },
  ];

  return (
    <div className="overflow-x-clip bg-white text-black">
      {/* ────────────────────────────────────────────────────────────────────
          1. DARK ROUNDED HERO PANEL — Exact MTX Finance centerpiece + 3D Globe
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative mx-3 mt-3 min-h-[700px] overflow-hidden rounded-[24px] bg-[#0F1114] px-5 pb-14 pt-28 md:mx-5 md:mt-5 md:min-h-[790px] md:rounded-[32px] md:px-10 md:pb-20 md:pt-36">
        {/* Rotating 3D Particle Globe with pulsing Blue/Violet arcs */}
        <div
          className="pointer-events-none absolute left-1/2 top-[112px] h-[min(610px,112vw)] w-[min(610px,112vw)] -translate-x-1/2 md:top-[-8px] md:h-[790px] md:w-[790px]"
          aria-hidden="true"
        >
          <HeroGlobeCanvas />
        </div>

        {/* Top & Bottom graphite vignette fades matching mtxfinance.com */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-36 bg-gradient-to-b from-[#0F1114] via-[#0F1114]/90 to-transparent md:h-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-52 bg-gradient-to-t from-[#0F1114] via-[#0F1114]/85 to-transparent"
        />

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto flex min-h-[540px] w-full max-w-[1100px] flex-col items-center justify-center text-center md:min-h-[610px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_LUX }}
            className="mb-6 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[#6DAFF1]"
          >
            {content.meta.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_LUX }}
            className="max-w-[940px] font-display text-[38px] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F7FA] sm:text-[54px] md:text-[72px]"
          >
            Building digital infrastructure for{' '}
            <span className="text-logo-gradient">critical operations.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE_LUX }}
            className="mx-auto mt-7 max-w-[680px] text-[16px] leading-7 text-white/70 md:text-[18px] md:leading-8"
          >
            {content.home.hero.subhead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: EASE_LUX }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={buildHref('/contact', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="group/cta relative inline-flex min-h-[48px] items-center gap-2.5 overflow-hidden rounded-[14px] bg-signal-gradient bg-signal-gradient-hover px-7 py-3 text-[14px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(139,81,252,0.7)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_18px_36px_-12px_rgba(139,81,252,0.85)] active:scale-[0.98]"
            >
              <span className="relative z-10">{content.home.hero.primaryCta}</span>
              <CtaArrow />
            </a>

            <a
              href={content.meta.profilePdfUrl}
              download
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[14px] border border-white/25 bg-white/[0.04] px-6 py-3 text-[14px] font-medium text-white backdrop-blur-xs transition-colors duration-300 hover:border-white/55 hover:bg-white/10"
            >
              <span>{content.home.hero.secondaryCta}</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          2. SERVICES 3-CARD SHOWCASE — White + Ambient Animated Dot Field
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative bg-white py-20 lg:py-24">
        <AnimatedDotField />
        <div className="editorial-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="mx-auto w-full text-center"
          >
            <h2 className="font-display text-[26px] font-bold leading-[1.12] tracking-[-0.03em] text-black sm:text-[34px] md:text-[48px]">
              Connect, Compute and Secure, handled through one partner.
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-3 md:gap-8">
            {serviceCards.map((card, i) => {
              const isHovered = hoveredCard === i;
              return (
                <motion.a
                  key={card.id}
                  href={buildHref(card.path, locale)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(card.path);
                  }}
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_LUX }}
                  whileHover={{ y: -6 }}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-[20px] bg-[#0F1114] transition-shadow duration-500 group-hover:shadow-[0_36px_80px_-44px_rgba(0,102,255,0.55)]">
                    <div className="relative h-[200px] w-full overflow-hidden sm:h-[220px] md:h-[260px]">
                      <CapabilityVisualPlate id={card.id} hovered={isHovered} />
                    </div>
                  </div>

                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-black md:text-[26px]">
                        {card.title}
                      </h3>
                      <p className="mt-3 max-w-[320px] text-[15px] leading-[24px] text-[#454A52]">
                        {card.body}
                      </p>
                    </div>
                    <ArrowBadge className="mt-1" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          3. WHO WE WORK WITH — Clean MTX Partner Strip (PDF p.5, zero fake logos)
      ──────────────────────────────────────────────────────────────────── */}
      <section aria-label="Who we work with" className="relative bg-white py-16 lg:py-20">
        <AnimatedDotField />
        <div className="editorial-container relative z-10">
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: EASE_LUX }}
              className="text-center"
            >
              <h2 className="font-display text-[26px] font-bold leading-[1.1] tracking-[-0.03em] text-black sm:text-[34px] md:text-[42px]">
                Who we work with
              </h2>
              <p className="mt-3 text-[15px] text-[#454A52] md:text-[16px]">
                Structured to support organizations across the digital infrastructure ecosystem.
              </p>
            </motion.div>

            <ul className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.home.audiences.map((aud, i) => (
                <motion.li
                  key={aud.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: i * 0.04, ease: EASE_LUX }}
                  className="flex min-h-[60px] items-center justify-center rounded-[14px] border border-[#E3E7ED] bg-white/95 px-5 py-3.5 text-center font-display text-[15px] font-semibold text-black transition-colors duration-200 hover:border-blue-aa/40"
                >
                  {aud.label}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          4. BUILT AROUND EXECUTION — 3 Tall Dark Gradient Cards (matches MTX)
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative bg-white py-20 lg:py-24">
        <AnimatedDotField />
        <div className="editorial-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="mx-auto max-w-[720px] text-center"
          >
            <h2 className="font-display text-[26px] font-bold leading-[1.1] tracking-[-0.03em] text-black sm:text-[34px] md:text-[44px]">
              Built around execution.
            </h2>
            <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-[24px] text-[#454A52] md:text-[17px] md:leading-[27px]">
              Every facility deploys under different site conditions. We bring telecom, data center,
              and physical security execution under one accountable partner.
            </p>
          </motion.div>

          <div className="mt-12 grid items-stretch gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
            {EXECUTION_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease: EASE_LUX }}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-[#0F1114] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 md:rounded-[28px]"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#181B20]">
                    <img
                      src={pillar.image.src}
                      alt={pillar.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${pillar.objectPos} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0F1114] to-transparent"
                    />
                    <div className="absolute start-5 top-5 flex h-10 w-10 items-center justify-center rounded-[12px] border border-white/20 bg-black/55 backdrop-blur-md">
                      <Icon className={`h-5 w-5 ${pillar.accent}`} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 pt-4 md:p-7 md:pt-4">
                    <h3 className="font-display text-[21px] font-bold leading-[1.2] tracking-[-0.02em] text-white md:text-[23px]">
                      {pillar.label}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[22px] text-[#B8BEC9] md:text-[15px]">
                      {pillar.note}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Clean PDF p.4 "Why CORE-D" 7 points + Outcome row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="mt-10 rounded-[20px] border border-[#E3E7ED] bg-white/95 p-6 backdrop-blur-xs sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="mb-4 font-display text-[15px] font-bold text-blue-aa">Why CORE-D</h3>
                <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  {content.home.whyPoints.map((pt, idx) => (
                    <motion.li
                      key={pt.index}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.32, delay: idx * 0.035, ease: EASE_LUX }}
                      className="flex items-start gap-2.5 border-b border-[#E3E7ED]/80 pb-2.5 text-[14px] font-medium text-black"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-aa"
                        aria-hidden="true"
                      />
                      <span>{pt.title}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center rounded-[14px] bg-[#F5F7FA] p-6 lg:col-span-5">
                <h3 className="mb-4 font-display text-[15px] font-bold text-[#454A52]">
                  The outcome
                </h3>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-[14px] font-semibold text-black">
                  {content.home.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-aa" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          5. DRAGGABLE FLOW CAROUSEL — Exact clone of MTX "From first payment..."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative bg-white py-20 lg:py-24">
        <AnimatedDotField />
        <div className="editorial-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: EASE_LUX }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="font-display text-[26px] font-bold leading-[1.12] tracking-[-0.03em] text-black sm:text-[34px] md:text-[44px]">
              From first plan to final handover.
            </h2>

            <div
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Execution workflows"
            >
              {(
                [
                  { id: 'lifecycle', label: 'Project lifecycle (8)' },
                  { id: 'telecom', label: 'Telecom route (4)' },
                  { id: 'security', label: 'Security layers (4)' },
                ] as { id: FlowTab; label: string }[]
              ).map((tab) => {
                const active = flowTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    role="tab"
                    whileTap={{ scale: 0.96 }}
                    aria-selected={active}
                    onClick={() => setFlowTab(tab.id)}
                    className={`min-h-[44px] rounded-[12px] border px-4 text-[13px] font-bold transition-colors ${
                      active
                        ? 'border-transparent bg-signal-gradient text-white shadow-[0_8px_20px_-10px_rgba(139,81,252,0.55)]'
                        : 'border-[#E3E7ED] bg-white text-[#454A52] hover:border-blue-aa hover:text-black'
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div ref={viewportRef} className="editorial-container relative z-10 mt-10 overflow-hidden md:mt-14">
          <motion.div
            className="flex gap-6 pb-2 will-change-transform"
            animate={{ x: translateX }}
            transition={{ duration: 0.7, ease: EASE_LUX }}
            drag="x"
            dragConstraints={{ left: -maxOffset, right: 0 }}
            dragElastic={0.08}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              const power = info.offset.x + info.velocity.x * 120;
              if (power < -stride * 0.22) goToSlide(slideIndex + 1);
              else if (power > stride * 0.22) goToSlide(slideIndex - 1);
            }}
          >
            {flowCards.map((card) => (
              <article
                key={`${flowTab}-${card.step}`}
                data-flow-card=""
                className="group relative w-[82%] flex-none overflow-hidden rounded-[24px] bg-[#0F1114] sm:w-[54%] lg:w-[calc((100%-48px)/3)]"
              >
                <div className="flex h-[400px] flex-col overflow-hidden md:h-[440px]">
                  <div className="relative h-[56%] w-full shrink-0 overflow-hidden bg-[#181B20]">
                    <img
                      src={card.image.src}
                      alt={card.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${
                        card.image === SITE_IMAGES.aboutTeam ? 'object-top' : 'object-center'
                      } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0F1114] to-transparent"
                    />
                    <div className="absolute start-5 top-5 flex items-center gap-2.5">
                      <span className="inline-flex h-9 items-center rounded-[10px] border border-white/20 bg-black/60 px-3 font-mono text-[13px] font-medium tabular-nums text-white backdrop-blur-md">
                        {card.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: card.hue }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-center p-6 pt-3 md:p-7 md:pt-3">
                    <h3 className="font-display text-[23px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[25px]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[22px] text-[#B8BEC9] md:text-[15px]">
                      {card.detail}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Circular Prev / Next arrows matching mtxfinance.com */}
        <div className="editorial-container relative z-10 mt-8 flex items-center justify-end gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            aria-label="Previous"
            onClick={() => goToSlide(slideIndex - 1)}
            disabled={slideIndex === 0}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3E7ED] bg-white text-black transition-colors hover:border-blue-aa hover:text-blue-aa disabled:opacity-35 disabled:hover:border-[#E3E7ED] disabled:hover:text-black"
          >
            <ArrowLeft className="h-[18px] w-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            aria-label="Next"
            onClick={() => goToSlide(slideIndex + 1)}
            disabled={slideIndex >= maxIndex}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3E7ED] bg-white text-black transition-colors hover:border-blue-aa hover:text-blue-aa disabled:opacity-35 disabled:hover:border-[#E3E7ED] disabled:hover:text-black"
          >
            <ArrowRight className="h-[18px] w-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </motion.button>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          6. CROSS-SECTOR CAPABILITIES — PDF p.11
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative bg-white py-16 lg:py-20">
        <AnimatedDotField />
        <div className="editorial-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_LUX }}
            className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h2 className="font-display text-[26px] font-bold leading-[1.12] tracking-[-0.03em] text-black sm:text-[34px] md:text-[42px]">
                {content.industries.title}
              </h2>
            </div>
            <a
              href={buildHref('/industries', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/industries');
              }}
              className="group inline-flex min-h-[44px] items-center gap-3 font-display text-[15px] font-bold text-blue-aa"
            >
              <span>View all sectors</span>
              <ArrowBadge size="sm" />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.industries.entries.map((entry, idx) => {
              const photo = SECTOR_IMAGES[entry.id];
              return (
                <motion.a
                  key={entry.id}
                  href={buildHref('/industries', locale)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/industries');
                  }}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE_LUX }}
                  whileHover={{ y: -4 }}
                  className="group overflow-hidden rounded-[20px] border border-[#E3E7ED] bg-white transition-colors hover:border-blue-aa/40"
                >
                  {photo ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1114]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="p-6">
                    <h3 className="font-display text-[1.15rem] font-bold text-black">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#454A52]">
                      {entry.scopes.join(', ')}.
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          7. DARK ROUNDED CLOSING CTA PANEL — Exact clone of MTX "Let's talk..."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative bg-white px-3 py-3 md:px-5 md:py-5">
        <AnimatedDotField />
        <div className="relative overflow-hidden rounded-[24px] bg-[#0F1114] md:rounded-[32px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2"
            style={{
              background:
                'radial-gradient(closest-side, rgba(139,81,252,0.22) 0%, rgba(55,95,224,0.12) 48%, transparent 100%)',
            }}
          />
          <div className="editorial-container relative flex flex-col items-center gap-10 py-16 md:flex-row md:gap-16 md:py-24 lg:gap-20">
            {/* Floating bobbing official CORE-D brand mark */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="shrink-0 rounded-[18px] border border-white/10 bg-[#010109] px-5 py-4"
            >
              <BrandMark tone="dark" variant="wordmark" />
            </motion.div>

            <div className="flex-1 text-center md:text-start">
              <h2 className="font-display text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[40px] md:text-[48px] lg:text-[54px]">
                Let&apos;s talk about your project.
              </h2>
            </div>

            <div className="w-full max-w-[420px] text-center md:text-start">
              <p className="text-[16px] leading-[26px] text-[#9EA5B1] md:text-[17px]">
                {content.home.contactBandHeading} Share your project scope, site city, and target
                schedule with our Al-Khobar execution team.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 md:justify-start">
                <a
                  href={buildHref('/contact', locale)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-3 font-display text-[17px] font-bold tracking-[-0.01em] text-sky transition-colors duration-300 hover:text-white"
                >
                  <span>{content.nav.discussProject}</span>
                  <ArrowBadge size="sm" />
                </a>
                <a
                  href={content.meta.profilePdfUrl}
                  download
                  className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-white/75 underline underline-offset-4 transition-colors hover:text-white"
                >
                  {content.nav.downloadProfile}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
