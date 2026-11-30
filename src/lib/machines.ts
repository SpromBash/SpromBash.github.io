// Máquinas de htb-writeups. Fuente única: el machines.json que publica htb-writeups en su build.
// Aquí se descarga EN LA BUILD (nunca en el navegador). Si falla, se usa la copia de reserva
// (src/data/machines.cache.json, que se refresca con `npm run sync:machines`).
// El workflow reconstruye el portfolio a diario, así que un writeup nuevo aparece solo.
import cache from "../data/machines.cache.json";

export const MACHINES_URL = "https://sprombash.github.io/htb-writeups/machines.json";

export interface Machine {
  slug: string;
  title: string;
  os: string;
  difficulty: string;
  platform: string;
  date: string; // AAAA-MM-DD
  techniques: string[];
  url: string;
}

const valid = (d: unknown): d is { machines: Machine[] } =>
  !!d && Array.isArray((d as { machines?: unknown }).machines) &&
  (d as { machines: Machine[] }).machines.every((m) => typeof m.slug === "string" && typeof m.title === "string" && Array.isArray(m.techniques));

let memo: Promise<{ machines: Machine[]; source: "live" | "cache" }> | undefined;

export function getMachines() {
  return (memo ??= (async () => {
    try {
      const res = await fetch(MACHINES_URL, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!valid(data) || !data.machines.length) throw new Error("formato inesperado");
      return { machines: sort(data.machines), source: "live" as const };
    } catch (e) {
      console.warn(`[machines] ${MACHINES_URL} no disponible (${(e as Error).message}): uso la copia de reserva`);
      return { machines: sort((cache as { machines: Machine[] }).machines), source: "cache" as const };
    }
  })());
}

const sort = (ms: Machine[]) => [...ms].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

/** Técnicas sin repetir, en el orden en que aparecen (de la máquina más reciente a la más antigua). */
export const techniques = (ms: Machine[]) => [...new Set(ms.flatMap((m) => m.techniques))];

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export const dateLabel = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return y ? `${d} ${MESES[m - 1]} ${y}` : "";
};
