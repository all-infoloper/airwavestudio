import { ArrowLeft, ExternalLink, Mail } from 'lucide-react';
import { STUDIO_CONFIG } from '../apps/config';
import { STUDIO_APPS } from '../apps/registry';

interface AppAdsPageProps {
  onNavigate: (hash: string) => void;
}

export function AppAdsPage({ onNavigate }: AppAdsPageProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8">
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
          <span>Kembali ke Beranda</span>
        </a>
      </div>

      <section className="max-w-2xl">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
          Transparansi Iklan &amp; Privasi
        </h1>
        <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed mt-3">
          Informasi resmi otorisasi inventaris iklan Google AdMob (<code className="font-mono text-[13px] text-[#111827] bg-slate-200/60 px-1.5 py-0.5 rounded">app-ads.txt</code>) serta tautan kebijakan privasi seluruh aplikasi dan game {STUDIO_CONFIG.name}.
        </p>
      </section>

      {/* Public app-ads.txt Reference */}
      <section className="mt-8 bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#111827]">
              Berkas app-ads.txt Resmi
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Tersedia langsung di root domain sesuai standar IAB Tech Lab dan Google AdMob.
            </p>
          </div>
          <a
            href="/app-ads.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <span>Buka /app-ads.txt</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Public directory of all app privacy policies */}
      <section className="mt-6 bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-7">
        <h2 className="font-display text-lg sm:text-xl font-bold text-[#111827]">
          Kebijakan Privasi per Aplikasi
        </h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Daftar dokumen kebijakan privasi aktif untuk setiap rilis {STUDIO_CONFIG.name}.
        </p>

        <div className="mt-5 divide-y divide-slate-900/8">
          {STUDIO_APPS.map((app) => (
            <div
              key={app.slug}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-sm sm:text-[15px] font-bold text-[#111827]">
                  {app.name}
                </div>
                <div className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                  {app.categoryLabel} · Versi {app.version} · Diperbarui {app.lastUpdated}
                </div>
              </div>
              <a
                href={`/apps/${app.slug}/privacy`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/apps/${app.slug}/privacy`);
                }}
                className="inline-flex items-center min-h-[40px] text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
              >
                Baca Kebijakan
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mt-6 bg-white rounded-2xl border border-slate-900/8 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827]">
            Kontak Pengembang
          </h2>
          <p className="text-sm text-[#4B5563] mt-1">
            Pertanyaan terkait privasi, iklan, atau dukungan aplikasi dapat dikirim melalui email resmi kami.
          </p>
        </div>
        <a
          href={`mailto:${STUDIO_CONFIG.developerEmail}`}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 text-sm font-semibold text-[#111827] bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>{STUDIO_CONFIG.developerEmail}</span>
        </a>
      </section>
    </div>
  );
}
