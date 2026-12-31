import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function getAppSlugs(rootDir: string): string[] {
  const appsDir = path.resolve(rootDir, 'src/apps');
  if (!fs.existsSync(appsDir)) {
    return [];
  }
  const ignored = new Set(['types.ts', 'config.ts', 'registry.ts']);
  const slugs: string[] = [];
  for (const file of fs.readdirSync(appsDir)) {
    if (!file.endsWith('.ts') || file.startsWith('_') || ignored.has(file)) {
      continue;
    }
    const content = fs.readFileSync(path.join(appsDir, file), 'utf-8');
    const match = content.match(/slug:\s*['"]([^'"]+)['"]/);
    if (match?.[1]) {
      slugs.push(match[1]);
    }
  }
  return slugs;
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and generates clean static route HTML files
      // (plus 404.html) so GitHub Pages serves /apps/<slug> without #.
      {
        name: 'copy-assets-and-static-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

          // Fallback SPA shell
          fs.writeFileSync(path.join(distDir, '404.html'), indexHtml, 'utf-8');

          // Generate static HTML entry points for every clean route (HTTP 200 OK)
          const routePaths = ['/app-ads'];
          for (const slug of getAppSlugs(__dirname)) {
            routePaths.push(`/apps/${slug}`);
            routePaths.push(`/apps/${slug}/privacy`);
          }
          for (const routePath of routePaths) {
            const targetDir = path.join(distDir, routePath.replace(/^\/+/, ''));
            fs.mkdirSync(targetDir, {recursive: true});
            fs.writeFileSync(path.join(targetDir, 'index.html'), indexHtml, 'utf-8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
