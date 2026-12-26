/* Interactive lesson charts: step-through, "try it" sliders, tap-the-candle, quizzes, and the psychology "what do you do" charts. */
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
    root.replaceChildren(h("p", "lc-title", d.title || "Quick quiz"));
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
  const usd = (v) => `${v < 0 ? "−" : v > 0 ? "+" : ""}$${Math.abs(v).toLocaleString("en-US")}`;
  const money = (el, v) => { el.textContent = usd(v); el.className = v < 0 ? "loss" : v > 0 ? "win" : ""; };
  /* Make a choice, then watch the same candles play out ($2 a point per contract).
     A choice has size, entry, from/end (candle count when it fills/closes) and exit. */
  function day(root, d) {
    let n = d.start, s = 0, pick = null, timer = 0;
    const box = h("div", "lc-box"), cap = h("p", "lc-cap"), bar = h("div"), top = h("div", "lc-pnl"), now = h("b"), size = h("span");
    cap.setAttribute("aria-live", "polite"); top.append(h("span", null, "Today"), now, size);
    const paint = () => {
      const c = pick || d.pos, held = c && c.size && n >= (c.from || 0), out = held && n >= (c.end || 99);
      draw(box, { ...d, marks: d.marks.concat(((pick || {}).marks || []).filter((m) => n >= (m.need || 0))) }, n, s);
      money(now, d.base + (held ? ((out ? c.exit : d.candles[n - 1][3]) - c.entry) * 2 * c.size : 0));
      size.textContent = held && !out ? `${c.size} contracts` : "no position";
    };
    const full = d.lo == null ? { lo: Math.min(...d.candles.map((c) => c[2]), ...d.choices.flatMap((c) => (c.marks || []).filter((m) => m.p).map((m) => m.p))), hi: Math.max(...d.candles.map((c) => c[1]), ...d.choices.flatMap((c) => (c.marks || []).filter((m) => m.p).map((m) => m.p))) } : {};
    d = { ...d, ...full };
    function reset() { clearTimeout(timer); n = d.start; s = 0; pick = null; cap.textContent = d.ask; cap.classList.remove("yes"); bar.replaceChildren(...d.choices.map((c) => btn("lc-opt", c.t, () => choose(c)))); paint(); }
    function choose(c) {
      pick = c; s = 1; cap.textContent = c.go || "You're back in. Watch the number."; cap.classList.remove("yes"); bar.replaceChildren();
      const done = () => { cap.textContent = c.say; cap.classList.toggle("yes", !!c.good); bar.replaceChildren(btn("lc-btn lc-main", "Try another choice", () => { reset(); bar.querySelector("button").focus({ preventScroll: true }); })); };
      if (still) n = d.candles.length;
      (function tick() { paint(); if (n < d.candles.length) { timer = setTimeout(() => { n++; tick(); }, n === d.start ? 500 : 800); } else done(); })();
    }
    root.replaceChildren(h("p", "lc-title", d.title), top, box, cap, bar); redraw(box, paint); reset();
  }
  /* How many normal winners it takes to climb back to zero */
  function hole(root, d) {
    const row = h("div", "lc-hole"), top = h("div", "lc-pnl"), now = h("b", "loss"), cap = h("p", "lc-cap"), lab = h("label", "lc-range", d.control), r = h("input"), val = h("span");
    r.type = "range"; r.min = d.min; r.max = d.max; r.value = d.value; lab.append(r); cap.setAttribute("aria-live", "polite"); top.append(h("span", null, "Today"), now, val);
    const most = Math.ceil((d.base + d.max * d.loss) / d.win);
    const paint = () => {
      const v = +r.value, down = d.base + v * d.loss, need = down / d.win, whole = Math.ceil(need);
      now.textContent = usd(-down); val.textContent = `${v} contracts`;
      row.replaceChildren(...Array.from({ length: most }, (_, i) => { const c = h("i", i < whole ? "on" : "", i < whole ? usd(d.win) : ""); return c; }));
      cap.textContent = `${v === d.min ? "Same size as the first trade" : `${v / d.min} times your normal size`}. You need ${whole} full winner${whole === 1 ? "" : "s"} in a row at your normal size ${need === whole ? "just to get back to zero" : "before you're above zero again"}.`;
    };
    r.addEventListener("input", paint);
    root.replaceChildren(h("p", "lc-title", d.title), top, row, lab, cap, h("p", "hl-sub", "Based on 2 MNQ as normal size, a 50 point stop and a 100 point target. A losing trade costs $100 a contract. A winner at normal size pays $400.")); paint();
  }
  function slider(d) { const lab = h("label", "lc-range", d.control), r = h("input"); r.type = "range"; r.min = d.min; r.max = d.max; r.step = d.step || 1; r.value = d.value; lab.append(r); return [lab, r]; }
  /* Move the entry, stop or target and see reward against risk */
  function rr(root, d) {
    const [lab, r] = slider(d), box = h("div", "lc-rr"), cap = h("p", "lc-cap"); cap.setAttribute("aria-live", "polite");
    if (d.move === "stop") r.style.direction = "rtl";
    const span = { entry: d.target - d.stop, stop: d.target - d.min, target: d.max - d.stop }[d.move];
    const paint = () => {
      const x = { entry: d.entry, stop: d.stop, target: d.target }; x[d.move] = +r.value;
      const risk = x.entry - x.stop, gain = x.target - x.entry, need = Math.ceil((risk / (risk + gain)) * 100 - 1e-9), R = gain / risk;
      const bar = (c, v, t) => { const w = h("div", "lc-rrbar"), i = h("i", c); i.style.width = `${(v / span) * 100}%`; w.append(h("span", null, t), h("b", c, `${v} points`), i); return w; };
      box.replaceChildren(bar("win", gain, "You could make"), bar("loss", risk, "You could lose"));
      cap.textContent = `${R >= 2 ? "The reward is at least twice the risk." : R > 1 ? "The reward is bigger than the risk, but not by much." : R === 1 ? "You're risking as much as you could make." : "You're risking more than you could make."} You'd need to win about ${need} out of 100 trades like this just to break even.`;
      r.setAttribute("aria-valuetext", `make ${gain}, lose ${risk} points`);
    };
    r.addEventListener("input", paint); root.replaceChildren(h("p", "lc-title", d.title), box, lab, cap); paint();
  }
  /* Contracts that fit a dollar limit */
  function fit(root, d) {
    const [lab, r] = slider(d), top = h("div", "lc-pnl"), now = h("b"), lim = h("span"), row = h("div", "lc-fit"), cap = h("p", "lc-cap"); cap.setAttribute("aria-live", "polite"); top.append(now, lim);
    const paint = () => { const v = +r.value, one = v * 2, n = Math.floor(d.limit / one); now.textContent = n ? `${n} contract${n === 1 ? "" : "s"}` : "Skip it"; lim.textContent = `${v} point stop`;
      row.replaceChildren(...Array.from({ length: n }, () => { const i = h("i"); i.style.width = `${(one / d.limit) * 100}%`; return i; }));
      cap.textContent = n ? `Each contract risks $${one}. ${n === 1 ? "One fits" : `${n} fit`}, so the most you lose is $${n * one} of your $${d.limit}.` : `One contract would risk $${one}. That's over your $${d.limit}, so there's no trade.`; };
    r.addEventListener("input", paint); root.replaceChildren(h("p", "lc-title", d.title), top, row, lab, cap); paint();
  }
  /* Exact chance of at least one run of k losses in n trades */
  function runs(q, k, n) { let p = Array(k).fill(0), hit = 0; p[0] = 1; for (let i = 0; i < n; i++) { const t = Array(k).fill(0); p.forEach((x, j) => { t[0] += x * (1 - q); if (j + 1 === k) hit += x * q; else t[j + 1] += x * q; }); p = t; } return hit; }
  function streak(root, d) {
    const [lab, r] = slider(d), top = h("div", "lc-pnl"), now = h("b"), rate = h("span"), grid = h("div", "lc-run"), cap = h("p", "lc-cap"); cap.setAttribute("aria-live", "polite"); top.append(now, rate);
    let u = []; const deal = () => { u = Array.from({ length: 50 }, Math.random); paint(); };
    function paint() {
      const v = +r.value, w = u.map((x) => x < v / 100); let best = 0, end = 0, c = 0; w.forEach((x, i) => { c = x ? 0 : c + 1; if (c > best) { best = c; end = i; } });
      now.textContent = `${best} in a row`; rate.textContent = `${v}% win rate`;
      grid.setAttribute("role", "img"); grid.setAttribute("aria-label", `50 trades, ${w.filter(Boolean).length} wins, longest losing streak ${best}`);
      grid.replaceChildren(...w.map((x, i) => h("i", (x ? "win" : "loss") + (i > end - best && i <= end ? " run" : ""))));
      const pc = (k) => { const x = runs(1 - v / 100, k, 50) * 100; return x > 99 ? "over 99%" : `about ${Math.round(x)}%`; };
      cap.textContent = `This time you won ${w.filter(Boolean).length} of 50, and your worst run was ${best} losses in a row. At ${v}%, the chance of losing 4 in a row somewhere in 50 trades is ${pc(4)}. For 6 in a row it's ${pc(6)}.`;
    }
    r.addEventListener("input", paint); root.replaceChildren(h("p", "lc-title", d.title), top, grid, lab, cap, btn("lc-btn lc-main", "Deal another 50", deal)); deal();
  }
  /* Take random trades one by one and watch the total */
  function deal(root, d) {
    const top = h("div", "lc-pnl"), now = h("b"), cnt = h("span"), box = h("div", "lc-box"), cap = h("p", "lc-cap"), bar = h("div", "lc-bar"); cap.setAttribute("aria-live", "polite"); top.append(h("span", null, "Total"), now, cnt);
    let t = [];
    const one = btn("lc-btn lc-main", "Take the next trade", () => { add(); paint(); }), all = btn("lc-btn", `Take all ${d.total}`, () => { while (t.length < d.total) add(); paint(); }), again = btn("lc-btn", "Start over", () => { t = []; paint(); });
    const add = () => t.push(Math.random() < d.win / 100 ? d.pay : -1);
    function paint() {
      const W = Math.max(290, Math.min(box.clientWidth || 640, 760)), H = 210, sum = [0]; t.forEach((x) => sum.push(sum[sum.length - 1] + x));
      const lo = Math.min(-6, ...sum) - 1, hi = Math.max(10, ...sum) + 1, X = (i) => 14 + (i / d.total) * (W - 28), Y = (v) => H - 12 - ((v - lo) / (hi - lo)) * (H - 24), last = sum[sum.length - 1], wins = t.filter((x) => x > 0).length;
      const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "lc-svg"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", `Running total after ${t.length} trades: ${usd(last * 100)}`);
      const el = (k, a, x) => { const e = document.createElementNS(NS, k); for (const q in a) e.setAttribute(q, a[q]); if (x != null) e.textContent = x; svg.append(e); };
      el("line", { x1: 14, x2: W - 14, y1: Y(0), y2: Y(0), class: "lc-line lc-l-dot" }); el("text", { x: W - 14, y: Y(0) - 6, class: "lc-tick", "text-anchor": "end" }, "$0");
      el("polyline", { points: sum.map((v, i) => `${X(i)},${Y(v)}`).join(" "), class: "lc-eq" }); t.forEach((x, i) => el("circle", { cx: X(i + 1), cy: Y(sum[i + 1]), r: 4, class: x > 0 ? "lc-w" : "lc-x" }));
      box.replaceChildren(svg); money(now, last * 100); cnt.textContent = `${t.length} of ${d.total} trades`;
      one.disabled = all.disabled = t.length >= d.total; again.disabled = !t.length;
      const x = t[t.length - 1];
      cap.textContent = !t.length ? "Every loss costs $100. Every win pays $200." : t.length < d.total ? `${x > 0 ? "Winner, +$200." : "Loser, −$100."} ${wins} win${wins === 1 ? "" : "s"} out of ${t.length} so far.` : `${wins} wins out of ${d.total}, and you ended ${last > 0 ? `up $${(last * 100).toLocaleString("en-US")}` : last < 0 ? `down $${(-last * 100).toLocaleString("en-US")}` : "at zero"}. ${last > 0 ? (wins * 2 < d.total ? "You lost more trades than you won and still made money." : "A lucky run. Don't expect that many wins every time.") : "A rough run. It happens, even with good odds. That's why your size has to survive it."}`;
    }
    bar.append(one, all, again); root.replaceChildren(h("p", "lc-title", d.title), top, box, cap, bar); redraw(box, paint);
  }
  const kinds = { steps, tryit, tap, quiz, day, hole, rr, fit, streak, deal };
  document.querySelectorAll(".lc").forEach((r) => { const d = JSON.parse(r.querySelector("script").textContent); kinds[r.dataset.kind](r, d); });
})();
