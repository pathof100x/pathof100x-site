/* "What happens next?": five frozen practice charts. You are scored on the decision, not on where price went. */
(() => {
  const root = document.getElementById("game"); if (!root) return;
  const NS = "http://www.w3.org/2000/svg", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { r: R, l: LINK } = JSON.parse(root.querySelector("script").textContent);
  const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const btn = (c, x, f) => { const b = h("button", c, x); b.type = "button"; b.onclick = f; return b; };
  const money = (v) => v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  let cur = 0, n = 0, pick = null, over = false, score = [], view = null, raf = 0;

  const top = h("div", "md-top"), count = h("span", "md-count"), dots = h("div", "gm-dots"), box = h("div", "gm-box"), live = h("div");
  dots.setAttribute("role", "img"); const title = h("h2", "gm-title"), text = h("p", "md-text"), extra = h("p", "md-text gm-extra"), learn = h("a", "md-learn"), bar = h("div", "gm-bar");
  live.setAttribute("aria-live", "polite"); live.append(title, extra, text); top.append(count, dots); root.replaceChildren(top, box, live, learn, bar);

  const range = (a, b, more) => { const c = R[cur].c.slice(a, b), lo = Math.min(...c.map((q) => q[2]), ...more), hi = Math.max(...c.map((q) => q[1]), ...more), p = (hi - lo) * 0.08; return [a - 0.5, lo - p, hi + p]; };
  function views() { const g = R[cur], F = g.F; return { a: [...range(0, g.freeze, [F.level]), g.freeze + (box.clientWidth < 620 ? 12 : 9)], b: [...range(0, g.c.length, [F.level, ...(F.stop ? [F.stop, F.target] : [])]), g.c.length + 1] }; }

  function draw() {
    const g = R[cur], F = g.F, W = Math.max(280, Math.min(box.clientWidth || 800, 1000)), small = W < 620, H = small ? 330 : 440, axis = small ? 44 : 60, names = small ? 62 : 112, top = 16, bot = 26, right = W - axis - names;
    const [a, lo, hi, b] = view, sp = right / (b - a), X = (i) => (i - a) * sp, Y = (v) => H - bot - (v - lo) / (hi - lo) * (H - top - bot), s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("class", "lc-svg"); s.setAttribute("role", "img"); s.setAttribute("aria-label", `One-minute practice chart, ${over ? "played out" : "paused before the move"}`);
    const add = (t, o, x) => { const e = document.createElementNS(NS, t); for (const k in o) e.setAttribute(k, o[k]); if (x != null) e.textContent = x; s.append(e); return e; };
    const step = [5, 10, 20, 25, 50, 100].find((q) => (hi - lo) / q <= 6) || 200;
    for (let v = Math.ceil(lo / step) * step; v < hi; v += step) { add("line", { x1: 0, x2: right, y1: Y(v), y2: Y(v), class: "md-grid" }); add("text", { x: W - 2, y: Y(v) + 4, "text-anchor": "end", class: "md-price" }, money(v)); }
    for (let i = 0; i < b; i++) { const m = 566 + i; if (m % (small ? 15 : 10) === 0 && X(i) > 28 && X(i) < right - 24) { add("line", { x1: X(i), x2: X(i), y1: top, y2: H - bot, class: "md-grid" }); add("text", { x: X(i), y: H - 8, "text-anchor": "middle", class: "md-price" }, `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, "0")} AM`); } }
    const tags = [], line = (p, cls, label, from = a) => { add("line", { x1: X(from), x2: right, y1: Y(p), y2: Y(p), class: "md-line " + cls }); tags.push({ y: Y(p), label, cls }); };
    if (over && F.gap) { const i = g.I.bos - 0.5; add("rect", { x: X(i), y: Y(F.gap[1]), width: right - X(i), height: Y(F.gap[0]) - Y(F.gap[1]), class: "gm-gap" }); }
    line(F.level, "md-asia", g.level); if (over) line(F.rec, "md-dot", small ? (g.flip ? "last low" : "last high") : g.flip ? "Last swing low" : "Last swing high", g.I.recent);
    const w = Math.max(1.6, sp * 0.74);
    g.c.slice(0, n).forEach((q, i) => { const up = q[3] >= q[0], x = X(i); add("line", { x1: x, x2: x, y1: Y(q[1]), y2: Y(q[2]), class: up ? "md-wu" : "md-wd" }); const y = Y(Math.max(q[0], q[3])); add("rect", { x: x - w / 2, y, width: w, height: Math.max(1, Y(Math.min(q[0], q[3])) - y), class: up ? "md-up" : "md-dn" }); });
    if (over && F.stop) { line(F.target, "md-key", "Target", g.I.entry); line(F.entry, "md-key", "Entry", g.I.entry); line(F.stop, "md-stop", "Stop", g.I.sweep); }
    if (n >= g.freeze) { const x = X(g.freeze - 0.5); add("line", { x1: x, x2: x, y1: top, y2: H - bot, class: "gm-now" }); if (!pick) add("text", { x: (x + right) / 2, y: (top + H - bot) / 2 + 18, "text-anchor": "middle", class: "gm-q", style: small ? "font-size:38px" : "" }, "?"); }
    tags.sort((p, q) => p.y - q.y); tags.forEach((t, i) => { t.y = Math.max(t.y, i ? tags[i - 1].y + 15 : 12); add("text", { x: right + 6, y: t.y + 4, class: "lc-lab " + t.cls }, t.label); });
    box.replaceChildren(s);
  }

  function dotsUp() { count.textContent = `Chart ${Math.min(cur + 1, R.length)} of ${R.length}`; dots.replaceChildren(...R.map((_, i) => h("i", score[i] === true ? "ok" : score[i] === false ? "no" : i === cur ? "on" : ""))); dots.setAttribute("aria-label", `${score.filter(Boolean).length} right so far`); }
  function start(i) {
    cancelAnimationFrame(raf); cur = i; pick = null; over = false; n = R[i].freeze; view = views().a; dotsUp(); draw();
    title.textContent = "Long, short or wait?"; text.textContent = R[i].know; extra.textContent = ""; extra.hidden = true; learn.hidden = true; bar.className = "gm-bar";
    bar.replaceChildren(...["Long", "Short", "Wait"].map((x) => btn("lc-btn", x, () => call(x.toLowerCase()))));
  }
  function call(p) {
    if (pick) return; const g = R[cur], v = views(); pick = p; [...bar.children].forEach((b) => { b.disabled = true; b.classList.toggle("picked", b.textContent.toLowerCase() === p); });
    title.textContent = `You said ${p}. Watch.`; text.textContent = "";
    const t0 = performance.now(), per = 150, total = (g.c.length - g.freeze) * per, from = [...view];
    const run = (t) => { const e = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / total)), k = Math.min(1, e * 1.25), z = k * k * (3 - 2 * k); n = g.freeze + Math.round(e * (g.c.length - g.freeze)); view = from.map((q, i) => q + (v.b[i] - q) * z); if (e < 1) { draw(); raf = requestAnimationFrame(run); } else done(); };
    raf = requestAnimationFrame(run);
  }
  function done() {
    const g = R[cur], ok = pick === g.answer; over = true; n = g.c.length; view = views().b; score[cur] = ok; dotsUp(); draw();
    title.textContent = (ok ? "Right. " : "Not this one. ") + g.title; extra.hidden = ok; extra.textContent = ok ? "" : g.no[pick]; text.textContent = g.why;
    const l = LINK[g.lesson.split("/").pop()]; if (l) { learn.hidden = false; learn.href = l.u; learn.textContent = `Lesson: ${l.t}`; }
    const next = btn("lc-btn lc-main", cur < R.length - 1 ? "Next chart" : "See my score", () => (cur < R.length - 1 ? start(cur + 1) : finish())); bar.replaceChildren(next); next.focus({ preventScroll: true });
  }
  function finish() {
    const s = score.filter(Boolean).length; learn.hidden = true; extra.hidden = true; count.textContent = "Your score"; pick = "done";
    const big = h("div", "gm-score"); big.append(h("b", "", `${s} of ${R.length}`)); box.replaceChildren(big);
    title.textContent = s === R.length ? "That is discipline." : s >= 3 ? "Solid. You saw most of it." : "Good place to start.";
    text.textContent = "You scored on the decision, not on where price went. Two of these five were a wait, and one good trade lost. That is what real trading looks like.";
    const say = `I got ${s} of ${R.length} on "What happens next?" Can you beat it?`, url = new URL(root.dataset.share, location.href).href;
    const share = btn("lc-btn lc-main", "Challenge a friend", async () => { try { if (navigator.share) await navigator.share({ text: say, url }); else { await navigator.clipboard.writeText(`${say} ${url}`); share.textContent = "Copied. Paste it anywhere"; } } catch { /* they closed the share sheet */ } });
    bar.className = "gm-bar two"; bar.replaceChildren(share, btn("lc-btn", "Play again", () => { score = []; start(0); }));
  }
  let w = 0; new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; if (pick !== "done") draw(); } }).observe(box);
  start(0);
})();
