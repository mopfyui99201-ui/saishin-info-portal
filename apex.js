/* =========================================================================
 * apex.js — APEX INSIGHT フロントエンド
 * -------------------------------------------------------------------------
 * 1) 自社4アプリショーケースを KAIRI_APPS / APP_STORE_URLS から生成
 * 2) 訪問者数(PV/UV)・アプリ別/広告別クリック数を Abacus Counter で自動計測
 *    （キー不要・無料。日別キー apex-pv-YYYYMMDD / apex-uv-YYYYMMDD も併記）
 * 3) GA4対応スロット: 下の APEX_GA4_ID に測定IDを入れると gtag が有効化
 * ========================================================================= */
(function () {
  "use strict";

  /* ---- 設定 ---- */
  var APEX_GA4_ID = "";            // 例: "G-XXXXXXXXXX"（空なら無効）
  var COUNT_NS = "apexinsight";   // abacus.jasoncameron.dev のネームスペース
  var COUNT_BASE = "https://abacus.jasoncameron.dev";

  /* ---- GA4 スロット ---- */
  if (APEX_GA4_ID) {
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + APEX_GA4_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", APEX_GA4_ID);
    window.gtag = gtag;
  }

  /* ---- トラッキング（countapi.xyz / fire-and-forget） ---- */
  function todayKey() {
    var d = new Date();
    return d.getFullYear() +
      ("0" + (d.getMonth() + 1)).slice(-2) +
      ("0" + d.getDate()).slice(-2);
  }
  function hit(key) {
    try {
      new Image().src = COUNT_BASE + "/hit/" + COUNT_NS + "/" + encodeURIComponent(key) + "?t=" + Date.now();
    } catch (e) { /* noop */ }
  }
  function trackPV() {
    var dk = todayKey();
    hit("apex-pv");          // 累計PV
    hit("apex-pv-" + dk);    // 日別PV
    // UV: ブラウザ×日で1回だけカウント
    var flag = "apex_uv_" + dk;
    try {
      if (!localStorage.getItem(flag)) {
        localStorage.setItem(flag, "1");
        hit("apex-uv");        // 累計UV（近似）
        hit("apex-uv-" + dk);  // 日別UV
      }
    } catch (e) { hit("apex-uv"); hit("apex-uv-" + dk); }
  }
  function trackClicks() {
    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a) return;
      var t = a.closest("[data-track]");
      if (!t) return;
      var slug = t.getAttribute("data-track");
      if (!slug) return;
      hit("apex-click-" + slug);
      hit("apex-click-" + slug + "-" + todayKey());
      if (window.gtag) {
        gtag("event", "apex_click", { link_slug: slug, link_url: a.href });
      }
    }, true);
  }

  /* ---- ショーケース描画 ---- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function renderShowcase() {
    var mount = document.getElementById("apex-showcase");
    var apps = window.KAIRI_APPS || [];
    var urls = window.APP_STORE_URLS || {};
    if (!mount || !apps.length) return;
    mount.innerHTML = apps.map(function (app) {
      var url = urls[app.id] || "";
      var feats = (app.features || []).map(function (f) {
        return "<li>" + esc(f) + "</li>";
      }).join("");
      var dl = url
        ? '<a class="dl" href="' + esc(url) + '" target="_blank" rel="noopener" data-track="app-' + esc(app.id) + '">App Storeでダウンロード</a>'
        : '<a class="dl off" href="#">App Store 公開準備中</a>';
      var sup = app.support
        ? '<a class="sup" href="' + esc(app.support) + '" target="_blank" rel="noopener">サポートページ</a>'
        : "";
      return '<div class="apex-card">' +
        '<div class="shine"></div>' +
        '<img class="icon" src="' + esc(app.icon) + '" alt="' + esc(app.name) + ' アイコン" loading="lazy">' +
        "<h3>" + esc(app.name) + "</h3>" +
        '<p class="tag">' + esc(app.tagline) + "</p>" +
        "<ul class=\"feat\">" + feats + "</ul>" +
        '<p class="price">' + esc(app.pricing) + "</p>" +
        '<p class="plan">' + esc(app.plan) + "</p>" +
        dl + sup + "</div>";
    }).join("");
  }

  /* ---- 特設プロモーション（公式エンタメゲーム『舞台裏のフルレバ芸人』） ---- */
  function renderComedianPromo() {
    var mount = document.getElementById("comedian-promo");
    var p = window.KAIRI_COMEDIAN_PROMO;
    if (!mount || !p) return;
    var urls = window.APP_STORE_URLS || {};
    var url = urls.comedian || "";
    var feats = (p.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join("");
    var meta = (p.meta || []).map(function (m) {
      return "<span>" + esc(m) + "</span>";
    }).join("");
    var action = url
      ? '<a class="cp-dl" href="' + esc(url) + '" target="_blank" rel="noopener" data-track="app-comedian">App Storeでダウンロード</a>'
      : '<div class="cp-status"><span class="cp-dot"></span><b>' +
          esc(p.statusLabel || "App Store 審査中") + '</b><span class="cp-note">' +
          esc(p.statusNote || "近日公開") + "</span></div>";
    mount.innerHTML =
      '<div class="cp-card">' +
        '<div class="cp-shine"></div>' +
        '<div class="cp-badge">' + esc(p.label || "") + "</div>" +
        '<img class="cp-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) +
          ' アイコン" loading="lazy">' +
        '<div class="cp-body">' +
          '<h3 class="cp-name">' + esc(p.name) + "</h3>" +
          '<p class="cp-catch">' + esc(p.catch) + "</p>" +
          '<ul class="cp-feat">' + feats + "</ul>" +
          '<div class="cp-meta">' + meta + "</div>" +
          action +
        "</div>" +
      "</div>";
  }

  function boot() {
    renderShowcase();
    renderComedianPromo();
    trackPV();
    trackClicks();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
