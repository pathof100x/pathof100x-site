/* "How I take a trade": two practice sessions, one long and one short, marked step by step. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.getElementById("model"); if (!root) return;
  const D = JSON.parse(root.querySelector("script").textContent);
  const h = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const btn = (c, txt, fn) => { const b = h("button", c, txt); b.type = "button"; b.addEventListener("click", fn); return b; };
  const range = ([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const money = (v) => v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });

  let T, steps, at, A, B, L, short = false, cur = 0, solved = new Set(), n = 0, view = null, frame = 0;
  function load() {
    T = short ? D.bear : D.bull; steps = T.steps; A = T.A; B = T.B; at = Object.fromEntries(steps.map((s, i) => [s.id, i])); L = {};
    for (const [k, w] of Object.entries(D.windows)) {
      const hi = range(w).reduce((m, i) => (A[i][1] > A[m][1] ? i : m), w[0]), lo = range(w).reduce((m, i) => (A[i][2] < A[m][2] ? i : m), w[0]);
      L[k + "H"] = { i: hi, p: A[hi][1] }; L[k + "L"] = { i: lo, p: A[lo][2] };
    }
  }
  load();
  const LEVELS = [
    ["pdH", "pdh", "Previous day high", "PDH", "pd"], ["pdL", "pdl", "Previous day low", "PDL", "pd"],
    ["asiaH", "ah", "Asia high", "Asia H", "asia"], ["asiaL", "al", "Asia low", "Asia L", "asia"],
    ["londonH", "lh", "London high", "LDN H", "london"], ["londonL", "ll", "London low", "LDN L", "london"]];
  const BANDS = [["pd", "Previous day", "Prev. day"], ["asia", "Asia", "Asia"], ["london", "London", "London"]];

  const reached = (id) => cur > at[id] || (cur === at[id] && (steps[cur].tap == null || solved.has(cur)));
  const waiting = () => steps[cur].tap != null && !solved.has(cur);
  const time = (s, i) => { // candle start time, New York
    const m = s.c === "A" ? (18 * 60 + (i < 46 ? i : i - 46) * 30) % 1440 : T.start + i, hr = Math.floor(m / 60);
    return `${(hr + 11) % 12 + 1}${s.c === "A" && m % 60 === 0 ? "" : ":" + String(m % 60).padStart(2, "0")} ${hr < 12 ? "AM" : "PM"}`;
  };
  const lastA = () => A.length - 1;
  const fit = (s) => {
    if (s.y) return [...s.v, ...s.y];
    const c = A.slice(s.v[0], Math.min(s.v[1], lastA()) + 1), lo = Math.min(...c.map((x) => x[2])), hi = Math.max(...c.map((x) => x[1])), pad = (hi - lo) * 0.07;
    return [...s.v, lo - pad, hi + pad];
  };

  /* ---- page parts ---- */
  const top = h("div", "md-top"), sw = h("div", "md-switch"); sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Trade direction");
  const longB = btn("", "Bullish", () => side(false)), shortB = btn("", "Bearish", () => side(true)); sw.append(longB, shortB);
  const count = h("span", "md-count"); top.append(sw, count);
  const nav = h("div", "md-nav"); nav.setAttribute("role", "group"); nav.setAttribute("aria-label", "Jump to a part");
  let chapters, chips;
  function tabs() { chapters = [...new Set(steps.map((s) => s.ch))]; chips = chapters.map((c) => btn("", c, () => go(steps.findIndex((s) => s.ch === c)))); nav.replaceChildren(...chips); }
  const box = h("div", "md-box"), title = h("h3", "md-title"), text = h("p", "md-text"), ask = h("p", "md-ask"), learn = h("a", "md-learn"), bar = h("div", "lc-bar");
  const live = h("div"); live.setAttribute("aria-live", "polite"); live.append(title, text, ask);
  const back = btn("lc-btn", "Back", () => go(cur - 1)), show = btn("lc-btn md-show", "Show me", () => solve(false)), next = btn("lc-btn lc-main", "Next", () => (cur === steps.length - 1 ? restart() : go(cur + 1)));
  bar.append(back, next, show);
  root.replaceChildren(top, nav, box, live, learn, bar);

  /* ---- drawing ---- */
  function draw() {
    const s = steps[cur], set = s.c === "A" ? A : B, end = s.c === "A" ? lastA() + 1 : n;
    const W = Math.max(280, Math.min(box.clientWidth || 800, 1000)), small = W < 620, H = small ? 350 : 460;
    const [a, b, lo, hi] = view, axis = small ? 44 : 62, names = small ? 48 : 128, topP = 30, bot = 26, plot = W - axis, right = plot - names, sp = (right - 6) / (b - a + 1);
    const X = (i) => 6 + (i - a + 0.5) * sp, Y = (v) => H - bot - ((v - lo) / (hi - lo)) * (H - topP - bot), seen = (v) => v > lo && v < hi;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "lc-svg" + (waiting() ? " md-tap" : "")); svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `Practice chart, ${s.c === "A" ? "30-minute" : "1-minute"} chart. ${s.title}`);
    const el = (t, o, txt, to = svg) => { const e = document.createElementNS(NS, t); for (const k in o) e.setAttribute(k, o[k]); if (txt != null) e.textContent = txt; to.append(e); return e; };
    const clip = el("clipPath", { id: "md-clip" }); el("rect", { x: 0, y: 0, width: plot, height: H - bot }, null, clip);
    const g = el("g", { "clip-path": "url(#md-clip)" }), labels = [];

    // grid, price axis and time axis
    const raw = (hi - lo) / (small ? 6 : 8), mag = 10 ** Math.floor(Math.log10(raw)), tick = [1, 2, 2.5, 5, 10].map((q) => q * mag).find((q) => q >= raw);
    for (let v = Math.ceil(lo / tick) * tick; v < hi; v += tick) { const y = Y(v); if (y < 22 || y > H - bot - 4) continue; el("line", { x1: 0, x2: plot, y1: y, y2: y, class: "md-grid" }, null, g); el("text", { x: W - 5, y: y + 4, class: "md-price", "text-anchor": "end" }, money(v)); }
    const every = Math.max(1, Math.ceil((small ? 62 : 84) / sp)), step = (s.c === "A" ? [2, 4, 8, 12, 16, 24] : [5, 10, 15, 30, 60]).find((q) => q >= every) || 24;
    for (let i = Math.ceil(a); i <= b; i++) if (s.c === "A" ? (i < 46 ? i : i - 46) % step === 0 && !(i < 46 && 46 - i < every) : (i + T.start) % step === 0) { const x = X(i); if (x > 24 && x < right) { el("line", { x1: x, x2: x, y1: 0, y2: H, class: "md-grid" }, null, g); el("text", { x, y: H - 8, class: "lc-tick", "text-anchor": "middle" }, time(s, i)); } }

    const line = (v, from, cls, label) => { if (!seen(v)) return; el("line", { x1: from == null ? 0 : Math.max(0, X(from)), x2: right, y1: Y(v), y2: Y(v), class: "md-line " + cls }, null, g); labels.push([Y(v), label, cls]); };
    if (s.c === "A") {
      const focus = Array.isArray(s.tap) ? s.tap[0] : null, whole = b - a > 60;
      for (const [k, name, tiny] of BANDS) {
        const [f, t] = D.windows[k], x = Math.max(0, X(f) - sp / 2), x2 = Math.min(right, X(t) + sp / 2); if (x2 - x < 8) continue;
        el("rect", { x, y: 0, width: x2 - x, height: H - bot, class: "md-band" + (!focus || focus === k ? " on" : "") }, null, g);
        const nm = small ? tiny : name; if (x2 - x > nm.length * 8 || whole) el("text", { x: (x + x2) / 2, y: whole && small && k === "london" ? 34 : 18, class: "lc-tag", "text-anchor": "middle" }, nm, g);
      }
    }
    const marks = s.c === "B" ? T.marks.filter((m) => cur >= at[m.at] && cur <= at[m.to || steps.at(-1).id] && !(m.hit && cur === at[m.at] && !solved.has(cur)) && !(m.k === "ring" && m.i >= n)) : [];
    for (const m of marks) if (m.k === "zone") { const y = Y(m.b), x = X(m.from) - sp / 2; el("rect", { x, y, width: Math.max(0, right - x), height: Math.max(2, Y(m.a) - y), class: "lc-zone " + m.cls }, null, g); labels.push([(y + Y(m.a)) / 2, small ? m.short : m.label, "zone"]); }

    set.forEach((c, i) => {
      if (i < Math.floor(a) || i > Math.ceil(b) || i >= end) return;
      const [o, hh, l, cl] = c, up = cl >= o, y = Y(Math.max(o, cl)), w = Math.max(1.6, sp * 0.78);
      el("line", { x1: X(i), x2: X(i), y1: Y(hh), y2: Y(l), class: up ? "md-wu" : "md-wd" }, null, g);
      el("rect", { x: X(i) - w / 2, y, width: w, height: Math.max(1, Y(Math.min(o, cl)) - y), class: up ? "md-up" : "md-dn" }, null, g);
    });

    const ring = (i, v) => el("circle", { cx: X(i), cy: Y(v), r: Math.max(8, Math.min(14, sp * 0.8)), class: "lc-ring" }, null, g);
    if (s.c === "A") {
      for (const [k, id, long, tiny, grp] of LEVELS) if (reached(id)) { const gone = T.gone.includes(k) && reached("cross"); line(L[k].p, L[k].i, "md-" + grp + (gone ? " gone" : ""), gone ? (small ? "taken" : long + ", taken") : small ? tiny : long); }
      if (s.id === "cross") { const k = T.gone[0], i = range([D.windows.asia[1] + 1, lastA()]).find((q) => A[q][1] > L[k].p); ring(i, L[k].p); }
    }
    for (const m of marks) {
      if (m.k === "line") line(m.p, m.from, m.cls, small ? m.short : m.label);
      else if (m.k === "ring") ring(m.i, m.p);
      else if (m.k === "tag") el("text", { x: X(m.i), y: m.below ? Y(set[m.i][2]) + 17 : Y(set[m.i][1]) - 8, class: "lc-tag", "text-anchor": "middle" }, m.text, g);
    }
    if (s.tap != null && solved.has(cur)) { if (Array.isArray(s.tap)) { const q = L[s.tap.join("")]; ring(q.i, q.p); } else if (s.id === "sweep") ring(s.tap, short ? B[s.tap][1] : B[s.tap][2]); else if (s.id === "entry") ring(s.tap, T.marks.find((m) => m.at === "entry").p); else if (s.id !== "fvg" && s.id !== "ifvg") ring(s.tap, B[s.tap][3]); }

    labels.sort((x, y) => x[0] - y[0]);
    for (let i = 1; i < labels.length; i++) labels[i][0] = Math.max(labels[i][0], labels[i - 1][0] + 16);
    for (let i = labels.length - 1, m = H - bot - 6; i >= 0; i--, m -= 16) labels[i][0] = Math.min(labels[i][0], m);
    labels.forEach(([y, t, c]) => el("text", { x: right + 5, y: y + 4, class: "lc-lab " + c }, t));

    if (waiting()) svg.addEventListener("click", (e) => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * (W / r.width), near = Math.max(11, sp * 0.75), arr = Array.isArray(s.tap);
      // a candle that reaches the same price, give or take a hair, is also a right answer
      const good = arr ? range(D.windows[s.tap[0]]).filter((i) => Math.abs(A[i][s.tap[1] === "H" ? 1 : 2] - L[s.tap.join("")].p) <= (hi - lo) * 0.012) : [s.tap];
      if (good.some((i) => Math.abs(x - X(i)) <= near)) solve(true); else { ask.className = "md-ask no"; ask.textContent = "Not that one. " + s.hint; }
    });
    box.replaceChildren(svg);
  }

  function animate(from) {
    cancelAnimationFrame(frame);
    const s = steps[cur], to = fit(s), n0 = n, n1 = s.n || 0, t0 = performance.now(), grow = s.c === "B" && n1 > n0 ? Math.min(4200, (n1 - n0) * 160) : 0;
    const tick = (now) => {
      const t = still || !from ? 1 : Math.min(1, (now - t0) / 500), e = 1 - (1 - t) ** 3;
      view = from ? from.map((v, i) => v + (to[i] - v) * e) : to;
      const g = still || !grow ? 1 : Math.min(1, Math.max(0, (now - t0 - 250) / grow)); n = Math.round(n0 + (n1 - n0) * g);
      draw(); if (t < 1 || g < 1) frame = requestAnimationFrame(tick);
    };
    tick(t0);
  }
  function solve(byHand) { solved.add(cur); cancelAnimationFrame(frame); view = fit(steps[cur]); n = steps[cur].n || 0; paint(byHand); draw(); }
  function paint(byHand) {
    const s = steps[cur], w = waiting();
    title.textContent = s.title; text.textContent = s.text;
    ask.className = "md-ask" + (s.tap != null && !w ? " yes" : ""); ask.textContent = s.tap == null ? "" : w ? s.ask : (byHand ? "Got it. " : "") + s.ok; ask.hidden = s.tap == null;
    learn.hidden = !s.learn; if (s.learn) { const [href, name] = D.links[s.learn]; learn.href = href; learn.textContent = "Lesson: " + name; }
    back.disabled = cur === 0; next.textContent = cur === steps.length - 1 ? "Start over" : "Next"; show.hidden = !w;
    next.classList.toggle("lc-main", !w); show.classList.toggle("lc-main", false);
    count.textContent = `Step ${cur + 1} of ${steps.length}`;
    chips.forEach((c, i) => { const on = chapters[i] === s.ch; c.classList.toggle("on", on); on ? c.setAttribute("aria-current", "step") : c.removeAttribute("aria-current"); if (on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = c.offsetLeft - nav.offsetLeft - 12; });
    longB.setAttribute("aria-pressed", !short); shortB.setAttribute("aria-pressed", short);
  }
  function go(to) {
    const same = steps[to].c === steps[cur].c && view, from = same ? view.slice() : null, fwd = to === cur + 1;
    if (!fwd || !same) n = steps[to].c === "B" ? (fwd && !same ? 4 : steps[to].n) : 0;
    cur = to; paint(); animate(from);
  }
  // Starting over, or switching direction, always goes back to step 1 with a clean chart.
  function restart() { cancelAnimationFrame(frame); solved = new Set(); cur = 0; n = 0; nav.scrollLeft = 0; view = fit(steps[0]); paint(); draw(); }
  function side(s) { if (s === short) return; short = s; load(); tabs(); restart(); }

  tabs(); paint(); let w = 0;
  new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; if (view) draw(); } }).observe(box);
  view = fit(steps[0]); draw();
})();
