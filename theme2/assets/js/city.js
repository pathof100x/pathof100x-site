/* Every page flies through its own version, picked by data-scene.
   Theme 2 opening: a night flight through a city of candlesticks. Move the pointer to steer. Tap to flip the market. */
(() => {
  const cv = document.querySelector(".t2-city"), home = !cv.dataset.scene, hero = home ? cv.parentNode : document, cx = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const WIDE = [-640, -500, -370, -250, -145, 145, 250, 370, 500, 640], TIGHT = [-520, -400, -290, -190, -105, 105, 190, 290, 400, 520];
  const DUSK = ["#07040f", "#1a0e3d", "#4a2aa3"], SEA = ["#3a2183", "#150b2e", "#0d0818"];
  const S = Object.assign({ far: 1900, lanes: WIDE, fog: [74, 46, 156], sky: DUSK, sea: SEA, r: 0.36, up: 0.42, cam: 62, hor: 0.64, speed: 0.085, vx: 0.68 }, {
    high: { lanes: [...WIDE, -20], cam: 420, hor: 0.4, sky: ["#07040f", "#26124f", "#7a4be8"], sea: ["#5a34bd", "#1f1142", "#0d0818"], fog: [108, 70, 210], r: 0.22, up: 0.45 },
    float: { lanes: [-450, -290, -140, 140, 290, 450], dz: 190, float: 1, cam: 200, hor: 0.56, sky: ["#07040f", "#1f1048", "#5a34bd"], sea: ["#3a2183", "#150b2e", "#0d0818"], fog: [70, 42, 150], r: 0.29, up: 0.5, speed: 0.1 },
    canyon: { lanes: TIGHT, cam: 84, hor: 0.6, r: 0.32, up: 0.5, speed: 0.21, tall: 1.7 },
    storm: { cam: 90, hor: 0.6, sky: ["#07040f", "#2c0f63", "#8b5cf6"], sea: ["#6a3fd6", "#1c0f3d", "#0d0818"], fog: [96, 58, 196], r: 0.36, up: 0.35, auto: 2600 },
  }[cv.dataset.scene]);
  const FAR = S.far, DZ = S.dz || 74, LANES = S.lanes, FOG = S.fog, TALL = S.tall || 1;
  const MINT = [[158, 116, 255], [116, 74, 224], [72, 40, 160]], BONE = [[255, 255, 255], [196, 188, 224], [128, 114, 176]]; /* up is purple, down is white */
  let W, H, F, vx, hor, z = 0, px = 0, py = 0, sx = 0, sy = 0, flip = 0, wave = 1e9, on = true, last = 0, id = 0, beat = 0, mx0 = 0;
  const rnd = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => `rgb(${c.map((v, i) => Math.round(v + (FOG[i] - v) * t)).join()})`;
  const poly = (c, ...p) => { cx.fillStyle = c; cx.beginPath(); for (let i = 0; i < p.length; i += 2) cx.lineTo(p[i], p[i + 1]); cx.fill(); };
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    const wide = innerWidth > 860; F = Math.max(H * 0.95, W * 0.42); vx = W * (wide ? S.vx : 0.5); hor = H * S.hor; skyline(d); draw();
  }
  /* The purple moon: a wide glow, a lit side and craters that stay inside the disc. */
  function moon(x, y, R) {
    let g = cx.createRadialGradient(x, y, R * 0.9, x, y, R * 2.3); g.addColorStop(0, "rgba(168,120,255,.6)"); g.addColorStop(1, "rgba(168,120,255,0)"); cx.fillStyle = g; cx.fillRect(x - R * 2.3, y - R * 2.3, R * 4.6, R * 4.6);
    cx.save(); cx.beginPath(); cx.arc(x, y, R, 0, 7); cx.clip();
    g = cx.createRadialGradient(x - R * 0.4, y - R * 0.45, R * 0.05, x, y, R * 1.15); g.addColorStop(0, "#efe5ff"); g.addColorStop(0.4, "#b88dff"); g.addColorStop(1, "#6a2fe0"); cx.fillStyle = g; cx.fillRect(x - R, y - R, R * 2, R * 2);
    for (const [a, b, r] of [[-0.42, -0.5, 0.17], [0.2, -0.62, 0.1], [0.5, -0.28, 0.21], [-0.02, -0.2, 0.13], [-0.66, -0.06, 0.12], [0.34, 0.2, 0.09], [-0.3, 0.24, 0.2], [0.72, 0.16, 0.1]]) {
      cx.fillStyle = "rgba(255,255,255,.28)"; cx.beginPath(); cx.arc(x + a * R + r * R * 0.1, y + b * R + r * R * 0.12, r * R, 0, 7); cx.fill();
      cx.fillStyle = "#8a55ee"; cx.beginPath(); cx.arc(x + a * R, y + b * R, r * R * 0.96, 0, 7); cx.fill();
    }
    cx.restore();
  }
  /* New York behind the candles. Drawn once per resize, then placed as a picture. The Empire State Building stands on the vanishing point. */
  let ny, U;
  function skyline(dpr) {
    U = Math.min(hor * 0.84, W * 0.8); const w = W * 2 + 200, m = w / 2; ny = document.createElement("canvas"); ny.width = w * dpr; ny.height = U * dpr;
    const c = ny.getContext("2d"); c.scale(dpr, dpr);
    const fill = (top, a, b) => { const g = c.createLinearGradient(0, U - top * U, 0, U); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
    /* A tower from stacked blocks [half width, from, to], all in parts of U, with lit windows. */
    const tower = (x, blocks, a, b, lit, seed) => {
      const top = blocks[blocks.length - 1][2]; c.fillStyle = fill(top, a, b);
      for (const [hw, y0, y1] of blocks) c.fillRect(m + (x - hw) * U, U - y1 * U, hw * 2 * U, (y1 - y0) * U + 0.5);
      const q = Math.max(3.2, U * 0.0125), e = q * 0.42;
      for (const [hw, y0, y1] of blocks) { if (hw < 0.02) continue; const n = Math.floor((hw * 2 * U - e) / q), o = (hw * 2 * U - n * q + q - e) / 2;
        for (let i = 0; i < n; i++) for (let y = U - y1 * U + q * 0.8, r = 0; y < U - y0 * U - e; y += q * 1.25, r++) { const v = rnd(seed + i * 3.1, r * 1.7 + y1 * 50); if (v > lit) continue; c.globalAlpha = 0.45 + v / lit * 0.5; c.fillStyle = v < lit * 0.3 ? "#ffffff" : "#d3bfff"; c.fillRect(m + (x - hw) * U + o + i * q, y, e, q * 0.6); } }
      c.globalAlpha = 1;
    };
    const line = (x, y0, y1, w, col) => { c.fillStyle = col; c.fillRect(m + x * U - w / 2, U - y1 * U, w, (y1 - y0) * U); };
    const span = m / U;
    for (const [lo, hi, a, b, lit] of [[0.2, 0.3, "#5a35ba", "#6a42cf", 0.1], [0.1, 0.27, "#26124f", "#3a1f80", 0.3]])
      for (let x = -span, i = 0; x < span; i++) { const hw = 0.028 + rnd(i, lo * 90) * 0.034, h = lo + rnd(i + 5, hi * 70) * hi; tower(x + hw, [[hw, 0, h], ...(rnd(i, 8) > 0.6 ? [[hw * 0.55, h, h + 0.035]] : [])], a, b, lit, i + lo * 100); x += hw * 2 + 0.004; }
    const A = "#1d0d40", B = "#34196f";
    for (const s of [0, -2.6, 2.6]) { /* the same landmarks again far to the sides, for very wide screens */
      tower(s - 0.62, [[0.026, 0, 0.74]], A, B, 0.42, 11); /* 432 Park */
      tower(s + 0.34, [[0.066, 0, 0.44], [0.052, 0.44, 0.5]], A, B, 0.38, 23); c.fillStyle = A; c.beginPath(); c.moveTo(m + (s + 0.288) * U, U * 0.5); c.lineTo(m + (s + 0.392) * U, U * 0.5); c.lineTo(m + (s + 0.392) * U, U * 0.41); c.fill(); /* Citigroup */
      /* Chrysler: narrowing arches and a needle */
      tower(s - 0.33, [[0.062, 0, 0.36], [0.044, 0.36, 0.56]], A, B, 0.4, 31);
      for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? "#e9deff" : "#7b4fe0"; c.beginPath(); c.ellipse(m + (s - 0.33) * U, U - (0.56 + i * 0.022) * U, (0.044 - i * 0.008) * U, (0.05 - i * 0.004) * U, 0, Math.PI, 0); c.fill(); } line(s - 0.33, 0.66, 0.82, Math.max(1.5, U * 0.006), "#e9deff");
      /* One World Trade: a tapering tower with a mast */
      const x = m + (s + 0.68) * U; c.fillStyle = fill(0.78, "#8a5cf0", B); c.beginPath(); c.moveTo(x - 0.068 * U, U); c.lineTo(x - 0.04 * U, U * 0.22); c.lineTo(x + 0.04 * U, U * 0.22); c.lineTo(x + 0.068 * U, U); c.fill();
      c.fillStyle = "#1d0d40"; c.beginPath(); c.moveTo(x - 0.04 * U, U * 0.22); c.lineTo(x, U); c.lineTo(x - 0.068 * U, U); c.fill(); c.beginPath(); c.moveTo(x + 0.04 * U, U * 0.22); c.lineTo(x + 0.068 * U, U); c.lineTo(x, U); c.fill(); line(s + 0.68, 0.78, 0.96, Math.max(1.5, U * 0.007), "#d3bfff");
    }
    /* Empire State: setbacks, a lit crown and the antenna */
    const g = c.createRadialGradient(m, U * 0.22, 0, m, U * 0.22, U * 0.21); g.addColorStop(0, "rgba(239,229,255,.5)"); g.addColorStop(1, "rgba(239,229,255,0)"); c.fillStyle = g; c.fillRect(m - U * 0.3, 0, U * 0.6, U * 0.5);
    tower(0, [[0.12, 0, 0.2], [0.094, 0.2, 0.3], [0.068, 0.3, 0.62], [0.054, 0.62, 0.68]], "#1a0b3b", "#2b1460", 0.5, 47);
    tower(0, [[0.042, 0.68, 0.72], [0.03, 0.72, 0.75]], "#ffffff", "#b88dff", 0, 1); tower(0, [[0.017, 0.75, 0.83], [0.01, 0.83, 0.86]], "#ffffff", "#9466ff", 0, 1); line(0, 0.86, 1, Math.max(1.5, U * 0.007), "#ffffff");
  }
  /* Library pages: whole candles hanging in the air, each with a wick above and below and clear space around it. */
  function floating(k, n, x, d, s, s2, fog, X, X2, Y, Y2, camY) {
    fog *= 0.62; if (d < 150) return; const near = Math.min(1, (d - 150) / 170);
    for (const layer of [0, 1]) {
      const a = rnd(k + layer * 41, n * 5 + 2), b = rnd(k * 3 + layer, n + 17); if (a < 0.24) continue;
      const hit = Math.exp(-Math.pow((d - wave) / 130, 2)), up = (b > 0.38) !== ((d < wave) === (flip === 1)), c = up ? MINT : BONE;
      const mid = (layer ? 330 : 70) + (a - 0.6) * 130 + hit * 40, h = 34 + b * 40, y0 = mid - h, y1 = mid + h, w0 = y0 - 16 - a * 34, w1 = y1 + 16 + b * 40, w = Math.max(1.2, 5 * s), hw = 21, zc = (s + s2) / 2, xc = mx0 + x * zc, yc = (v) => hor - (v - camY) * zc;
      cx.globalAlpha = near; cx.fillStyle = tone(c[0], fog * 0.8);
      cx.fillRect(xc - w / 2, yc(w1), w, yc(y1) - yc(w1)); cx.fillRect(xc - w / 2, yc(y0), w, yc(w0) - yc(y0));
      const side = x > 0 ? x - hw : x + hw; poly(tone(c[2], fog), X(side), Y(y0), X(side), Y(y1), X2(side), Y2(y1), X2(side), Y2(y0));
      if (y0 > camY) poly(tone(c[2], fog), X(x - hw), Y(y0), X(x + hw), Y(y0), X2(x + hw), Y2(y0), X2(x - hw), Y2(y0));
      if (y1 < camY) poly(tone(c[1], fog), X(x - hw), Y(y1), X(x + hw), Y(y1), X2(x + hw), Y2(y1), X2(x - hw), Y2(y1));
      cx.fillStyle = tone(c[0], fog * 0.85); cx.fillRect(X(x - hw), Y(y1), hw * 2 * s, (y1 - y0) * s);
      if (y1 < camY) cx.fillStyle = tone(c[0], fog * 0.8), cx.fillRect(xc - w / 2, yc(w1), w, yc(y1) - yc(w1));
    }
  }
  function draw() {
    if (!W) return;
    const camX = sx * 70, camY = S.cam - sy * 34, mx = vx - sx * 40; mx0 = mx;
    let g = cx.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, S.sky[0]); g.addColorStop(0.6, S.sky[1]); g.addColorStop(1, S.sky[2]); cx.fillStyle = g; cx.fillRect(0, 0, W, hor + 1);
    const R = Math.min(H, W) * S.r; moon(mx, hor - R * S.up, R);
    const nw = W * 2 + 200, nx = mx - nw / 2; cx.drawImage(ny, nx, hor - U, nw, U);
    g = cx.createLinearGradient(0, hor, 0, H); g.addColorStop(0, S.sea[0]); g.addColorStop(0.45, S.sea[1]); g.addColorStop(1, S.sea[2]); cx.fillStyle = g; cx.fillRect(0, hor, W, H - hor);
    cx.save(); cx.globalAlpha = 0.22; cx.translate(0, hor); cx.scale(1, -0.6); cx.drawImage(ny, nx, -U, nw, U); cx.restore();
    cx.fillStyle = "#c3a6ff"; for (let i = 0; i < 11; i++) { const y = hor + 3 + i * i * H * 0.0031, w = R * (0.92 - i * 0.062) * (0.8 + 0.2 * Math.sin(z / 40 + i * 1.7)); cx.globalAlpha = 0.85 - i * 0.065; cx.fillRect(mx - w, y, w * 2, 2 + i * 0.75); } cx.globalAlpha = 1;
    const first = Math.floor(z / DZ) + 1, rows = Math.floor(FAR / DZ);
    for (let j = rows; j >= 0; j--) {
      const k = first + j, d = k * DZ - z; if (d < 34) continue;
      const s = F / d, s2 = F / (d + 34), fog = Math.min(1, Math.pow(d / FAR, 0.8)), near = Math.min(1, (d - 34) / 90);
      for (const o of LANES.map((l) => [l, Math.abs(l - camX)]).sort((a, b) => b[1] - a[1])) {
        const l = o[0], n = LANES.indexOf(l), x = l - camX, a = rnd(k, n), b = rnd(k + 9, n + 3); if (a < 0.1) continue;
        const X = (v) => mx + v * s, X2 = (v) => mx + v * s2, Y = (v) => hor - (v - camY) * s, Y2 = (v) => hor - (v - camY) * s2;
        if (X(x + 24) < -80 && X2(x + 24) < -80 || X(x - 24) > W + 80 && X2(x - 24) > W + 80) continue;
        if (S.float) { floating(k, n, x, d, s, s2, fog, X, X2, Y, Y2, camY); continue; }
        const up = (b > 0.4) !== ((d < wave) === (flip === 1)), c = up ? MINT : BONE, hit = Math.exp(-Math.pow((d - wave) / 130, 2));
        const y0 = 16 + a * 70 + hit * 50, y1 = y0 + (34 + b * b * 210) * TALL + Math.abs(l) * 0.17 + hit * 60, top = y1 + 22 + a * 60, xc = X(x), w = Math.max(1, 2.6 * s);
        cx.globalAlpha = near * 0.12; cx.fillStyle = tone(c[0], fog); cx.fillRect(X(x - 24), Y(0) + y0 * s * 0.6, 48 * s, (y1 - y0) * s * 0.6);
        cx.globalAlpha = near; cx.fillStyle = tone(c[1], fog); cx.fillRect(xc - w / 2, Y(top), w, Y(0) - Y(top));
        const side = x > 0 ? x - 24 : x + 24; poly(tone(c[2], fog), X(side), Y(y0), X(side), Y(y1), X2(side), Y2(y1), X2(side), Y2(y0));
        if (y0 > camY) poly(tone(c[2], fog), X(x - 24), Y(y0), X(x + 24), Y(y0), X2(x + 24), Y2(y0), X2(x - 24), Y2(y0));
        cx.fillStyle = tone(c[0], fog * 0.9); cx.fillRect(X(x - 24), Y(y1), 48 * s, (y1 - y0) * s);
        if (y1 < camY) poly(tone(c[0], fog * 0.6), X(x - 24), Y(y1), X(x + 24), Y(y1), X2(x + 24), Y2(y1), X2(x - 24), Y2(y1));
      }
    }
    cx.globalAlpha = 1;
  }
  function step(t) {
    id = 0; const dt = Math.min(50, t - last || 16); last = t; z += dt * S.speed; if (S.auto && (beat += dt) > S.auto) { beat = 0; flip = 1 - flip; wave = 0; } if (wave < FAR * 1.4) { wave += dt * 1.5; if (wave >= FAR * 1.4) { wave = 1e9; } }
    sx += (px - sx) * 0.05; sy += (py - sy) * 0.05; draw(); go();
  }
  function go() { if (on && !id && !document.hidden && !still.matches) id = requestAnimationFrame(step); }
  hero.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const r = cv.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - 0.5) * 2; py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)); });
  hero.addEventListener("click", (e) => { if (home ? e.target.closest("a") : !e.target.closest("h1, .hl-lead, .hl-head, #single_header")) return; flip = 1 - flip; wave = still.matches ? 1e9 : 0; draw(); });
  new IntersectionObserver((x) => { on = x[0].isIntersecting; go(); }).observe(cv);
  document.addEventListener("visibilitychange", go); still.addEventListener("change", go); new ResizeObserver(size).observe(cv); size(); go();
})();
