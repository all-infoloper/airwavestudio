import { useCallback, useEffect, useState } from 'react';
import { getAppBySlug } from './apps/registry';
import { STUDIO_CONFIG } from './apps/config';
import { Header, type Route } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HomePage } from './components/HomePage';
import { AppDetailPage } from './components/AppDetailPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { AppAdsPage } from './components/AppAdsPage';
import { Footer } from './components/Footer';

function parsePath(rawPath: string): Route {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  if (cleaned === '/app-ads') {
    return { view: 'app-ads' };
  }
  const privacyMatch = cleaned.match(/^\/apps\/([^/]+)\/privacy$/);
  if (privacyMatch && getAppBySlug(privacyMatch[1])) {
    return {
      view: 'privacy',
      slug: privacyMatch[1],
    };
  }
  const appMatch = cleaned.match(/^\/apps\/([^/]+)$/);
  if (appMatch && getAppBySlug(appMatch[1])) {
    return {
      view: 'app',
      slug: appMatch[1],
    };
  }
  return { view: 'home' };
}

function getInitialRoute(): Route {
  // Redirect tautan lama berbasis hash (#/apps/...) ke URL bersih tanpa #
  const legacyHash = window.location.hash.replace(/^#/, '');
  if (legacyHash.startsWith('/')) {
    const cleanTarget = legacyHash.replace(/\/+$/, '') || '/';
    window.history.replaceState(null, '', cleanTarget);
    return parsePath(cleanTarget);
  }
  return parsePath(window.location.pathname);
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => getInitialRoute());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route.view === 'home') {
      document.title = `${STUDIO_CONFIG.name} — Aplikasi & Game Google Play`;
    } else if (route.view === 'app-ads') {
      document.title = `AdMob & app-ads.txt — ${STUDIO_CONFIG.name}`;
    } else {
      const app = getAppBySlug(route.slug);
      if (app) {
        document.title =
          route.view === 'privacy'
            ? `${app.policyTitle ?? `Kebijakan Privasi ${app.name}`} — ${STUDIO_CONFIG.name}`
            : `${app.name} — ${STUDIO_CONFIG.name}`;
      }
    }
  }, [route]);

  const navigate = useCallback((target: string) => {
    const path = target.replace(/^#/, '').replace(/\/+$/, '') || '/';
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState(null, '', path);
      setRoute(parsePath(path));
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2200);
  }, []);

  const handleCopy = useCallback(
    (text: string, label: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(label))
          .catch(() => showToast('Gagal menyalin teks'));
      } else {
        try {
          const area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
          showToast(label);
        } catch {
          showToast('Gagal menyalin teks');
        }
      }
    },
    [showToast]
  );

  const currentApp =
    route.view === 'app' || route.view === 'privacy'
      ? getAppBySlug(route.slug)
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FC] text-[#0B1528]">
      <Header route={route} onNavigate={navigate} />

      <main className="flex-1 w-full">
        {route.view === 'home' && <HomePage onNavigate={navigate} />}
        {route.view === 'app' && currentApp && (
          <AppDetailPage
            app={currentApp}
            onNavigate={navigate}
            onCopy={handleCopy}
          />
        )}
        {route.view === 'privacy' && currentApp && (
          <PrivacyPolicyPage app={currentApp} onNavigate={navigate} />
        )}
        {route.view === 'app-ads' && <AppAdsPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <MobileBottomNav route={route} onNavigate={navigate} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#061B49] text-white text-xs sm:text-sm font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
