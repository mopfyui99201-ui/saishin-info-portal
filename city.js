/* =========================================================================
 * city.js — APEX INSIGHT 背景：海外高層都市ナイトスカイライン
 * マンハッタンを見下ろす奥行きある夜景を Canvas で描画
 *  ・3層のビルシルエット（遠景=青／中景=藍／近景=黒）
 *  ・窓明かり（ゴールド＆ナイトブルー）・航空障害灯の点滅
 *  ・ゴールド/ブルーのボケ光オーブがゆっくり漂う
 * ========================================================================= */
(function () {
  "use strict";

  var canvas = document.getElementById("cityscape");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- パレット ---------- */
  var GOLD = ["212,175,55", "240,214,138", "231,205,130"];
  var BLUE = ["120,160,255", "90,130,220", "150,190,255"];

  /* ---------- レイヤー生成 ---------- */
  function rand(a, b) { return a + Math.random() * (b - a); }

  function makeLayer(count, minW, maxW, minH, maxH, color, winAlpha) {
    var buildings = [];
    var x = -50;
    for (var i = 0; i < count && x < 4000; i++) {
      var w = rand(minW, maxW);
      var h = rand(minH, maxH);
      var b = {
        x: x, w: w, h: h,
        color: color,
        antenna: Math.random() < 0.18,
        beaconPhase: Math.random() * Math.PI * 2,
        windows: []
      };
      // 窓グリッド（密度はレイヤーで調整）
      var cols = Math.max(2, Math.floor(w / 14));
      var rows = Math.max(3, Math.floor(h / 18));
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          if (Math.random() < winAlpha) {
            var pal = Math.random() < 0.62 ? GOLD : BLUE;
            b.windows.push({
              x: 4 + c * ((w - 8) / cols),
              y: 8 + r * ((h - 16) / rows),
              w: Math.max(3, (w - 8) / cols - 5),
              h: 5,
              c: pal[Math.floor(Math.random() * pal.length)],
              a: rand(0.25, 0.9),
              tw: Math.random() < 0.12 ? rand(0.5, 1.5) : 0,
              ph: rand(0, Math.PI * 2)
            });
          }
        }
      }
      buildings.push(b);
      x += w + rand(4, 26);
    }
    return buildings;
  }

  var far = makeLayer(26, 60, 140, 120, 320, "10,16,34", 0.16);
  var mid = makeLayer(22, 80, 180, 180, 460, "6,10,24", 0.3);
  var near = makeLayer(16, 110, 240, 260, 620, "3,5,14", 0.42);

  /* ---------- ボケ光オーブ ---------- */
  var orbs = [];
  for (var i = 0; i < 26; i++) {
    var goldOrb = Math.random() < 0.6;
    orbs.push({
      x: Math.random(), y: Math.random(),
      r: rand(6, 42),
      vx: rand(-0.008, 0.008), vy: rand(-0.004, 0.004),
      c: goldOrb ? GOLD[i % GOLD.length] : BLUE[i % BLUE.length],
      a: rand(0.05, 0.22)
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
  function drawLayer(buildings, baseY, scale, drift) {
    var total = 0;
    buildings.forEach(function (b) { total += b.w + 15; });
    var off = (t * drift) % total;
    var startX = -off;
    buildings.forEach(function (b) {
      for (var rep = -1; rep <= 1; rep++) {
        var bx = startX + rep * total;
        if (bx + b.w < -20 || bx > W + 20) continue;
        var by = baseY - b.h * scale;
        // ビル本体
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, b.w, b.h * scale + 2);
        // 屋上のセットバック（ツイスト感）
        if (b.h > 300 && b.w > 90) {
          ctx.fillRect(bx + b.w * 0.18, by - 14 * scale, b.w * 0.64, 14 * scale);
        }
        // 窓
        b.windows.forEach(function (wn) {
          var alpha = wn.a;
          if (wn.tw) alpha *= 0.55 + 0.45 * Math.sin(t * wn.tw + wn.ph);
          ctx.fillStyle = "rgba(" + wn.c + "," + alpha.toFixed(3) + ")";
          ctx.fillRect(bx + wn.x * scale, by + wn.y * scale, wn.w * scale, wn.h * scale);
        });
        // アンテナ＋航空障害灯
        if (b.antenna) {
          ctx.strokeStyle = b.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(bx + b.w / 2, by);
          ctx.lineTo(bx + b.w / 2, by - 26 * scale);
          ctx.stroke();
          var blink = (Math.sin(t * 2.4 + b.beaconPhase) > 0.2) ? 1 : 0.15;
          ctx.fillStyle = "rgba(255,70,70," + blink.toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(bx + b.w / 2, by - 28 * scale, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      startX += b.w + 15;
    });
  }

  function drawOrbs() {
    orbs.forEach(function (o) {
      o.x += o.vx / 100; o.y += o.vy / 100;
      if (o.x < -0.1) o.x = 1.1; if (o.x > 1.1) o.x = -0.1;
      if (o.y < -0.1) o.y = 1.1; if (o.y > 1.1) o.y = -0.1;
      var x = o.x * W, y = o.y * H, r = o.r;
      var g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(" + o.c + "," + o.a + ")");
      g.addColorStop(1, "rgba(" + o.c + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  /* 月＋大気グロー */
  function drawSkyExtras() {
    var mx = W * 0.78, my = H * 0.16, mr = Math.min(W, H) * 0.09;
    var g = ctx.createRadialGradient(mx, my, 0, mx, my, mr * 3.2);
    g.addColorStop(0, "rgba(240,220,160,0.20)");
    g.addColorStop(0.35, "rgba(212,175,55,0.07)");
    g.addColorStop(1, "rgba(212,175,55,0)");
    ctx.fillStyle = g;
    ctx.fillRect(mx - mr * 3.2, my - mr * 3.2, mr * 6.4, mr * 6.4);
    ctx.fillStyle = "rgba(245,235,200,0.85)";
    ctx.beginPath(); ctx.arc(mx, my, mr * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(10,14,28,0.5)";
    ctx.beginPath(); ctx.arc(mx - mr * 0.22, my - mr * 0.1, mr * 0.5, 0, Math.PI * 2); ctx.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    t += 0.016;
    drawSkyExtras();
    drawOrbs();
    var horizon = H * 0.98;
    drawLayer(far, horizon, 0.62, 2.2);
    drawLayer(mid, horizon, 0.85, 5.5);
    drawLayer(near, horizon + 4, 1.15, 11);
    // 地面の光の反射帯
    var rg = ctx.createLinearGradient(0, H - 60, 0, H);
    rg.addColorStop(0, "rgba(212,175,55,0)");
    rg.addColorStop(1, "rgba(212,175,55,0.06)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, H - 60, W, 60);
    if (!reduceMotion) requestAnimationFrame(frame);
  }

  if (reduceMotion) { t = 40; frame(); }
  else requestAnimationFrame(frame);
})();
