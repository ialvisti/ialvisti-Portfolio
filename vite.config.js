import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { renderPage } from './src/render/page.js';
import { site, locales } from './src/content/site.js';

const root = (path) => fileURLToPath(new URL(path, import.meta.url));

// index.html y en/index.html solo llevan un marcador <!-- page:xx -->.
// Este plugin lo sustituye por el documento completo antes de que Vite procese
// sus recursos, así ambas páginas salen prerenderizadas desde los mismos datos.
function portfolioPages() {
  return {
    name: 'portfolio-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const match = html.match(/<!--\s*page:(\w+)\s*-->/);
        return match ? renderPage(match[1]) : html;
      },
    },
    generateBundle() {
      const pages = Object.values(locales);
      const alternates = pages
        .map((p) => `    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${site.url}${p.path}"/>`)
        .join('\n');
      const urls = pages
        .map((p) => `  <url>\n    <loc>${site.url}${p.path}</loc>\n${alternates}\n  </url>`)
        .join('\n');

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [portfolioPages()],
  build: {
    target: 'es2020',
    rolldownOptions: {
      input: {
        en: root('./index.html'),
        es: root('./es/index.html'),
        legacyEn: root('./en/index.html'),
      },
    },
  },
});
