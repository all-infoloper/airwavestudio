import { useState } from 'react';
import { STUDIO_CONFIG } from '../apps/config';

interface StudioLogoProps {
  className?: string;
}

export function StudioLogo({ className = 'h-8 w-[124px]' }: StudioLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-display text-lg font-extrabold tracking-tight text-[#061B49] whitespace-nowrap shrink-0">
        {STUDIO_CONFIG.name}
      </span>
    );
  }

  return (
    <span
      className={`${className} relative inline-flex items-center justify-center overflow-hidden shrink-0`}
    >
      <img
        src={STUDIO_CONFIG.logo}
        alt={STUDIO_CONFIG.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-auto max-w-none scale-[1.24] mix-blend-multiply select-none pointer-events-none"
      />
    </span>
  );
}
