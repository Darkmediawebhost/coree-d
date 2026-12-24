import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatedDotField } from '../components/AnimatedDotField';
import { HeroGlobeCanvas } from '../components/HeroGlobeCanvas';
import { buildHref, useRouter } from '../lib/router';
import { SITE_IMAGES } from '../lib/siteImages';

const EASE_LUX = [0.22, 1, 0.36, 1] as const;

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

const VALUE_ICONS = [Lightbulb, ShieldCheck, Target, HeartHandshake, Eye];
const VALUE_GLOWS = [
  'radial-gradient(circle at 75% 25%, rgba(0,153,255,0.35), transparent 60%)',
  'radial-gradient(circle at 70% 30%, rgba(44,110,254,0.35), transparent 60%)',
  'radial-gradient(circle at 65% 25%, rgba(71,96,216,0.38), transparent 60%)',
  'radial-gradient(circle at 72% 30%, rgba(140,81,254,0.35), transparent 60%)',
  'radial-gradient(circle at 68% 25%, rgba(0,153,255,0.3), transparent 60%)',
];

const VALUE_IMAGES = [
  SITE_IMAGES.ospTrench,
  SITE_IMAGES.qualityInspection,
  SITE_IMAGES.compute,
  SITE_IMAGES.aboutTeam,
  SITE_IMAGES.socRoom,
];

const MODEL_TABS = [
  {
    tab: 'Who we are',
    heading: 'Built around specialized field execution.',
    body: 'We bring telecommunications, mission-critical data center deployment, and physical security infrastructure under one execution-focused organization in Al-Khobar.',
    icon: Users,
    glow: 'radial-gradient(circle at 78% 22%, rgba(0,153,255,0.38), transparent 60%)',
    accent: 'text-sky',
    image: SITE_IMAGES.aboutTeam,
  },
  {
    tab: 'Connect',
    heading: 'Outside plant, inside plant, and structured cabling.',
    body: 'Building the fiber, copper, and telecommunications infrastructure that connects facilities, networks, equipment, and users — from trench route to active port.',
    icon: Network,
    glow: 'radial-gradient(circle at 75% 24%, rgba(44,110,254,0.38), transparent 60%)',
    accent: 'text-sky',
    image: SITE_IMAGES.connect,
  },
  {
    tab: 'Compute',
    heading: 'Precision at rack level. Discipline at facility scale.',
    body: 'Physical white-space fit-out, high-density fiber connectivity, rack & stack, and readiness support for enterprise, cloud, colocation, and AI environments.',
    icon: Server,
    glow: 'radial-gradient(circle at 72% 24%, rgba(71,96,216,0.4), transparent 60%)',
    accent: 'text-ice',
    image: SITE_IMAGES.compute,
  },
  {
    tab: 'Secure',
    heading: 'Integrated protection from field device to control room.',
    body: 'Video surveillance, access control, perimeter security, intrusion detection, and command environments engineered to protect critical facilities and people.',
    icon: Lock,
    glow: 'radial-gradient(circle at 76% 22%, rgba(140,81,254,0.38), transparent 60%)',
    accent: 'text-orchid',
    image: SITE_IMAGES.socRoom,
  },
];

const OUTCOME_SLIDES = [
  {
    accent: 'Fewer interfaces',
    heading: 'across your site.',
    body: 'One execution-focused partner coordinates OSP, ISP, white-space racks, and security systems so scope gaps do not stall critical handover milestones.',
    tag: '01 · Integration',
    glow: 'radial-gradient(circle at 78% 22%, rgba(0,153,255,0.34), transparent 60%)',
    image: SITE_IMAGES.ospTrench,
  },
  {
    accent: 'Better coordination',
    heading: 'between trades.',
    body: 'Field crews, site engineers, and testing teams work from one aligned execution methodology from mobilization through final documentation.',
    tag: '02 · Field Discipline',
    glow: 'radial-gradient(circle at 75% 22%, rgba(44,110,254,0.34), transparent 60%)',
    image: SITE_IMAGES.aboutTeam,
  },
  {
    accent: 'Faster deployment',
    heading: 'on live schedules.',
    body: 'Scalable certified field resources and pre-planned inspection and test plans keep complex builds moving safely toward energization.',
    tag: '03 · Mobilization',
    glow: 'radial-gradient(circle at 76% 22%, rgba(71,96,216,0.38), transparent 60%)',
    image: SITE_IMAGES.compute,
  },
  {
    accent: 'Greater accountability',
    heading: 'at final handover.',
    body: 'Every pull, splice, termination, rack elevation, and camera zone is inspected, tested, certified, and handed over with complete quality records.',
    tag: '04 · Handover',
    glow: 'radial-gradient(circle at 78% 22%, rgba(140,81,254,0.34), transparent 60%)',
    image: SITE_IMAGES.qualityInspection,
  },
];

/**
 * Exact architectural clone of mtxfinance.com/about:
 * 1. Dark rounded hero panel with right-weighted glowing globe & 3-line display headline
 * 2. Two-column statement split
 * 3. 4 tall dark feature cards ("What CORE-D is.")
 * 4. Auto-cycling Core Values tabs + 2-column split card with ambient dot-field wave
 * 5. Dark rounded stacked-tab panel ("The CORE-D model.")
 * 6. Dark graphite outcomes slider with Prev/Next circular controls
 * 7. Dark rounded closing CTA panel
 */
export function AboutPage() {
  const { content, locale, navigate } = useRouter();

  const [valueIdx, setValueIdx] = useState(0);
  const [valuePaused, setValuePaused] = useState(false);

  const [modelIdx, setModelIdx] = useState(0);
  const [modelPaused, setModelPaused] = useState(false);

  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  const values = content.about.values;
  const activeValue = values[valueIdx] ?? values[0];
  const ActiveValueIcon = VALUE_ICONS[valueIdx % VALUE_ICONS.length];

  const activeModel = MODEL_TABS[modelIdx] ?? MODEL_TABS[0];
  const ActiveModelIcon = activeModel.icon;

  const activeOutcome = OUTCOME_SLIDES[slideIdx] ?? OUTCOME_SLIDES[0];

  useEffect(() => {
    if (valuePaused) return;
    const id = window.setInterval(() => {
      setValueIdx((prev) => (prev + 1) % values.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [valuePaused, values.length]);

  useEffect(() => {
    if (modelPaused) return;
    const id = window.setInterval(() => {
      setModelIdx((prev) => (prev + 1) % MODEL_TABS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [modelPaused]);

  const stepOutcome = (delta: number) => {
    setSlideDir(delta);
    setSlideIdx((prev) => (prev + delta + OUTCOME_SLIDES.length) % OUTCOME_SLIDES.length);
  };

  const identityCards = [
    {
      title: content.about.visionTitle,
      body: content.about.vision,
      icon: Compass,
      glow: 'radial-gradient(circle at 80% 16%, rgba(0,153,255,0.34), transparent 62%)',
      accent: 'text-sky',
      image: SITE_IMAGES.khobarHq,
    },
    {
      title: content.about.missionTitle,
      body: content.about.mission,
      icon: Target,
      glow: 'radial-gradient(circle at 80% 18%, rgba(44,110,254,0.34), transparent 62%)',
      accent: 'text-ice',
      image: SITE_IMAGES.compute,
    },
    {
      title: 'Vendor-neutral',
      body: 'Multi-discipline field execution built around your specifications, site rules, and schedule.',
      icon: Users,
      glow: 'radial-gradient(circle at 80% 16%, rgba(71,96,216,0.36), transparent 62%)',
      accent: 'text-ice',
      image: SITE_IMAGES.connect,
    },
    {
      title: 'Safety embedded',
      body: 'Protection of people, clients, assets, and critical infrastructure at every stage of delivery.',
      icon: ShieldCheck,
      glow: 'radial-gradient(circle at 80% 18%, rgba(140,81,254,0.34), transparent 62%)',
      accent: 'text-orchid',
      image: SITE_IMAGES.qualityInspection,
    },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-black">
      {/* ────────────────────────────────────────────────────────────────────
          1. DARK ROUNDED HERO — Exact clone of mtxfinance.com/about hero
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative mx-2 mt-2 min-h-[680px] overflow-hidden rounded-[24px] bg-black px-5 pb-16 pt-36 sm:mx-3 sm:mt-3 md:min-h-[760px] md:rounded-[32px] md:px-12 md:pb-24 md:pt-48">
        {/* Right-weighted rotating 3D node globe */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 h-full w-full opacity-90 md:w-[70%]"
        >
          <HeroGlobeCanvas />
        </div>

        {/* Left & edge vignette gradients matching mtxfinance.com/about */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, #000000 0%, #000000 32%, rgba(0,0,0,0.92) 44%, rgba(0,0,0,0.68) 56%, rgba(0,0,0,0.22) 72%, rgba(0,0,0,0) 86%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.45) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.52) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto flex min-h-[500px] w-full max-w-[1344px] flex-col justify-center">
          <p className="mb-5 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#6DAFF1]">
            About CORE-D
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUX }}
            className="max-w-[820px] font-display text-[38px] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-[54px] md:text-[68px]"
          >
            <span className="block">Built around</span>
            <span className="block text-logo-gradient">disciplined field</span>
            <span className="block">execution.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_LUX }}
          >
            <p className="mt-7 max-w-[560px] text-[17px] leading-7 text-white/75 md:text-xl md:leading-8">
              {content.about.lead}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildHref('/contact', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="group/cta relative inline-flex min-h-[48px] items-center gap-2.5 overflow-hidden rounded-[14px] bg-signal-gradient bg-signal-gradient-hover px-7 py-3 text-[14px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(139,81,252,0.7)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_18px_36px_-12px_rgba(139,81,252,0.85)] active:scale-[0.98]"
              >
                <span className="relative z-10">{content.nav.discussProject}</span>
                <CtaArrow />
              </a>
              <a
                href={content.meta.profilePdfUrl}
                download
                className="inline-flex min-h-[48px] items-center rounded-[14px] border border-white/25 bg-white/[0.04] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white/55 hover:bg-white/10"
              >
                {content.nav.downloadProfile}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          2. STATEMENT SPLIT — Exact clone of MTX two-column intro band
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="editorial-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end"
          >
            <h2 className="font-display text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-black md:text-[48px]">
              Multiple interconnected scopes, one execution partner.
            </h2>
            <p className="max-w-xl text-[16px] leading-7 text-[#454A52] md:text-lg md:leading-8">
              {content.about.body}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_LUX }}
              className="group relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[#0F1114] md:col-span-7 md:aspect-[16/9]"
            >
              <img
                src={SITE_IMAGES.aboutTeam.src}
                alt={SITE_IMAGES.aboutTeam.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_LUX }}
              className="group relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[#0F1114] md:col-span-5 md:aspect-auto md:h-full"
            >
              <img
                src={SITE_IMAGES.khobarHq.src}
                alt={SITE_IMAGES.khobarHq.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          3. 4 TALL DARK FEATURE CARDS — "What CORE-D is."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative bg-white pb-16 pt-4 md:pb-24 md:pt-8">
        <div className="editorial-container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="mx-auto max-w-[1100px] text-center"
          >
            <h2 className="mx-auto font-display text-[26px] font-bold leading-[1.1] tracking-[-0.03em] text-black sm:text-[34px] md:text-[42px]">
              What CORE-D is.
            </h2>
            <p className="mx-auto mt-4 max-w-[780px] text-[15px] leading-[24px] text-[#454A52] md:text-[17px] md:leading-[27px]">
              A specialized digital infrastructure execution company in Al-Khobar, delivering the
              physical systems that let organizations connect, compute, and operate securely.
            </p>
          </motion.div>

          <div className="mx-auto mt-10 grid max-w-[1280px] items-stretch gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {identityCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_LUX }}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-[#0F1114] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 md:rounded-[28px]"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#181B20]">
                    <img
                      src={card.image.src}
                      alt={card.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0F1114] to-transparent"
                    />
                    <div className="absolute start-4 top-4 flex h-10 w-10 items-center justify-center rounded-[12px] border border-white/20 bg-black/55 backdrop-blur-md">
                      <Icon className={`h-5 w-5 ${card.accent}`} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 pt-4">
                    <h3 className="font-display text-[20px] font-bold leading-[1.2] text-white md:text-[21px]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-6 text-[#B8BEC9] md:text-[14px]">
                      {card.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          4. CORE VALUES AUTO-CYCLING TABS — Exact clone of MTX "What we believe."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white py-16 md:py-24">
        <AnimatedDotField />
        <div className="editorial-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="font-display text-[28px] font-bold leading-[1.08] tracking-[-0.03em] text-black md:text-[46px]">
              Our core values.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#454A52] md:text-[17px]">
              Five commitments that guide every field crew, every handover record, and every client
              relationship.
            </p>
          </motion.div>

          <div
            className="mt-12"
            onMouseEnter={() => setValuePaused(true)}
            onMouseLeave={() => setValuePaused(false)}
          >
            {/* Tab pills matching MTX rounded-[14px] */}
            <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Core values">
              {values.map((val, i) => {
                const active = i === valueIdx;
                return (
                  <button
                    key={val.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onMouseEnter={() => {
                      setValuePaused(true);
                      setValueIdx(i);
                    }}
                    onFocus={() => {
                      setValuePaused(true);
                      setValueIdx(i);
                    }}
                    onClick={() => setValueIdx(i)}
                    className={`min-h-[48px] rounded-[14px] px-6 py-3.5 text-[15px] font-bold transition-colors duration-200 md:px-8 md:py-4 md:text-[16px] ${
                      active
                        ? 'bg-signal-gradient text-white shadow-[0_10px_22px_-12px_rgba(139,81,252,0.65)]'
                        : 'bg-[#F5F7FA] text-black/70 hover:bg-[#EAECEF] hover:text-black'
                    }`}
                  >
                    {val.title}
                  </button>
                );
              })}
            </div>

            {/* 2-Column Split Card */}
            <div className="mt-6 grid overflow-hidden rounded-[24px] border border-[#E3E7ED] bg-white md:rounded-[28px] lg:grid-cols-2">
              <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeValue.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE_LUX }}
                  >
                    <span className="font-mono text-[12px] text-blue-aa">{activeValue.index}</span>
                    <h3 className="mt-2 font-display text-[28px] font-bold leading-[1.12] tracking-[-0.02em] text-black md:text-[40px]">
                      {activeValue.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[16px] leading-7 text-[#454A52] md:text-[18px]">
                      {activeValue.statement}
                    </p>
                    <a
                      href={buildHref('/contact', locale)}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/contact');
                      }}
                      className="mt-8 inline-flex min-h-[46px] items-center rounded-[14px] border border-[#E3E7ED] px-6 py-3 text-sm font-bold text-black transition-colors duration-300 hover:border-blue-aa hover:text-blue-aa"
                    >
                      {content.nav.discussProject}
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative flex min-h-[300px] items-end justify-start overflow-hidden bg-[#0F1114] p-7 md:min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`val-img-${activeValue.title}`}
                    src={VALUE_IMAGES[valueIdx % VALUE_IMAGES.length].src}
                    alt={VALUE_IMAGES[valueIdx % VALUE_IMAGES.length].alt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_LUX }}
                    referrerPolicy="no-referrer"
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
                      VALUE_IMAGES[valueIdx % VALUE_IMAGES.length] === SITE_IMAGES.aboutTeam
                        ? 'object-top'
                        : 'object-center'
                    }`}
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />
                <motion.div
                  key={`ring-${activeValue.title}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_LUX }}
                  className="relative flex items-center gap-3.5 rounded-[14px] border border-white/20 bg-black/55 px-4 py-3 backdrop-blur-md"
                >
                  <ActiveValueIcon className="h-5 w-5 text-sky" aria-hidden="true" />
                  <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-white">
                    {activeValue.index} · {activeValue.title}
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          5. DARK ROUNDED STACKED-TAB PANEL — Exact clone of MTX "How we got here."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-black px-5 py-16 md:rounded-[36px] md:px-10 md:py-24">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-display text-[28px] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
              One partner. Three capabilities.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-white/70 md:text-[17px]">
              From outside plant fiber to rack-level white space and control-room security.
            </p>
          </div>

          <div
            className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]"
            onMouseEnter={() => setModelPaused(true)}
            onMouseLeave={() => setModelPaused(false)}
          >
            <div className="flex min-h-[420px] flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#0F1114] md:min-h-[460px]">
              <div className="relative h-[230px] w-full shrink-0 overflow-hidden bg-[#181B20] md:h-[260px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`model-img-${activeModel.tab}`}
                    src={activeModel.image.src}
                    alt={activeModel.image.alt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_LUX }}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${
                      activeModel.image === SITE_IMAGES.aboutTeam ? 'object-top' : 'object-center'
                    }`}
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F1114] to-transparent"
                />
                <div className="absolute start-6 top-6 flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/20 bg-black/55 backdrop-blur-md">
                  <ActiveModelIcon className={`h-5 w-5 ${activeModel.accent}`} aria-hidden="true" />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-center p-7 pt-4 md:p-9 md:pt-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModel.tab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE_LUX }}
                  >
                    <h3 className="max-w-md font-display text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[30px]">
                      {activeModel.heading}
                    </h3>
                    <p className="mt-3 max-w-md text-[14px] leading-6 text-[#B8BEC9] md:text-[15px] md:leading-7">
                      {activeModel.body}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-2.5 rounded-[20px] border border-white/10 bg-black p-5 md:p-8">
              {MODEL_TABS.map((item, i) => {
                const active = i === modelIdx;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    aria-pressed={active}
                    onMouseEnter={() => setModelIdx(i)}
                    onFocus={() => setModelIdx(i)}
                    onClick={() => setModelIdx(i)}
                    className={`min-h-[54px] rounded-xl px-5 py-4 text-center text-[15px] font-bold transition-colors duration-300 ${
                      active
                        ? 'bg-signal-gradient text-white shadow-[0_14px_30px_-14px_rgba(139,81,252,0.78)]'
                        : 'bg-white/[0.07] text-white/80 hover:bg-white/[0.12] hover:text-white'
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          6. DARK GRAPHITE OUTCOMES SLIDER — Exact clone of MTX slider band
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <div className="rounded-[28px] bg-[#0F1114] px-6 py-16 md:rounded-[36px] md:px-12 md:py-24">
          <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[28px] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
                The outcome in the field.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-7 text-white/70 md:text-[17px]">
                What clients experience when interconnected scopes run under one accountable team.
              </p>
              <div className="mt-9 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepOutcome(-1)}
                  aria-label="Previous"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/5"
                >
                  <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepOutcome(1)}
                  aria-label="Next"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/5"
                >
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative min-h-[380px] md:min-h-[420px]">
              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.article
                  key={activeOutcome.accent}
                  custom={slideDir}
                  initial={{ opacity: 0, x: 40 * slideDir }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * slideDir }}
                  transition={{ duration: 0.45, ease: EASE_LUX }}
                  className="flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04]"
                >
                  <div className="relative flex aspect-[16/9] w-full items-start overflow-hidden bg-[#181B20] p-5">
                    <img
                      src={activeOutcome.image.src}
                      alt={activeOutcome.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
                        activeOutcome.image === SITE_IMAGES.aboutTeam ? 'object-top' : 'object-center'
                      }`}
                    />
                    <span className="relative rounded-[10px] border border-white/20 bg-black/60 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      {activeOutcome.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-display text-[24px] font-bold leading-[1.12] text-sky md:text-[30px]">
                        {activeOutcome.accent}
                      </span>
                      <h3 className="font-display text-[24px] font-bold leading-[1.12] text-white md:text-[30px]">
                        {activeOutcome.heading}
                      </h3>
                    </div>
                    <p className="mt-4 text-[15px] leading-7 text-white/75">{activeOutcome.body}</p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          7. DARK ROUNDED CLOSING CTA — Exact clone of MTX "Let's start..."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <div className="rounded-[28px] bg-black px-6 py-20 text-center md:rounded-[36px] md:px-12 md:py-28">
          <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-[52px]">
            Let&apos;s start a conversation.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-7 text-white/70 md:text-lg">
            {content.home.contactBandHeading} Reach our team in {content.meta.cityCountry} to
            discuss your next connectivity, data center, or physical security scope.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildHref('/contact', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="group/cta relative inline-flex min-h-[48px] items-center gap-2.5 overflow-hidden rounded-[14px] bg-signal-gradient bg-signal-gradient-hover px-7 py-3 text-[14px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(139,81,252,0.7)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_18px_36px_-12px_rgba(139,81,252,0.85)] active:scale-[0.98]"
            >
              <span className="relative z-10">{content.nav.discussProject}</span>
              <CtaArrow />
            </a>
            <a
              href={content.meta.profilePdfUrl}
              download
              className="inline-flex min-h-[48px] items-center rounded-[14px] border border-white/25 bg-white/[0.04] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white/55 hover:bg-white/10"
            >
              {content.nav.downloadProfile}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
