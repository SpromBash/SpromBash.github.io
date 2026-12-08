// Contenido del portfolio. Es el ÚNICO sitio donde se cambian textos, proyectos y enlaces.
// Todo lo que se dice aquí sale de los repos públicos de SpromBash (verificable).
// Las máquinas NO están aquí: se leen de htb-writeups (src/lib/machines.ts).
import nav from "../design-tokens/nav.json";

export const site = {
  lang: "es",
  url: "https://sprombash.github.io",
  base: "/",
  name: "Tecén",
  fullName: "Tecén Díaz Quintana",
  handle: "SpromBash",
  place: "Tenerife",
  title: "Tecén Díaz Quintana · seguridad ofensiva y desarrollo web",
  description:
    "Portfolio de Tecén Díaz Quintana, desde Tenerife: writeups de Hack The Box con el razonamiento completo, herramientas de seguridad propias y webs rápidas y accesibles.",
  nav,
  links: {
    github: "https://github.com/SpromBash",
    linkedin: "https://www.linkedin.com/in/tecen-diaz",
    writeups: "https://sprombash.github.io/htb-writeups/",
  },
} as const;

export const texts = {
  heroEyebrow: "Tenerife · seguridad ofensiva · desarrollo web",
  heroLines: [
    { word: "Rompo", note: "máquinas de Hack The Box" },
    { word: "Construyo", note: "herramientas propias" },
    { word: "Diseño.", note: "webs como esta" },
  ],
  heroLead:
    "Soy Tecén. Resuelvo máquinas de Hack The Box en entornos de laboratorio y documento cada paso, también lo que falla. Lo que repito lo convierto en herramientas propias, y diseño webs rápidas y accesibles. Esta, por ejemplo.",
  aboutLead: "Aprendo seguridad ofensiva practicando: probando, equivocándome y apuntando por qué.",
  aboutBody:
    "Cada máquina que resuelvo acaba en un writeup con el razonamiento completo: qué probé, qué no funcionó y qué aprendí. Cuando una tarea se repite, la automatizo; así nacieron mis herramientas. Y como me gusta tanto el lado que rompe como el que construye, también diseño y programo webs, con cuidado por la velocidad, la accesibilidad y los detalles.",
  closing:
    "¿Te interesa lo que hago, quieres comentar un writeup o tienes un proyecto en mente? Escríbeme por LinkedIn o echa un vistazo a mi código en GitHub.",
};

export interface Project {
  id: string;
  name: string;
  kind: "Herramienta" | "Web" | "App";
  status: string;
  statusTone: "ok" | "dev" | "info";
  summary: string;
  details: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  live?: string; // web real en producción (enlace «Ver web»)
  note?: string;
}

export const tools: Project[] = [
  {
    id: "htb-scaffolder", name: "htb-scaffolder", kind: "Herramienta", status: "Estable", statusTone: "ok",
    summary: "Prepara una máquina de Hack The Box con un solo comando.",
    details: [
      "Crea el espacio de trabajo: scans, notas, exploits y capturas",
      "nmap en dos fases: barrido completo y -sCV solo en los puertos abiertos",
      "Genera el esqueleto del writeup con puertos y versiones ya rellenos",
    ],
    stack: ["Python", "nmap", "CLI"], repo: "https://github.com/SpromBash/htb-scaffolder",
  },
  {
    id: "config-audit", name: "config-audit", kind: "Herramienta", status: "Estable", statusTone: "ok",
    summary: "Auditoría de configuración de seguridad. Solo lectura, para objetivos autorizados.",
    details: [
      "Cabeceras HTTP: HSTS, análisis real de CSP, clickjacking, CORS y cookies",
      "TLS: protocolos, cifrados débiles, forward secrecy y certificado",
      "Linux: SUID/SGID (GTFOBins), sudoers, cron, PATH escribible y SSH",
      "Cada hallazgo con su severidad y cómo corregirlo",
    ],
    stack: ["Python", "TLS", "HTTP", "Linux"], repo: "https://github.com/SpromBash/config-audit",
  },
  {
    id: "router-audit", name: "router-audit", kind: "Herramienta", status: "Nueva", statusTone: "ok",
    summary: "Skill de Claude Code que audita y optimiza el wifi de un router doméstico sin riesgos.",
    details: [
      "Primero solo lee; después, un cambio cada vez con OK, verificación y forma de deshacerlo",
      "Las contraseñas nunca pasan por la IA: las escribe el usuario en el panel",
      "Medidas de referencia en PowerShell y Bash, plantillas e informe antes/después",
      "Caso real: de 31 a 528 Mb por wifi con tres ajustes",
    ],
    stack: ["Claude Code", "PowerShell", "Bash", "Wi-Fi"], repo: "https://github.com/SpromBash/router-audit",
  },
  {
    id: "swarmhound", name: "swarmhound", kind: "Herramienta", status: "En desarrollo · privado", statusTone: "dev",
    summary: "Escáner multiagente de vulnerabilidades web para bug bounty autorizado.",
    details: [
      "Recon → enumeración → detección → PoC mínima no destructiva → validación → informe",
      "No envía nada sin un alcance válido y --authorized explícito",
      "Informes para HackerOne/Bugcrowd y SARIF para CI",
    ],
    stack: ["Python", "mypy strict", "Docker"],
  },
];

export const webs: Project[] = [
  {
    id: "tenerife-fitclub", name: "Tenerife FitClub", kind: "Web", status: "En producción · cliente real", statusTone: "ok",
    summary: "Web de un club de entrenamiento en grupo que abre en La Cuesta (La Laguna): del QR del folleto a la preinscripción por WhatsApp en un toque.",
    details: [
      "Pensada para quien nunca ha pisado un gimnasio: los miedos de empezar, respondidos uno a uno",
      "Identidad de neón de la marca FitClub: aro de luz en el logo, degradado y cinta inclinada",
      "Despliegue completo: dominio propio, Cloudflare, HTTPS, textos legales (LSSI/RGPD), ficha de Google y folleto A5 con QR",
    ],
    stack: ["Astro", "Tailwind", "TypeScript", "Cloudflare"], live: "https://tenerifefitclub.com",
    note: "Encargo real · código privado",
  },
  {
    id: "cenco", name: "Cenco-Website", kind: "Web", status: "Propuesta personal", statusTone: "info",
    summary: "Propuesta de rediseño para una empresa de regalo promocional de La Laguna. HTML, CSS y JavaScript, sin frameworks.",
    details: [
      "~4 MB de imágenes → ~260 KB en WebP, y cero dependencias de JavaScript",
      "Catálogo con filtros, galería accesible con <dialog> y presupuesto por WhatsApp",
      "Mapa que solo se carga (y pone cookies) si el visitante lo pide",
    ],
    stack: ["HTML", "CSS", "JavaScript"], repo: "https://github.com/SpromBash/Cenco-Website", demo: "https://sprombash.github.io/Cenco-Website/",
    note: "No desplegada por la empresa: la demo solo enseña el trabajo",
  },
  {
    id: "claudia-navarro", name: "Claudia Navarro", kind: "Web", status: "Demo · en evolución", statusTone: "info",
    summary: "Web para una fisioterapeuta de La Laguna: pedir cita por WhatsApp en un toque desde cualquier punto de la página.",
    details: [
      "«¿Dónde te duele?»: mapa corporal interactivo que traduce las especialidades a la duda real del paciente",
      "Lighthouse 100 en las cuatro categorías, modo claro/oscuro y alternativa a cada animación",
      "Sin cookies propias ni formularios con datos de salud; CSP con hashes en cada página",
    ],
    stack: ["Astro", "Tailwind", "TypeScript"], repo: "https://github.com/SpromBash/claudia-navarro", demo: "https://sprombash.github.io/claudia-navarro/",
    note: "Demo con datos de ejemplo hasta tener los reales",
  },
];

export const others: Project[] = [
  {
    id: "peakperformance", name: "PeakPerformance", kind: "App", status: "Android", statusTone: "info",
    summary: "App de fitness en Kotlin: cuentas, rutinas personalizadas y comandos de voz, con los datos en SQLite local.",
    details: ["Contraseñas con PBKDF2: sal aleatoria por usuario y 120 000 iteraciones", "Consultas parametrizadas en toda la base de datos", "Diseñada antes en Figma: pantallas, wireframes y estilo visual"],
    stack: ["Kotlin", "Android", "SQLite"], repo: "https://github.com/SpromBash/PeakPerformance",
  },
  {
    id: "inventario-dad", name: "Inventario-DAD", kind: "App", status: "Escritorio", statusTone: "info",
    summary: "Inventario de un centro educativo por aulas: productos con EAN-13 y RFID, y registro de entradas y salidas.",
    details: ["CRUD de aulas, categorías, productos y marcajes", "Consultas con JPQL parametrizado", "Arquitectura con DAO genérico"],
    stack: ["Java", "JavaFX", "Hibernate", "MySQL"], repo: "https://github.com/SpromBash/Inventario-DAD",
  },
];

export const principles = [
  { n: "01", title: "Método", body: "Primero enumero y entiendo, después ataco. Cada máquina sigue el mismo esqueleto: recon, acceso, escalada, root y defensa." },
  { n: "02", title: "Documentación", body: "Si no está escrito, no lo he aprendido. Apunto también los callejones sin salida, porque ahí es donde más se aprende." },
  { n: "03", title: "Automatizar", body: "Lo que repito a mano acaba siendo un script. htb-scaffolder nació así: preparar cada máquina era siempre lo mismo." },
  { n: "04", title: "Razonar cada paso", body: "No me vale con que funcione: quiero saber por qué funciona. Por eso cada writeup explica la causa, no solo el comando." },
];

// Solo lo que aparece de verdad en los repos y en los writeups.
export const stack = [
  { group: "Ofensiva", items: ["nmap", "ffuf", "sqlmap", "John the Ripper", "Responder", "evil-winrm", "netcat", "AWS CLI"] },
  { group: "Herramientas", items: ["Python", "mypy", "Docker", "CLI"] },
  { group: "Web", items: ["HTML", "CSS", "JavaScript", "Astro", "Tailwind", "Accesibilidad"] },
  { group: "Otros", items: ["Kotlin", "Java", "JavaFX", "Hibernate", "SQLite", "MySQL", "Figma"] },
];
