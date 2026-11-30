# DECISIONES.md · portfolio `SPROMbash.github.io`

Decisiones del portfolio y de la alineación de htb-writeups. Las de webforge siguen en `webforge/DECISIONES.md`.

## Qué tomo de cada referencia

Las visité el 2026-11-30 con capturas a 0,3 / 1,2 / 3 / 6 s y durante el scroll (1440 px).

### rive.app: la demo viva
- **Qué vi:** el hero es una demo a pantalla completa (un juego hecho en Rive), no una captura. Debajo, "How to get started" lleva una lista lateral de pasos **01→05** que se iluminan según avanzas, y a la derecha va la demo de cada paso. Frases cortas y seguras ("Direct your agent. Then shape it by hand."). Botones y etiquetas en monoespaciada mayúscula. Hecha con Framer, con 31 `<canvas>` de Rive.
- **Qué tomo:** la **lista de pasos numerados que se ilumina + una terminal que reproduce cada paso**. Es la "demo viva" del último writeup: **01 Recon → 02 Acceso → 03 Escalada → 04 Root**, con datos conceptuales y también los **fallos** reales del writeup en rojo (así se ve el "qué probé y qué falló"). Del tono me quedo con los titulares cortos y afirmativos.
- **Qué no tomo:** Rive. Para lo que necesito (estados de iconos, una terminal) basta con CSS/JS; Rive obliga a diseñar los `.riv` en su editor y añade ~80 KB de runtime WASM. Lo dejo para más adelante si aparece un icono que lo merezca.

### unseen.co: la entrada y el mundo
- **Qué vi:** una puerta de entrada (logo animado + "Enter" / "Enter without audio") y, tras ella, un mundo 3D de render con el cursor como lente, un menú mínimo (Index · Projects · Contact), un botón "World" para explorar y grano de película. Mucho JS de terceros (WordPress + seguimiento).
- **Qué tomo:** la **secuencia de entrada** (en A, un *handshake* `SYN → SYN/ACK → ACK` y el nombre que se descifra; en B, un contador `DECRYPTING… 0–100 %`), que se puede saltar, dura menos de 2 s y no se repite en la sesión. Tomo también el **menú mínimo** convertido en numerado (`01 Inicio · 02 Proyectos · 03 Writeups · 04 Contacto`) y la idea de un **"mundo" que se arrastra**: el mapa de red de A. El **sonido**, apagado por defecto.
- **Qué no tomo:** la puerta que **obliga** a hacer clic para ver contenido (perjudica el criterio de los 5 segundos y el LCP), el render 3D pesado y los rastreadores.

### eszterbial.com: personalidad y tipografía
- **Qué vi:** un cargador que barre la pantalla por **columnas alineadas con la retícula del fondo**, titulares enormes en mayúsculas mezclados con una cursiva, un **sello giratorio** ("View all projects"), una carita como cursor, un tema claro/oscuro y textos con humor. Usa **GSAP 3.12 + ScrollTrigger + Lenis**, el mismo stack que propones.
- **Qué tomo:** el **barrido por columnas** al terminar el cargador (en B), los **titulares gigantes en mayúsculas**, el **sello giratorio**, que en B dice "Sin flags · sin hashes · sin contraseñas" (es verdad y tiene gracia), la **marquesina** con las técnicas reales de los writeups y el humor en la terminal (`whoami`, `sudo`).
- **Qué no tomo:** la cursiva con serifa. Rompería la continuidad con htb-writeups (Space Grotesk + IBM Plex + JetBrains Mono). El contraste lo pongo con el ámbar y el texto hueco (*outline*).

## Decisiones asumidas

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-11-30 | Carpeta local `proyectos/SPROMbash.github.io/` **sin `git init`** ni repo en GitHub | Las reglas: nada en GitHub sin tu OK |
| 2026-11-30 | Idioma: **español por defecto**, estructura preparada para `/en/` | Es tu opción por defecto y coincide con lo decidido para htb-writeups (interfaz en español, writeups en inglés) |
| 2026-11-30 | El sistema compartido **reutiliza tal cual** los tokens de htb-writeups (bloque 1) y solo **añade** tokens (bloque 2) | Así htb-writeups no cambia de aspecto al adoptarlo |
| 2026-11-30 | Mapa "3D" de A en **Canvas 2D con proyección en perspectiva** (~5 KB) en lugar de three.js (~170 KB gz) | Para una decena de nodos no hace falta WebGL. Mantiene Lighthouse móvil ≥ 90 (A: 96) |
| 2026-11-30 | B **sin GSAP**: IntersectionObserver + Web Animations API + CSS; solo Lenis | Misma sensación con 177 KB en total frente a 298 KB de A |
| 2026-11-30 | El sonido de A se **genera con Web Audio** (un zumbido grave), sin archivos | Cero bytes hasta que lo activas; apagado por defecto |
| 2026-11-30 | La intro está en el HTML con `hidden` y solo la muestra JS | Sin JS o con `reduced-motion` no aparece nunca; el contenido siempre está debajo |
| 2026-11-30 | Demo viva de **Oopsie**: el writeup más reciente (2026-11-28), con contraseñas e IDs tapados (`███`) y `$TARGET` en lugar de IP | Las reglas: sin flags, contraseñas ni IPs |
| 2026-11-30 | **PeakPerformance** e **Inventario-DAD** entran como **tarjetas pequeñas** en "Otros proyectos" | Sus README dan para una tarjeta digna: PBKDF2 con sal y 120 000 iteraciones, consultas parametrizadas, wireframes en Figma, JavaFX + Hibernate |
| 2026-11-30 | Cenco-Website se presenta como **"propuesta personal, no desplegada"** | Lo dice su README; no hay que dar a entender que es un cliente |
| 2026-11-30 | Sin correo en el contacto (solo LinkedIn y GitHub) `[MARCADOR: email opcional]` | No me has dado uno para publicar |
| 2026-11-30 | Licencias comprobadas en npm: GSAP 3.15.1 "Standard no-charge license" (gratis, uso comercial incluido, desde que Webflow liberó GSAP), Lenis 1.3.29 MIT, three 0.187 MIT, Rive runtime 2.55 MIT, Astro 7.4.13 MIT | Lo pediste: todo es de uso gratuito |
| 2026-11-30 | Prototipos en HTML estático con scripts clásicos (no módulos) | Se abren con doble clic (`file://`) sin servidor |

## Fase 2 · construcción (elecciones de Tecén: B + titular descifrado + "El mapa" en diferido; textos aprobados con dos cambios)

### Qué tomo de superlist.craftedbygc.com
Visitada el 2026-11-30 con capturas durante el scroll. Cada sección es una "diapositiva" de pantalla completa, con el **título fijo a la izquierda mientras el contenido avanza a la derecha**, transiciones de **cuña diagonal** entre fondos, un objeto protagonista por sección y el menú que marca dónde estás. No fuerza el scroll (sin `scroll-snap`). → Secciones `.slide` de al menos 100svh, columnas `split` con `position: sticky` (sin JS), fondos alternos con una cuña que se aplana al entrar (CSS scroll-driven, `animation-timeline: view()`, y estática donde no hay soporte) y menú con la sección activa. Sin scroll forzado: tranquilo.

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-11-30 | Astro 7.4.13 **sin Tailwind**: CSS propio con los tokens compartidos | Una dependencia menos; los tokens ya dan todo el sistema |
| 2026-11-30 | El sello va al **pie** y a `/como-esta-hecha/` (página nueva); **sin sonido** | Pedido por Tecén |
| 2026-11-30 | swarmhound: etiqueta **"En desarrollo · privado"**, sin enlace | Pedido por Tecén |
| 2026-11-30 | Máquinas: la build descarga `https://sprombash.github.io/htb-writeups/machines.json` (formato v1: `slug, title, os, difficulty, platform, date, techniques[], url`) y, si falla, usa `src/data/machines.cache.json` | Una sola fuente; el build nunca se rompe. Hoy usa la copia, porque htb-writeups publicará el JSON en la fase 3 |
| 2026-11-30 | Cron diario a las 05:17 UTC + `workflow_dispatch`; **sin `repository_dispatch`** | Aprobado por Tecén |
| 2026-11-30 | Demos vivas escritas a mano en `src/data/demos.ts` (hoy, Oopsie). Si la máquina más reciente no tiene demo, se genera una **automática** con sus técnicas | El último writeup siempre aparece, aunque nadie haya escrito su demo |
| 2026-11-30 | Menú y pie salen de `design-tokens/nav.json`; en el portfolio, `/htb-writeups/` se convierte en URL absoluta | Mismo menú en las dos webs; el verificador no lo marca como enlace roto |
| 2026-11-30 | Tema claro/oscuro con la **misma clave `theme`** de localStorage que htb-writeups | Mismo dominio: el tema elegido se mantiene al pasar de una web a otra |
| 2026-11-30 | `@view-transition { navigation: auto }` (transición entre páginas sin JS); desactivada con reduced-motion | Cuando htb-writeups lo active en la fase 3, el paso entre webs será un fundido |
| 2026-11-30 | La terminal es **siempre oscura**, también en el tema claro | Se espera así y mantiene el contraste de los colores ✓/✗ |
| 2026-11-30 | Lenis solo con puntero fino (escritorio) y sin reduced-motion; en móvil, el scroll nativo | El scroll nativo del móvil es mejor; ahorra 21 KB |
| 2026-11-30 | Mapa: `import()` dinámico al acercarse a la sección; quieto con reduced-motion o en móviles de 4 núcleos o menos; etiquetas que cambian de lado si no caben | Carga diferida y versión ligera, como pedía el encargo |
| 2026-11-30 | Hueco "Próxima web" como invitación ("¿Lo hablamos?") que lleva a contacto | Hueco preparado sin inventar un proyecto |
| 2026-11-30 | Principios de "Cómo trabajo" redactados por mí a partir de tus writeups (secciones Mistakes, Defense) y de htb-scaffolder `[REVISAR]` | No estaban en los textos aprobados |
| 2026-11-30 | `webforge/scripts/check-site.mjs` corregido: fallaba si una auditoría de Lighthouse no traía una lista de elementos | Error real encontrado al verificar el portfolio |

## Fase 3 · alinear htb-writeups (rama `portfolio-align`)

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-11-30 | La rama sale de `fix-mobile-hero` (PR #2, aún abierto), no de `main` | Si fusionas el #2 antes, el PR nuevo no tendrá conflictos; si no, lo incluye |
| 2026-11-30 | "La web publicada sigue en la versión antigua": **ya no es así**. Pages se despliega con GitHub Actions y publica la versión Astro desde el PR #1 (comprobado en la web y en `gh api …/pages`) | Lo pedía el punto 3; no hacía falta cambiar nada |
| 2026-11-30 | `web/design-tokens/` = copia de la fuente del portfolio; `src/styles/theme.css` (generado por webforge) se borra | Los valores del bloque oscuro y claro son idénticos (solo cambian comentarios): nada cambia de color |
| 2026-11-30 | `npm run sync:design` (+ `--local` y `--check`); en el CI, `--check` **avisa sin fallar** | Hasta que exista el repo del portfolio, la fuente da 404; no debe romper el despliegue |
| 2026-11-30 | Menú principal compartido con URLs absolutas a sprombash.github.io; franja secundaria "htb-writeups / Máquinas · Etiquetas · Herramientas · Sobre mí" | Mismo menú que el portfolio, sin perder las secciones propias de esta web |
| 2026-11-30 | Estadísticas solo con **≥ 10 máquinas o más de una dificultad** (calculado en la build); si no, "Técnicas aprendidas", con cada técnica enlazada a la rejilla filtrada | Pedido por Tecén; aparecen solas cuando haya datos |
| 2026-11-30 | Hero: "MÁQUINA A MÁQUINA" en el estilo de exhibición del portfolio, una frase y dos botones (Ver máquinas · Conóceme → portfolio) | Hero más corto y sin hueco en pantallas anchas (comprobado a 1440 y 1920 px) |
| 2026-11-30 | La nota "sin flags, hashes ni contraseñas" pasa al **pie** (con el sello) y a "Cómo está hecha esta web" | Pedido por Tecén |
| 2026-11-30 | **Idioma:** interfaz en español y writeups en inglés (como se decidió), con la diferencia **visible**: etiqueta EN en cada tarjeta y en el enlace del último writeup, y "Writeup en inglés" en la cabecera de cada writeup (que ya llevaba `lang="en"`) | Coherencia sin traducir los writeups; explicado también en "Cómo está hecha" |
| 2026-11-30 | Nombre `Tecén Díaz Quintana` y alias `SPROMbash` en toda la web; rol "Seguridad ofensiva · desarrollo web" (fuera "perfil junior" y el `[REVISAR]`) | Coherente con el portfolio y con tu indicación de no poner títulos |
| 2026-11-30 | Botones en forma de píldora con el relleno del portfolio, y títulos de sección en mayúsculas de exhibición | Que las dos webs se sientan como una |
| 2026-11-30 | `@view-transition { navigation: auto }` en las dos webs | Fundido al pasar de una a otra (mismo origen), sin JS |
| 2026-11-30 | `scripts/compare-live.mjs` arreglado: buscaba `sitemap.xml` (MkDocs) y, con Astro, comprobaba **0 URLs** sin avisar. Ahora prueba `sitemap-0.xml` y falla si no encuentra URLs | Error real: el script daba por buena una comparación vacía |

## Fase 4 · publicación

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-11-30 | Repo **público** `SPROMbash/SPROMbash.github.io`; Pages con `build_type=workflow`, configurado **antes** del primer push | Así la primera ejecución ya publica (build 30 s + despliegue 10 s) |
| 2026-11-30 | `capturas/` fuera del repo (`.gitignore`): 32 MB de capturas de trabajo; `prototipos/` sí entra (348 KB) | El repo queda ligero; los prototipos enseñan el proceso |
| 2026-11-30 | `.gitattributes` con `eol=lf` | Windows convertía a CRLF; `sync:design` compara archivos y el repo debe tener LF |
| 2026-11-30 | El README de htb-writeups (en inglés, como el resto del repo) se añade al PR #3 | Así se fusiona junto con el cambio que documenta |
