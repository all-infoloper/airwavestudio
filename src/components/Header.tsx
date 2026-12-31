import { STUDIO_CONFIG } from '../apps/config';
import { STUDIO_APPS } from '../apps/registry';
import { StudioLogo } from './StudioLogo';

export type Route =
  | { view: 'home' }
  | { view: 'app'; slug: string }
  | { view: 'privacy'; slug: string }
  | { view: 'app-ads' };

interface HeaderProps {
  route: Route;
  onNavigate: (hash: string) => void;
}

export function Header({ route, onNavigate }: HeaderProps) {
  const isHome = route.view === 'home';
  const isAppAds = route.view === 'app-ads';

  // Tampilkan hingga 3 aplikasi langsung di header agar bar tetap satu baris rapi.
  const navApps =
    STUDIO_APPS.length <= 3 ? STUDIO_APPS : STUDIO_APPS.slice(0, 2);
  const hasOverflow = STUDIO_APPS.length > 3;

  const linkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-sm transition-colors duration-150 py-1 ${
      active
        ? 'text-[#0F766E] font-semibold underline underline-offset-8 decoration-2'
        : 'text-[#4B5563] hover:text-[#111827] hover:underline hover:underline-offset-8'
    }`;

  return (
    <header className="w-full bg-white/95 md:sticky md:top-0 z-30 border-b border-slate-900/8 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          aria-label={STUDIO_CONFIG.name}
          className="inline-flex items-center whitespace-nowrap shrink-0 py-1"
        >
          <StudioLogo className="h-9 w-[124px] sm:w-[136px]" />
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={linkClass(isHome)}
          >
            Beranda
          </a>

          {navApps.map((app) => {
            const active =
              (route.view === 'app' || route.view === 'privacy') &&
              route.slug === app.slug;
            return (
              <a
                key={app.slug}
                href={`/apps/${app.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/apps/${app.slug}`);
                }}
                className={linkClass(active)}
              >
                {app.name}
              </a>
            );
          })}

          {hasOverflow && (
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                window.setTimeout(() => {
                  document
                    .getElementById('daftar-aplikasi')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 60);
              }}
              className={linkClass(false)}
            >
              Semua Aplikasi
            </a>
          )}

          <a
            href="/app-ads"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/app-ads');
            }}
            className={linkClass(isAppAds)}
          >
            app-ads.txt
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={`mailto:${STUDIO_CONFIG.developerEmail}`}
            className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Kontak
          </a>
        </div>
      </div>
    </header>
  );
}
