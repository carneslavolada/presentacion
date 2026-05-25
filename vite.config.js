import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Plugin: faq-jsonld
 *
 * Inyecta el bloque schema.org `FAQPage` en index.html leyendo desde
 * `src/data/faqs.json` — la misma fuente que consume la UI.
 *
 * Garantiza una única source of truth: editar faqs.json actualiza
 * tanto la sección visible como el JSON-LD que ven los crawlers
 * (Google, Bing, GPTBot, PerplexityBot, etc.).
 *
 * Funcionamiento:
 *  - En index.html existe el token literal "__FAQ_SCHEMA__" (con
 *    comillas, como string dentro del @graph array).
 *  - El plugin reemplaza ese string-token por el objeto JSON serializado
 *    del FAQPage. Como el reemplazo es de string a objeto literal,
 *    el JSON resultante es válido y minificado.
 *  - En dev: se reinyecta en cada transform; recarga cuando faqs.json
 *    cambia para feedback inmediato.
 */
function faqJsonLdPlugin() {
  const faqsPath = resolve(__dirname, 'src/data/faqs.json');

  function buildFaqSchema() {
    const faqs = JSON.parse(readFileSync(faqsPath, 'utf-8'));
    return {
      '@type': 'FAQPage',
      '@id': 'https://carneslavolada.github.io/presentacion/#faq',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };
  }

  return {
    name: 'faq-jsonld',
    transformIndexHtml(html) {
      const schema = buildFaqSchema();
      // replaceAll por defensa: si el token apareciera más de una vez
      // (por error o documentación), todas se reemplazan de forma
      // consistente.
      return html.replaceAll('"__FAQ_SCHEMA__"', JSON.stringify(schema));
    },
    handleHotUpdate({ file, server }) {
      if (file === faqsPath) {
        server.ws.send({ type: 'full-reload' });
      }
    },
  };
}

// Base path requerido para que assets y rutas funcionen en GitHub Pages
// URL final: https://carneslavolada.github.io/presentacion/
export default defineConfig({
  base: '/presentacion/',
  plugins: [react(), faqJsonLdPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
  server: {
    host: true,
    port: 5173,
  },
});
