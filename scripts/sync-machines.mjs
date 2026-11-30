// Actualiza src/data/machines.cache.json, la copia de reserva de las máquinas.
// La build ya descarga machines.json de htb-writeups por su cuenta; esta copia solo se usa
// si esa descarga falla (sin red, htb-writeups caído…), para que el build no se rompa nunca.
//
//   npm run sync:machines                         → descarga https://sprombash.github.io/htb-writeups/machines.json
//   npm run sync:machines -- --local ../htb-writeups → la genera desde machines/*/README.md (sin red)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const OUT = new URL("../src/data/machines.cache.json", import.meta.url);
const URL_JSON = "https://sprombash.github.io/htb-writeups/machines.json";
const OS = ["Linux", "Windows", "FreeBSD", "OpenBSD", "Android", "Other"];
const DIFF = ["Very Easy", "Easy", "Medium", "Hard", "Insane"];
const PLAT = ["Starting Point", "Retired"];
const pick = (tags, allowed) => allowed.find((a) => tags.some((t) => t.toLowerCase() === a.toLowerCase())) ?? "";

function fromLocal(repo) {
  const dir = join(resolve(repo), "machines");
  const machines = readdirSync(dir).filter((d) => existsSync(join(dir, d, "README.md"))).map((slug) => {
    const fm = readFileSync(join(dir, slug, "README.md"), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
    const val = (k) => fm.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
    const tags = [...(fm.match(/^tags:\s*\r?\n((?:\s+-\s+.+\r?\n?)+)/m)?.[1] ?? "").matchAll(/-\s+(.+)/g)].map((m) => m[1].trim());
    return {
      slug, title: val("title") ?? slug, os: pick(tags, OS) || "Other", difficulty: pick(tags, DIFF) || "Unknown",
      platform: pick(tags, PLAT), date: val("date") ?? "", techniques: (val("techniques") ?? "").split("·").map((t) => t.trim()).filter(Boolean),
      url: `https://sprombash.github.io/htb-writeups/${slug}/`,
    };
  });
  machines.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  return { version: 1, generated: new Date().toISOString(), source: "local", machines };
}

const i = process.argv.indexOf("--local");
const data = i > -1 ? fromLocal(process.argv[i + 1] ?? "../htb-writeups") : await (await fetch(URL_JSON)).json();
if (!Array.isArray(data.machines) || !data.machines.length) throw new Error("machines.json sin máquinas: no se sobrescribe la copia");
writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
console.log(`✓ ${data.machines.length} máquinas → src/data/machines.cache.json`);
