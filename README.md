# sprombash.github.io

Portfolio de **Tecén Díaz Quintana** (SPROMbash): seguridad ofensiva, herramientas propias y desarrollo web.

🌐 **https://sprombash.github.io** · writeups en **https://sprombash.github.io/htb-writeups/** ([repo](https://github.com/SPROMbash/htb-writeups))

Las dos webs comparten el sistema de diseño, el menú y el pie (`design-tokens/`), así que se ven como una sola.

## Stack

- **Astro 7**: web estática, sin frameworks de cliente. JavaScript propio: unos 15 KB.
- **CSS propio** sobre los tokens compartidos (OKLCH, tema claro y oscuro).
- **Lenis** (scroll suave, solo en escritorio) y un mapa de red en Canvas 2D que se carga solo cuando llegas a él.
- **GitHub Actions → GitHub Pages**: se despliega en cada push y **cada día a las 05:17 UTC**.
- Fuentes autoalojadas (OFL), sin cookies ni rastreadores. Respeta `prefers-reduced-motion`.

## Desarrollo

```bash
npm ci
npm run dev      # http://localhost:4321  (añade ?intro para volver a ver la carga)
npm run build    # genera dist/
npx astro check  # tipos y plantillas
```

Node ≥ 22.23.

## Cómo se actualiza

| Quiero… | Dónde |
|---|---|
| **Añadir un writeup** | No se toca este repo: se publica en `htb-writeups` y aparece aquí solo en la siguiente reconstrucción diaria (o al momento con *Actions → Deploy site → Run workflow*) |
| **Añadir o cambiar un proyecto** | `src/site.ts` → `tools`, `webs` u `others` (nombre, resumen, detalles, stack, repo, demo) |
| Cambiar los textos (hero, sobre mí, contacto, cómo trabajo, stack) | `src/site.ts` → `texts`, `principles`, `stack` |
| Escribir la demo viva de un writeup | `src/data/demos.ts` (4 pasos; sin IPs, flags ni credenciales). Si no hay demo, se genera una con las técnicas |
| Cambiar colores, fuentes o el menú **de las dos webs** | `design-tokens/` → push aquí → en htb-writeups, `npm run sync:design` |
| Regenerar la imagen para compartir (`public/og.png`) | La página `/og/` se captura con `webforge/scripts/check-site.mjs` |

### Cómo llegan los writeups

En cada build, `src/lib/machines.ts` descarga `https://sprombash.github.io/htb-writeups/machines.json`. Si falla, usa la copia de reserva `src/data/machines.cache.json`, así que el build nunca se rompe. La copia se refresca con:

```bash
npm run sync:machines                            # desde la web publicada
npm run sync:machines -- --local ../htb-writeups # desde el repo local
```

## Estructura

```
design-tokens/   tokens.css + nav.json compartidos con htb-writeups
src/site.ts      todo el contenido (proyectos, textos, stack)
src/components/  secciones (Hero, About, Projects, Writeup, MapSection…)
src/scripts/     intro, terminal, mapa de red, utilidades
src/data/        demos de writeups + copia de reserva de las máquinas
prototipos/      prototipos de la fase de diseño (no se publican)
PROPUESTA.md     propuesta de diseño · DECISIONES.md: decisiones tomadas
```
