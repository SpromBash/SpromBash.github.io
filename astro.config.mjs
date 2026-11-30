// Portfolio de Tecén · sprombash.github.io (GitHub Pages de usuario: sin `base`).
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sprombash.github.io",
  trailingSlash: "ignore",
  // Español por defecto y sin prefijo. Para añadir inglés: locales: ["es", "en"] y páginas en src/pages/en/.
  i18n: { defaultLocale: "es", locales: ["es"], routing: { prefixDefaultLocale: false } },
  integrations: [sitemap({ filter: (page) => !page.includes("/og/") })],
  build: { inlineStylesheets: "always" }, // CSS en línea: una petición menos en el primer pintado
});
