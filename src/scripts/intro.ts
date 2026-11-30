// Cargador DECRYPTING: una vez por sesión, nunca con reduced-motion, siempre se puede saltar.
// ?intro lo fuerza (para revisarlo) y ?nointro lo quita.
import { RM, introDone } from "./ui";

const KEY = "sprom:intro";
const seen = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return true; } };
const mark = () => { try { sessionStorage.setItem(KEY, "1"); } catch {} };

export function playIntro() {
  const el = document.getElementById("intro");
  const q = new URLSearchParams(location.search);
  if (!el || (!q.has("intro") && (RM || seen() || q.has("nointro")))) { el?.remove(); introDone(); return; }
  mark();
  el.hidden = false;
  document.documentElement.classList.add("intro-on");
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.add("is-out");
    document.documentElement.classList.remove("intro-on");
    introDone();
    setTimeout(() => el.remove(), 1000);
  };
  el.querySelector("button")?.addEventListener("click", finish);
  addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); }, { once: true });
  const pct = el.querySelector<HTMLElement>("[data-pct]")!;
  const t0 = performance.now(), dur = 1300;
  const step = (t: number) => {
    if (done) return;
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    pct.textContent = String(Math.round(e * 100)).padStart(2, "0");
    if (p < 1) requestAnimationFrame(step); else setTimeout(finish, 160);
  };
  requestAnimationFrame(step);
}
