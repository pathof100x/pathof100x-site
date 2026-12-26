/* Size it right: a risk limit, an entry and a stop. How many contracts fit? */
(() => {
  const root = document.getElementById("size"); if (!root) return;
  const NS = "http://www.w3.org/2000/svg", N = 6, rnd = (a) => a[Math.floor(Math.random() * a.length)], money = (v) => "$" + v.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: v % 1 ? 2 : 0 }), num = (v) => v.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: v % 1 ? 2 : 0 });
  const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const btn = (c, x, f) => { const b = h("button", c, x); b.type = "button"; b.onclick = f; return b; };
  const top = h("div", "md-top"), count = h("span", "md-count"), dots = h("div", "gm-dots"), box = h("div", "gm-box"), live = h("div"), title = h("h2", "gm-title"), text = h("p", "md-text"), meter = h("div", "sz-meter"), bar = h("div", "gm-bar four");
  dots.setAttribute("role", "img"); live.setAttribute("aria-live", "polite"); live.append(title, text); top.append(count, dots); root.replaceChildren(top, box, live, meter, bar);
  let set = [], cur = 0, score = [];

  function make(kind) {
    for (let t = 0; t < 500; t++) {
      const long = Math.random() < 0.5, value = kind === "nq" ? 20 : 2, pts = (kind === "wide" ? 100 + Math.floor(Math.random() * 200) : 40 + Math.floor(Math.random() * 160)) / 4 + (kind === "wide" ? 40 : 0), entry = 28000 + Math.floor(Math.random() * 3600) / 4;
      const pc = kind === "percent", acct = rnd([5000, 10000, 15000, 20000, 25000]), p = rnd([1, 2]), limit = pc ? acct * p / 100 : kind === "wide" ? rnd([100, 120, 150]) : kind === "nq" ? rnd([500, 600, 800, 1000]) : rnd([150, 200, 250, 300, 400, 500]);
      const per = pts * value, exact = limit / per, ans = Math.floor(exact); if (kind === "wide" ? ans !== 0 || exact < 0.45 : ans < 1 || ans > 12 || exact - ans > 0.93 || exact - ans < 0.06) continue;
      const near = [ans + 1, Math.floor(limit / pts), ans - 1, ans + 2, ans + 3, ans + 4].filter((v) => v > 0 && v !== ans && v <= 40), opts = ans ? [ans] : []; for (const v of near) if (opts.length < 3 && !opts.includes(v)) opts.push(v);
      return { long, value, pts, entry, stop: long ? entry - pts : entry + pts, limit, per, exact, ans, opts: opts.sort((a, b) => a - b), rule: pc ? `You have ${money(acct)} and risk ${p}% a trade, so your limit is ${money(limit)}.` : `Your limit is ${money(limit)} on this trade.`, name: value === 20 ? "NQ" : "MNQ" };
    } }
  function draw(q) {
    const W = Math.max(270, Math.min(box.clientWidth || 800, 1000)), H = 190, s = document.createElementNS(NS, "svg"), add = (t, o, x) => { const e = document.createElementNS(NS, t); for (const k in o) e.setAttribute(k, o[k]); if (x != null) e.textContent = x; s.append(e); };
    s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("class", "lc-svg"); s.setAttribute("role", "img"); s.setAttribute("aria-label", `${q.long ? "Long" : "Short"} from ${num(q.entry)}, stop ${num(q.stop)}, ${num(q.pts)} points apart`);
    const e = q.long ? 50 : 140, t = q.long ? 140 : 50, R = W - 128; add("rect", { x: 0, y: 50, width: R, height: 90, class: "sz-risk" });
    add("line", { x1: 0, x2: R, y1: e, y2: e, class: "md-line md-key" }); add("line", { x1: 0, x2: R, y1: t, y2: t, class: "md-line md-stop" });
    add("text", { x: R + 10, y: e - 3, class: "lc-lab md-key" }, q.long ? "Long entry" : "Short entry"); add("text", { x: R + 10, y: e + 14, class: "lc-lab md-key" }, num(q.entry)); add("text", { x: R + 10, y: t - 3, class: "lc-lab" }, "Stop"); add("text", { x: R + 10, y: t + 14, class: "lc-lab" }, num(q.stop));
    add("text", { x: R / 2, y: 104, "text-anchor": "middle", class: "sz-pts" }, `${num(q.pts)} points`); box.replaceChildren(s);
  }
  function head() { count.textContent = `Trade ${Math.min(cur + 1, N)} of ${N}`; dots.replaceChildren(...set.map((_, i) => h("i", score[i] === true ? "ok" : score[i] === false ? "no" : i === cur ? "on" : ""))); dots.setAttribute("aria-label", `${score.filter(Boolean).length} right so far`); }
  function ask() { const q = set[cur]; head(); draw(q); title.textContent = `How many ${q.name} contracts?`; text.textContent = `${q.rule} One ${q.name} contract moves ${money(q.value)} a point.`; meter.hidden = true; bar.className = "gm-bar four"; bar.replaceChildren(...q.opts.map((v) => btn("lc-btn", String(v), () => pick(v))), btn("lc-btn", "Skip it", () => pick(0))); }
  function pick(v) {
    const q = set[cur], ok = v === q.ans, c = (n) => `${n} contract${n === 1 ? "" : "s"}`; score[cur] = ok; head();
    title.textContent = ok ? (v ? `Right. ${c(v)}` : "Right. Skip it") : v > q.ans ? "Too big" : v ? "Too small" : "It fits, you can take it";
    text.textContent = `${num(q.pts)} points × ${money(q.value)} = ${money(q.per)} for one contract. ` + (q.ans ? `${money(q.limit)} ÷ ${money(q.per)} = ${q.exact.toFixed(1)}, so ${c(q.ans)}, risking ${money(q.ans * q.per)}. Always round down.` : `That is already over your ${money(q.limit)} limit. The stop is too wide for this account, so there is no trade.`);
    const show = v || q.ans || 1, risk = show * q.per, max = Math.max(risk, q.limit) * 1.12, over = risk > q.limit; meter.hidden = false; meter.replaceChildren(); const lab = h("p", "", `${c(show)} ${show === 1 ? "risks" : "risk"} ${money(risk)}${over ? `, ${money(risk - q.limit)} over the limit` : ""}`), track = h("div", "sz-track"), f = h("i", over ? "over" : ""), m = h("b"); f.style.width = `${risk / max * 100}%`; m.style.left = `${q.limit / max * 100}%`; track.append(f, m); meter.append(lab, track, h("small", "", `The white line is your limit: ${money(q.limit)}`));
    const n = btn("lc-btn lc-main", cur < N - 1 ? "Next trade" : "See my score", () => { cur++; cur < N ? ask() : finish(); }); bar.className = "gm-bar"; bar.replaceChildren(n); n.focus({ preventScroll: true });
  }
  function finish() { const s = score.filter(Boolean).length, big = h("div", "gm-score"); big.append(h("b", "", `${s} of ${N}`)); box.replaceChildren(big); meter.hidden = true; count.textContent = "Your score"; title.textContent = s === N ? "Your account is in good hands." : s >= 4 ? "Nearly there." : "Worth practicing."; text.textContent = "Every time: points × dollars a point, then your limit divided by that, rounded down. If the answer is zero, skip the trade."; bar.className = "gm-bar"; bar.replaceChildren(btn("lc-btn lc-main", "Play again", start)); }
  function start() { cur = 0; score = []; set = ["basic", "basic", "percent", "wide", "nq", "percent"].map(make); ask(); window.__size = () => set[cur]; }
  let w = 0; new ResizeObserver(() => { if (box.clientWidth && box.clientWidth !== w) { w = box.clientWidth; if (box.querySelector("svg")) draw(set[Math.min(cur, N - 1)]); } }).observe(box);
  start();
})();
