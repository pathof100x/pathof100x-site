/* Interactive lesson charts: step-through, "try it" sliders, tap-the-candle and quizzes. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const h = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const btn = (c, txt, fn) => { const b = h("button", c, txt); b.type = "button"; b.addEventListener("click", fn); return b; };

  function draw(box, d, n, step, onTap, picked) {
    const W = Math.max(290, Math.min(box.clientWidth || 640, 760)), H = W < 480 ? 290 : 360;
    const gut = d.marks.some((m) => m.label) ? 84 : 14, top = 26, bot = 28, left = 10;
    const all = d.candles, slots = d.slots || all.length;
    const px = d.marks.flatMap((m) => (m.k === "zone" ? [m.a, m.b] : m.k === "line" ? [m.p] : []));
    const lo = d.lo ?? Math.min(...all.filter(Boolean).map((c) => c[2]), ...px), hi = d.hi ?? Math.max(...all.filter(Boolean).map((c) => c[1]), ...px);
    const sp = (W - gut - left) / slots, X = (i) => left + (i + 0.5) * sp, Y = (p) => H - bot - ((p - lo) / (hi - lo)) * (H - top - bot);
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "lc-svg");
    svg.setAttribute("role", onTap ? "group" : "img"); svg.setAttribute("aria-label", d.label);
    const el = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; svg.append(e); return e; };
    const on = d.marks.filter((m) => (m.at ?? 0) <= step && step <= (m.until ?? 99));
    const right = W - gut, labels = [];
    (d.ticks || []).forEach(([i, t]) => el("text", { x: X(i), y: H - 8, class: "lc-tick", "text-anchor": "middle" }, t));
    for (const m of on) {
      if (m.k === "band") {
        const x = X(m.a) - sp / 2, w = (m.b - m.a + 1) * sp;
        el("rect", { x, y: 0, width: w, height: H - bot + 6, class: "lc-band" });
        if (m.text) el("text", { x: x + w / 2, y: 15, class: "lc-tag", "text-anchor": "middle" }, m.text);
      } else if (m.k === "zone") {
        const x = X(m.from ?? 0) - sp / 2, y = Y(Math.max(m.a, m.b)), ht = Math.max(0, Y(Math.min(m.a, m.b)) - y);
        el("rect", { x, y, width: right - x, height: ht, class: "lc-zone lc-" + (m.s || "light") });
        if (m.label) labels.push([y + ht / 2, m.label]);
      } else if (m.k === "line") {
        el("line", { x1: X(m.from ?? 0), x2: m.to != null ? X(m.to) + sp / 2 : right, y1: Y(m.p), y2: Y(m.p), class: "lc-line lc-l-" + (m.s || "dash") + (m.label === "entry" ? " lc-key" : "") });
        if (m.label) labels.push([Y(m.p), m.label]);
      }
    }
    all.slice(0, n).forEach((cd, i) => {
      if (!cd) return;
      const [o, hh, l, c] = cd;
      const up = c >= o, w = sp * 0.82, y = Y(Math.max(o, c)), g = up ? "lc-up" : "lc-dn";
      el("line", { x1: X(i), x2: X(i), y1: Y(hh), y2: Y(l), class: "lc-wick" });
      el("rect", { x: X(i) - w / 2, y, width: w, height: Math.max(2, Y(Math.min(o, c)) - y), class: g + (picked === i ? " lc-pick" : "") });
      if (onTap) {
        const r = el("rect", { x: X(i) - sp / 2, y: 0, width: sp, height: H, class: "lc-hit", tabindex: 0, role: "button", "aria-label": `Candle ${i + 1}` });
        r.addEventListener("click", () => onTap(i));
        r.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(i); } });
      }
    });
    for (const m of on) {
      if (m.i != null && m.i >= n) continue;
      if (m.k === "tag") {
        const c = all[m.i], above = m.pos !== "below";
        const len = m.text.length * 3.9, x = Math.min(Math.max(X(m.i), left + len), right - len);
        el("text", { x, y: above ? Y(c[1]) - 8 : Y(c[2]) + 18, class: "lc-tag", "text-anchor": "middle" }, m.text);
      } else if (m.k === "ring") el("circle", { cx: X(m.i), cy: Y(m.p), r: Math.max(9, sp * 0.45), class: "lc-ring" });
    }
    labels.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < labels.length; i++) if (labels[i][0] - labels[i - 1][0] < 16) labels[i][0] = labels[i - 1][0] + 16;
    labels.forEach(([y, t]) => el("text", { x: right + 7, y: y + 4, class: "lc-lab" + (t === "entry" ? " lc-key" : "") }, t));
    box.replaceChildren(svg);
  }
  const redraw = (box, fn) => { let w = 0; new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; fn(); } }).observe(box); fn(); };

  function steps(root, d) {
    let s = 0, n = d.steps[0].n, timer = 0, playing = false;
    const box = h("div", "lc-box"), cap = h("p", "lc-cap"), dots = h("div", "lc-dots"), bar = h("div", "lc-bar");
    cap.setAttribute("aria-live", "polite");
    const paint = () => draw(box, d, n, s);
    const stop = () => { clearTimeout(timer); playing = false; play.textContent = "Play"; };
    function go(t, then) {
      clearTimeout(timer); const fwd = t > s; s = t; const target = d.steps[s].n;
      cap.textContent = d.steps[s].t; [...dots.children].forEach((x, i) => x.classList.toggle("on", i <= s));
      back.disabled = s === 0; next.disabled = s === d.steps.length - 1;
      if (!fwd || still) n = target;
      (function tick() { if (n < target) n++; paint(); if (n < target) timer = setTimeout(tick, 170); else if (then) timer = setTimeout(then, 1400 + d.steps[s].t.length * 38); })();
    }
    const back = btn("lc-btn", "Back", () => { stop(); if (s) go(s - 1); });
    const next = btn("lc-btn lc-main", "Next", () => { stop(); if (s < d.steps.length - 1) go(s + 1); });
    const run = () => { if (!playing) return; if (s < d.steps.length - 1) go(s + 1, run); else stop(); };
    const play = btn("lc-btn", "Play", () => { if (playing) return stop(); playing = true; play.textContent = "Pause"; if (s === d.steps.length - 1) { n = 0; go(0, run); } else run(); });
    d.steps.forEach(() => dots.append(h("i")));
    if (d.steps.length > 1) bar.append(back, next, play, dots);
    root.replaceChildren(h("p", "lc-title", d.title), box, cap, bar); redraw(box, paint); go(0);
  }

  const ampm = (m) => `${((m / 60 + 11) | 0) % 12 + 1}:${String(m % 60).padStart(2, "0")} ${m % 1440 < 720 ? "AM" : "PM"}`;
  function clock(box, d, v) {
    const W = Math.max(290, Math.min(box.clientWidth || 640, 760)), H = 150, X = (m) => 12 + ((m - d.min) / (d.max - d.min)) * (W - 24);
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "lc-svg"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", d.label);
    const el = (t, a, x) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (x != null) e.textContent = x; svg.append(e); };
    el("rect", { x: 12, y: 58, width: W - 24, height: 40, rx: 4, class: "lc-day" });
    d.windows.forEach((w, i) => { el("rect", { x: X(w.a), y: 58, width: X(w.b) - X(w.a), height: 40, class: "lc-win" + (v >= w.a && v < w.b ? " on" : "") }); el("text", { x: Math.min(Math.max(X((w.a + w.b) / 2), 12 + w.short.length * 3.8), W - 12 - w.short.length * 3.8), y: i % 2 ? 30 : 48, class: "lc-tag", "text-anchor": "middle" }, w.short); });
    d.hours.forEach((m) => el("text", { x: X(m), y: 120, class: "lc-tick", "text-anchor": m === d.min ? "start" : m === d.max ? "end" : "middle" }, ampm(m).replace(":00", "")));
    el("line", { x1: X(v), x2: X(v), y1: 52, y2: 104, class: "lc-now" }); el("text", { x: Math.min(Math.max(X(v), 40), W - 40), y: 141, class: "lc-tag", "text-anchor": "middle" }, ampm(v));
    box.replaceChildren(svg);
  }
  const pts = (v) => `${v} point${v === 1 ? "" : "s"}`;
  const TRY = {
    /* One candle's close against a level: sweep, BOS, MSS, CISD, breaker */
    close(v, d) {
      const up = d.dir > 0, o = d.open, w = d.wick, past = up ? v > d.level : v < d.level, ok = d.want === "past" ? past : !past;
      const last = up ? [o, Math.max(w, v + 1, o + 1), Math.min(o, v) - 2, v] : [o, Math.max(o, v) + 2, Math.min(w, v - 1, o - 1), v];
      return { label: d.label, lo: d.lo, hi: d.hi, candles: [...d.candles, last], slots: d.candles.length + 2,
        marks: [{ k: "line", p: d.level, from: d.from, label: d.name, s: "dash" }, { k: "line", p: v, from: d.candles.length, label: "close", s: "dot" }].concat(d.zone ? [{ k: "zone", a: d.zone[0], b: d.zone[1], from: d.zone[2], s: ok ? "hot" : "hatch" }] : []), ok, say: past ? d.past : d.back };
    },
    equal(v) {
      const g = v - 78, ok = Math.abs(g) <= 1;
      return { label: "Two highs, the second one adjustable", lo: 34, hi: 90, candles: [[44, 60, 42, 58], [58, 78, 56, 74], [74, 76, 60, 62], [62, 64, 50, 52], [52, 62, 50, 60], [60, v, 58, Math.min(72, v - 1)], [Math.min(72, v - 1), Math.min(74, v), 56, 58]], slots: 8,
        marks: [{ k: "line", p: 78, from: 1, label: "high 1", s: "dash" }, { k: "line", p: v, from: 5, label: "high 2", s: "dot" }], ok,
        say: ok ? "Equal highs. They don't have to match to the tick, just close enough that everyone sees the same level." : g > 0 ? "Price already ran the first high. Those stops have been taken." : "A lower high. It isn't lined up with the first one." };
    },
    range(v, d) {
      const lo = 20, hi = 80, p = lo + (v / 100) * 60, a = 72 + (p - 72) / 3, b = 72 + ((p - 72) * 2) / 3, back = 100 - v;
      const q = (o, c) => [o, Math.min(80, Math.max(o, c) + 1.5), Math.max(20, Math.min(o, c) - 1.5), c];
      const ote = d.mode === "ote", ok = ote ? back >= 62 && back <= 79 : v < 50;
      const say = ote ? `Price has pulled back ${back}%. ` + (ok ? "That's inside the OTE zone." : back < 62 ? "Not deep enough yet." : "Past the zone. The move is getting weak.")
        : `Price is at ${v}% of the range. ` + (v === 50 ? "That's equilibrium, the middle. No edge either way." : v < 50 ? "That's discount. Look for buys here." : "That's premium. Look for sells here, not buys.");
      return { label: "A trading range with a movable price", lo: 12, hi: 88, candles: [[22, 30, 20, 28], [28, 46, 26, 44], [44, 52, 40, 48], [48, 68, 46, 66], [66, 80, 64, 72], q(72, a), q(a, b), q(b, p)], slots: 9, ok: ote ? ok : v !== 50, say,
        marks: ote ? [{ k: "zone", a: 80 - 37.2, b: 80 - 47.4, from: 4, s: ok ? "hot" : "light", label: "OTE" }, { k: "line", p: 80, from: 4, label: "high" }, { k: "line", p: 20, label: "low" }]
          : [{ k: "zone", a: 50, b: 80, s: v > 50 ? "hot" : "hatch", label: "premium" }, { k: "zone", a: 20, b: 50, s: v < 50 ? "hot" : "hatch", label: "discount" }, { k: "line", p: 50, label: "50%" }] };
    },
    smt(v) {
      const ok = v > 40, n = [[70, 72, 58, 60], [60, 62, 46, 48], [48, 52, 40, 50], [50, 62, 48, 60], [60, 64, 50, 52]];
      return { label: "NQ and ES side by side", lo: 24, hi: 80, candles: [...n, [52, 54, 32, 36], [36, 48, 34, 46], null, ...n, [52, 54, v, Math.max(46, v + 1)], [Math.max(46, v + 1), 62, 45, 60]], slots: 15,
        marks: [{ k: "line", p: 40, from: 2, to: 6 }, { k: "line", p: 40, from: 10, to: 14 }, { k: "tag", i: 0, text: "NQ" }, { k: "tag", i: 8, text: "ES" }, { k: "tag", i: 5, text: "lower low", pos: "below" }, { k: "tag", i: 13, text: ok ? "higher low" : "lower low", pos: "below" }], ok,
        say: ok ? "SMT divergence. NQ took its old low and ES didn't." : "No divergence. Both took their lows, so they agree." };
    },
    open(v, d) {
      const g = v - 60, ok = g !== 0, s = Math.sign(g) || 1;
      return { label: d.label, lo: 38, hi: 84, candles: [[50, 58, 48, 56], [56, 64, 54, 62], [62, 66, 57, 60], [v, v + 5, v - 3, v + 2 * s], [v + 2 * s, v + 6, v - 4, v + 3 * s]], slots: 7,
        marks: [{ k: "line", p: 60, from: 2, label: "close", s: "dot" }, { k: "line", p: v, from: 3, label: "open", s: "dot" }].concat(ok ? [{ k: "zone", a: 60, b: v, from: 2, s: "hot" }] : []), ok,
        say: ok ? `${d.short}. Price opened ${pts(Math.abs(g))} ${g > 0 ? "above" : "below"} the last close.` : "No gap. It opened right where it closed." };
    },
    push(v) {
      const c = 43 + v, l3 = c - Math.min(6, v * 0.4), g = l3 - 46, ok = g > 0;
      return { label: "Quiet candles, then one adjustable candle", lo: 36, hi: 88, candles: [[42, 45, 40, 44], [44, 46, 41, 42], [42, 45, 40, 44], [44, 46, 42, 43], [43, c + 2, 42, c], [c, c + 6, l3, c + 4]], slots: 7,
        marks: ok ? [{ k: "zone", a: 46, b: l3, from: 3, s: "hot", label: "FVG" }] : [], ok, say: ok ? `Displacement. That candle is about ${Math.round(v / 1.75)} times the size of the ones before it, and it left a gap.` : "Just another candle. No gap, no real intent." };
    },
    fvg(v) {
      const g = v - 48, ok = g > 0;
      return { label: "Three candles with an adjustable third candle", lo: 32, hi: 84, candles: [[40, 48, 36, 46], [46, 72, 45, 70], [70, 80, v, 76]], slots: 5,
        marks: [{ k: "line", p: 48, label: "1 high", s: "dot" }, { k: "line", p: v, from: 2, label: "3 low", s: "dot" }].concat(ok ? [{ k: "zone", a: 48, b: v, s: "hot" }] : []),
        ok, say: ok ? `FVG. The gap is ${pts(g)} tall.` : "No gap. Candle 3's wick reaches back to candle 1, so nothing was left behind." };
    },
    ifvg(v) {
      const ok = v > 62;
      return { label: "A bearish gap and a candle with an adjustable close", lo: 36, hi: 82, candles: [[76, 78, 62, 64], [64, 65, 44, 46], [46, 52, 40, 44], [44, 51, 42, 49], [49, Math.max(66, v + 2), Math.min(47, v - 2), v]], slots: 6,
        marks: [{ k: "zone", a: 52, b: 62, s: ok ? "hot" : "hatch", label: ok ? "iFVG" : "FVG" }, { k: "line", p: v, from: 4, label: "close", s: "dot" }],
        ok, say: ok ? "Inverted. The candle closed above the whole gap, so it can now act as support." : v >= 52 ? "Not yet. The close is still inside the gap." : "Not inverted. The wick went through, but the candle closed back below. A wick alone doesn't count." };
    },
    bpr(v) {
      const m = (c) => c.map((x) => x + v), a = 49 + v, b = 57 + v, lo = Math.max(51, a), hi = Math.min(60, b), ok = hi > lo;
      return { label: "A bearish gap and a movable bullish gap", lo: 24, hi: 88, candles: [[72, 74, 60, 62], [62, 63, 46, 47], [47, 51, 43, 44], m([46, 49, 44, 48]), m([48, 66, 47, 64]), m([64, 70, 57, 68])], slots: 7,
        marks: [{ k: "zone", a: 51, b: 60, s: "hatch", label: "bearish" }, { k: "zone", a, b, from: 3, s: "light", label: "bullish" }].concat(ok ? [{ k: "zone", a: lo, b: hi, from: 3, s: "hot" }] : []),
        ok, say: ok ? `BPR. The two gaps share ${pts(hi - lo)}.` : "No BPR. The two gaps don't overlap." };
    },
  };
  function tryit(root, d) {
    const box = h("div", "lc-box"), cap = h("p", "lc-cap"), lab = h("label", "lc-range", d.control), r = h("input");
    r.type = "range"; r.min = d.min; r.max = d.max; r.step = d.step || 1; r.value = d.value; lab.append(r); cap.setAttribute("aria-live", "polite");
    const paint = () => { let x;
      if (d.kind === "clock") { const v = +r.value, w = d.windows.find((q) => v >= q.a && v < q.b); clock(box, d, v); x = { ok: !!w, say: w ? w.say : d.outside }; r.setAttribute("aria-valuetext", ampm(v)); }
      else { x = TRY[d.kind](+r.value, d); draw(box, x, 99, 0); }
      cap.textContent = x.say; cap.classList.toggle("yes", x.ok); };
    r.addEventListener("input", paint);
    root.replaceChildren(h("p", "lc-title", d.title), box, lab, cap); redraw(box, paint);
  }
  function tap(root, d) {
    const box = h("div", "lc-box"), cap = h("p", "lc-cap", "Tap a candle."); cap.setAttribute("aria-live", "polite"); let pick = null, done = false;
    const paint = () => draw(box, d, 99, done ? 1 : 0, done ? null : (i) => { pick = i; done = i === d.answer; cap.textContent = done ? d.right : d.wrong; cap.classList.toggle("yes", done); paint(); }, pick);
    root.replaceChildren(h("p", "lc-title", d.title), box, cap); redraw(box, paint);
  }
  function quiz(root, d) {
    root.replaceChildren(h("p", "lc-title", "Quick quiz"));
    let score = 0, left = d.questions.length; const end = h("p", "lc-cap yes"); end.setAttribute("aria-live", "polite");
    d.questions.forEach((q) => {
      const w = h("div", "lc-q"), fb = h("p", "lc-cap"); fb.setAttribute("aria-live", "polite"); w.append(h("p", "lc-ask", q.ask));
      const bs = q.options.map((o, i) => btn("lc-opt", o, () => {
        bs.forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add("good"); }); if (i !== q.answer) bs[i].classList.add("bad"); else score++;
        fb.textContent = (i === q.answer ? "Correct. " : "Not quite. ") + q.why; if (!--left) end.textContent = `You got ${score} of ${d.questions.length}.`;
      })); w.append(...bs, fb); root.append(w);
    });
    root.append(end);
  }
  const kinds = { steps, tryit, tap, quiz };
  document.querySelectorAll(".lc").forEach((r) => { const d = JSON.parse(r.querySelector("script").textContent); kinds[r.dataset.kind](r, d); });
})();
