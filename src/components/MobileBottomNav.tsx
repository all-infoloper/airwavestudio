import { Gamepad2, Home, ShieldCheck, LayoutGrid } from 'lucide-react';
import { STUDIO_APPS } from '../apps/registry';
import type { Route } from './Header';

interface MobileBottomNavProps {
  route: Route;
  onNavigate: (hash: string) => void;
}

export function MobileBottomNav({ route, onNavigate }: MobileBottomNavProps) {
  const featuredApps = STUDIO_APPS.slice(0, 2);

  const items = [
    {
      label: 'Beranda',
      hash: '/',
      active: route.view === 'home',
      Icon: LayoutGrid,
    },
    ...featuredApps.map((app) => ({
      label: app.name,
      hash: `/apps/${app.slug}`,
      active:
        (route.view === 'app' || route.view === 'privacy') &&
        route.slug === app.slug,
      Icon: app.kind === 'game' ? Gamepad2 : Home,
    })),
    {
      label: 'AdMob',
      hash: '/app-ads',
      active: route.view === 'app-ads',
      Icon: ShieldCheck,
    },
  ];

  const colClass =
    items.length === 3
      ? 'grid-cols-3'
      : items.length === 2
        ? 'grid-cols-2'
        : 'grid-cols-4';

  return (
    <nav
      aria-label="Navigasi bawah seluler"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/92 backdrop-blur-md border-t border-[#061B49]/10 pb-safe"
    >
      <div className={`grid ${colClass} h-14`}>
        {items.map(({ label, hash, active, Icon }) => (
          <a
            key={hash}
            href={hash}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(hash);
            }}
            className={`flex flex-col items-center justify-center min-h-[44px] gap-0.5 px-1 text-[11px] transition-colors whitespace-nowrap shrink-0 ${
              active
                ? 'text-[#0066CC] font-semibold'
                : 'text-[#64748B] font-medium hover:text-[#061B49]'
            }`}
            aria-current={active ? 'page' : undefined}
          >
            <Icon
              className="w-5 h-5"
              strokeWidth={active ? 2.2 : 1.75}
              aria-hidden="true"
            />
            <span className="truncate max-w-full">{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
