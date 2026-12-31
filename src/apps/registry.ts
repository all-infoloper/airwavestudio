import type { StudioApp } from './types';

// Otomatis memuat semua file aplikasi di folder src/apps/*.ts
// kecuali types.ts, config.ts, registry.ts, dan file berawalan garis bawah (_).
const appModules = import.meta.glob<StudioApp>(
  ['./*.ts', '!./types.ts', '!./config.ts', '!./registry.ts', '!./_*.ts'],
  {
    eager: true,
    import: 'default',
  }
);

export const STUDIO_APPS: StudioApp[] = Object.values(appModules)
  .filter((app): app is StudioApp => Boolean(app && app.slug && app.name))
  .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'id'));

export function getAppBySlug(slug: string): StudioApp | undefined {
  return STUDIO_APPS.find((app) => app.slug === slug);
}
