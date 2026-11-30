// Contenido de los prototipos. Todo sale de los repos públicos de SPROMbash y del
// front-matter de htb-writeups (machines/*/README.md). Lo que falta va como [MARCADOR].
// En la fase 2 las máquinas no se escriben aquí: se leen del JSON que publique htb-writeups.
window.SITE = {
  name: "Tecén",
  fullName: "[NOMBRE COMPLETO]",
  place: "Tenerife",
  links: {
    github: "https://github.com/SPROMbash",
    linkedin: "https://www.linkedin.com/in/tecen-diaz",
    writeups: "https://sprombash.github.io/htb-writeups/",
  },
  tools: [
    { id: "htb-scaffolder", name: "htb-scaffolder", kind: "Herramienta", status: "Estable",
      summary: "Prepara una máquina de Hack The Box con un solo comando.",
      details: ["Crea el espacio de trabajo: scans, notas, exploits y capturas", "nmap en dos fases: barrido completo y -sCV solo en los puertos abiertos", "Genera el esqueleto del writeup con puertos y versiones ya rellenos"],
      stack: ["Python", "nmap", "CLI"], repo: "https://github.com/SPROMbash/htb-scaffolder" },
    { id: "config-audit", name: "config-audit", kind: "Herramienta", status: "Estable",
      summary: "Auditoría de configuración de seguridad. Solo lectura, para objetivos autorizados.",
      details: ["Cabeceras HTTP: HSTS, análisis real de CSP, clickjacking, CORS y cookies", "TLS: protocolos, cifrados débiles, forward secrecy y certificado", "Linux: SUID/SGID (GTFOBins), sudoers, cron, PATH escribible y SSH", "Cada hallazgo con su severidad y cómo corregirlo"],
      stack: ["Python", "TLS", "HTTP", "Linux"], repo: "https://github.com/SPROMbash/config-audit" },
    { id: "swarmhound", name: "swarmhound", kind: "Herramienta", status: "En desarrollo",
      summary: "Escáner multiagente de vulnerabilidades web para bug bounty autorizado.",
      details: ["Recon → enumeración → detección → PoC mínima no destructiva → validación → informe", "No envía nada sin un alcance válido y --authorized explícito", "Informes para HackerOne/Bugcrowd y SARIF para CI"],
      stack: ["Python", "mypy strict", "Docker"], repo: null, note: "Repositorio privado por ahora" },
  ],
  webs: [
    { id: "cenco", name: "Cenco-Website", kind: "Web", status: "Propuesta",
      summary: "Propuesta de rediseño para una empresa de regalo promocional de La Laguna. HTML, CSS y JS sin frameworks.",
      details: ["~4 MB de imágenes → ~260 KB en WebP, cero dependencias JS", "Catálogo con filtros, galería accesible con <dialog> y presupuesto por WhatsApp", "Mapa que solo carga (y pone cookies) si el visitante lo pide"],
      stack: ["HTML", "CSS", "JavaScript"], repo: "https://github.com/SPROMbash/Cenco-Website", demo: "https://sprombash.github.io/Cenco-Website/",
      note: "Propuesta personal, no desplegada por la empresa" },
  ],
  // Front-matter real de htb-writeups (ordenadas de más reciente a más antigua)
  machines: [
    { slug: "oopsie", title: "Oopsie", os: "Linux", difficulty: "Very Easy", date: "2026-11-28", techniques: ["IDOR", "Cookie tampering", "PHP reverse shell", "SUID PATH hijacking"] },
    { slug: "vaccine", title: "Vaccine", os: "Linux", difficulty: "Very Easy", date: "2026-11-25", techniques: ["FTP anónimo", "ZIP/MD5 cracking", "SQLi PostgreSQL", "sudo vi (GTFOBins)"] },
    { slug: "three", title: "Three", os: "Linux", difficulty: "Very Easy", date: "2026-11-23", techniques: ["Vhosts", "S3 bucket misconfig", "PHP webshell"] },
    { slug: "responder", title: "Responder", os: "Windows", difficulty: "Very Easy", date: "2026-11-18", techniques: ["LFI", "captura NTLM", "WinRM"] },
  ],
  // Demo viva del último writeup (Oopsie). Conceptual: sin IPs, flags ni credenciales.
  // Incluye los fallos reales de la sección "Mistakes and difficulties".
  demo: {
    slug: "oopsie", title: "Oopsie",
    steps: [
      { n: "01", name: "Recon", hint: "Dos puertos y un login escondido",
        lines: [["p", "htb-scaffolder --name Oopsie --ip $TARGET"], ["m", "22/tcp  ssh   OpenSSH 7.6p1"], ["m", "80/tcp  http  Apache 2.4.29"], ["p", "ffuf -u http://$TARGET/FUZZ -w directory-list.txt"], ["f", "✗ el panel de login no aparece en el fuzzing"], ["o", "✓ estaba en el código fuente: /cdn-cgi/login/"]] },
      { n: "02", name: "Acceso", hint: "IDOR + cookie que controla el cliente",
        lines: [["m", "login como guest → admin.php?content=accounts&id=2"], ["p", "id=2 → id=1"], ["o", "✓ IDOR: se ve la cuenta de admin sin permiso"], ["m", "cookies: user=███  role=guest → role=admin"], ["o", "✓ formulario de subida desbloqueado"], ["f", "✗ subir la shell no basta: hay que pedirla por HTTP"], ["o", "✓ reverse shell como www-data"]] },
      { n: "03", name: "Escalada", hint: "Credenciales en el código y un grupo raro",
        lines: [["p", "cat /var/www/html/cdn-cgi/login/db.php"], ["m", "mysqli_connect('localhost','robert','███',…)"], ["o", "✓ la contraseña se reutiliza por SSH → robert"], ["p", "id"], ["m", "groups=…,bugtracker"], ["p", "find / -group bugtracker 2>/dev/null"], ["m", "-rwsr-xr-- root bugtracker /usr/bin/bugtracker"]] },
      { n: "04", name: "Root", hint: "SUID que llama a cat sin ruta absoluta",
        lines: [["m", "cat: /root/reports/99: No such file or directory"], ["o", "✓ llama a `cat` por nombre → PATH hijacking"], ["p", "echo '/bin/sh' > /tmp/cat && chmod +x /tmp/cat"], ["p", "export PATH=/tmp:$PATH && bugtracker"], ["o", "uid=0(root)"], ["f", "✗ después, cada `cat` abría otra shell de root: estaba al otro lado de mi propio ataque"]] },
    ],
  },
  texts: {
    heroEyebrow: "Tenerife · seguridad ofensiva · desarrollo web",
    heroLead: "Soy Tecén. Resuelvo máquinas de Hack The Box y documento cada paso, también lo que falla. Lo que repito lo convierto en herramientas propias, y diseño webs rápidas y accesibles. Esta, por ejemplo.",
    closing: "¿Te interesa lo que hago, quieres comentar un writeup o tienes un proyecto en mente? Escríbeme por LinkedIn o echa un vistazo a mi código en GitHub.",
  },
};
window.SITE.techniques = [...new Set(window.SITE.machines.flatMap((m) => m.techniques))];
