/* Template Four: code rain that draws candlestick charts, the opening, and headings that decode. */
(function () {
  var root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var box = document.getElementById("background-video"); box = box && box.parentNode;
  if (!box) { root.classList.remove("mx-boot"); return; }

  /* ---------- Code rain ---------- */
  var GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾅﾆﾇﾈﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ0123456789$+=<>";
  var N = GLYPHS.length, cv = document.createElement("canvas"), g = cv.getContext("2d");
  cv.id = "mx-rain"; cv.setAttribute("aria-hidden", "true"); box.appendChild(cv);
  var W, H, cw, ch, cols, rows, dpr, atlas, lit, tint, pic, glyph, drops, side, boot = root.classList.contains("mx-boot"), rush = 0, rings = [], leaving = false, storm = 0, flow = 0, big = [], inks;

  function makeAtlas() {
    var dark = root.classList.contains("dark"); inks = dark ? ["#8b5cf6", "#efe9ff", "#f5c542"] : ["#6d28d9", "#111111", "#9a6b00"];
    atlas = document.createElement("canvas"); atlas.width = N * cw * dpr; atlas.height = 3 * ch * dpr;
    var a = atlas.getContext("2d"); a.scale(dpr, dpr); a.font = "700 " + Math.round(ch * .9) + "px 'Yu Gothic', 'Meiryo', 'Hiragino Kaku Gothic ProN', 'Noto Sans Mono CJK JP', monospace";
    a.textAlign = "center"; a.textBaseline = "middle";
    inks.forEach(function (ink, k) {
      a.fillStyle = ink;
      for (var i = 0; i < N; i++) { a.save(); a.translate((i + .5) * cw, (k + .5) * ch); if (i < N - 15) a.scale(-1, 1); a.fillText(GLYPHS[i], 0, 0); a.restore(); }
    });
  }
  /* A made-up chart, drawn in letters: purple candles up, white candles down, a gold line on the high it is reaching for */
  function drawChart() {
    pic = new Uint8Array(cols * rows);
    var n = Math.ceil(cols / 4), p = .62, i, c, r, top = 1, bars = [];
    for (i = 0; i < n; i++) {
      var o = p; p += (Math.random() - .5) * .2 + Math.sin(i / 3.2) * .05 - (p - .5) * .16; p = Math.max(.16, Math.min(.86, p));
      var hi = Math.max(.1, Math.min(o, p) - Math.random() * .07), lo = Math.min(.94, Math.max(o, p) + Math.random() * .07);
      bars.push([o, p, hi, lo]); if (hi < top) top = hi;
    }
    var line = Math.max(0, Math.round(top * rows) - 1);
    for (c = 0; c < cols; c++) if (c % 3 < 2) pic[line * cols + c] = 3;
    bars.forEach(function (b, k) {
      var x = k * 4, ink = b[1] < b[0] ? 1 : 2, a = Math.round(Math.min(b[0], b[1]) * rows), z = Math.max(a + 1, Math.round(Math.max(b[0], b[1]) * rows));
      for (r = Math.round(b[2] * rows); r < b[3] * rows; r++) if (x + 1 < cols) pic[r * cols + x + 1] = ink;
      for (r = a; r < z; r++) for (c = x; c < x + 3 && c < cols; c++) pic[r * cols + c] = ink;
    });
  }
  function drawWord(word) {
    var t = document.createElement("canvas"); t.width = cols; t.height = rows; var x = t.getContext("2d", { willReadFrequently: true });
    var size = 100; x.font = "900 100px Arial, sans-serif"; var w = x.measureText(word).width; size = Math.min(100 * W * .8 / w, H * .5);
    x.setTransform(cols / W, 0, 0, rows / H, 0, 0); x.font = "900 " + size + "px Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(word, W / 2, H * .42);
    var d = x.getImageData(0, 0, cols, rows).data; pic = new Uint8Array(cols * rows);
    for (var i = 0; i < pic.length; i++) if (d[i * 4 + 3] > 120) pic[i] = i % 7 === 0 ? 2 : 1;
  }
  function size() {
    W = box.clientWidth; H = box.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = W < 700 ? 10 : 14; ch = W < 700 ? 14 : 19; cols = Math.ceil(W / cw); rows = Math.ceil(H / ch);
    cv.width = W * dpr; cv.height = H * dpr; makeAtlas();
    lit = new Float32Array(cols * rows); tint = new Uint8Array(cols * rows); glyph = new Uint8Array(cols * rows);
    for (var i = 0; i < glyph.length; i++) glyph[i] = Math.random() * N;
    drops = []; side = new Float32Array(cols);
    for (i = 0; i < cols; i++) {
      drops.push({ y: -Math.random() * rows * (boot ? .5 : 1.3), v: 7 + Math.random() * 15 });
      /* bright at the edges, quiet behind the words */
      var e = Math.abs((i + .5) / cols - .5) * 2; side[i] = W < 768 ? .4 : .22 + .78 * Math.pow(Math.max(0, (e - .5) / .5), .8);
    }
    /* a few huge streams close to you, for depth */
    big = []; for (i = 0; i < (W < 768 ? 2 : 6); i++) big.push(newBig(i));
    if (boot) drawWord("100X"); else drawChart();
  }
  function newBig(i) { var left = i % 2 === 0, z = 2.6 + Math.random() * 2.6; return { i: i, z: z, x: (left ? Math.random() * .13 : .85 + Math.random() * .13) * W, y: -Math.random() * H * 1.5, v: 190 + z * 60, n: 6 + Math.random() * 7 | 0, t: Math.random() * 99 | 0 }; }
  function hit(c, r, amount, ink) { if (c < 0 || r < 0 || c >= cols || r >= rows) return; var i = r * cols + c; if (amount > lit[i]) lit[i] = amount; if (ink !== undefined) tint[i] = ink; }
  function step(dt) {
    var c, r, i, k, fast = (boot ? 2.8 : leaving ? 5 : rush > 0 || storm > 0 ? 3 : 1) + Math.min(4, flow); rush -= dt; flow *= Math.exp(-dt * 4);
    if (storm > 0) { storm -= dt; if (storm <= 0) { drawChart(); chartAge = 0; } }
    big.forEach(function (b, k) { b.y += b.v * dt * fast; if (b.y - b.n * ch * b.z > H) big[k] = newBig(b.i); });
    for (c = 0; c < cols; c++) {
      var d = drops[c], from = Math.floor(d.y); d.y += d.v * dt * fast;
      for (r = Math.max(0, from + 1); r <= d.y && r < rows; r++) { i = r * cols + c; lit[i] = 1; tint[i] = storm > 0 ? 2 : pic[i] ? pic[i] - 1 : 0; glyph[i] = Math.random() * N; }
      if (d.y > rows + 4) { d.y = -Math.random() * rows * (boot ? .2 : .7); d.v = 7 + Math.random() * 15; }
    }
    var fade = Math.exp(-dt * 1.15), hold = boot || storm > 0 ? 1 : .8;
    for (i = 0; i < lit.length; i++) { var v = lit[i] * fade; if (pic[i] && lit[i] > .05 && v < hold && (storm > 0 || tint[i] === pic[i] - 1)) v = Math.max(v, Math.min(hold, lit[i])); lit[i] = v; }
    for (k = 0; k < cols * rows / 90; k++) glyph[Math.random() * glyph.length | 0] = Math.random() * N;
    rings = rings.filter(function (q) {
      q.r += dt * 620; var steps = Math.ceil(q.r / 5);
      for (var s = 0; s < steps; s++) { var a = s / steps * 6.2832; hit(Math.floor((q.x + Math.cos(a) * q.r) / cw), Math.floor((q.y + Math.sin(a) * q.r) / ch), 1, 1); }
      return q.r < 460;
    });
  }
  function paint() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    var sw = cw * dpr, sh = ch * dpr;
    for (var c = 0; c < cols; c++) {
      var dim = boot || leaving || storm > 0 ? 1 : side[c], head = Math.floor(drops[c].y);
      for (var r = 0; r < rows; r++) {
        var i = r * cols + c, a = lit[i]; if (a < .04) continue;
        if (pic[i] && pic[i] !== 3) { g.globalAlpha = Math.min(1, a) * dim * (boot || storm > 0 ? .62 : pic[i] === 2 ? .5 : .42); g.fillStyle = inks[storm > 0 ? 2 : pic[i] - 1]; g.fillRect(c * sw, r * sh, sw, sh); }
        g.globalAlpha = Math.min(1, a) * dim;
        g.drawImage(atlas, glyph[i] * sw, (r === head ? 1 : tint[i]) * sh, sw, sh, c * sw, r * sh, sw, sh);
      }
    }
  }
  var paintSmall = paint;
  paint = function () {
    paintSmall(); g.textAlign = "center"; g.textBaseline = "middle";
    big.forEach(function (b) {
      g.font = "700 " + Math.round(ch * b.z * dpr * .9) + "px 'Yu Gothic', 'Hiragino Kaku Gothic ProN', 'Noto Sans CJK JP', monospace";
      for (var k = 0; k < b.n; k++) { g.globalAlpha = (k ? .42 * (1 - k / b.n) : .8) * (W < 768 ? .4 : 1); g.fillStyle = inks[k ? (storm > 0 ? 2 : 0) : 1]; g.fillText(GLYPHS[(b.t + k * 7 + Math.max(0, b.y / 90 | 0)) % N], (b.x + cw * b.z / 2) * dpr, (b.y - k * ch * b.z) * dpr); }
    });
  };
  var last = 0, chartAge = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden || t - last < 38) return;
    var dt = Math.min(.1, (t - last) / 1000); last = t; chartAge += dt;
    if (!boot && storm <= 0 && chartAge > 16) { chartAge = 0; drawChart(); }
    step(dt); paint();
  }
  function still() { for (var i = 0; i < 160; i++) step(.05); paint(); }
  size(); if (calm) still(); else requestAnimationFrame(frame);

  addEventListener("resize", function () { if (box.clientWidth !== W || Math.abs(box.clientHeight - H) > 130) { size(); if (calm) still(); } });
  new MutationObserver(function () { makeAtlas(); if (calm) paint(); }).observe(root, { attributes: true, attributeFilter: ["class"] });
  if (!calm) {
    addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return; var x = Math.floor(e.clientX / cw), y = Math.floor(e.clientY / ch);
      for (var a = -3; a <= 3; a++) for (var b = -3; b <= 3; b++) if (a * a + b * b < 10 && Math.random() < .3) hit(x + a, y + b, .95);
    }, { passive: true });
    addEventListener("pointerdown", function (e) { if (!boot && rings.length < 3) rings.push({ x: e.clientX, y: e.clientY, r: 8 }); }, { passive: true });
  }

  if (!calm) {
    /* the faster you scroll, the faster it rains */
    var sy = scrollY; addEventListener("scroll", function () { flow = Math.min(6, flow + Math.abs(scrollY - sy) / 130); sy = scrollY; }, { passive: true });

    /* leaving a page: the code takes over the screen, then the next page comes out of it */
    addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
      var u = new URL(a.href, location.href); if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      e.preventDefault(); leaving = true; root.classList.add("mx-leave");
      setTimeout(function () { location.href = u.href; }, 340);
    });
    addEventListener("pageshow", function (e) { if (e.persisted) { leaving = false; root.classList.remove("mx-leave"); } });

    /* cards lean toward the mouse */
    if (matchMedia("(hover: hover)").matches) document.querySelectorAll(".hl-tile, .hl-tile-link, main > section.space-y-10 > article").forEach(function (el) {
      el.addEventListener("pointermove", function (e) { var b = el.getBoundingClientRect(), k = b.width > 700 ? 3 : 9; el.style.transform = "perspective(800px) rotateX(" + (.5 - (e.clientY - b.top) / b.height) * k + "deg) rotateY(" + ((e.clientX - b.left) / b.width - .5) * k + "deg) translateY(-4px)"; });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });

    /* secret: type 100x anywhere */
    var typed = ""; addEventListener("keydown", function (e) {
      if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) || e.key.length > 1) return; typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed === "100x" && !boot) { drawWord("100X"); storm = 6; root.classList.add("mx-storm"); setTimeout(function () { root.classList.remove("mx-storm"); }, 6000); }
    });
  }

  /* ---------- Opening ---------- */
  if (boot) {
    var ov = document.createElement("div"); ov.id = "mx-open";
    ov.innerHTML = '<p aria-hidden="true"></p><button type="button">Skip</button>'; document.body.appendChild(ov);
    var out = ov.firstChild, lines = ["Wake up, trader...", "The market has you.", "Follow the liquidity."], li = 0, pos = 0, timer;
    var end = function () {
      if (!boot) return; boot = false; clearTimeout(timer); rush = 1.1; chartAge = 0; drawChart();
      root.classList.remove("mx-boot"); root.classList.add("mx-in"); ov.classList.add("gone"); setTimeout(function () { ov.remove(); }, 600);
      removeEventListener("keydown", end); start();
    };
    var type = function () {
      out.textContent = lines[li].slice(0, ++pos);
      if (pos < lines[li].length) timer = setTimeout(type, 42);
      else if (++li < lines.length) { pos = 0; timer = setTimeout(type, 620); } else timer = setTimeout(end, 950);
    };
    timer = setTimeout(type, 350); ov.addEventListener("click", end); addEventListener("keydown", end);
  } else { rush = .7; }

  /* ---------- Your photo gets a turning ring that spells out the model ---------- */
  var img = document.querySelector("article > header img.h-36.w-36");
  if (img) {
    var wrap = document.createElement("div"); wrap.className = "mx-photo"; img.parentNode.insertBefore(wrap, img); wrap.appendChild(img);
    wrap.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 240 240" aria-hidden="true"><defs><path id="mx-c" d="M120 120m-104 0a104 104 0 1 1 208 0a104 104 0 1 1-208 0"/></defs><text><textPath href="#mx-c" textLength="646">LIQUIDITY SWEEP &gt; BREAK OF STRUCTURE &gt; FAIR VALUE GAP &gt; ENTRY &gt; </textPath></text></svg>');
  }

  /* ---------- Headings decode when they come into view ---------- */
  var CODE = "01<>/\\$#%&*+=[]{}";
  function decode(el) {
    var parts = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = walk.nextNode())) if (n.data.trim()) parts.push([n, n.data]);
    var t0 = performance.now(), ms = 850;
    (function tick() {
      var k = Math.min(1, (performance.now() - t0) / ms);
      parts.forEach(function (p) {
        var cut = Math.floor(p[1].length * k), s = p[1].slice(0, cut);
        for (var i = cut; i < p[1].length; i++) s += /\s/.test(p[1][i]) ? p[1][i] : CODE[Math.random() * CODE.length | 0];
        p[0].data = s;
      });
      if (k < 1) setTimeout(tick, 45);
    })();
  }
  function start() {
    if (calm || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); decode(e.target); } }); }, { threshold: .4 });
    document.querySelectorAll("main h1, .article-content > h2, .hl-lesson .prose > h2, .walk > h2, .eps h2, .vids h2, .cal h2, .world h2, .news h2, .hl-row .hl-name, .hl-tile .hl-name").forEach(function (h) { io.observe(h); });
  }
  if (!boot) start();
})();
