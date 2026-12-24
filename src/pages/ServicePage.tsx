import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Lock,
  Network,
  Server,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatedDotField } from '../components/AnimatedDotField';
import { ArrowBadge } from '../components/ArrowBadge';
import { HeroGlobeCanvas } from '../components/HeroGlobeCanvas';
import { ScopeBuilder } from '../components/ScopeBuilder';
import type { ServiceId } from '../content';
import { buildHref, useRouter } from '../lib/router';
import { SITE_IMAGES, type SiteImageAsset } from '../lib/siteImages';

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

function RollingWords({ words, interval = 1900 }: { words: string[]; interval?: number }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = window.setInterval(() => setIdx((p) => (p + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative -mb-[0.16em] inline-flex overflow-hidden pb-[0.16em]" aria-live="polite">
      <span className="sr-only">{words[idx]}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[idx]}
          aria-hidden="true"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_LUX }}
          className="whitespace-nowrap"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface ServiceMeta {
  title: string;
  heroLine1: string;
  heroLine2: string;
  splitHeading: string;
  splitBody: string;
  bentoHeading: string;
  bentoLead: string;
  rollingLabel: string;
  rollingBody: string;
  rollingWords: string[];
  stepperHeading: string;
  stepperNodes: string[];
  stepperHighlight: number;
  deliverablesHeading: string;
  deliverablesLead: string;
  deliverables: { title: string; body: string; glow: string }[];
  ctaHeading: string;
  ctaBody: string;
  hubRails: { name: string; note: string }[];
  accentText: string;
  accentBg: string;
  glow: string;
}

const SERVICE_META: Record<ServiceId, ServiceMeta> = {
  connect: {
    title: 'Connect',
    heroLine1: 'Digital connectivity',
    heroLine2: 'built for scale.',
    splitHeading: 'Outside plant. Inside plant.',
    splitBody:
      'Reliable digital operations begin with reliable connectivity. We execute the fiber, copper, and telecommunications infrastructure linking routes, facilities, equipment, and users.',
    bentoHeading: 'One connectivity scope. Route to active port.',
    bentoLead:
      'From underground ducts and manholes outside the building to MDF, IDF, and ODF terminations inside it — every segment is built, labeled, and tested under one team.',
    rollingLabel: 'Fiber services lifecycle',
    rollingBody:
      'Disciplined optical execution from initial cable pulling through certified optical loss handover.',
    rollingWords: ['Pull', 'Splice', 'Terminate', 'Test', 'Certify'],
    stepperHeading: 'From network route to active facility.',
    stepperNodes: ['Pull', 'Splice', 'Terminate', 'Test', 'Certify'],
    stepperHighlight: 2,
    deliverablesHeading: 'Documented connectivity records.',
    deliverablesLead:
      'Every installed route, splice, panel, and outlet is delivered with complete test evidence and clear labeling for future operations.',
    deliverables: [
      {
        title: 'Optical Loss & Continuity',
        body: 'Verified optical loss and continuity test records for single-mode and multimode fiber runs.',
        glow: 'radial-gradient(circle at 75% 22%, rgba(0,153,255,0.42), transparent 65%)',
      },
      {
        title: 'Splice & Termination Logs',
        body: 'Detailed splice schedules, ODF port mapping, and clean termination documentation.',
        glow: 'radial-gradient(circle at 75% 25%, rgba(44,110,254,0.42), transparent 65%)',
      },
      {
        title: 'As-Built Documentation',
        body: 'Accurate route, manhole, MDF, IDF, and structured cabling records ready for operations.',
        glow: 'radial-gradient(circle at 75% 20%, rgba(71,96,216,0.42), transparent 65%)',
      },
      {
        title: 'Quality & Punch Closure',
        body: 'Completed inspection checklists, punch-list closure, and final handover quality records.',
        glow: 'radial-gradient(circle at 75% 24%, rgba(140,81,254,0.38), transparent 65%)',
      },
    ],
    ctaHeading: "Let's map your connectivity scope.",
    ctaBody:
      'Share your route length, OSP/ISP requirements, site city, and target schedule. Our Al-Khobar team will help structure the right field execution plan.',
    hubRails: [
      { name: 'Outside Plant — OSP', note: 'Ducts, chambers, blowing & splicing' },
      { name: 'Inside Plant — ISP', note: 'MDF, IDF, ODF & backbone cabling' },
      { name: 'Structured Cabling', note: 'Copper, SM/MM fiber & labeling' },
    ],
    accentText: 'text-sky',
    accentBg: 'bg-signal-gradient',
    glow: 'radial-gradient(circle at 76% 24%, rgba(0,153,255,0.34), transparent 60%)',
  },
  compute: {
    title: 'Compute',
    heroLine1: 'Precision at rack level.',
    heroLine2: 'Discipline at facility scale.',
    splitHeading: 'White space built to operate.',
    splitBody:
      'The white space is where digital infrastructure becomes operational. We deliver the physical deployment of mission-critical data center environments supporting enterprise, cloud, and colocation.',
    bentoHeading: 'One white-space scope. Floor to active rack.',
    bentoLead:
      'Cabinets, containment, overhead pathways, grounding, structured connectivity, rack & stack, and AI-ready positioning — delivered with documented precision.',
    rollingLabel: 'Ready for next-generation density',
    rollingBody:
      'Positioning our physical deployment capability to support evolving high-density and AI compute requirements.',
    rollingWords: ['High-Density Racks', 'Optical Fabrics', 'Smart PDUs', 'Containment', 'AI Readiness'],
    stepperHeading: 'From empty hall to documented racks.',
    stepperNodes: ['Floor & Pathways', 'Cabinets & Aisle', 'Rack & Stack', 'High-Density Fiber', 'Test & Handover'],
    stepperHighlight: 2,
    deliverablesHeading: 'Rack-level handover documentation.',
    deliverablesLead:
      'Every cabinet position, grounding bond, patch link, and mounted asset is verified and recorded before handover.',
    deliverables: [
      {
        title: 'Alignment & Grounding',
        body: 'Cabinet positioning, containment fit-out, and grounding and bonding verification records.',
        glow: 'radial-gradient(circle at 75% 22%, rgba(71,96,216,0.44), transparent 65%)',
      },
      {
        title: 'Certified Cabling',
        body: 'Copper and high-density fiber optic testing and certification across meet-me-room and inter-rack links.',
        glow: 'radial-gradient(circle at 75% 25%, rgba(44,110,254,0.42), transparent 65%)',
      },
      {
        title: 'Rack Elevations',
        body: 'Labeled patch schedules, equipment mounting logs, and complete rack elevation documentation.',
        glow: 'radial-gradient(circle at 75% 20%, rgba(0,153,255,0.4), transparent 65%)',
      },
      {
        title: 'Final Quality Package',
        body: 'Inspection and test plan sign-offs, punch-list closure, and complete final handover records.',
        glow: 'radial-gradient(circle at 75% 24%, rgba(140,81,254,0.42), transparent 65%)',
      },
    ],
    ctaHeading: "Let's plan your white-space build.",
    ctaBody:
      'Tell us your rack count, containment scope, cabling density, and target energization date. Our Al-Khobar execution team will review and respond promptly.',
    hubRails: [
      { name: 'White Space Fit-Out', note: 'Racks, containment & grounding' },
      { name: 'Structured Connectivity', note: 'MMR, high-density fiber & testing' },
      { name: 'Rack & Stack', note: 'Servers, storage, PDUs & dressing' },
    ],
    accentText: 'text-ice',
    accentBg: 'bg-signal-gradient',
    glow: 'radial-gradient(circle at 76% 24%, rgba(71,96,216,0.36), transparent 60%)',
  },
  secure: {
    title: 'Secure',
    heroLine1: 'Protecting the infrastructure',
    heroLine2: 'that powers the digital world.',
    splitHeading: 'Integrated. Connected. Protected.',
    splitBody:
      'We deploy integrated physical security infrastructure for critical facilities and large-scale developments — connecting every field device into centralized command environments.',
    bentoHeading: 'One security scope. Perimeter to control room.',
    bentoLead:
      'Video surveillance, access control, perimeter security, intrusion detection, and command rooms — deployed as one coordinated physical ecosystem.',
    rollingLabel: 'Operational principles',
    rollingBody:
      'Engineered to integrate cleanly across critical sites, industrial facilities, and enterprise campuses.',
    rollingWords: ['Integrated', 'Intelligent', 'Reliable', 'Scalable'],
    stepperHeading: 'From field device to control room.',
    stepperNodes: ['Field Layer', 'Connectivity Layer', 'System Layer', 'Control Layer'],
    stepperHighlight: 2,
    deliverablesHeading: 'Commissioned security records.',
    deliverablesLead:
      'Every camera, reader, barrier, sensor, and command workstation is verified, logged, and handed over ready for active monitoring.',
    deliverables: [
      {
        title: 'Device & Port Schedules',
        body: 'Complete field device schedules with IP, port, cabinet, and power connectivity documentation.',
        glow: 'radial-gradient(circle at 75% 22%, rgba(140,81,254,0.44), transparent 65%)',
      },
      {
        title: 'Coverage Verification',
        body: 'Camera field-of-view validation and functional acceptance records across interior and perimeter zones.',
        glow: 'radial-gradient(circle at 75% 25%, rgba(71,96,216,0.42), transparent 65%)',
      },
      {
        title: 'Integration Testing',
        body: 'End-to-end verification of access control, security interlocks, barriers, and alarm triggers.',
        glow: 'radial-gradient(circle at 75% 20%, rgba(44,110,254,0.42), transparent 65%)',
      },
      {
        title: 'Operator Handover',
        body: 'Control-room readiness, video wall commissioning, and complete final quality records.',
        glow: 'radial-gradient(circle at 75% 24%, rgba(0,153,255,0.4), transparent 65%)',
      },
    ],
    ctaHeading: "Let's design your security deployment.",
    ctaBody:
      'Share your site perimeter, camera and access-control scope, and command-room requirements. Our Al-Khobar team will help map the right field execution plan.',
    hubRails: [
      { name: 'Video Surveillance', note: 'IP CCTV, PTZ, thermal & VMS' },
      { name: 'Access Control', note: 'Readers, turnstiles & interlocks' },
      { name: 'Perimeter & Intrusion', note: 'Sensors, barriers & control room' },
    ],
    accentText: 'text-orchid',
    accentBg: 'bg-signal-gradient',
    glow: 'radial-gradient(circle at 76% 24%, rgba(140,81,254,0.36), transparent 60%)',
  },
};

const SERVICE_ICONS: Record<ServiceId, typeof Network> = {
  connect: Network,
  compute: Server,
  secure: Lock,
};

const SERVICE_GALLERY: Record<ServiceId, { image: SiteImageAsset; caption: string }[]> = {
  connect: [
    { image: SITE_IMAGES.ospTrench, caption: 'Outside plant conduits and junction chambers' },
    { image: SITE_IMAGES.connect, caption: 'Inside plant fiber patching and structured trays' },
  ],
  compute: [
    { image: SITE_IMAGES.compute, caption: 'White-space racks and cold aisle containment' },
    { image: SITE_IMAGES.aboutTeam, caption: 'Certified rack & stack field inspection' },
  ],
  secure: [
    { image: SITE_IMAGES.secure, caption: 'IP CCTV surveillance and access control hardware' },
    { image: SITE_IMAGES.socRoom, caption: 'Centralized security operations command room' },
  ],
};

const DELIVERABLE_IMAGES: Record<ServiceId, SiteImageAsset[]> = {
  connect: [
    SITE_IMAGES.qualityInspection,
    SITE_IMAGES.connect,
    SITE_IMAGES.ospTrench,
    SITE_IMAGES.aboutTeam,
  ],
  compute: [
    SITE_IMAGES.compute,
    SITE_IMAGES.connect,
    SITE_IMAGES.aboutTeam,
    SITE_IMAGES.qualityInspection,
  ],
  secure: [
    SITE_IMAGES.secure,
    SITE_IMAGES.oilGas,
    SITE_IMAGES.qualityInspection,
    SITE_IMAGES.socRoom,
  ],
};

const BENTO_SPOTLIGHT_IMAGE: Record<ServiceId, SiteImageAsset> = {
  connect: SITE_IMAGES.qualityInspection,
  compute: SITE_IMAGES.connect,
  secure: SITE_IMAGES.oilGas,
};

interface ServicePageProps {
  serviceId: ServiceId;
}

/**
 * Exact architectural clone of mtxfinance.com/services/local-payouts
 * for Connect, Compute, and Secure — populated with 100% real CORE-D PDF content.
 */
export function ServicePage({ serviceId }: ServicePageProps) {
  const { content, locale, navigate } = useRouter();
  const meta = SERVICE_META[serviceId];
  const ServiceIcon = SERVICE_ICONS[serviceId];

  const data =
    serviceId === 'connect'
      ? content.connect
      : serviceId === 'compute'
        ? content.compute
        : content.secure;

  const sisterServices = content.servicesMenu.filter((s) => s.id !== serviceId);

  const [activeRail, setActiveRail] = useState(0);
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [hoveredDeliverable, setHoveredDeliverable] = useState<number | null>(0);

  useEffect(() => {
    setActiveRail(0);
    setActiveTierIndex(0);
    setHoveredDeliverable(0);
  }, [serviceId]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveRail((prev) => (prev + 1) % meta.hubRails.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [meta.hubRails.length, serviceId]);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-black">
      {/* ────────────────────────────────────────────────────────────────────
          1. DARK ROUNDED HERO — Exact clone of mtxfinance.com/services/local-payouts
      ──────────────────────────────────────────────────────────────────── */}
      <section className="relative mx-2 mt-2 min-h-[680px] overflow-hidden rounded-[24px] bg-black px-5 pb-16 pt-36 sm:mx-3 sm:mt-3 md:min-h-[760px] md:rounded-[32px] md:px-12 md:pb-24 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 h-full w-full opacity-90 md:w-[70%]"
        >
          <HeroGlobeCanvas />
        </div>

        {/* Directional dark vignette matching MTX */}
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
          <div className="mb-5 flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-white/65">
            <a
              href={buildHref('/', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="hover:text-white transition-colors"
            >
              {content.nav.breadcrumbHome}
            </a>
            <span aria-hidden="true">/</span>
            <span>{content.nav.services}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#6DAFF1]">{meta.title}</span>
          </div>

          <motion.h1
            key={serviceId}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUX }}
            className="max-w-[800px] font-display text-[38px] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-[54px] md:text-[68px]"
          >
            <span className="block">{meta.heroLine1}</span>
            <span className="block text-logo-gradient">{meta.heroLine2}</span>
          </motion.h1>

          <motion.div
            key={`lead-${serviceId}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_LUX }}
          >
            <p className="mt-7 max-w-[560px] text-[17px] leading-7 text-white/75 md:text-xl md:leading-8">
              {data.lead}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildHref(`/contact?service=${serviceId}`, locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/contact?service=${serviceId}`);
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
          2. HUB-TO-DISCIPLINE SPLIT — Exact clone of MTX animated rail card
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="editorial-container grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
          >
            <h2 className="font-display text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-black md:text-[48px]">
              {meta.splitHeading}
            </h2>
            <p className="mt-6 max-w-lg text-[16px] leading-7 text-[#454A52] md:text-lg">
              {meta.splitBody}
            </p>
          </motion.div>

          {/* Animated frosted MTX vertical pulse card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_LUX }}
            className="relative overflow-hidden rounded-[28px] border border-[#E3E7ED] bg-[#F5F7FA] p-6 sm:p-10 md:rounded-[40px]"
          >
            <AnimatedDotField />
            <div className="relative z-10 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-12">
              {/* Vertical signal stack: Your Site -> CORE-D */}
              <div className="space-y-3">
                <div className="flex h-12 items-center justify-center rounded-full border border-white/80 bg-white/80 px-6 shadow-[0_4px_16px_rgba(23,25,29,0.06)] backdrop-blur-md">
                  <p className="font-display text-sm font-bold text-black">Your Facility</p>
                </div>

                <div className="relative mx-auto h-20 w-px" aria-hidden="true">
                  <span className="absolute inset-0 w-px bg-[#C8CFD9]" />
                  <motion.span
                    className="absolute inset-0 w-px opacity-70"
                    style={{
                      background:
                        'linear-gradient(to bottom, transparent, rgba(88,150,243,0.7), rgba(139,81,252,0.7), transparent)',
                    }}
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.span
                    className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-signal-gradient"
                    style={{ boxShadow: '0 0 18px 5px rgba(139,81,252,0.35)' }}
                    animate={{ y: [-5, 80], opacity: [0, 1, 1, 0], scale: [0.75, 1, 1, 0.75] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
                  />
                </div>

                <div className="relative">
                  <motion.div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full bg-[#8B51FC]/25 blur-xl"
                    animate={{ opacity: [0.45, 0.9, 0.45], scale: [0.97, 1.04, 0.97] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className="relative flex h-14 items-center justify-center gap-2 rounded-full bg-signal-gradient px-6 shadow-[0_14px_30px_-14px_rgba(139,81,252,0.78)]">
                    <ServiceIcon className="h-4 w-4 text-white" aria-hidden="true" />
                    <p className="font-display text-sm font-bold tracking-wide text-white">
                      CORE-D {meta.title}
                    </p>
                  </div>
                </div>
              </div>

              {/* Auto-cycling glowing discipline rows */}
              <div className="space-y-3">
                {meta.hubRails.map((rail, i) => {
                  const active = i === activeRail;
                  return (
                    <button
                      key={rail.name}
                      type="button"
                      onClick={() => setActiveRail(i)}
                      onMouseEnter={() => setActiveRail(i)}
                      className={`relative flex w-full items-center justify-between overflow-hidden rounded-2xl border px-5 py-4 text-start backdrop-blur-md transition-[transform,background-color,border-color] duration-300 ${
                        active
                          ? 'border-[#5B4CE6]/35 bg-[#5B4CE6]/[0.07] -translate-y-0.5 shadow-[0_18px_40px_-22px_rgba(139,81,252,0.45)]'
                          : 'border-white/80 bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div>
                        <p
                          className={`font-display text-sm font-bold transition-colors ${
                            active ? 'text-[#375FE0]' : 'text-black'
                          }`}
                        >
                          {rail.name}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#666C75]">{rail.note}</p>
                      </div>
                      <span className="relative flex h-2.5 w-2.5 items-center justify-center shrink-0">
                        {active ? (
                          <span className="absolute h-5 w-5 rounded-full bg-[#8B51FC]/25 blur-[2px]" />
                        ) : null}
                        <span
                          className={`relative h-2 w-2 rounded-full transition-colors ${
                            active ? 'bg-signal-gradient' : 'bg-black/15'
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* 2-Card Editorial Photography Strip */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SERVICE_GALLERY[serviceId].map((item, i) => (
              <motion.figure
                key={item.caption}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: EASE_LUX }}
                className="overflow-hidden rounded-[22px] border border-[#E3E7ED] bg-[#F5F7FA]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F1114]">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-[14px] font-medium text-[#454A52]">
                  {item.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          3. MIST ROUNDED SCOPE BENTO PANEL — Zero-duplication Swiss Bento
             + interactive floor-to-rack / flow / layer explorer
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <div className="rounded-[28px] bg-[#F5F7FA] px-5 py-20 md:rounded-[36px] md:px-12 md:py-28">
          <div className="mx-auto max-w-[1280px]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE_LUX }}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="text-balance font-display text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-black md:text-[48px]">
                {meta.bentoHeading}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-7 text-[#454A52] md:text-[18px]">
                {meta.bentoLead}
              </p>
            </motion.div>

            {/* Row 1: Balanced discipline cards (zero duplicated scope items) */}
            <div
              className={`mt-14 grid items-stretch gap-5 ${
                data.disciplines.length === 4
                  ? 'md:grid-cols-2 xl:grid-cols-4'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {data.disciplines.map((disc, i) => (
                <motion.article
                  key={disc.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease: EASE_LUX }}
                  whileHover={{ y: -3 }}
                  className="flex h-full flex-col justify-between rounded-[24px] border border-[#E3E7ED] bg-white p-7 transition-[border-color,box-shadow] duration-200 hover:border-[#C5CDD9] hover:shadow-[0_18px_40px_-28px_rgba(15,17,20,0.28)] md:p-8"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#EDF0F4] pb-5">
                      <span className="font-mono text-[13px] font-semibold tabular-nums text-[#375FE0]">
                        0{i + 1}
                      </span>
                      <span className="text-[12px] font-medium tabular-nums text-[#666C75]">
                        {disc.items.length} deliverables
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-black">
                      {disc.title}
                    </h3>

                    <ul className="mt-5 divide-y divide-[#F1F3F7]">
                      {disc.items.map((item) => (
                        <li
                          key={item}
                          className="py-2.5 text-[14.5px] leading-[1.45] text-[#3F454E] first:pt-0 last:pb-0"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#EDF0F4] pt-4 text-[12px] font-medium text-[#666C75]">
                    <span className="font-mono font-semibold text-[#0F1114]">{disc.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{meta.title}</span>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Row 2: Asymmetric editorial photo spotlight + interactive stack */}
            <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.06fr_0.94fr]">
              {/* Left dark anchor spotlight card with full-color crisp photography */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: EASE_LUX }}
                className="flex h-full flex-col overflow-hidden rounded-[24px] bg-[#0F1114]"
              >
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#181B20]">
                  <img
                    src={BENTO_SPOTLIGHT_IMAGE[serviceId].src}
                    alt={BENTO_SPOTLIGHT_IMAGE[serviceId].alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 md:p-9">
                  <div>
                    <h3 className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-white md:text-[26px]">
                      {meta.rollingLabel}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-6 text-[#B8BEC9]">
                      {meta.rollingBody}
                    </p>
                    <div className="mt-5 flex min-h-[38px] items-center font-display text-[26px] font-bold tracking-[-0.02em] text-logo-gradient md:text-[30px]">
                      <RollingWords words={meta.rollingWords} />
                    </div>
                  </div>

                  {serviceId === 'compute' ? (
                    <div className="mt-8 border-t border-white/12 pt-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-[15px] font-bold text-white">
                          {content.compute.aiHeading}
                        </h4>
                        <span className="text-[12px] text-[#9EA5B1]">
                          {content.compute.aiQualifier}
                        </span>
                      </div>
                      <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {content.compute.aiItems.map((aiItem) => (
                          <li
                            key={aiItem}
                            className="flex items-center gap-2.5 text-[14px] leading-snug text-[#D4D9E2]"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#AC6EF1]"
                              aria-hidden="true"
                            />
                            <span>{aiItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </motion.div>

              {/* Right interactive architecture stack */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_LUX }}
                className="flex h-full flex-col justify-between rounded-[24px] border border-[#E3E7ED] bg-white p-6 sm:p-8"
              >
                {serviceId === 'compute' ? (() => {
                  const units = content.compute.rackUnits;
                  const activeUnit = units[activeTierIndex] ?? units[0];
                  return (
                    <>
                      <div>
                        <div className="flex items-baseline justify-between gap-4 border-b border-[#EDF0F4] pb-5">
                          <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-black">
                            Rack elevation
                          </h3>
                          <span className="text-[12px] font-medium text-[#666C75]">
                            Floor to overhead tray
                          </span>
                        </div>

                        <div className="mt-5 space-y-2" role="tablist" aria-label="Rack elevation zones">
                          {units.map((unit, idx) => {
                            const selected = idx === activeTierIndex;
                            return (
                              <button
                                key={unit.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveTierIndex(idx)}
                                onMouseEnter={() => setActiveTierIndex(idx)}
                                className={`relative flex min-h-[48px] w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4CE6] focus-visible:ring-offset-2 ${
                                  selected
                                    ? 'border-[#5B4CE6] bg-[#F2F0FF] text-[#0F1114]'
                                    : 'border-[#E8ECF2] bg-[#FAFBFD] text-[#3F454E] hover:border-[#CFD6E0] hover:bg-white'
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3.5">
                                  <span
                                    className={`w-[62px] shrink-0 font-mono text-[12px] font-semibold tabular-nums transition-colors ${
                                      selected ? 'text-[#375FE0]' : 'text-[#666C75]'
                                    }`}
                                  >
                                    {unit.units}
                                  </span>
                                  <span className="truncate font-display text-[15px] font-bold">
                                    {unit.label}
                                  </span>
                                </div>
                                <ChevronRight
                                  size={16}
                                  aria-hidden="true"
                                  className={`shrink-0 transition-transform duration-200 rtl:-scale-x-100 ${
                                    selected
                                      ? 'translate-x-0.5 text-[#375FE0] rtl:-translate-x-0.5'
                                      : 'text-[#A0A7B4]'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#EDF0F4] pt-5">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={activeUnit.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EASE_LUX }}
                          >
                            <div className="flex items-center gap-2 text-[12px] font-medium text-[#666C75]">
                              <span className="font-mono font-semibold tabular-nums text-[#375FE0]">
                                {activeUnit.units}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{activeUnit.label}</span>
                            </div>
                            <p className="mt-2 min-h-[44px] text-[14.5px] leading-6 text-[#3F454E]">
                              {activeUnit.detail}
                            </p>
                          </motion.div>
                        </AnimatePresence>

                        <a
                          href={buildHref(`/contact?service=${serviceId}`, locale)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/contact?service=${serviceId}`);
                          }}
                          className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-[#375FE0] transition-colors hover:text-black"
                        >
                          <span>{content.nav.discussProject}</span>
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                          />
                        </a>
                      </div>
                    </>
                  );
                })() : serviceId === 'connect' ? (() => {
                  const steps = content.connect.flowSteps;
                  const activeStep = steps[activeTierIndex] ?? steps[0];
                  return (
                    <>
                      <div>
                        <div className="flex items-baseline justify-between gap-4 border-b border-[#EDF0F4] pb-5">
                          <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-black">
                            {content.connect.flowHeading}
                          </h3>
                          <span className="text-[12px] font-medium tabular-nums text-[#666C75]">
                            {steps.length} stages
                          </span>
                        </div>

                        <div className="mt-5 space-y-2.5" role="tablist" aria-label={content.connect.flowHeading}>
                          {steps.map((s, idx) => {
                            const selected = idx === activeTierIndex;
                            return (
                              <button
                                key={s.step}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveTierIndex(idx)}
                                onMouseEnter={() => setActiveTierIndex(idx)}
                                className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4CE6] focus-visible:ring-offset-2 ${
                                  selected
                                    ? 'border-[#5B4CE6] bg-[#F2F0FF] text-[#0F1114]'
                                    : 'border-[#E8ECF2] bg-[#FAFBFD] text-[#3F454E] hover:border-[#CFD6E0] hover:bg-white'
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3.5">
                                  <span
                                    className={`shrink-0 font-mono text-[12px] font-semibold tabular-nums transition-colors ${
                                      selected ? 'text-[#375FE0]' : 'text-[#666C75]'
                                    }`}
                                  >
                                    {s.step}
                                  </span>
                                  <span className="truncate font-display text-[16px] font-bold">
                                    {s.label}
                                  </span>
                                </div>
                                <ChevronRight
                                  size={16}
                                  aria-hidden="true"
                                  className={`shrink-0 transition-transform duration-200 rtl:-scale-x-100 ${
                                    selected
                                      ? 'translate-x-0.5 text-[#375FE0] rtl:-translate-x-0.5'
                                      : 'text-[#A0A7B4]'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#EDF0F4] pt-5">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={activeStep.step}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EASE_LUX }}
                          >
                            <div className="flex items-center gap-2 text-[12px] font-medium text-[#666C75]">
                              <span className="font-mono font-semibold tabular-nums text-[#375FE0]">
                                {activeStep.step}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{activeStep.label}</span>
                            </div>
                            <p className="mt-2 min-h-[44px] text-[14.5px] leading-6 text-[#3F454E]">
                              {activeStep.detail}
                            </p>
                          </motion.div>
                        </AnimatePresence>

                        <a
                          href={buildHref(`/contact?service=${serviceId}`, locale)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/contact?service=${serviceId}`);
                          }}
                          className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-[#375FE0] transition-colors hover:text-black"
                        >
                          <span>{content.nav.discussProject}</span>
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                          />
                        </a>
                      </div>
                    </>
                  );
                })() : (() => {
                  const layers = content.secure.layers;
                  const activeLayer = layers[activeTierIndex] ?? layers[0];
                  return (
                    <>
                      <div>
                        <div className="flex items-baseline justify-between gap-4 border-b border-[#EDF0F4] pb-5">
                          <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-black">
                            {content.secure.layersHeading}
                          </h3>
                          <span className="text-[12px] font-medium tabular-nums text-[#666C75]">
                            {layers.length} layers
                          </span>
                        </div>

                        <div className="mt-5 space-y-2.5" role="tablist" aria-label={content.secure.layersHeading}>
                          {layers.map((layer, idx) => {
                            const selected = idx === activeTierIndex;
                            return (
                              <button
                                key={layer.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveTierIndex(idx)}
                                onMouseEnter={() => setActiveTierIndex(idx)}
                                className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4CE6] focus-visible:ring-offset-2 ${
                                  selected
                                    ? 'border-[#5B4CE6] bg-[#F2F0FF] text-[#0F1114]'
                                    : 'border-[#E8ECF2] bg-[#FAFBFD] text-[#3F454E] hover:border-[#CFD6E0] hover:bg-white'
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3.5">
                                  <span
                                    className={`shrink-0 font-mono text-[12px] font-semibold tabular-nums transition-colors ${
                                      selected ? 'text-[#375FE0]' : 'text-[#666C75]'
                                    }`}
                                  >
                                    {layer.index}
                                  </span>
                                  <span className="truncate font-display text-[16px] font-bold">
                                    {layer.name}
                                  </span>
                                </div>
                                <ChevronRight
                                  size={16}
                                  aria-hidden="true"
                                  className={`shrink-0 transition-transform duration-200 rtl:-scale-x-100 ${
                                    selected
                                      ? 'translate-x-0.5 text-[#375FE0] rtl:-translate-x-0.5'
                                      : 'text-[#A0A7B4]'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#EDF0F4] pt-5">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={activeLayer.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EASE_LUX }}
                          >
                            <div className="flex items-center gap-2 text-[12px] font-medium text-[#666C75]">
                              <span className="font-mono font-semibold tabular-nums text-[#375FE0]">
                                {activeLayer.index}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{activeLayer.name}</span>
                            </div>
                            <p className="mt-2 min-h-[44px] text-[14.5px] leading-6 text-[#3F454E]">
                              {activeLayer.items.join(' · ')}
                            </p>
                          </motion.div>
                        </AnimatePresence>

                        <a
                          href={buildHref(`/contact?service=${serviceId}`, locale)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/contact?service=${serviceId}`);
                          }}
                          className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-[#375FE0] transition-colors hover:text-black"
                        >
                          <span>{content.nav.discussProject}</span>
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                          />
                        </a>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          4. DARK GRAPHITE HORIZONTAL STEPPER — Exact clone of MTX flow strip
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <div className="rounded-[28px] bg-[#0F1114] px-5 py-20 md:rounded-[36px] md:px-12 md:py-28">
          <div className="mx-auto max-w-[1280px]">
            <h2 className="max-w-3xl font-display text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-[48px]">
              {meta.stepperHeading}
            </h2>

            <div className="mt-14 rounded-[24px] border border-white/10 bg-white/[0.03] p-4 md:rounded-[28px] md:p-6">
              <div
                className={`grid gap-3 lg:items-center ${
                  meta.stepperNodes.length === 4
                    ? 'lg:grid-cols-[repeat(7,minmax(0,1fr))]'
                    : 'lg:grid-cols-[repeat(9,minmax(0,1fr))]'
                }`}
              >
                {meta.stepperNodes.map((node, i) => {
                  const highlighted = i === meta.stepperHighlight;
                  return (
                    <div key={node} className="contents">
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: i * 0.08, ease: EASE_LUX }}
                        className={`flex min-h-24 items-center justify-center rounded-2xl px-4 text-center text-sm font-bold ${
                          highlighted
                            ? `${meta.accentBg} text-white shadow-[0_18px_44px_-18px_rgba(44,110,254,0.85)]`
                            : 'border border-white/15 bg-white/[0.06] text-white'
                        }`}
                      >
                        {node}
                      </motion.div>

                      {i < meta.stepperNodes.length - 1 ? (
                        <div className="flex items-center justify-center text-sky/75">
                          <ArrowDown className="lg:hidden" size={18} aria-hidden="true" />
                          <ArrowRight
                            className="hidden lg:block rtl:-scale-x-100"
                            size={18}
                            aria-hidden="true"
                          />
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {serviceId === 'connect' ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {content.connect.flowSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-[18px] border border-white/10 bg-white/[0.04] p-5"
                  >
                    <span className="font-mono text-[12px] text-sky">{s.step}</span>
                    <h3 className="mt-1.5 font-display text-[17px] font-bold text-white">
                      {s.label}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#9EA5B1]">{s.detail}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          5. 4 TALL HOVER-REVEAL DELIVERABLES CARDS — Exact clone of MTX
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="editorial-container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center"
          >
            <h2 className="font-display text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-black md:text-[48px]">
              {meta.deliverablesHeading}
            </h2>
            <p className="max-w-xl text-[16px] leading-7 text-[#454A52] md:justify-self-end md:text-lg">
              {meta.deliverablesLead}
            </p>
          </motion.div>

          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
            {meta.deliverables.map((card, i) => {
              const active = (hoveredDeliverable ?? 0) === i;
              const bgImage = DELIVERABLE_IMAGES[serviceId][i];
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: EASE_LUX }}
                  onMouseEnter={() => setHoveredDeliverable(i)}
                  onMouseLeave={() => setHoveredDeliverable(0)}
                  className={`group flex h-full flex-col overflow-hidden rounded-[20px] border transition-colors duration-300 ${
                    active ? 'border-[#0F1114] bg-[#0F1114]' : 'border-[#E3E7ED] bg-[#F5F7FA]'
                  }`}
                >
                  {bgImage ? (
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#181B20]">
                      <img
                        src={bgImage.src}
                        alt={bgImage.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          bgImage === SITE_IMAGES.aboutTeam ? 'object-top' : 'object-center'
                        } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[12px] tabular-nums transition-colors duration-300 ${
                          active ? 'text-sky' : 'text-blue-aa'
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <CheckCircle2
                        className={`h-5 w-5 transition-colors duration-300 ${
                          active ? 'text-sky' : 'text-blue-aa'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-5">
                      <h3
                        className={`font-display text-xl font-bold leading-[1.2] transition-colors duration-300 ${
                          active ? 'text-white' : 'text-black'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-[14px] leading-6 transition-colors duration-300 ${
                          active ? 'text-[#B8BEC9]' : 'text-[#454A52]'
                        }`}
                      >
                        {card.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          6. INLINE SCOPE BUILDER & SISTER SERVICES
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <div className="rounded-[28px] bg-[#F5F7FA] px-5 py-16 md:rounded-[36px] md:px-12 md:py-20">
          <div className="mx-auto max-w-[1280px]">
            <ScopeBuilder defaultService={serviceId} navigateOnApply tone="light" />

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {sisterServices.map((s) => (
                <a
                  key={s.id}
                  href={buildHref(s.path, locale)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(s.path);
                  }}
                  className="group flex min-h-[88px] items-center justify-between gap-4 rounded-[20px] border border-[#E3E7ED] bg-white px-6 py-5 transition-colors hover:border-blue-aa"
                >
                  <div>
                    <span className="block font-display text-[1.2rem] font-bold text-black">
                      {s.label}
                    </span>
                    <span className="mt-1 block text-[0.9rem] text-[#454A52]">{s.shortTitle}</span>
                  </div>
                  <ArrowBadge size="sm" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────────
          7. DARK ROUNDED CLOSING CTA — Exact clone of MTX "Let's map..."
      ──────────────────────────────────────────────────────────────────── */}
      <section className="bg-white px-3 py-3 md:px-5 md:py-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_LUX }}
          className="rounded-[28px] bg-black px-6 py-20 text-center md:rounded-[36px] md:px-12 md:py-28"
        >
          <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-[52px]">
            {meta.ctaHeading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-7 text-white/70 md:text-lg">
            {meta.ctaBody}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildHref(`/contact?service=${serviceId}`, locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/contact?service=${serviceId}`);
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
      </section>
    </div>
  );
}
