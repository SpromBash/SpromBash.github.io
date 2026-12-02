// Portfolio de Tecén · sprombash.github.io (GitHub Pages de usuario: sin `base`).
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cspInlineHashes from "./integrations/csp-inline-hashes.mjs";

export default defineConfig({
  site: "https://sprombash.github.io",
  trailingSlash: "ignore",
  // Español por defecto y sin prefijo. Para añadir inglés: locales: ["es", "en"] y páginas en src/pages/en/.
  i18n: { defaultLocale: "es", locales: ["es"], routing: { prefixDefaultLocale: false } },
  integrations: [
    sitemap({ filter: (page) => !page.includes("/og/") }),
    cspInlineHashes(), // tras security.csp: hashes de los scripts is:inline / define:vars
  ],
  build: { inlineStylesheets: "always" }, // CSS en línea: una petición menos en el primer pintado
  // Content-Security-Policy como <meta> (GitHub Pages no permite cabeceras propias).
  // Astro añade el hash de cada <script> de la página: un script inyectado
  // no tendría hash y el navegador no lo ejecutaría.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // style="--i:N" (escalonado de animaciones) necesita estilos inline; no ejecutan código.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
});
