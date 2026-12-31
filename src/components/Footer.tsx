import { STUDIO_CONFIG } from '../apps/config';
import { STUDIO_APPS } from '../apps/registry';
import { StudioLogo } from './StudioLogo';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (hash: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <footer className="w-full border-t border-[#061B49]/8 bg-white mt-20 pb-20 md:pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center">
            <StudioLogo className="h-9 w-[138px]" />
          </div>
          <p className="text-sm text-[#42526B] mt-1.5 leading-relaxed">
            {STUDIO_CONFIG.tagline}
          </p>
          <a
            href={`mailto:${STUDIO_CONFIG.developerEmail}`}
            className="inline-block text-sm font-medium text-[#0066CC] hover:underline mt-2 break-all"
          >
            {STUDIO_CONFIG.developerEmail}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
          {STUDIO_APPS.map((app) => (
            <div key={app.slug} className="contents">
              <a
                href={`/apps/${app.slug}`}
                onClick={go(`/apps/${app.slug}`)}
                className="text-[#42526B] hover:text-[#061B49] py-1"
              >
                {app.name}
              </a>
              <a
                href={`/apps/${app.slug}/privacy`}
                onClick={go(`/apps/${app.slug}/privacy`)}
                className="text-[#42526B] hover:text-[#061B49] py-1"
              >
                Privasi {app.name}
              </a>
            </div>
          ))}
          <a
            href="/app-ads"
            onClick={go('/app-ads')}
            className="text-[#42526B] hover:text-[#061B49] py-1"
          >
            app-ads.txt
          </a>
          <a
            href={`mailto:${STUDIO_CONFIG.developerEmail}`}
            className="text-[#42526B] hover:text-[#061B49] py-1"
          >
            Email Dukungan
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 border-t border-[#061B49]/6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#64748B]">
        <span>
          © {STUDIO_CONFIG.year} {STUDIO_CONFIG.name}. Hak cipta dilindungi.
        </span>
        <span>Diperbarui {STUDIO_CONFIG.lastUpdated}</span>
      </div>
    </footer>
  );
}
