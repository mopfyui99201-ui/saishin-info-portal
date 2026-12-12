/* KAIRI TERMINAL SERIES — 閲覧者サイト用ショーケース（黒 #05070B × シャンパンゴールド #D4AF37） */
(function () {
  "use strict";

  var mount = document.getElementById("kt-series");
  if (!mount) return;

  var apps = window.KAIRI_APPS || [];
  var urls = window.APP_STORE_URLS || {};
  var logo = window.KAIRI_BRAND_LOGO || "";

  var CSS = [
    "#kt-series{background:#05070B;border:1px solid rgba(212,175,55,.38);border-radius:16px;",
    "padding:22px 20px 18px;margin:0 0 18px;position:relative;overflow:hidden;",
    "box-shadow:0 10px 40px rgba(0,0,0,.55),inset 0 0 60px rgba(212,175,55,.05);}",
    "#kt-series:before{content:'';position:absolute;top:0;left:0;right:0;height:2px;",
    "background:linear-gradient(90deg,transparent,#D4AF37,transparent);opacity:.85;}",
    "#kt-series .kt-head{display:flex;align-items:center;gap:14px;margin-bottom:16px;}",
    "#kt-series .kt-logo{width:54px;height:54px;border-radius:50%;object-fit:cover;",
    "border:1px solid rgba(212,175,55,.6);box-shadow:0 0 18px rgba(212,175,55,.28);}",
    "#kt-series .kt-title{font-family:Georgia,'Times New Roman',serif;font-size:1.28rem;",
    "letter-spacing:.16em;color:#D4AF37;margin:0;font-weight:600;}",
    "#kt-series .kt-sub{margin:3px 0 0;font-size:.78rem;color:#9aa3b2;letter-spacing:.05em;}",
    "#kt-series .kt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:14px;}",
    "#kt-series .kt-card{background:linear-gradient(160deg,rgba(255,255,255,.045),rgba(255,255,255,.012));",
    "border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:16px 15px;display:flex;",
    "flex-direction:column;backdrop-filter:blur(6px);transition:border-color .25s,transform .25s;}",
    "#kt-series .kt-card:hover{border-color:rgba(212,175,55,.6);transform:translateY(-3px);}",
    "#kt-series .kt-icon{width:66px;height:66px;border-radius:15px;object-fit:cover;",
    "border:1px solid rgba(212,175,55,.5);margin-bottom:11px;box-shadow:0 4px 16px rgba(0,0,0,.5);}",
    "#kt-series .kt-name{font-family:Georgia,serif;color:#F2E7C8;font-size:1.02rem;margin:0 0 5px;",
    "letter-spacing:.04em;}",
    "#kt-series .kt-tag{color:#9aa3b2;font-size:.78rem;line-height:1.5;margin:0 0 10px;}",
    "#kt-series .kt-feat{list-style:none;margin:0 0 12px;padding:0;flex:1 1 auto;}",
    "#kt-series .kt-feat li{color:#c8cdd6;font-size:.75rem;line-height:1.5;padding-left:14px;",
    "position:relative;margin-bottom:4px;}",
    "#kt-series .kt-feat li:before{content:'◆';position:absolute;left:0;color:#D4AF37;font-size:.6rem;top:2px;}",
    "#kt-series .kt-price{font-size:.72rem;color:#D4AF37;letter-spacing:.03em;margin-bottom:3px;}",
    "#kt-series .kt-plan{font-size:.7rem;color:#8a93a3;margin-bottom:12px;}",
    "#kt-series .kt-btn{display:block;text-align:center;text-decoration:none;background:linear-gradient(180deg,#E7CD82,#C9A233);",
    "color:#1a1607!important;font-weight:700;font-size:.8rem;letter-spacing:.04em;border-radius:9px;",
    "padding:9px 12px;transition:filter .2s;}",
    "#kt-series .kt-btn:hover{filter:brightness(1.08);}",
    "#kt-series .kt-btn.off{background:#1b1f28;color:#7c8595!important;cursor:default;}",
    "#kt-series .kt-support{display:block;text-align:center;margin-top:8px;font-size:.7rem;",
    "color:#8a93a3;text-decoration:none;}",
    "#kt-series .kt-support:hover{color:#D4AF37;}",
    "#kt-series .kt-foot{margin-top:14px;padding-top:11px;border-top:1px solid rgba(212,175,55,.16);",
    "font-size:.7rem;color:#6f7887;letter-spacing:.03em;text-align:center;}"
  ].join("");

  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function card(app) {
    var url = urls[app.id] || "";
    var feat = (app.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join("");
    var btn = url
      ? '<a class="kt-btn" href="' + esc(url) + '" target="_blank" rel="noopener">App Store で見る</a>'
      : '<span class="kt-btn off">App Store 準備中</span>';
    var sup = app.support
      ? '<a class="kt-support" href="' + esc(app.support) + '" target="_blank" rel="noopener">サポートページ</a>'
      : "";
    return '<div class="kt-card">' +
      '<img class="kt-icon" src="' + esc(app.icon) + '" alt="' + esc(app.name) + ' アイコン" loading="lazy">' +
      '<h3 class="kt-name">' + esc(app.name) + '</h3>' +
      '<p class="kt-tag">' + esc(app.tagline) + '</p>' +
      '<ul class="kt-feat">' + feat + '</ul>' +
      '<div class="kt-price">' + esc(app.pricing) + '</div>' +
      '<div class="kt-plan">' + esc(app.plan) + '</div>' +
      btn + sup +
      '</div>';
  }

  mount.innerHTML =
    '<div class="kt-head">' +
    (logo ? '<img class="kt-logo" src="' + esc(logo) + '" alt="Hg kairi">' : "") +
    '<div><h2 class="kt-title">KAIRI TERMINAL SERIES</h2>' +
    '<p class="kt-sub">4アプリ ラインナップ — App Store にて順次公開予定</p></div>' +
    '</div>' +
    '<div class="kt-grid">' + apps.map(card).join("") + '</div>' +
    '<div class="kt-foot">※ 表示価格は予定です。実際の販売価格・提供内容は App Store の掲載情報が優先されます。</div>';
})();
