// Utilidades compartidas por los dos prototipos (sin dependencias).
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };

  // Cabecera: fondo al hacer scroll
  const nav = $(".nav");
  if (nav) { const on = () => nav.classList.toggle("is-scrolled", scrollY > 20); addEventListener("scroll", on, { passive: true }); on(); }

  // Tarjetas: inclinación + luz que sigue al cursor (solo puntero fino y sin reduced-motion)
  if (!RM && matchMedia("(pointer: fine)").matches) {
    $$(".card[data-tilt]").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", `${x * 100}%`); c.style.setProperty("--my", `${y * 100}%`);
        c.style.setProperty("--ry", `${(x - .5) * 7}deg`); c.style.setProperty("--rx", `${(.5 - y) * 7}deg`);
      });
      c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }

  // Texto que se "desencripta": el texto real está en el HTML; solo se anima encima.
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/\\{}[]=+";
  function decrypt(el, { duration = 900, delay = 0 } = {}) {
    const final = el.dataset.text || el.textContent; el.dataset.text = final;
    if (RM) { el.textContent = final; return Promise.resolve(); }
    el.setAttribute("aria-label", final);
    return new Promise((res) => {
      const start = performance.now() + delay;
      const tick = (t) => {
        const p = Math.min(1, Math.max(0, (t - start) / duration));
        el.textContent = [...final].map((ch, i) => ch === " " || i / final.length < p ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join("");
        p < 1 ? requestAnimationFrame(tick) : (el.textContent = final, el.removeAttribute("aria-label"), res());
      };
      requestAnimationFrame(tick);
    });
  }

  // Renderiza una línea de la demo ([tipo, texto]): p=comando, m=salida, o=ok, f=fallo
  const CLS = { p: "", m: "t-muted", o: "t-ok", f: "t-fail" };
  const lineHTML = ([k, txt], typed = txt) => k === "p"
    ? `<p class="term__line"><span class="t-prompt">$ </span>${esc(typed)}</p>`
    : `<p class="term__line ${CLS[k]}">${esc(typed)}</p>`;

  // Escribe líneas una a una dentro de un contenedor. Devuelve una función para cancelar.
  function typeLines(box, lines, { speed = 14, pause = 220, append = false } = {}) {
    let cancelled = false;
    if (!append) box.innerHTML = "";
    if (RM) { box.insertAdjacentHTML("beforeend", lines.map((l) => lineHTML(l)).join("")); return () => {}; }
    (async () => {
      for (const l of lines) {
        if (cancelled) return;
        const holder = document.createElement("div"); box.appendChild(holder);
        if (l[0] === "p") {
          for (let i = 1; i <= l[1].length && !cancelled; i++) { holder.innerHTML = lineHTML(l, l[1].slice(0, i)) ; await wait(speed); }
        } else { holder.innerHTML = lineHTML(l); }
        await wait(pause);
      }
    })();
    return () => { cancelled = true; };
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // Terminal interactiva: whoami, projects, writeups, contact, help… + botones (sin teclado)
  function terminal(root) {
    const S = window.SITE, out = $(".term__out", root), input = $("input", root);
    const hist = []; let hi = 0;
    const link = (href, label) => `<a href="${href}">${esc(label)}</a>`;
    const cmds = {
      help: () => `<span class="t-hl">Comandos disponibles</span>\n  whoami     quién soy\n  projects   herramientas y webs\n  writeups   últimas máquinas\n  contact    dónde encontrarme\n  clear      limpiar la pantalla`,
      whoami: () => `uid=1000(tecen) gid=1000(tecen) groups=pentest,tooling,web\n<span class="t-muted">Rompo cosas en laboratorio y después escribo por qué se rompieron.\nDesde ${S.place}.</span>`,
      projects: () => [...S.tools, ...S.webs].map((p) => `<span class="t-hl">${p.name.padEnd(16)}</span>${p.repo ? link(p.repo, "repo ↗") : `<span class="t-muted">${p.note}</span>`}\n  <span class="t-muted">${esc(p.summary)}</span>`).join("\n"),
      writeups: () => S.machines.map((m) => `${m.date}  ${link(S.links.writeups + m.slug + "/", m.title.padEnd(10))}  <span class="t-muted">${m.os} · ${m.difficulty}</span>`).join("\n") + `\n<span class="t-muted">→ todas en </span>${link(S.links.writeups, "/htb-writeups/")}`,
      contact: () => `linkedin  ${link(S.links.linkedin, "in/tecen-diaz")}\ngithub    ${link(S.links.github, "SPROMbash")}`,
      ls: () => `proyectos/  writeups/  contacto.txt`,
      "cat contacto.txt": () => cmds.contact(),
      clear: () => (out.innerHTML = "", null),
    };
    function run(raw) {
      const c = raw.trim(); if (!c) return;
      hist.push(c); hi = hist.length;
      out.insertAdjacentHTML("beforeend", `<p class="term__line"><span class="t-prompt">tecen@sprom:~$ </span>${esc(c)}</p>`);
      let r;
      if (/^sudo\b/.test(c)) r = `<span class="t-fail">tecen no está en el fichero sudoers. Este incidente será reportado.</span>\n<span class="t-muted">(Es broma. Aquí no hay nada que escalar: es una web estática.)</span>`;
      else if (cmds[c.toLowerCase()]) r = cmds[c.toLowerCase()]();
      else r = `<span class="t-fail">${esc(c.split(" ")[0])}: comando no encontrado.</span> Prueba <span class="t-hl">help</span>.`;
      if (r) out.insertAdjacentHTML("beforeend", `<div class="term__line">${r}</div>`);
      out.parentElement.scrollTop = out.parentElement.scrollHeight;
    }
    $("form", root).addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
      if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; }
    });
    $$(".term__chips button", root).forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));
    return { run };
  }

  // Intro: se enseña una vez por sesión, nunca con reduced-motion, siempre se puede saltar.
  function intro(el, play) {
    const skipNow = () => { el?.remove(); queueMicrotask(() => document.dispatchEvent(new Event("intro:done"))); };
    if (!el) return skipNow();
    const force = new URLSearchParams(location.search).has("intro");
    if (!force && (RM || ss.get("sprom:intro") || new URLSearchParams(location.search).has("nointro"))) return skipNow();
    ss.set("sprom:intro", "1");
    document.documentElement.classList.add("intro-on");
    let done = false;
    const finish = () => { if (done) return; done = true; el.classList.add("is-out"); document.documentElement.classList.remove("intro-on"); setTimeout(() => el.remove(), 900); document.dispatchEvent(new Event("intro:done")); };
    el.hidden = false;
    $(".intro__skip", el)?.addEventListener("click", finish);
    addEventListener("keydown", (e) => e.key === "Escape" && finish(), { once: true });
    play(finish);
  }

  window.UI = { RM, $, $$, esc, decrypt, typeLines, lineHTML, terminal, intro, wait };
})();
