# Fase 1 · Propuesta de diseño

Prototipos: abre `prototipos/index.html` con doble clic. La intro sale una vez por sesión; para volver a verla, añade `?intro` a la dirección.

## 1. Sistema de diseño compartido (`design-tokens/tokens.css`)

**Bloque 1, extraído de htb-writeups** (`web/src/styles/theme.css`, estilo "grafito"). No cambia nada visible en los writeups.

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` / `surface` / `surface-2` | oklch 0.17 / 0.205 / 0.245, tono 255 | Fondo azul grafito y superficies |
| `--color-accent` | oklch(0.80 0.15 75) | Ámbar: acento, botones y foco |
| `--color-success` / `danger` / `insane` | verde 155 / rojo 25 / magenta 320 | Dificultades; en la terminal, ✓ y ✗ |
| Fuentes | **Space Grotesk** (titulares), **IBM Plex Sans** (texto), **JetBrains Mono** (etiquetas) | OFL-1.1, autoalojadas |
| Radios | 4 / 8 / 12 / píldora | |
| Ritmo | `--section-y: clamp(4rem, 8vw, 8rem)`, contenedor 72rem | |
| Tema claro | Bloque `[data-theme="light"]` completo | Ya existe; el portfolio lo hereda |

**Bloque 2, añadidos del portfolio:** escala de exhibición (`--text-display-xl/lg/md`, peso 700, tracking −0,045em), etiquetas meta, movimiento (`--ease-expo`, `--duration-reveal`, `--stagger`), la **retícula de puntos** como token (`--grid-dot`, `--grid-size: 24px`), un fondo de terminal y capas z.

**Cómo lo comparten los dos repos** (para la fase 2, propuesta): la fuente canónica vive en el repo del portfolio (`design-tokens/`). htb-writeups guarda una copia que se actualiza con `npm run sync:design`, que la descarga de `raw.githubusercontent.com`, y un paso de CI avisa si las dos copias difieren. El **menú y el pie** salen de un `nav.json` en esa misma carpeta, así que cambian a la vez en las dos webs.
*Por qué no cargar el CSS en vivo desde el portfolio:* las dos webs están en el mismo dominio, pero entonces un fallo de despliegue de una rompería la otra, y el desarrollo local de htb-writeups dependería de internet.

## 2. Estructura del portfolio (en orden)

| # | Sección | Propósito |
|---|---|---|
| 0 | **Intro** (opcional, menos de 2 s, se puede saltar, una vez por sesión) | Primer impacto, sin tapar el contenido |
| 01 | **Hero**: quién, qué y dos botones (Proyectos / Writeups) | El criterio de los 5 segundos |
| — | **Marquesina de técnicas** (sale sola de los writeups) | Amplitud de un vistazo |
| 01b | **Sobre mí / whoami**: texto + terminal interactiva | Personalidad y método |
| 02 | **Proyectos destacados**: htb-scaffolder, config-audit, swarmhound, Cenco-Website y un hueco "Próxima web" | El trabajo propio, lo que más diferencia |
| 02b | **Otros proyectos**: PeakPerformance (Kotlin) e Inventario-DAD (JavaFX), en tarjetas pequeñas | Amplitud técnica sin restar foco |
| 03 | **Último writeup**: demo viva paso a paso + las 3 anteriores en lista | Demuestra el razonamiento |
| — | **Cómo trabajo**: 4 principios (método · documentación · automatizar · razonar cada paso) | Lo que no se ve en el código |
| — | **Stack**: herramientas y lenguajes que de verdad aparecen en los repos | Sin listas de logos infladas |
| 04 | **Contacto**: "¿Hablamos?" con LinkedIn y GitHub | Cierre |

El menú tiene 4 entradas; "Sobre mí", "Cómo trabajo" y "Stack" cuelgan de **01 Inicio**.

## 3. Las dos direcciones

| | **A · Inmersiva** | **B · Editorial animada** |
|---|---|---|
| Entrada | *Handshake* TCP/TLS y el nombre que se descifra | `DECRYPTING… 0–100 %` y barrido por 6 columnas |
| Hero | Titular que se descifra y **mapa de red 3D** (arrastrar para girar, clic para ver la ficha, lista de botones equivalente) | Titular gigante de 3 líneas (ROMPO / CONSTRUYO / DISEÑO) con notas, foco de luz en la retícula y sello giratorio |
| Writeup | Pasos **fijados** en pantalla mientras haces scroll, con la terminal sincronizada | Cada paso con su mini terminal, que se escribe al llegar |
| Extras | Sonido ambiental opcional | Marquesina doble y terminal interactiva |
| Peso total | 298 KB | **177 KB** |
| Lighthouse móvil (Perf / A11y / BP / SEO) | 96 / 100 / 96* / 100 | **99 / 100 / 100 / 100** |
| Riesgo | La narrativa fijada pide más pulido en móvil (en móvil no se fija); el mapa necesita más contenido para lucir | Menos efecto "wow" la primera vez |

\* El 96 de A se debe al `favicon.ico` que falta en el prototipo, no al diseño.

**Mi recomendación: B como base, con dos cosas de A**: el **titular que se descifra** y el **mapa de red como sección propia** ("El mapa"), cargado en diferido más abajo, no en el hero. Así el hero se entiende al instante, el peso se queda bajo y el elemento propio memorable sigue ahí.

## 4. Textos principales (para aprobar)

**Hero**
> TENERIFE · SEGURIDAD OFENSIVA · DESARROLLO WEB
> **ROMPO · CONSTRUYO · DISEÑO.** *(A: "Rompo, entiendo y construyo.")*
> Soy Tecén. Resuelvo máquinas de Hack The Box y documento cada paso, también lo que falla. Lo que repito lo convierto en herramientas propias, y diseño webs rápidas y accesibles. Esta, por ejemplo.

**Sobre mí**
> Aprendo seguridad ofensiva como se aprende de verdad: probando, equivocándome y apuntando por qué.
>
> Cada máquina que resuelvo acaba en un writeup con el razonamiento completo: qué probé, qué no funcionó y qué aprendí. Cuando una tarea se repite, la automatizo; así nacieron mis herramientas. Y como me gusta tanto el lado que rompe como el que construye, también diseño y programo webs, con cuidado por la velocidad, la accesibilidad y los detalles.

**Contacto**
> **¿HABLAMOS?**
> ¿Te interesa lo que hago, quieres comentar un writeup o tienes un proyecto en mente? Escríbeme por LinkedIn o echa un vistazo a mi código en GitHub.

**Guiños de la terminal**
> `whoami` → uid=1000(tecen) groups=pentest,tooling,web · *Rompo cosas en laboratorio y después escribo por qué se rompieron.*
> `sudo …` → *tecen no está en el fichero sudoers. Este incidente será reportado. (Es broma. Aquí no hay nada que escalar: es una web estática.)*

## 5. Últimos writeups sin mantener dos listas (para la fase 2)

htb-writeups publicará `/htb-writeups/machines.json`, generado en su build desde el front-matter. El portfolio lo **descarga en su build**. Si falla, usa la última copia guardada y el build no se rompe. Se reconstruye **a diario** con un cron de GitHub Actions y a mano cuando quieras. Así, añadir un writeup = hacer push a htb-writeups y nada más.
*Opcional:* para que sea instantáneo, htb-writeups puede avisar al portfolio con `repository_dispatch`. Eso requiere un token personal guardado como *secret*; lo dejo para cuando digas.
