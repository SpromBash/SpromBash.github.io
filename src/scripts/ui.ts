// Utilidades de interfaz compartidas (sin dependencias).
export const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// --- Fin de la intro: avisa aunque el que escucha llegue tarde ---
declare global { interface Window { __introDone?: boolean } }
export function onIntroDone(cb: () => void) {
  if (window.__introDone) cb(); else document.addEventListener("intro:done", cb, { once: true });
}
export function introDone() {
  if (window.__introDone) return;
  window.__introDone = true;
  document.dispatchEvent(new Event("intro:done"));
}

// --- Texto que se "descifra": el texto real ya está en el HTML; solo se anima encima ---
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/\\{}[]=+";
export function decrypt(el: HTMLElement, { duration = 900, delay = 0 } = {}) {
  const final = el.dataset.text || el.textContent || "";
  if (RM) { el.textContent = final; return; }
  const start = performance.now() + delay;
  const tick = (t: number) => {
    const p = Math.min(1, Math.max(0, (t - start) / duration));
    el.textContent = [...final].map((ch, i) => (ch === " " || ch === "." || i / final.length < p ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
    if (p < 1) requestAnimationFrame(tick); else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

// --- Líneas de terminal: [tipo, texto] ---
export type Line = ["p" | "m" | "o" | "f", string];
const CLS = { p: "", m: "t-muted", o: "t-ok", f: "t-fail" } as const;
export const lineHTML = ([k, txt]: Line, typed = txt) =>
  k === "p" ? `<p class="term__line"><span class="t-prompt">$ </span>${esc(typed)}</p>` : `<p class="term__line ${CLS[k]}">${esc(typed)}</p>`;

/** Escribe las líneas una a una. Con reduced-motion, todas de golpe. Devuelve una función para cancelar. */
export function typeLines(box: HTMLElement, lines: Line[], { speed = 12, pause = 170 } = {}) {
  let cancelled = false;
  box.innerHTML = "";
  if (RM) { box.innerHTML = lines.map((l) => lineHTML(l)).join(""); return () => {}; }
  (async () => {
    for (const l of lines) {
      if (cancelled) return;
      const holder = document.createElement("div");
      box.appendChild(holder);
      if (l[0] === "p") for (let i = 1; i <= l[1].length && !cancelled; i++) { holder.innerHTML = lineHTML(l, l[1].slice(0, i)); await wait(speed); }
      else holder.innerHTML = lineHTML(l);
      await wait(pause);
    }
  })();
  return () => { cancelled = true; };
}
