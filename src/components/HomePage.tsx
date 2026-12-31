import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { STUDIO_CONFIG } from '../apps/config';
import { STUDIO_APPS } from '../apps/registry';
import type { AppKind } from '../apps/types';
import { AppBanner, AppIcon } from './AppMedia';

interface HomePageProps {
  onNavigate: (hash: string) => void;
}

type FilterValue = 'all' | AppKind;

export function HomePage({ onNavigate }: HomePageProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleApps =
    filter === 'all'
      ? STUDIO_APPS
      : STUDIO_APPS.filter((app) => app.kind === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      {/* Studio Intro Hero */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-12">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-[#0F766E] mb-3">
            Developer Google Play Independen
          </p>
          <h1 className="font-display font-extrabold text-[#111827] tracking-tight text-balance leading-[1.08] text-[clamp(2rem,5vw,3.25rem)]">
            Aplikasi utilitas dan game simulasi dari {STUDIO_CONFIG.name}.
          </h1>
          <p className="text-[15px] sm:text-base text-[#4B5563] leading-relaxed mt-4 max-w-xl">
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
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Lihat Daftar Aplikasi
            </a>
            <a
              href="/app-ads"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/app-ads');
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#111827] hover:text-[#0F766E] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Privasi &amp; app-ads.txt
            </a>
          </div>
        </div>
      </section>

      {/* App Directory */}
      <section
        id="daftar-aplikasi"
        className="pt-6 pb-12 border-t border-slate-900/8 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#111827]">
              Daftar Aplikasi &amp; Game
            </h2>
            <p className="text-sm text-[#4B5563] mt-1 tabular-nums">
              {STUDIO_APPS.length} rilis di katalog · Halaman toko, kebijakan privasi, dan tautan Google Play
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start sm:self-auto"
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
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#111827]'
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
              className="bg-white rounded-2xl border border-slate-900/8 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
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
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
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
                    <h3 className="font-display text-xl font-bold text-[#111827] leading-tight">
                      <a
                        href={`/apps/${app.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/apps/${app.slug}`);
                        }}
                        className="hover:text-[#0F766E] transition-colors"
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

                <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed mt-4 flex-1">
                  {app.shortTagline}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-900/6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`/apps/${app.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/apps/${app.slug}`);
                    }}
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Detail Aplikasi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={app.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-[#111827] bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap shrink-0"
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
                    className="hover:text-[#0F766E] underline underline-offset-4 py-1"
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

      {/* Clean Public Compliance Section */}
      <section className="pt-8 pb-4 border-t border-slate-900/8">
        <div className="bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827]">
              Kebijakan Privasi &amp; app-ads.txt
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed mt-2">
              {STUDIO_CONFIG.name} menerbitkan kebijakan privasi terpisah untuk setiap aplikasi serta menyediakan berkas <code className="font-mono text-[13px] text-[#111827] bg-slate-100 px-1.5 py-0.5 rounded">/app-ads.txt</code> di domain resmi untuk otorisasi iklan Google AdMob.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="/app-ads.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-[#111827] bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap shrink-0"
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
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Lihat Detail
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
