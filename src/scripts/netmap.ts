// Mapa de red "3D" explorable, en Canvas 2D con proyección en perspectiva (~4 KB).
// Para unas decenas de nodos no hace falta WebGL (three.js serían ~170 KB gz).
// Arrastrar gira el mapa; clic (o la lista de botones equivalente) abre la ficha del nodo.
// `still`: sin giro automático (reduced-motion o móvil modesto). Arrastrar sigue funcionando.
export interface MapNode { id: string; label: string; kind: "core" | "machine" | "tool" | "web" | "app"; p?: number[]; q?: { x: number; y: number; z: number; f: number } }

export function netMap(canvas: HTMLCanvasElement, nodes: MapNode[], { onSelect, still = false }: { onSelect?: (n: MapNode) => void; still?: boolean } = {}) {
  const ctx = canvas.getContext("2d")!;
  let C: Record<string, string> = {};
  const readColors = () => {
    const s = getComputedStyle(document.documentElement), v = (k: string) => s.getPropertyValue(k).trim();
    C = { text: v("--color-text"), muted: v("--color-text-muted"), accent: v("--color-accent"), ok: v("--color-success"), border: v("--color-border"), info: v("--color-insane") };
  };
  readColors();
  new MutationObserver(() => { readColors(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const color = (k: MapNode["kind"]) => ({ core: C.accent, machine: C.ok, tool: C.accent, web: C.text, app: C.info })[k];

  // Núcleo en el centro; el resto repartido en una esfera (espiral de Fibonacci)
  const items = nodes.filter((n) => n.kind !== "core");
  items.forEach((n, i) => { const y = 1 - ((i + 0.5) / items.length) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; n.p = [Math.cos(th) * r, y * 0.85, Math.sin(th) * r]; });
  const core = nodes.find((n) => n.kind === "core")!; core.p = [0, 0, 0];
  const edges: [MapNode, MapNode][] = items.map((n) => [core, n]);
  const machines = items.filter((n) => n.kind === "machine");
  machines.forEach((m, i) => i && edges.push([machines[i - 1], m])); // línea temporal de máquinas
  const dust = Array.from({ length: 160 }, (_, i) => { const y = 1 - ((i + 0.5) / 160) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; return [Math.cos(th) * r * 1.9, y * 1.9, Math.sin(th) * r * 1.9]; });

  let W = 0, H = 0, yaw = 0.6, pitch = -0.25, vy = still ? 0 : 0.0014, hover: MapNode | null = null, selected: MapNode | null = null, running = false, raf = 0;
  let drag: { x: number; y: number; moved: number } | null = null;
  const base = () => (still ? 0 : 0.0014);

  function resize() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
  }
  function project([x, y, z]: number[]) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const X = x * cy - z * sy; let Z = x * sy + z * cy; const Y = y * cp - Z * sp; Z = y * sp + Z * cp;
    const R = Math.min(W, H) * 0.38, f = 2.6 / (2.6 + Z);
    return { x: W / 2 + X * R * f, y: H / 2 + Y * R * f, z: Z, f };
  }
  function draw() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.muted;
    for (const d of dust) { const q = project(d); ctx.globalAlpha = 0.1 + (1 - (q.z + 2) / 4) * 0.25; ctx.fillRect(q.x, q.y, 1.3 * q.f, 1.3 * q.f); }
    nodes.forEach((n) => (n.q = project(n.p!)));
    for (const [a, b] of edges) {
      const near = [hover, selected].some((h) => h && (a === h || b === h));
      ctx.globalAlpha = near ? 0.9 : 0.2 + (1 - (a.q!.z + b.q!.z + 2) / 4) * 0.25;
      ctx.strokeStyle = near ? C.accent : C.border; ctx.lineWidth = near ? 1.5 : 1;
      ctx.beginPath(); ctx.moveTo(a.q!.x, a.q!.y); ctx.lineTo(b.q!.x, b.q!.y); ctx.stroke();
    }
    [...nodes].sort((a, b) => b.q!.z - a.q!.z).forEach((n) => {
      const { x, y, z, f } = n.q!, active = n === hover || n === selected;
      const r = (n.kind === "core" ? 9 : 6) * f * (active ? 1.35 : 1);
      if (active) { ctx.globalAlpha = 0.18; ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 0.4 + (1 - (z + 1) / 2) * 0.6;
      ctx.fillStyle = color(n.kind); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      if (n.kind === "tool" || n.kind === "core") { ctx.strokeStyle = color(n.kind); ctx.globalAlpha *= 0.5; ctx.beginPath(); ctx.arc(x, y, r + 4 * f, 0, 7); ctx.stroke(); }
      ctx.globalAlpha = active ? 1 : 0.45 + (1 - (z + 1) / 2) * 0.55;
      ctx.fillStyle = active ? C.text : C.muted;
      ctx.font = `500 ${Math.round(12 * f)}px "JetBrains Mono Variable", monospace`;
      const txt = n.label.toUpperCase(), tw = ctx.measureText(txt).width;
      // Si la etiqueta no cabe a la derecha, va a la izquierda del nodo
      ctx.fillText(txt, x + r + 7 + tw > W - 4 ? x - r - 7 - tw : x + r + 7, y + 4);
    });
    ctx.globalAlpha = 1;
  }
  function loop() { if (!running) return; yaw += vy; if (!drag) vy += (base() - vy) * 0.02; draw(); raf = requestAnimationFrame(loop); }
  const start = () => { if (!running && !still) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  const hit = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best: MapNode | null = null, bd = 24;
    for (const n of nodes) { const d = Math.hypot(n.q!.x - x, n.q!.y - y); if (d < bd) { bd = d; best = n; } }
    return best;
  };
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy);
      yaw += dx * 0.006; pitch = Math.max(-1.1, Math.min(1.1, pitch + dy * 0.004)); vy = still ? 0 : dx * 0.0008;
      drag.x = e.clientX; drag.y = e.clientY; if (!running) draw(); return;
    }
    const h = hit(e); if (h !== hover) { hover = h; canvas.style.cursor = h ? "pointer" : "grab"; if (!running) draw(); }
  });
  canvas.addEventListener("pointerup", (e) => { const d = drag; drag = null; if (d && d.moved < 6) { const h = hit(e); if (h) select(h); } });
  canvas.addEventListener("pointerleave", () => { hover = null; if (!running) draw(); });
  function select(n: MapNode | undefined) { if (!n) return; selected = n; draw(); onSelect?.(n); }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas); // solo anima cuando se ve
  resize();
  return { select: (id: string) => select(nodes.find((n) => n.id === id)), clear: () => { selected = null; draw(); } };
}
