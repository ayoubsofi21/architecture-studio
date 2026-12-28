import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { projects } from './src/data/projects.ts';
import { site } from './src/data/site.ts';

/** Fills %TOKENS% in index.html from src/data/site.ts and writes robots.txt + sitemap.xml. */
function siteMeta(): Plugin {
  const paths = ['/', '/projects', '/studio', '/contact', '/credits', ...projects.map((p) => `/projects/${p.slug}`)];
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replaceAll('%STUDIO_NAME%', site.name.fr).replaceAll('%SITE_URL%', site.url),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n` });
      const urls = paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), siteMeta()] });
