// Live trading-day globe. All session times are New York time and match the lessons.
(() => {
  const box = document.getElementById("world"); if (!box) return;
  const $ = (s) => box.querySelector(s), cv = $(".world-globe"), cx = cv.getContext("2d");
  const raw = JSON.parse(document.getElementById("world-dots").textContent), R = Math.PI / 180;
  const vec = (lat, lon) => { const a = lat * R, b = lon * R; return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)]; };
  const S = [
    { id: "asia", name: "Asia", city: "Tokyo", lat: 35.7, lon: 139.7, from: 1200, to: 1440, when: "8 PM to midnight", note: "Asia is usually the quiet one. Its high and low are the first levels I mark." },
    { id: "london", name: "London", city: "London", lat: 51.5, lon: -0.1, from: 120, to: 300, when: "2 to 5 AM", note: "London often takes out an Asia level, and it can set the high or low of the day." },
    { id: "ny", name: "New York", city: "New York", lat: 40.7, lon: -74, from: 570, to: 660, when: "9:30 to 11 AM", note: "This is the only window I trade. I take the levels from Asia and London and wait for my setup." },
  ];
  S.forEach((s) => { s.v = vec(s.lat, s.lon); });
  const dots = []; for (let i = 0; i < raw.length; i += 2) dots.push(vec(raw[i] / 10, raw[i + 1] / 10));
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const near = dots.map((d) => S.findIndex((s) => dot3(d, s.v) > 0.92)); // land around each city

  /* ---- New York clock ---- */
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  const ny = (t) => { const o = {}; fmt.formatToParts(t).forEach((p) => { o[p.type] = +p.value; }); return o; };
  const toUTC = (y, m, d, min) => { // a New York wall-clock time as a real moment
    const want = Date.UTC(y, m - 1, d, 0, min); let t = want + 5 * 36e5;
    for (let i = 0; i < 2; i++) { const o = ny(t); t += want - Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute); } return t;
  };
  const day = (y, m, d) => Date.UTC(y, m - 1, d), DAY = 864e5, wd = (t) => new Date(t).getUTCDay();
  const nth = (y, m, w, n) => { const f = day(y, m, 1); return f + (((w - wd(f) + 7) % 7) + (n - 1) * 7) * DAY; };
  const observed = (t) => (wd(t) === 6 ? t - DAY : wd(t) === 0 ? t + DAY : t);
  const easter = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, j = Math.floor(c / 4), k = c % 4, m = Math.floor((a + 11 * h) / 319), r = (2 * e + 2 * j - k - h + m + 32) % 7, n = Math.floor((h - m + r + 90) / 25); return day(y, n, (h - m + r + n + 19) % 32); };
  const shut = {}, stocks = {}; // days futures are fully closed, and days only US stocks are closed
  const holidays = (y) => { if (stocks[y]) return; const lastMay = (() => { let t = day(y, 5, 31); while (wd(t) !== 1) t -= DAY; return t; })(), ny1 = day(y, 1, 1);
    shut[y] = new Set([observed(day(y, 12, 25)), easter(y) - 2 * DAY, wd(ny1) === 0 ? ny1 + DAY : ny1]);
    stocks[y] = new Set([...shut[y], nth(y, 1, 1, 3), nth(y, 2, 1, 3), lastMay, observed(day(y, 6, 19)), observed(day(y, 7, 4)), nth(y, 9, 1, 1), nth(y, 11, 4, 4)]); };
  const isShut = (t) => { const y = new Date(t).getUTCFullYear(); holidays(y); return shut[y].has(t); };
  const noStocks = (t) => { const y = new Date(t).getUTCFullYear(); holidays(y); return stocks[y].has(t); };
  const runs = (s, d) => { const w = wd(d); if (s.id === "asia") return w <= 4 && !isShut(d + DAY); if (w < 1 || w > 5) return false; return s.id === "ny" ? !noStocks(d) : !isShut(d); };
  function next(s, now) { const o = ny(now); for (let i = 0; i < 12; i++) { const d = day(o.year, o.month, o.day) + i * DAY; if (!runs(s, d)) continue; const u = new Date(d), a = toUTC(u.getUTCFullYear(), u.getUTCMonth() + 1, u.getUTCDate(), s.from), b = a + (s.to - s.from) * 6e4; if (now < b) return { a, b, live: now >= a }; } return null; }
  function futuresOpen(now) { const o = ny(now), d = day(o.year, o.month, o.day), m = o.hour * 60 + o.minute, w = wd(d); if (m >= 1080) return w <= 4 && !isShut(d + DAY); if (w === 0 || w === 6 || isShut(d)) return false; return m < 1020; }
  const left = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60, p = (x) => String(x).padStart(2, "0"); return d ? `${d}d ${h}h ${p(m)}m` : h ? `${h}h ${p(m)}m ${p(s % 60)}s` : `${m}m ${p(s % 60)}s`; };

  /* ---- side panel ---- */
  const list = $(".world-list"); let pick = null;
  S.forEach((s) => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = `<b>${s.name}</b><span>${s.when}</span><i></i>`; b.onclick = () => choose(s); list.append(b); s.btn = b; s.out = b.querySelector("i"); });
  const set = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  let live = null, soon = null;
  let opens = { at: 0, text: "" }; // when futures reopen, worked out once a minute
  function reopen(now) { if (now - opens.at < 6e4) return opens.text; let t = Math.ceil(now / 18e5) * 18e5, i = 0; while (!futuresOpen(t) && i++ < 400) t += 18e5;
    const same = ny(t).day === ny(now).day, f = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long" }).format(t), h = ny(t).hour; opens = { at: now, text: `Futures are closed. They open ${same ? "today" : f} at ${h % 12 || 12} ${h < 12 ? "AM" : "PM"}.` }; return opens.text; }
  function tick() {
    const now = Date.now(); live = null; soon = null;
    S.forEach((s) => { s.n = next(s, now); if (!s.n) return; if (s.n.live) live = s; else if (!soon || s.n.a < soon.n.a) soon = s; set(s.out, s.n.live ? `Live, ${left(s.n.b - now)} left` : `in ${left(s.n.a - now)}`); s.btn.classList.toggle("live", s.n.live); });
    set($(".world-clock"), new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", hour: "numeric", minute: "2-digit", second: "2-digit" }).format(now) + " in New York");
    set($(".world-status"), live ? `${live.name} is live` : futuresOpen(now) ? `Between sessions. ${soon.name} is next.` : reopen(now));
    box.querySelector(".world-status").classList.toggle("live", !!live);
  }
  function choose(s) { pick = s; S.forEach((x) => x.btn.setAttribute("aria-pressed", x === s)); set($(".world-note"), s.note); aim(s); }

  /* ---- globe ---- */
  let lon = 0, lat = 20, goal = null, hold = 0, W = 0, dpr = 1, drag = null, spin = 0, seen = true, last = 0, raf = 0;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const aim = (s) => { goal = { lat: Math.min(36, s.lat - 8), lon: s.lon }; hold = performance.now() + 9000; spin = 0; wake(); };
  const css = getComputedStyle(document.documentElement);
  const rgb = (n, f) => { const c = (css.getPropertyValue(n).trim() || f).replace("#", ""), x = c.length === 3 ? [...c].map((q) => q + q).join("") : c; return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)).join(","); };
  let AC, KEY; const colors = () => { AC = rgb("--accent", "#9b7bff"); KEY = rgb("--key", "#f5c542"); };
  function size() { const w = cv.clientWidth; dpr = Math.min(2, devicePixelRatio || 1); if (Math.abs(w - W) < 1 && cv.width) return; W = w; cv.width = cv.height = Math.round(w * dpr); }
  function sun(t) { const d = new Date(t), n = (t - Date.UTC(d.getUTCFullYear(), 0, 0)) / DAY; return vec(-23.44 * Math.cos(2 * Math.PI * (n + 10) / 365.25), 180 - (t % DAY) / DAY * 360); }
  function draw(ms) {
    size(); colors(); const r = W * 0.455, c = W / 2, a = lon * R, b = lat * R, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b);
    const turn = (v) => { const x = v[0] * ca - v[2] * sa, z = v[0] * sa + v[2] * ca; return [x, v[1] * cb - z * sb, v[1] * sb + z * cb]; };
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, W);
    let g = cx.createRadialGradient(c, c, r * 0.96, c, c, r * 1.09); g.addColorStop(0, `rgba(${AC},.34)`); g.addColorStop(1, `rgba(${AC},0)`); cx.fillStyle = g; cx.beginPath(); cx.arc(c, c, r * 1.09, 0, 7); cx.fill();
    const sv = sun(Date.now()), s2 = turn(sv); g = cx.createRadialGradient(c + s2[0] * r * 0.7, c - s2[1] * r * 0.7, r * 0.05, c, c, r * 1.05); g.addColorStop(0, s2[2] > -0.2 ? "#2a2150" : "#120e22"); g.addColorStop(1, "#050409"); cx.fillStyle = g; cx.beginPath(); cx.arc(c, c, r, 0, 7); cx.fill();
    const q = Math.max(1.1, r / 125), on = live || pick || soon, hot = S.indexOf(on), beat = calm ? 0.8 : 0.72 + 0.28 * Math.sin(ms / 520);
    // land dots, grouped by shade so each frame stays cheap
    const bins = {};
    for (let i = 0; i < dots.length; i++) { const p = turn(dots[i]); if (p[2] < 0.03) continue;
      const day = Math.max(0, Math.min(1, dot3(dots[i], sv) * 4 + 0.5)), z = 0.4 + 0.6 * p[2], h = near[i] === hot;
      const al = h ? (0.55 + 0.45 * beat) * z : day > 0.5 ? (0.4 + 0.5 * day) * z : (0.42 + 0.3 * day) * z, key = (h ? (live === on ? "K" : "H") : day > 0.5 ? "D" : "N") + Math.round(al * 12);
      (bins[key] ||= []).push(c + p[0] * r, c - p[1] * r, q * (h ? 1.35 : 1) * (0.6 + 0.4 * p[2])); }
    for (const key in bins) { const t = key[0], al = +key.slice(1) / 12, m = bins[key]; cx.fillStyle = `rgba(${t === "K" ? KEY : t === "D" ? "236,232,255" : AC},${al})`; cx.beginPath(); for (let i = 0; i < m.length; i += 3) { cx.moveTo(m[i] + m[i + 2], m[i + 1]); cx.arc(m[i], m[i + 1], m[i + 2], 0, 6.3); } cx.fill(); }
    // the path of the day: Tokyo to London to New York, with a light moving along it
    [[S[0], S[1]], [S[1], S[2]]].forEach(([A, B], n) => { const w = Math.acos(dot3(A.v, B.v)), at = (t) => { const x = Math.sin((1 - t) * w) / Math.sin(w), y = Math.sin(t * w) / Math.sin(w), up = 1 + 0.09 * Math.sin(Math.PI * t); return turn([0, 1, 2].map((k) => (A.v[k] * x + B.v[k] * y) * up)); }, show = (p) => p[2] > 0 || Math.hypot(p[0], p[1]) > 1;
      cx.lineWidth = 1.4; cx.strokeStyle = `rgba(${KEY},.55)`; cx.beginPath(); let pen = false; for (let t = 0; t <= 1.001; t += 0.025) { const p = at(t); if (show(p)) { pen ? cx.lineTo(c + p[0] * r, c - p[1] * r) : cx.moveTo(c + p[0] * r, c - p[1] * r); pen = true; } else pen = false; } cx.stroke();
      if (!calm) { const f = (ms / 2600) % 2 - n; if (f > 0 && f < 1) { const p = at(f); if (show(p)) { cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(c + p[0] * r, c - p[1] * r, 2.6, 0, 7); cx.fill(); } } } });
    cx.font = `700 ${W < 330 ? 12 : 13}px Inter, system-ui, sans-serif`; cx.textBaseline = "middle"; cx.lineJoin = "round";
    S.forEach((s) => { const p = turn(s.v); if (p[2] < 0.08) return; const x = c + p[0] * r, y = c - p[1] * r, L = s === live, col = L ? `rgb(${KEY})` : "#fff";
      if (s === on) { const f = calm ? 0.5 : (ms / 1700) % 1; cx.strokeStyle = L ? `rgba(${KEY},${1 - f})` : `rgba(255,255,255,${0.8 * (1 - f)})`; cx.lineWidth = 1.6; cx.beginPath(); cx.arc(x, y, 5 + 15 * f, 0, 7); cx.stroke(); }
      cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, 4, 0, 7); cx.fill(); const w = cx.measureText(s.city).width, right = x + 10 + w < W - 4; cx.textAlign = right ? "left" : "right"; const tx = right ? x + 10 : x - 10;
      cx.strokeStyle = "rgba(5,4,9,.9)"; cx.lineWidth = 4; cx.strokeText(s.city, tx, y); cx.fillText(s.city, tx, y); });
  }
  function frame(ms) { raf = 0; if (!seen || document.hidden) return; const dt = Math.min(60, ms - last);
    if (dt >= 24 || !last) { last = ms;
      if (!drag) { if (goal) { const d = ((goal.lon - lon + 540) % 360) - 180, e = goal.lat - lat, k = calm ? 1 : 1 - Math.pow(0.9965, dt * 1.4); lon += d * k; lat += e * k; if (Math.abs(d) + Math.abs(e) < 0.15) goal = null; }
        else if (Math.abs(spin) > 0.002) { lon -= spin * dt; spin *= Math.pow(0.996, dt); } else if (!calm && ms > hold) lon += dt * 0.0055; }
      draw(ms); }
    if (!calm || goal || drag) wake(); }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  cv.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; goal = null; spin = 0; cv.setPointerCapture(e.pointerId); wake(); });
  cv.addEventListener("pointermove", (e) => { if (!drag) return; const k = 90 / (W * 0.455), dx = e.clientX - drag.x; lon -= dx * k; lat = Math.max(-50, Math.min(60, lat + (e.clientY - drag.y) * k)); spin = dx * k / Math.max(8, e.timeStamp - drag.t); drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; wake(); });
  const drop = () => { if (drag) { drag = null; hold = performance.now() + 4000; } }; ["pointerup", "pointercancel"].forEach((n) => cv.addEventListener(n, drop));
  new IntersectionObserver((x) => { seen = x[0].isIntersecting; if (seen) { last = 0; wake(); } }, { rootMargin: "80px" }).observe(cv);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { last = 0; tick(); wake(); } }); addEventListener("resize", wake);
  tick(); setInterval(tick, 1000); const first = live || soon; lon = first.lon - 60; choose(first);
  window.__world = { next, futuresOpen, S, isShut, noStocks }; // used by the tests
})();
