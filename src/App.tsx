import { MotionConfig, motion } from 'motion/react';
import { lazy, Suspense, useEffect } from 'react';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NotFoundView } from './components/NotFoundView';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';

const loadAboutPage = () => import('./pages/AboutPage');
const loadServicePage = () => import('./pages/ServicePage');
const loadIndustriesPage = () => import('./pages/IndustriesPage');
const loadQualitySafetyPage = () => import('./pages/QualitySafetyPage');
const loadContactPage = () => import('./pages/ContactPage');

const AboutPage = lazy(() => loadAboutPage().then((m) => ({ default: m.AboutPage })));
const ServicePage = lazy(() => loadServicePage().then((m) => ({ default: m.ServicePage })));
const IndustriesPage = lazy(() =>
  loadIndustriesPage().then((m) => ({ default: m.IndustriesPage })),
);
const QualitySafetyPage = lazy(() =>
  loadQualitySafetyPage().then((m) => ({ default: m.QualitySafetyPage })),
);
const ContactPage = lazy(() => loadContactPage().then((m) => ({ default: m.ContactPage })));

function AppShell() {
  const { routeId } = useRouter();

  // Warm secondary page chunks while idle so subsequent navigation feels instant
  useEffect(() => {
    const warm = () => {
      void loadAboutPage();
      void loadServicePage();
      void loadIndustriesPage();
      void loadQualitySafetyPage();
      void loadContactPage();
    };
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(warm, { timeout: 2200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warm, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch (routeId) {
      case 'home':
        return <HomePage />;
      case 'connect':
        return <ServicePage serviceId="connect" />;
      case 'compute':
        return <ServicePage serviceId="compute" />;
      case 'secure':
        return <ServicePage serviceId="secure" />;
      case 'about':
        return <AboutPage />;
      case 'industries':
        return <IndustriesPage />;
      case 'quality-safety':
        return <QualitySafetyPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <NotFoundView />;
    }
  };

  const hasDarkHero =
    routeId === 'home' ||
    routeId === 'about' ||
    routeId === 'connect' ||
    routeId === 'compute' ||
    routeId === 'secure';

  return (
    <div className="flex min-h-[100svh] flex-col bg-white text-ink">
      <Header />
      <main
        id="main-content"
        className={`flex-1 focus:outline-none ${hasDarkHero ? '' : 'pt-[82px]'}`}
        tabIndex={-1}
      >
        <Suspense fallback={<div className="min-h-[60svh] bg-white" aria-hidden="true" />}>
          <motion.div
            key={routeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </MotionConfig>
  );
}
