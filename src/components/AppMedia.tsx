import { useState } from 'react';
import { Gamepad2, Home } from 'lucide-react';
import type { StudioApp } from '../apps/types';

interface AppIconProps {
  app: StudioApp;
  sizeClass?: string;
  radiusClass?: string;
}

export function AppIcon({
  app,
  sizeClass = 'w-14 h-14',
  radiusClass = 'rounded-2xl',
}: AppIconProps) {
  const [failed, setFailed] = useState(false);
  const bgClass = app.iconBgClass || 'bg-[#061B49]';
  const scaleClass = app.iconScaleClass || 'scale-100';

  if (failed) {
    return (
      <div
        className={`${sizeClass} ${radiusClass} ${bgClass} text-white flex items-center justify-center shrink-0`}
        aria-label={`Ikon ${app.name}`}
      >
        {app.kind === 'game' ? (
          <Gamepad2 className="w-7 h-7" aria-hidden="true" />
        ) : (
          <Home className="w-7 h-7" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} ${radiusClass} ${bgClass} overflow-hidden shrink-0 ring-1 ring-black/5`}
    >
      <img
        src={app.icon}
        alt={`Ikon aplikasi ${app.name}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${scaleClass}`}
      />
    </div>
  );
}

interface AppBannerProps {
  app: StudioApp;
  aspectClass?: string;
  className?: string;
}

export function AppBanner({
  app,
  aspectClass = 'aspect-[16/9]',
  className = '',
}: AppBannerProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} ${className} bg-gradient-to-br from-[#0088FF]/15 via-[#E8F1FC] to-[#F5F8FC] flex flex-col items-center justify-center gap-2 text-[#0066CC] p-6`}
        role="img"
        aria-label={`Banner ${app.name}`}
      >
        {app.kind === 'game' ? (
          <Gamepad2 className="w-10 h-10 opacity-80" aria-hidden="true" />
        ) : (
          <Home className="w-10 h-10 opacity-80" aria-hidden="true" />
        )}
        <span className="font-display font-bold text-lg text-[#061B49]">
          {app.name}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} ${className} overflow-hidden bg-[#E7EEF7]`}>
      <img
        src={app.banner}
        alt={`Ilustrasi utama ${app.name}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
