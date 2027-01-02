import { ArrowRight, ExternalLink } from 'lucide-react';
import { STUDIO_CONFIG } from '../apps/config';
import { STUDIO_APPS } from '../apps/registry';
import { AppBanner, AppIcon } from './AppMedia';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Ambient Airwave Glow */}
      <div
        aria-hidden="true"
        className="airwave-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[460px]"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Minimal Hero */}
        <section className="pt-12 pb-10 sm:pt-16 sm:pb-12">
          <div className="max-w-xl">
            <h1 className="font-display font-extrabold text-[#061B49] tracking-tight text-balance leading-[1.08] text-[clamp(2.1rem,5vw,3.35rem)]">
              {STUDIO_CONFIG.tagline}
            </h1>
            <p className="text-[15px] sm:text-base text-[#42526B] leading-relaxed mt-3.5 max-w-lg">
              {STUDIO_CONFIG.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href="#daftar-aplikasi"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('daftar-aplikasi')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#061B49] hover:bg-[#0066CC] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_10px_24px_-12px_rgba(6,27,73,0.45)] hover:shadow-[0_12px_26px_-12px_rgba(0,102,204,0.5)]"
              >
                Daftar Aplikasi
              </a>
              <a
                href="/app-ads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app-ads');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-3 py-2 text-sm font-semibold text-[#061B49] hover:text-[#0066CC] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Privasi &amp; app-ads.txt
              </a>
            </div>
          </div>
        </section>

        {/* Project Cards */}
        <section
          id="daftar-aplikasi"
          className="pt-8 pb-10 border-t border-[#061B49]/8 scroll-mt-20"
        >
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#061B49]">
              Proyek
            </h2>
            <span className="text-xs sm:text-sm text-[#64748B] tabular-nums">
              {STUDIO_APPS.length} item · On going
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {STUDIO_APPS.map((app) => (
              <article
                key={app.slug}
                className="airwave-card-glow bg-white rounded-2xl border border-[#061B49]/9 overflow-hidden flex flex-col"
              >
                <a
                  href={`/apps/${app.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/apps/${app.slug}`);
                  }}
                  className="block group focus-visible:outline-offset-[-2px]"
                >
                  <div className="overflow-hidden">
                    <AppBanner
                      app={app}
                      aspectClass="aspect-[16/9]"
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-start gap-4">
                    <AppIcon
                      app={app}
                      sizeClass="w-14 h-14 sm:w-16 sm:h-16"
                      radiusClass="rounded-2xl"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl font-bold text-[#061B49] leading-tight">
                        <a
                          href={`/apps/${app.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/apps/${app.slug}`);
                          }}
                          className="hover:text-[#0066CC] transition-colors"
                        >
                          {app.name}
                        </a>
                      </h3>
                      <div className="text-xs sm:text-[13px] text-[#64748B] mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
                        <span>{app.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>v{app.version}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.releaseStatus}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#42526B] leading-relaxed mt-3.5 line-clamp-2 flex-1">
                    {app.shortTagline}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#061B49]/7 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`/apps/${app.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/apps/${app.slug}`);
                      }}
                      className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#061B49] hover:bg-[#0066CC] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Detail Aplikasi</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-[#061B49] bg-[#EEF4FB] hover:bg-[#DCE9F8] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Google Play</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[#64748B]">
                    <a
                      href={`/apps/${app.slug}/privacy`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/apps/${app.slug}/privacy`);
                      }}
                      className="hover:text-[#0066CC] underline underline-offset-4 py-1"
                    >
                      Kebijakan Privasi
                    </a>
                    <span className="font-medium text-[#42526B]">
                      On going
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Compact Public Compliance Card */}
        <section className="pt-4 pb-4">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#061B49] via-[#092766] to-[#005BB5] rounded-2xl p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-white shadow-[0_18px_40px_-24px_rgba(6,27,73,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#38BDF8]/20 blur-3xl"
            />
            <div className="relative max-w-md">
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight">
                Kebijakan Privasi &amp; app-ads.txt
              </h2>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mt-1.5">
                Tautan kebijakan privasi setiap aplikasi dan berkas otorisasi Google AdMob resmi.
              </p>
            </div>

            <div className="relative flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/app-ads.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-white/14 hover:bg-white/22 border border-white/18 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <span>app-ads.txt</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="/app-ads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app-ads');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-semibold text-[#061B49] bg-white hover:bg-[#EAF3FF] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Detail
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
