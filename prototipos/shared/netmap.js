// Mapa de red "3D" explorable, en Canvas 2D con proyección en perspectiva.
// ~5 KB en vez de three.js (~170 KB gz): para unas decenas de nodos no hace falta WebGL,
// y así el Lighthouse móvil no se resiente. Se arrastra para girar, clic abre la ficha.
// Sin reduced-motion: gira solo, despacio. Con reduced-motion: quieto (arrastrar sigue funcionando).
window.NetMap = function NetMap(canvas, nodes, { onSelect, reduced = false } = {}) {
  const ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.documentElement);
  const C = { text: css.getPropertyValue("--color-text"), muted: css.getPropertyValue("--color-text-muted"), accent: css.getPropertyValue("--color-accent"), ok: css.getPropertyValue("--color-success"), border: css.getPropertyValue("--color-border") };
  const COLOR = { core: C.accent, machine: C.ok, tool: C.accent, web: C.text };

  // Posiciones: núcleo en el centro; el resto en una esfera (espiral de Fibonacci)
  const items = nodes.filter((n) => n.kind !== "core");
  items.forEach((n, i) => {
    const y = 1 - (i + .5) / items.length * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
    n.p = [Math.cos(th) * r, y * .8, Math.sin(th) * r];
  });
  nodes.filter((n) => n.kind === "core").forEach((n) => (n.p = [0, 0, 0]));
  const edges = [];
  const core = nodes.find((n) => n.kind === "core");
  items.forEach((n) => edges.push([core, n]));
  const machines = items.filter((n) => n.kind === "machine");
  machines.forEach((m, i) => i && edges.push([machines[i - 1], m])); // línea temporal
  // Polvo de fondo: puntos en una esfera mayor (sensación de "mundo")
  const dust = Array.from({ length: 140 }, (_, i) => { const y = 1 - (i + .5) / 140 * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; return [Math.cos(th) * r * 1.9, y * 1.9, Math.sin(th) * r * 1.9]; });

  let W = 0, H = 0, dpr = 1, yaw = .6, pitch = -.25, vy = reduced ? 0 : .0016, hover = null, selected = null, running = false, raf = 0;
  const proj = [];
  function resize() {
    const r = canvas.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
  }
  function project([x, y, z]) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    let X = x * cy - z * sy, Z = x * sy + z * cy; let Y = y * cp - Z * sp; Z = y * sp + Z * cp;
    const R = Math.min(W, H) * .36, f = 2.6 / (2.6 + Z);
    return { x: W / 2 + X * R * f, y: H / 2 + Y * R * f, z: Z, f };
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const d of dust) { const q = project(d); ctx.globalAlpha = .12 + (1 - (q.z + 2) / 4) * .25; ctx.fillStyle = C.muted; ctx.fillRect(q.x, q.y, 1.2 * q.f, 1.2 * q.f); }
    proj.length = 0; nodes.forEach((n) => proj.push(Object.assign(n, { q: project(n.p) })));
    for (const [a, b] of edges) {
      const near = (hover && (a === hover || b === hover)) || (selected && (a === selected || b === selected));
      ctx.globalAlpha = near ? .9 : .18 + (1 - (a.q.z + b.q.z + 2) / 4) * .25;
      ctx.strokeStyle = near ? C.accent : C.border; ctx.lineWidth = near ? 1.5 : 1;
      ctx.beginPath(); ctx.moveTo(a.q.x, a.q.y); ctx.lineTo(b.q.x, b.q.y); ctx.stroke();
    }
    [...nodes].sort((a, b) => b.q.z - a.q.z).forEach((n) => {
      const { x, y, z, f } = n.q, active = n === hover || n === selected;
      const r = (n.kind === "core" ? 9 : 6) * f * (active ? 1.35 : 1);
      ctx.globalAlpha = .35 + (1 - (z + 1) / 2) * .65;
      if (active) { ctx.fillStyle = C.accent; ctx.globalAlpha = .18; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.fillStyle = COLOR[n.kind]; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      if (n.kind === "tool" || n.kind === "core") { ctx.strokeStyle = COLOR[n.kind]; ctx.globalAlpha *= .5; ctx.beginPath(); ctx.arc(x, y, r + 4 * f, 0, 7); ctx.stroke(); }
      ctx.globalAlpha = active ? 1 : .4 + (1 - (z + 1) / 2) * .6;
      ctx.fillStyle = active ? C.text : C.muted;
      ctx.font = `500 ${Math.round(11 * f)}px "JetBrains Mono Variable", monospace`;
      ctx.fillText(n.label.toUpperCase(), x + r + 7, y + 4);
    });
    ctx.globalAlpha = 1;
  }
  function loop() { if (!running) return; yaw += vy; if (!drag) vy += ((reduced ? 0 : .0016) - vy) * .02; draw(); raf = requestAnimationFrame(loop); }
  function start() { if (running) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  // Arrastrar para girar; clic (sin apenas movimiento) selecciona
  let drag = null;
  const hit = (e) => { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = 22; for (const n of proj) { const d = Math.hypot(n.q.x - x, n.q.y - y); if (d < bd) { bd = d; best = n; } } return best; };
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; });
  canvas.addEventListener("pointermove", (e) => {
    if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy); yaw += dx * .006; pitch = Math.max(-1.1, Math.min(1.1, pitch + dy * .004)); vy = dx * .0008; drag.x = e.clientX; drag.y = e.clientY; if (!running) draw(); return; }
    const h = hit(e); if (h !== hover) { hover = h; canvas.style.cursor = h ? "pointer" : "grab"; if (!running) draw(); }
  });
  canvas.addEventListener("pointerup", (e) => { const d = drag; drag = null; canvas.style.cursor = "grab"; if (d && d.moved < 6) { const h = hit(e); if (h) select(h); } });
  canvas.addEventListener("pointerleave", () => { hover = null; if (!running) draw(); });
  function select(n) { selected = n; draw(); onSelect && onSelect(n); }

  new ResizeObserver(resize).observe(canvas);
  // Solo anima cuando se ve (ahorra batería y CPU)
  new IntersectionObserver(([e]) => (e.isIntersecting && !reduced ? start() : stop())).observe(canvas);
  resize();
  return { select: (id) => select(nodes.find((n) => n.id === id)), clear: () => { selected = null; draw(); } };
};
