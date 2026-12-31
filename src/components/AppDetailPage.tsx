import { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  Share2,
} from 'lucide-react';
import { STUDIO_CONFIG } from '../apps/config';
import type { StudioApp } from '../apps/types';
import { AppBanner, AppIcon } from './AppMedia';

interface AppDetailPageProps {
  app: StudioApp;
  onNavigate: (hash: string) => void;
  onCopy: (text: string, label: string) => void;
}

type DetailTab = 'overview' | 'safety' | 'privacy';

export function AppDetailPage({ app, onNavigate, onCopy }: AppDetailPageProps) {
  const [tab, setTab] = useState<DetailTab>('overview');

  const getAppShareUrl = () =>
    `${window.location.origin}/apps/${app.slug}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8">
      {/* Back navigation */}
      <div className="mb-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Daftar Aplikasi</span>
        </a>
      </div>

      {/* Play Store-style Header */}
      <section className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
        <AppIcon
          app={app}
          sizeClass="w-20 h-20 sm:w-24 sm:h-24"
          radiusClass="rounded-[22px]"
        />

        <div className="flex-1 min-w-0">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827] leading-tight">
            {app.name}
          </h1>
          <div className="text-sm text-[#0F766E] font-semibold mt-1">
            {STUDIO_CONFIG.name}
          </div>
          <div className="text-xs sm:text-sm text-[#64748B] mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
            <span>{app.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{app.releaseStatus}</span>
            <span aria-hidden="true">·</span>
            <span>Berisi iklan</span>
          </div>

          {/* Primary Play Store Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 mt-5">
            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>Buka di Google Play</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2.5">
              <a
                href={`/apps/${app.slug}/privacy`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/apps/${app.slug}/privacy`);
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2.5 text-sm font-semibold text-[#111827] bg-white border border-slate-900/12 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>Kebijakan Privasi</span>
              </a>

              <button
                type="button"
                onClick={() => onCopy(getAppShareUrl(), 'Tautan aplikasi disalin')}
                aria-label="Bagikan tautan halaman aplikasi"
                className="inline-flex items-center justify-center min-h-[48px] min-w-[48px] px-3 text-[#4B5563] bg-white border border-slate-900/12 hover:text-[#111827] hover:bg-slate-50 rounded-xl transition-colors cursor-pointer shrink-0"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Play Store Horizontal Specs Strip */}
      <section
        aria-label="Informasi singkat aplikasi"
        className="mt-8 py-4 border-y border-slate-900/8 overflow-x-auto"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 min-w-[280px] tabular-nums">
          <div>
            <div className="text-xs text-[#64748B]">Versi</div>
            <div className="text-sm font-semibold text-[#111827] mt-0.5">
              {app.version}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B]">Rating Konten</div>
            <div className="text-sm font-semibold text-[#111827] mt-0.5">
              {app.contentRating}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B]">Sistem Minimum</div>
            <div className="text-sm font-semibold text-[#111827] mt-0.5">
              {app.androidMin}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B]">Penyimpanan</div>
            <div className="text-sm font-semibold text-[#111827] mt-0.5">
              {app.storageMode}
            </div>
          </div>
        </div>
      </section>

      {/* Banner Preview */}
      <section className="mt-7">
        <div className="rounded-2xl overflow-hidden border border-slate-900/8 bg-white">
          <AppBanner app={app} aspectClass="aspect-[16/9]" />
        </div>
        <p className="text-sm text-[#4B5563] mt-3 leading-relaxed">
          {app.summary}
        </p>
      </section>

      {/* Interactive Content Tabs */}
      <section className="mt-8">
        <div
          role="tablist"
          aria-label="Bagian informasi aplikasi"
          className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-full sm:w-auto sm:inline-flex mb-7"
        >
          {(
            [
              { id: 'overview', label: 'Tentang' },
              { id: 'safety', label: 'Keamanan Data' },
              { id: 'privacy', label: 'Privasi' },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`flex-1 sm:flex-none min-h-[40px] px-4 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111827] shadow-sm'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="space-y-4 max-w-[68ch]">
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Tentang {app.kind === 'game' ? 'game ini' : 'aplikasi ini'}
              </h2>
              {app.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] text-[#374151] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-900/8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827] mb-5">
                Fitur Utama
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {app.features.map((feat) => (
                  <div
                    key={feat.number}
                    className="pb-5 border-b border-slate-900/6 sm:border-b-0 sm:pb-0"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#111827]">
                      {feat.number}. {feat.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed mt-1.5">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Game-specific: Buildings & Transport */}
            {app.buildingGroups && (
              <div className="pt-6 border-t border-slate-900/8">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827] mb-4">
                  Bangunan &amp; Sistem Kota
                </h2>
                <div className="bg-white rounded-2xl border border-slate-900/8 divide-y divide-slate-900/6">
                  {app.buildingGroups.map((group) => (
                    <div
                      key={group.category}
                      className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                    >
                      <div className="sm:w-44 shrink-0 text-sm font-semibold text-[#111827]">
                        {group.category}
                      </div>
                      <div className="text-sm text-[#4B5563] leading-relaxed">
                        {group.items.join(' · ')}
                      </div>
                    </div>
                  ))}
                  {app.transportModes && (
                    <div className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                      <div className="sm:w-44 shrink-0 text-sm font-semibold text-[#111827]">
                        Moda Transportasi
                      </div>
                      <div className="text-sm text-[#4B5563] leading-relaxed">
                        {app.transportModes.join(' · ')}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Homas-specific: Formula Notes */}
            {app.formulaNotes && (
              <div className="pt-6 border-t border-slate-900/8">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827] mb-4">
                  Cara Kerja Estimasi Stok
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {app.formulaNotes.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-2xl border border-slate-900/8 p-5"
                    >
                      <h3 className="text-sm font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <code className="block font-mono text-[12px] sm:text-[13px] text-[#0F766E] bg-[#0F766E]/6 rounded-lg px-3 py-2 mt-3 leading-relaxed">
                        {item.formula}
                      </code>
                      <p className="text-xs sm:text-sm text-[#4B5563] mt-3 leading-relaxed">
                        {item.example}
                      </p>
                    </div>
                  ))}
                </div>
                {app.disclaimer && (
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-4 leading-relaxed max-w-[68ch]">
                    Catatan: {app.disclaimer}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Data Safety Tab */}
        {tab === 'safety' && (
          <div className="bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827]">
              Ringkasan Keamanan Data
            </h2>
            <p className="text-sm text-[#4B5563] mt-2 leading-relaxed max-w-2xl">
              Ringkasan cara {app.name} menangani data di perangkat Anda sesuai standar keterbukaan Google Play Store.
            </p>

            <div className="mt-6 divide-y divide-slate-900/8">
              {app.dataSafety.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <div className="text-sm sm:text-[15px] font-semibold text-[#111827]">
                    {item.title}
                  </div>
                  <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-900/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#64748B] font-mono break-all">
                {app.packageName}
              </div>
              <a
                href={`/apps/${app.slug}/privacy`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/apps/${app.slug}/privacy`);
                }}
                className="text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
              >
                Baca kebijakan privasi lengkap
              </a>
            </div>
          </div>
        )}

        {/* Inline Privacy Summary Tab */}
        {tab === 'privacy' && (
          <div className="bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-8">
            <div className="pb-5 border-b border-slate-900/8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827]">
                {app.policyTitle ?? `Kebijakan Privasi — ${app.name}`}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1 tabular-nums">
                Terakhir diperbarui: {app.lastUpdated}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-[#374151] leading-relaxed mt-5">
              {app.policySummary}
            </p>

            <div className="mt-6 space-y-5">
              {app.policyArticles.slice(0, 4).map((article) => (
                <div key={article.number}>
                  <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                    {parseInt(article.number, 10)}. {article.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed mt-1">
                    {article.content}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-slate-900/8">
              <a
                href={`/apps/${app.slug}/privacy`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/apps/${app.slug}/privacy`);
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Baca Kebijakan Lengkap
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Developer Info */}
      <section className="mt-10 pt-6 border-t border-slate-900/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
        <div>
          <div className="font-semibold text-[#111827]">
            Dukungan Pengembang
          </div>
          <div className="text-[#4B5563] mt-0.5">
            {STUDIO_CONFIG.name} ·{' '}
            <a
              href={`mailto:${STUDIO_CONFIG.developerEmail}`}
              className="text-[#0F766E] hover:underline break-all"
            >
              {STUDIO_CONFIG.developerEmail}
            </a>
          </div>
        </div>
        <div className="font-mono text-xs text-[#64748B] break-all">
          {app.packageName}
        </div>
      </section>
    </div>
  );
}
