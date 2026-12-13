/* =========================================================================
 * city.js — APEX INSIGHT 背景：深海ネイビー×シャンパンゴールド・ラウンジ演出
 *  ・漆黒〜ミッドナイトネイビー (#040711〜#0A1122) の深いグラデーション空
 *  ・微細なダマスク風幾何学リネン（極薄ゴールドのダイヤ格子・呼吸明滅）
 *  ・静かに揺らめく極小ゴールド光粒子
 *  ・下部の水面にきらめく光の反射エフェクト
 * ========================================================================= */
(function () {
  "use strict";

  var canvas = document.getElementById("cityscape");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var GOLD = "212,175,55";
  var GOLD_HI = "231,205,130";
  var ICE = "120,150,220";

  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ---------- 光粒子 ---------- */
  var motes = [];
  for (var i = 0; i < 64; i++) {
    motes.push({
      x: Math.random(), y: Math.random(),
      r: rand(0.5, 1.9),
      vx: rand(-0.004, 0.004), vy: rand(-0.010, -0.0015),
      gold: Math.random() < 0.72,
      a: rand(0.10, 0.5),
      tw: rand(0.4, 1.8), ph: rand(0, Math.PI * 2),
      depth: rand(0.4, 1) // 大きいほど手前で明るい
    });
  }

  /* ---------- 反射キラメキ（下部の光の粒） ---------- */
  var glints = [];
  for (var g = 0; g < 30; g++) {
    glints.push({
      x: Math.random(),
      w: rand(20, 120),
      sp: rand(0.2, 1),
      a: rand(0.04, 0.14),
      ph: rand(0, Math.PI * 2)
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

  /* ---------- 空：深海ネイビーのグラデーション ---------- */
  function drawSky() {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#02040c");
    g.addColorStop(0.35, "#040711");
    g.addColorStop(0.62, "#071026");
    g.addColorStop(0.82, "#0A1122");
    g.addColorStop(1, "#04060f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // 中央やや上にごく淡いネイビーの光だまり
    var rg = ctx.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.3, Math.max(W, H) * 0.6);
    rg.addColorStop(0, "rgba(30,50,110,0.10)");
    rg.addColorStop(0.5, "rgba(20,35,80,0.05)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
  }

  /* ---------- ダマスク風 幾何学リネン（曲線紋章＋ダイヤ格子） ---------- */
  function drawDamask() {
    var cell = Math.max(84, Math.min(W, H) * 0.11);
    var breath = 0.5 + 0.5 * Math.sin(t * 0.35);
    var baseA = 0.045 + breath * 0.025; // 0.045〜0.07：可読性を損なわない低輝度
    ctx.save();
    ctx.strokeStyle = "rgba(" + GOLD + "," + baseA.toFixed(3) + ")";
    ctx.lineWidth = 1;
    // ダイヤ格子（45度格子の小さな菱形）＋各升目に曲線の花弁モチーフ
    var step = cell;
    var off = (t * 1.2) % step; // ごく緩やかなドリフト
    for (var y = -step; y < H + step; y += step) {
      for (var x = -step + off; x < W + step; x += step) {
        var cx = x + step / 2;
        var cy = y + step / 2;
        // 小さな菱形
        ctx.beginPath();
        ctx.moveTo(cx, cy - step * 0.26);
        ctx.lineTo(cx + step * 0.26, cy);
        ctx.lineTo(cx, cy + step * 0.26);
        ctx.lineTo(cx - step * 0.26, cy);
        ctx.closePath();
        ctx.stroke();
        // 紋章風の曲線フロリッシュ（上下の対曲線）
        var fw = step * 0.30, fh = step * 0.16;
        ctx.beginPath();
        ctx.moveTo(cx - fw, cy);
        ctx.quadraticCurveTo(cx, cy - fh * 2, cx + fw, cy);
        ctx.moveTo(cx - fw, cy);
        ctx.quadraticCurveTo(cx, cy + fh * 2, cx + fw, cy);
        ctx.stroke();
        // 中心の金粉ドット
        ctx.fillStyle = "rgba(" + GOLD_HI + "," + (baseA * 1.5).toFixed(3) + ")";
        ctx.fillRect(cx - 0.5, cy - 0.5, 1, 1);
      }
    }
    // 中央に大きな薄いアラベスク円環（2重リング＋放射タイリング）
    var rx = W * 0.5, ry = H * 0.42, rr = Math.min(W, H) * 0.34;
    ctx.strokeStyle = "rgba(" + GOLD + "," + (baseA * 1.5).toFixed(3) + ")";
    ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(" + GOLD + "," + (baseA).toFixed(3) + ")";
    ctx.beginPath(); ctx.arc(rx, ry, rr * 0.82, 0, Math.PI * 2); ctx.stroke();
    // 円環上の小さなダイヤ装飾（8個）
    for (var d = 0; d < 8; d++) {
      var ang = (d / 8) * Math.PI * 2 + t * 0.02;
      var dx = rx + Math.cos(ang) * rr;
      var dy = ry + Math.sin(ang) * rr;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(ang + Math.PI / 4);
      ctx.strokeRect(-3, -3, 6, 6);
      ctx.restore();
    }
    ctx.restore();
  }

  /* ---------- 深海ミッドナイトブルーのオーロラ光 ---------- */
  function drawAurora() {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var blobs = [
      { fx: 0.22, fy: 0.18, rx: 0.42, ry: 0.16, col: "40,80,160", sp: 0.10, ph: 0 },
      { fx: 0.72, fy: 0.30, rx: 0.38, ry: 0.13, col: "30,110,130", sp: 0.13, ph: 2.1 },
      { fx: 0.50, fy: 0.10, rx: 0.50, ry: 0.10, col: "60,70,180", sp: 0.08, ph: 4.2 }
    ];
    blobs.forEach(function (b) {
      var bx = W * b.fx + Math.sin(t * b.sp + b.ph) * W * 0.06;
      var by = H * b.fy + Math.cos(t * b.sp * 0.8 + b.ph) * H * 0.03;
      var rx = W * b.rx, ry = H * b.ry;
      var g = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(rx, ry));
      var a = 0.05 + 0.03 * Math.sin(t * 0.5 + b.ph);
      g.addColorStop(0, "rgba(" + b.col + "," + a.toFixed(3) + ")");
      g.addColorStop(0.6, "rgba(" + b.col + "," + (a * 0.4).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + b.col + ",0)");
      ctx.save();
      ctx.translate(bx, by);
      ctx.scale(1, ry / rx);
      ctx.translate(-bx, -by);
      ctx.fillStyle = g;
      ctx.fillRect(bx - rx, by - rx, rx * 2, rx * 2);
      ctx.restore();
    });
    ctx.restore();
  }

  /* ---------- 四隅・辺の極細ゴールド装飾フレーム ---------- */
  function drawCornerOrnaments() {
    var m = 18, L = 54;
    var a = 0.10 + 0.05 * Math.sin(t * 0.45);
    ctx.save();
    ctx.strokeStyle = "rgba(" + GOLD + "," + a.toFixed(3) + ")";
    ctx.lineWidth = 1;
    // 四隅のコーナーブラケット
    var corners = [
      [m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]
    ];
    corners.forEach(function (c) {
      var cx = c[0], cy = c[1], sx = c[2], sy = c[3];
      ctx.beginPath();
      ctx.moveTo(cx + L * sx, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + L * sy);
      ctx.stroke();
      // 角の小さな菱形
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-2.5, -2.5, 5, 5);
      ctx.restore();
    });
    // 上辺・下辺の中央に小さな仕切りダイヤ
    [W * 0.5].forEach(function (mx) {
      [m, H - m].forEach(function (my) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(Math.PI / 4);
        ctx.strokeRect(-3, -3, 6, 6);
        ctx.restore();
      });
    });
    ctx.restore();
  }

  /* ---------- 水面の光反射 ---------- */
  function drawWater() {
    var wy = H * 0.84;
    var g = ctx.createLinearGradient(0, wy, 0, H);
    g.addColorStop(0, "rgba(10,17,34,0.0)");
    g.addColorStop(0.35, "rgba(8,13,28,0.55)");
    g.addColorStop(1, "rgba(2,4,10,0.9)");
    ctx.fillStyle = g;
    ctx.fillRect(0, wy, W, H - wy);

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    // 柔らかなゴールドの反射筋
    for (var i = 0; i < 9; i++) {
      var bx = W * (0.12 + i * 0.095) + Math.sin(t * 0.4 + i * 1.7) * 14;
      var flick = 0.5 + 0.5 * Math.sin(t * 0.9 + i * 2.3);
      var len = (H - wy) * (0.5 + 0.4 * flick);
      var rg = ctx.createLinearGradient(0, wy, 0, wy + len);
      rg.addColorStop(0, "rgba(" + GOLD + "," + (0.05 + 0.06 * flick).toFixed(3) + ")");
      rg.addColorStop(1, "rgba(" + GOLD + ",0)");
      ctx.fillStyle = rg;
      ctx.fillRect(bx - 14, wy, 28, len);
    }
    // 細かいキラメキ横線
    glints.forEach(function (gl) {
      var yy = wy + ((t * gl.sp * 10 + gl.x * (H - wy)) % (H - wy));
      var xx = gl.x * W + Math.sin(t * 0.5 + gl.ph) * 20;
      var a = gl.a * (0.6 + 0.4 * Math.sin(t * 1.3 + gl.ph));
      ctx.fillStyle = "rgba(" + GOLD_HI + "," + Math.max(0, a).toFixed(3) + ")";
      ctx.fillRect(xx, yy, gl.w, 1);
    });
    ctx.restore();
  }

  /* ---------- 光粒子 ---------- */
  function drawMotes() {
    motes.forEach(function (m) {
      m.x += m.vx / 100; m.y += m.vy / 100;
      if (m.x < -0.02) m.x = 1.02; if (m.x > 1.02) m.x = -0.02;
      if (m.y < -0.03) m.y = 1.03;
      var x = m.x * W, y = m.y * H;
      var a = m.a * m.depth * (0.55 + 0.45 * Math.sin(t * m.tw + m.ph));
      var col = m.gold ? GOLD : ICE;
      var r = m.r * m.depth;
      var g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
      g.addColorStop(0, "rgba(" + col + "," + Math.max(0, a).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + col + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(" + col + "," + Math.max(0, a * 1.4).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  /* ---------- 画面端の極細ゴールドフレーム光 ---------- */
  function drawFrameGlow() {
    ctx.save();
    var a = 0.05 + 0.03 * Math.sin(t * 0.5);
    ctx.strokeStyle = "rgba(" + GOLD + "," + a.toFixed(3) + ")";
    ctx.lineWidth = 1;
    ctx.strokeRect(10.5, 10.5, W - 21, H - 21);
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    t += 0.016;
    drawSky();
    drawAurora();
    drawDamask();
    drawWater();
    drawMotes();
    drawCornerOrnaments();
    drawFrameGlow();
    if (!reduceMotion) requestAnimationFrame(frame);
  }

  if (reduceMotion) { t = 40; frame(); }
  else requestAnimationFrame(frame);
})();
