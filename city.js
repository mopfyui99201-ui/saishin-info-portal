/* =========================================================================
 * city.js — APEX INSIGHT 背景：ドバイ・ベイエリア風 超高層シティ夜景
 *  ・漆黒〜深いミッドナイトブルーの空にそびえる超高層タワー群
 *  ・窓の微細な光の瞬き（ゴールド＆アイスブルー）
 *  ・水面に揺れるシャンパンゴールドのリフレクション
 *  ・夜空を漂う極小の光粒子
 * ========================================================================= */
(function () {
  "use strict";

  var canvas = document.getElementById("cityscape");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- パレット（明度を抑えた深夜仕様） ---------- */
  var GOLD = ["212,175,55", "222,190,105", "190,160,90"];
  var ICE = ["110,150,235", "80,110,200", "140,175,255"];
  var horizonY = 0.8; // 水面開始位置（画面高比）

  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ---------- 超高層タワー生成 ---------- */
  /* kind: "spire"=先細スパイア / "tier"=セットバック櫛形 / "slab"=板状 */
  function makeTowers(count, minW, maxW, minH, maxH, alpha, kinds) {
    var towers = [];
    var x = -80;
    for (var i = 0; i < count && x < 5000; i++) {
      var w = rand(minW, maxW);
      var h = rand(minH, maxH);
      var kind = kinds[Math.floor(Math.random() * kinds.length)];
      var tw = {
        x: x, w: w, h: h, kind: kind,
        // 層ごとの色（遠=藍黒 / 中=濃紺 / 近=ほぼ黒）
        shade: alpha,
        windows: [],
        phase: rand(0, Math.PI * 2),
        spireH: kind === "spire" ? rand(30, 90) : 0,
        beacon: Math.random() < 0.5
      };
      // 微細な窓ドット（高層ほど疎らに光る）
      var cols = Math.max(2, Math.floor(w / 9));
      var rows = Math.max(4, Math.floor(h / 11));
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          if (Math.random() < alpha) {
            tw.windows.push({
              x: 2 + c * ((w - 4) / cols),
              y: 6 + r * ((h - 12) / rows),
              s: rand(1, 1.9),
              c: Math.random() < 0.58 ? GOLD[Math.floor(Math.random() * GOLD.length)] : ICE[Math.floor(Math.random() * ICE.length)],
              a: rand(0.18, 0.8),
              tw: Math.random() < 0.3 ? rand(0.4, 1.6) : 0,
              ph: rand(0, Math.PI * 2)
            });
          }
        }
      }
      towers.push(tw);
      x += w + rand(6, 30);
    }
    return towers;
  }

  var far = makeTowers(18, 40, 110, 140, 380, 0.14, ["slab", "tier"]);
  var mid = makeTowers(14, 55, 140, 220, 560, 0.24, ["spire", "tier", "slab"]);
  var near = makeTowers(10, 70, 170, 320, 760, 0.34, ["spire", "tier"]);

  /* ---------- 光粒子 ---------- */
  var motes = [];
  for (var i = 0; i < 46; i++) {
    motes.push({
      x: Math.random(), y: Math.random(),
      r: rand(0.6, 2.1),
      vx: rand(-0.006, 0.006), vy: rand(-0.012, -0.002),
      c: Math.random() < 0.55 ? GOLD[Math.floor(Math.random() * GOLD.length)] : ICE[Math.floor(Math.random() * ICE.length)],
      a: rand(0.15, 0.55),
      tw: rand(0.5, 2), ph: rand(0, Math.PI * 2)
    });
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  var t = 0;

  function drawTowerShape(tw, bx, topY, baseY, s) {
    // タワー本体（セットバック/スパイア表現）
    ctx.fillStyle = tw.shade;
    if (tw.kind === "spire") {
      // 先細の三角＋基部
      var bw = tw.w * s, bh = baseY - topY;
      ctx.beginPath();
      ctx.moveTo(bx, baseY);
      ctx.lineTo(bx + bw * 0.5, topY + tw.spireH * 0.4 * s);
      ctx.lineTo(bx + bw, baseY);
      ctx.closePath();
      ctx.fill();
      // 頂部スパイア
      ctx.fillRect(bx + bw * 0.44, topY, bw * 0.12, tw.spireH * 0.42 * s);
    } else if (tw.kind === "tier") {
      var segs = 3;
      for (var k = 0; k < segs; k++) {
        var segH = (baseY - topY) / segs;
        var inset = k * tw.w * 0.16 * s;
        ctx.fillRect(bx + inset, topY + segH * k, tw.w * s - inset * 2, segH + 1);
      }
    } else {
      ctx.fillRect(bx, topY, tw.w * s, baseY - topY + 2);
      // 軽いセットバック冠部
      ctx.fillRect(bx + tw.w * 0.08 * s, topY - 8 * s, tw.w * 0.84 * s, 8 * s);
    }
  }

  function drawLayer(towers, scale, drift, waterLine) {
    var total = 0;
    towers.forEach(function (tw) { total += tw.w + 18; });
    var off = (t * drift) % total;
    var startX = -off;
    var horizonPx = H * horizonY;
    towers.forEach(function (tw) {
      for (var rep = -1; rep <= 1; rep++) {
        var bx = startX + rep * total;
        if (bx + tw.w * scale < -30 || bx > W + 30) continue;
        var topY = horizonPx - tw.h * scale;
        drawTowerShape(tw, bx, topY, horizonPx, scale);
        // 窓ドット（微細な光の瞬き）
        tw.windows.forEach(function (wn) {
          var alpha = wn.a;
          if (wn.tw) alpha *= 0.5 + 0.5 * Math.sin(t * wn.tw + wn.ph);
          ctx.fillStyle = "rgba(" + wn.c + "," + alpha.toFixed(3) + ")";
          ctx.fillRect(bx + wn.x * scale, topY + wn.y * scale, wn.s * scale, wn.s * scale);
        });
        // 航空障害灯（赤の点滅は極小・低速）
        if (tw.beacon) {
          var blink = (Math.sin(t * 1.6 + tw.phase) > 0.55) ? 0.75 : 0.08;
          ctx.fillStyle = "rgba(255,80,80," + blink.toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(bx + tw.w * scale * 0.5, topY - 2, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      startX += tw.w + 18;
    });
  }

  /* ---------- 水面リフレクション ---------- */
  function drawWater(towers) {
    var hy = H * horizonY;
    // 水面グラデーション（深いネイビー→漆黒）
    var g = ctx.createLinearGradient(0, hy, 0, H);
    g.addColorStop(0, "rgba(10,18,40,0.55)");
    g.addColorStop(0.4, "rgba(6,10,26,0.75)");
    g.addColorStop(1, "rgba(2,4,12,0.92)");
    ctx.fillStyle = g;
    ctx.fillRect(0, hy, W, H - hy);

    // タワー下に揺れるゴールドの反射筋
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    [mid, near].forEach(function (layer, li) {
      var total = 0;
      layer.forEach(function (tw) { total += tw.w + 18; });
      var off = (t * (li === 0 ? 5.5 : 11)) % total;
      var startX = -off;
      layer.forEach(function (tw) {
        for (var rep = -1; rep <= 1; rep++) {
          var bx = startX + rep * total;
          if (bx + tw.w > -40 && bx < W + 40) {
            var cx = bx + tw.w * 0.5;
            var flick = 0.5 + 0.5 * Math.sin(t * 1.8 + tw.phase);
            var reflH = (H - hy) * (0.35 + 0.4 * flick);
            var rg = ctx.createLinearGradient(0, hy, 0, hy + reflH);
            rg.addColorStop(0, "rgba(212,175,55," + (0.10 + 0.10 * flick).toFixed(3) + ")");
            rg.addColorStop(1, "rgba(212,175,55,0)");
            ctx.fillStyle = rg;
            var rw = Math.max(3, tw.w * 0.28);
            ctx.fillRect(cx - rw / 2, hy, rw, reflH);
          }
        }
        startX += tw.w + 18;
      });
    });
    // 水面の横揺れハイライト
    for (var s = 0; s < 26; s++) {
      var yy = hy + ((t * 14 + s * 37) % (H - hy));
      var xx = ((s * 173 + t * 22) % (W + 80)) - 40;
      var al = 0.05 + 0.05 * Math.sin(t * 2 + s);
      ctx.fillStyle = "rgba(200,215,255," + Math.max(0, al).toFixed(3) + ")";
      ctx.fillRect(xx, yy, 14 + (s % 5) * 9, 1);
    }
    ctx.restore();
  }

  /* ---------- 空 ---------- */
  function drawSky() {
    var g = ctx.createLinearGradient(0, 0, 0, H * horizonY);
    g.addColorStop(0, "#01030a");
    g.addColorStop(0.55, "#050a1c");
    g.addColorStop(0.85, "#0a1430");
    g.addColorStop(1, "#0e1c40");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H * horizonY + 2);
    // ホライズンの微かなゴールドグロー
    var hg = ctx.createRadialGradient(W * 0.5, H * horizonY, 0, W * 0.5, H * horizonY, W * 0.5);
    hg.addColorStop(0, "rgba(212,175,55,0.10)");
    hg.addColorStop(0.5, "rgba(120,80,200,0.05)");
    hg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = hg;
    ctx.fillRect(0, H * horizonY - H * 0.35, W, H * 0.4);
  }

  function drawMoon() {
    var mx = W * 0.8, my = H * 0.13, mr = Math.min(W, H) * 0.055;
    var g = ctx.createRadialGradient(mx, my, 0, mx, my, mr * 4);
    g.addColorStop(0, "rgba(230,220,190,0.16)");
    g.addColorStop(0.4, "rgba(200,190,160,0.05)");
    g.addColorStop(1, "rgba(200,190,160,0)");
    ctx.fillStyle = g;
    ctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
    ctx.fillStyle = "rgba(235,228,205,0.8)";
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(8,12,26,0.45)";
    ctx.beginPath(); ctx.arc(mx - mr * 0.2, my - mr * 0.08, mr * 0.85, 0, Math.PI * 2); ctx.fill();
  }

  function drawMotes() {
    motes.forEach(function (m) {
      m.x += m.vx / 100; m.y += m.vy / 100;
      if (m.x < -0.02) m.x = 1.02; if (m.x > 1.02) m.x = -0.02;
      if (m.y < -0.02) m.y = 1.02;
      var x = m.x * W, y = m.y * H;
      var a = m.a * (0.6 + 0.4 * Math.sin(t * m.tw + m.ph));
      ctx.fillStyle = "rgba(" + m.c + "," + Math.max(0, a).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(x, y, m.r, 0, Math.PI * 2); ctx.fill();
    });
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    t += 0.016;
    drawSky();
    drawMoon();
    drawLayer(far, 0.5, 2.0);
    drawLayer(mid, 0.72, 5.0);
    drawLayer(near, 0.92, 9.0);
    drawWater(null);
    drawMotes();
    if (!reduceMotion) requestAnimationFrame(frame);
  }

  if (reduceMotion) { t = 40; frame(); }
  else requestAnimationFrame(frame);
})();
