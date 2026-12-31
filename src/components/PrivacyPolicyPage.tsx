import { ArrowLeft, ExternalLink, Mail } from 'lucide-react';
import { STUDIO_CONFIG } from '../apps/config';
import type { StudioApp } from '../apps/types';
import { AppIcon } from './AppMedia';

interface PrivacyPolicyPageProps {
  app: StudioApp;
  onNavigate: (hash: string) => void;
}

export function PrivacyPolicyPage({ app, onNavigate }: PrivacyPolicyPageProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8">
      <div className="mb-6">
        <a
          href={`/apps/${app.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/apps/${app.slug}`);
          }}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke {app.name}</span>
        </a>
      </div>

      <article className="bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-10">
        {/* Document Header */}
        <header className="pb-6 border-b border-slate-900/8">
          <div className="flex items-center gap-4 mb-5">
            <AppIcon
              app={app}
              sizeClass="w-12 h-12 sm:w-14 sm:h-14"
              radiusClass="rounded-xl"
            />
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#0F766E]">
                Kebijakan Privasi Resmi
              </div>
              <div className="text-sm font-semibold text-[#111827]">
                {app.name} · {STUDIO_CONFIG.name}
              </div>
            </div>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] leading-tight">
            {app.policyTitle ?? `Kebijakan Privasi ${app.name}`}
          </h1>

          <div className="mt-3 text-xs sm:text-sm text-[#64748B] flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
            <span>Terakhir diperbarui: {app.lastUpdated}</span>
            <span aria-hidden="true">·</span>
            <span>Nama Aplikasi: {app.name}</span>
          </div>
          <div className="mt-1 text-xs sm:text-[13px] text-[#64748B] font-mono break-all">
            ID Paket: {app.packageName}
          </div>

          <p className="mt-4 text-sm sm:text-[15px] text-[#374151] leading-relaxed">
            {app.policySummary}
          </p>
        </header>

        {/* Policy Body */}
        <div className="divide-y divide-slate-900/6 mt-2">
          {app.policyArticles.map((article) => (
            <section key={article.number} className="py-6">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                {parseInt(article.number, 10)}. {article.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#374151] leading-relaxed mt-2">
                {article.content}
              </p>
              {article.bullets && (
                <ul className="mt-3 space-y-2 pl-5 list-disc text-sm sm:text-[15px] text-[#374151] leading-relaxed">
                  {article.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
              {article.links && article.links.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm sm:text-[15px]">
                  {article.links.map((link) => (
                    <li key={link.url}>
                      <span className="text-[#4B5563]">{link.label}: </span>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0F766E] hover:underline break-all"
                      >
                        {link.url}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Metadata & Contact Footer */}
        <footer className="mt-4 pt-6 border-t border-slate-900/8 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#4B5563]">
            <div>
              <span className="text-[#64748B] block text-xs">Package ID</span>
              <span className="font-mono text-[#111827] break-all">
                {app.packageName}
              </span>
            </div>
            <div>
              <span className="text-[#64748B] block text-xs">Pengembang</span>
              <span className="text-[#111827] font-medium">
                {STUDIO_CONFIG.name}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-2">
            <a
              href={`mailto:${STUDIO_CONFIG.developerEmail}?subject=${encodeURIComponent(
                `Pertanyaan Privasi — ${app.name}`
              )}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Hubungi {STUDIO_CONFIG.developerEmail}</span>
            </a>

            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-[#111827] bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>Buka di Google Play</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </article>
    </div>
  );
}
