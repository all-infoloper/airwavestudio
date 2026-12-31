import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { STUDIO_CONFIG } from '../apps/config';
import { STUDIO_APPS } from '../apps/registry';
import type { AppKind } from '../apps/types';
import { AppBanner, AppIcon } from './AppMedia';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

type FilterValue = 'all' | AppKind;

export function HomePage({ onNavigate }: HomePageProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleApps =
    filter === 'all'
      ? STUDIO_APPS
      : STUDIO_APPS.filter((app) => app.kind === filter);

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Ambient Airwave Glow */}
      <div
        aria-hidden="true"
        className="airwave-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[540px]"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Clean Minimalist Hero */}
        <section className="pt-12 pb-10 sm:pt-16 sm:pb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0066CC] tracking-wide mb-3">
              Developer Google Play Independen
            </p>
            <h1 className="font-display font-extrabold text-[#061B49] tracking-tight text-balance leading-[1.06] text-[clamp(2.15rem,5vw,3.4rem)]">
              Aplikasi utilitas dan game simulasi dari{' '}
              <span className="text-[#0066CC]">{STUDIO_CONFIG.name}</span>.
            </h1>
            <p className="text-[15px] sm:text-base text-[#42526B] leading-relaxed mt-4 max-w-xl">
              {STUDIO_CONFIG.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="#daftar-aplikasi"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('daftar-aplikasi')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#061B49] hover:bg-[#0066CC] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_10px_24px_-10px_rgba(6,27,73,0.45)] hover:shadow-[0_12px_28px_-10px_rgba(0,102,204,0.5)]"
              >
                Lihat Daftar Aplikasi
              </a>
              <a
                href="/app-ads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app-ads');
                }}
                className="inline-flex items-center justify-center min-h-[46px] px-4 py-2.5 text-sm font-semibold text-[#061B49] hover:text-[#0066CC] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Privasi &amp; app-ads.txt
              </a>
            </div>
          </div>
        </section>

        {/* App Directory */}
        <section
          id="daftar-aplikasi"
          className="pt-8 pb-12 border-t border-[#061B49]/8 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#061B49]">
                Daftar Aplikasi &amp; Game
              </h2>
              <p className="text-sm text-[#42526B] mt-1 tabular-nums">
                {STUDIO_APPS.length} rilis di katalog · Halaman toko, kebijakan privasi, dan tautan Google Play
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori"
              className="inline-flex items-center gap-1 p-1 bg-[#E7EEF7] rounded-xl self-start sm:self-auto"
            >
              {(
                [
                  { value: 'all', label: 'Semua' },
                  { value: 'game', label: 'Game' },
                  { value: 'app', label: 'Aplikasi' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.value)}
                    className={`min-h-[36px] px-3.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#061B49] shadow-sm'
                        : 'text-[#42526B] hover:text-[#061B49]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {visibleApps.map((app) => (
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
                        <span>{app.contentRating}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#42526B] leading-relaxed mt-4 flex-1">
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

                  <div className="mt-3 flex items-center justify-between text-xs text-[#64748B]">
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
                    <span>{app.storageMode}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Studio Description (170+ words) */}
        <section
          id="tentang-studio"
          className="pt-10 pb-12 border-t border-[#061B49]/8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#0066CC] tracking-wide mb-2">
                Tentang Studio
              </p>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#061B49] leading-tight text-balance">
                Ringan, lokal, dan jujur soal privasi.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-[15px] sm:text-base text-[#42526B] leading-[1.75] max-w-[68ch]">
              {STUDIO_CONFIG.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Public Compliance Section */}
        <section className="pt-8 pb-4 border-t border-[#061B49]/8">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#061B49] via-[#092766] to-[#005BB5] rounded-3xl p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-white shadow-[0_20px_50px_-24px_rgba(6,27,73,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#38BDF8]/20 blur-3xl"
            />
            <div className="relative max-w-xl">
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                Kebijakan Privasi &amp; app-ads.txt
              </h2>
              <p className="text-sm sm:text-[15px] text-white/82 leading-relaxed mt-2">
                {STUDIO_CONFIG.name} menerbitkan kebijakan privasi terpisah untuk setiap aplikasi serta menyediakan berkas <code className="font-mono text-[13px] text-white bg-white/14 px-1.5 py-0.5 rounded">/app-ads.txt</code> di domain resmi untuk otorisasi iklan Google AdMob.
              </p>
            </div>

            <div className="relative flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/app-ads.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-white/14 hover:bg-white/22 border border-white/18 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <span>/app-ads.txt</span>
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
