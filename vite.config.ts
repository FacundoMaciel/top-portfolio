import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { profile } from './src/data/profile';
import { es } from './src/i18n/es';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Completa los {{PLACEHOLDERS}} de index.html con los datos del portfolio,
 * así título, descripción y Open Graph salen de una única fuente (es.ts / profile.ts).
 */
function siteMeta(): Plugin {
  const vars: Record<string, string> = {
    TITLE: es.meta.title,
    DESCRIPTION: es.meta.description,
    SITE_URL: profile.siteUrl,
    AUTHOR: profile.name,
  };

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return html.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
        key in vars ? escapeHtml(vars[key]) : match
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [siteMeta(), react(), tailwindcss()],
});
