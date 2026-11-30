// Comportamiento común a todas las páginas: tema, cabecera, apariciones, menú activo y scroll suave.
import { RM, onIntroDone, introDone } from "./ui";

// Páginas sin intro (cómo está hecha, 404): se da por terminada
if (!document.getElementById("intro")) introDone();

// --- Tema claro/oscuro (clave "theme": la misma que htb-writeups) ---
const btn = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const syncLabel = () => btn?.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
syncLabel();
btn?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
  syncLabel();
});

// --- Cabecera con fondo al hacer scroll ---
const nav = document.querySelector("[data-nav]");
const onScroll = () => nav?.classList.toggle("is-scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// --- Apariciones al llegar (.rv → .in) ---
if (!RM) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
  onIntroDone(() => document.querySelectorAll(".rv").forEach((el) => io.observe(el)));
}

// --- Menú: marca la sección visible (Sobre mí, El mapa, etc. cuelgan de 01 Inicio) ---
const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav] a[data-section]")];
if (links.length && document.querySelector("[data-section-id]")) {
  const set = (id: string) => links.forEach((a) => (a.dataset.section === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set((e.target as HTMLElement).dataset.sectionId!)), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("[data-section-id]").forEach((s) => io.observe(s));
}

// --- Scroll suave (Lenis), solo con puntero fino y sin reduced-motion; en móvil, el nativo ---
if (!RM && matchMedia("(pointer: fine)").matches) {
  import("lenis").then(({ default: Lenis }) => {
    const lenis = new Lenis({ lerp: 0.12, autoRaf: true, anchors: { offset: -64 } });
    (window as unknown as { lenis: unknown }).lenis = lenis;
  });
}
