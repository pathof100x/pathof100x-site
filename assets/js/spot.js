/* Spot it: 60 seconds, tap what the lesson talks about. A wrong tap costs 3 seconds. */
(() => {
  const root = document.getElementById("spot"); if (!root) return;
  const NS = "http://www.w3.org/2000/svg", { r: CH, l: LINK } = JSON.parse(root.querySelector("script").textContent), LONG = 60;
  const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const btn = (c, x, f) => { const b = h("button", c, x); b.type = "button"; b.onclick = f; return b; };
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const best = { get() { try { return +localStorage.getItem("spot-best") || 0; } catch { return 0; } }, set(v) { try { localStorage.setItem("spot-best", v); } catch { /* private window */ } } };
  const top = h("div", "md-top"), clock = h("b", "sp-clock"), pts = h("span", "md-count"), bar = h("div", "sp-bar"), fill = h("i"), title = h("h2", "gm-title"), note = h("p", "md-text sp-note"), box = h("div", "gm-box sp-box"), foot = h("div", "gm-bar two");
  bar.append(fill); top.append(clock, pts); title.setAttribute("aria-live", "polite"); note.setAttribute("aria-live", "polite"); root.replaceChildren(top, bar, title, note, box, foot);
  let deck = [], q = null, c = null, on = false, end = 0, score = 0, miss = [], tries = 0, lock = false, X = null, timer = 0;

  function draw(mark, bad) {
    const W = Math.max(270, Math.min(box.clientWidth || 800, 1000)), small = W < 620, H = small ? 320 : 400, pad = 26, d = c.c, right = W - 8, sp = (right - 8) / d.length;
    let lo = Math.min(...d.map((k) => k[2])), hi = Math.max(...d.map((k) => k[1])); if (q.line) { lo = Math.min(lo, q.line[0]); hi = Math.max(hi, q.line[0]); } const p = (hi - lo) * 0.09; lo -= p; hi += p;
    X = { sp, at: (x) => Math.round((x - 8) / sp - 0.5), W, Y: (y) => hi - (y - pad) / (H - 2 * pad) * (hi - lo) }; const x = (i) => 8 + (i + 0.5) * sp, Y = (v) => pad + (hi - v) / (hi - lo) * (H - 2 * pad);
    const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("class", "lc-svg md-tap"); s.setAttribute("role", "img"); s.setAttribute("aria-label", "Practice chart. " + q.ask);
    const add = (t, o, tx) => { const e = document.createElementNS(NS, t); for (const k in o) e.setAttribute(k, o[k]); if (tx != null) e.textContent = tx; s.append(e); return e; };
    for (let g = 1; g < 5; g++) add("line", { x1: 0, x2: W, y1: pad + g * (H - 2 * pad) / 5, y2: pad + g * (H - 2 * pad) / 5, class: "md-grid" });
    if (c.band) { const a = x(c.band[0]) - sp / 2, b = x(c.band[1]) + sp / 2; add("rect", { x: a, y: 0, width: b - a, height: H - 20, class: "md-band on" }); add("text", { x: (a + b) / 2, y: 16, "text-anchor": "middle", class: "lc-lab" }, c.band[2]); }
    const zone = (z, from) => add("rect", { x: x(from) - sp / 2, y: Y(z[1]), width: right - x(from) + sp / 2, height: Y(z[0]) - Y(z[1]), class: "gm-gap" });
    if (q.show) zone(q.show, q.after); if (mark && q.zone) zone(q.zone, q.at[0] - 1);
    if (q.line) { add("line", { x1: 0, x2: W, y1: Y(q.line[0]), y2: Y(q.line[0]), class: "md-line " + (q.line[2] ? "md-dot" : "md-asia") }); const dot = q.line[2], k = Math.floor(d.length * 0.45), under = dot ? d[k][3] > q.line[0] : Y(q.line[0]) > H / 2; add("text", { x: dot ? x(k) : W - 6, y: Y(q.line[0]) + (under ? 16 : -7), "text-anchor": dot ? "middle" : "end", class: "lc-lab " + (dot ? "" : "md-asia") }, q.line[1]); }
    const w = Math.max(2, sp * 0.76); d.forEach((k, i) => { const u = k[3] >= k[0], t = Y(Math.max(k[0], k[3])); add("line", { x1: x(i), x2: x(i), y1: Y(k[1]), y2: Y(k[2]), class: u ? "md-wu" : "md-wd" }); add("rect", { x: x(i) - w / 2, y: t, width: w, height: Math.max(1, Y(Math.min(k[0], k[3])) - t), class: u ? "md-up" : "md-dn" }); });
    const m = c.m || 1, every = m === 30 ? (small ? 12 : 8) : (small ? 15 : 10); d.forEach((_, i) => { const t = (c.t + i * m) % 1440; if ((m === 30 ? t / 30 : t) % every === 0 && x(i) > 24 && x(i) < W - 24) add("text", { x: x(i), y: H - 5, "text-anchor": "middle", class: "md-price" }, `${(Math.floor(t / 60) + 11) % 12 + 1}${m === 30 ? "" : ":" + String(t % 60).padStart(2, "0")} ${t < 720 ? "AM" : "PM"}`); });
    if (mark) q.at.forEach((i) => add("rect", { x: x(i) - Math.max(sp, 12) / 2 - 3, y: Y(d[i][1]) - 6, width: Math.max(sp, 12) + 6, height: Y(d[i][2]) - Y(d[i][1]) + 12, rx: 5, class: "sp-hit" }));
    if (bad != null) { const y = Y((d[bad][1] + d[bad][2]) / 2); add("path", { d: `M${x(bad) - 8} ${y - 8}l16 16m0-16l-16 16`, class: "sp-miss" }); }
    s.addEventListener("click", tap); box.replaceChildren(s);
  }
  function tap(e) {
    if (!on || lock) return; const r = e.currentTarget.getBoundingClientRect(), px = (e.clientX - r.left) * X.W / r.width, i = Math.max(0, Math.min(c.c.length - 1, X.at(px))), reach = Math.max(X.sp * 0.75, 13), mid = (k) => 8 + (k + 0.5) * X.sp;
    const wide = q.zone ? X.sp * 1.5 : 0, hit = q.at.some((k) => Math.abs(px - mid(k)) <= Math.max(reach, wide));
    if (hit) { score++; lock = true; pts.textContent = `${score} found`; note.textContent = tries ? "There it is." : "Yes."; draw(true); setTimeout(next, 550); return; }
    tries++; end -= 3000; if (!miss.includes(q)) miss.push(q);
    if (tries < 2) { note.textContent = "Not that one. 3 seconds gone, try again."; draw(false, i); } else { lock = true; note.textContent = "It was here."; draw(true, i); setTimeout(next, 1300); }
  }
  function next() { if (!on) return; if (!deck.length) deck = fresh(); [c, q] = deck.pop(); tries = 0; lock = false; title.textContent = q.ask; note.textContent = ""; draw(); }
  const fresh = () => { const all = shuffle(CH.flatMap((k) => k.q.map((z) => [k, z]))), out = []; while (all.length) { const p = out[out.length - 1]; let i = all.findIndex((z) => !p || (z[0] !== p[0] && z[1].lesson !== p[1].lesson)); if (i < 0) i = 0; out.push(all.splice(i, 1)[0]); } return out; };
  function tick() { const l = Math.max(0, end - Date.now()); clock.textContent = `${Math.ceil(l / 1000)}s`; clock.classList.toggle("low", l < 10000); fill.style.width = `${l / LONG / 10}%`; if (l <= 0) finish(); }
  function start() { on = true; score = 0; miss = []; deck = fresh(); end = Date.now() + LONG * 1000; pts.textContent = "0 found"; foot.replaceChildren(btn("lc-btn", "Skip", () => { if (on && !lock) { if (!miss.includes(q)) miss.push(q); next(); } })); clearInterval(timer); timer = setInterval(tick, 200); next(); tick(); const r = root.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) root.scrollIntoView({ block: "start" }); }
  function finish() {
    on = false; clearInterval(timer); const old = best.get(), top = score > old; if (top) best.set(score);
    const big = h("div", "gm-score"); big.append(h("b", "", String(score))); box.replaceChildren(big); clock.textContent = "Time"; clock.classList.remove("low"); pts.textContent = `Best: ${Math.max(old, score)}`;
    title.textContent = top && old ? "New best score." : `You found ${score} in ${LONG} seconds.`; note.replaceChildren();
    const ls = [...new Set(miss.map((m) => m.lesson.split("/").pop()))].slice(0, 4); if (ls.length) { note.append("Worth another look: "); ls.forEach((k, i) => { const a = h("a", "", LINK[k].t); a.href = LINK[k].u; note.append(i ? ", " : "", a); }); } else note.textContent = score ? "Not a single miss." : "";
    foot.replaceChildren(btn("lc-btn lc-main", "Play again", start), share(score));
  }
  function share(n) { const text = `I spotted ${n} in 60 seconds on Spot it. Can you beat it?`, url = location.origin + location.pathname + "#spot-it"; const b = btn("lc-btn", "Challenge a friend", async () => { try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); b.textContent = "Copied. Paste it anywhere"; } } catch { /* closed */ } }); return b; }
  function intro() { on = false; clearInterval(timer); clock.textContent = `${LONG}s`; clock.classList.remove("low"); fill.style.width = "100%"; const b = best.get(); pts.textContent = b ? `Best: ${b}` : ""; title.textContent = "How many can you find in 60 seconds?"; note.textContent = "I name it, you tap it on the chart: sweeps, gaps, order blocks, session highs and lows. A wrong tap costs 3 seconds."; [c, q] = [CH[0], { ...CH[0].q[2], ask: "" }]; draw(true); box.firstChild.classList.remove("md-tap"); foot.replaceChildren(btn("lc-btn lc-main", "Start the clock", start)); }
  document.addEventListener("game", (e) => { if (e.detail !== "spot-it") { if (on) intro(); } else if (on || clock.textContent !== "Time") intro(); });
  let w = 0; new ResizeObserver(() => { if (box.clientWidth && box.clientWidth !== w) { w = box.clientWidth; if (box.querySelector("svg")) draw(!on); } }).observe(box);
  intro();
})();
