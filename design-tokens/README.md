# design-tokens

Sistema de diseño **compartido** por las dos webs del dominio:

| Web | Repo | Cómo lo usa |
|---|---|---|
| `sprombash.github.io` | `SPROMbash.github.io` (este) | Fuente canónica: `src/styles/global.css` importa `tokens.css` y `src/site.ts` lee `nav.json` |
| `sprombash.github.io/htb-writeups/` | `htb-writeups` | Copia en `web/design-tokens/`, actualizada con `npm run sync:design` (fase 3) |

## Archivos

- **`tokens.css`**: colores (oscuro y claro), fuentes, radios, espaciado, movimiento y retícula de puntos. El bloque 1 es idéntico al estilo "grafito" de htb-writeups; el bloque 2 son añadidos del portfolio.
- **`nav.json`**: menú numerado (`01 Inicio · 02 Proyectos · 03 Writeups · 04 Contacto`), redes y pie. Las rutas son absolutas desde la raíz del dominio.

## Cambiar algo

1. Edita el archivo **aquí** (nunca en la copia de htb-writeups).
2. Haz push del portfolio.
3. En htb-writeups: `npm run sync:design`, y después revisión, commit y push. Su CI avisa si la copia no coincide con la de aquí.

**Por qué una copia y no cargar el CSS en vivo:** así un fallo de despliegue de una web no rompe la otra, y htb-writeups se desarrolla sin depender de internet.
