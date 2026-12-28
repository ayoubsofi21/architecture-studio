import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Footer } from './Footer.tsx';
import { Navbar } from './Navbar.tsx';
import { WhatsAppButton } from './WhatsAppButton.tsx';

export function Layout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  const navigated = previousPath.current !== pathname;

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only z-50 bg-charcoal px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {t('nav.skip')}
        </a>
        <Navbar />
        <main id="main" ref={main} tabIndex={-1} className="min-h-dvh outline-none">
          {/* Page transition: each new route fades in. The first load is shown at once. */}
          <m.div key={pathname} initial={navigated ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <Outlet />
          </m.div>
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  );
}
