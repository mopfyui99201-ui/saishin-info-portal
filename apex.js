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
    if (!mount || !apps.length) return;
    mount.innerHTML = apps.map(function (app) {
      /* appstore-config.js の appleId から自動生成（公開中＝直リンク / 審査中＝fallbackUrl） */
      var r = window.resolveAppStore
        ? window.resolveAppStore(app.id)
        : { href: "", live: false, label: "App Store 近日公開（現在審査中）" };
      var feats = (app.features || []).map(function (f) {
        return "<li>" + esc(f) + "</li>";
      }).join("");
      var badge = r.live
        ? '<span class="cs-badge live">App Store 公開中</span>'
        : '<span class="cs-badge">App Store 近日公開（Coming Soon）</span>';
      var preview = app.previewLabel
        ? '<div class="preview-chip">' + esc(app.previewLabel) + '</div>'
        : "";
      var dl = r.live
        ? '<a class="dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-' + esc(app.id) + '">' + esc(r.label) + '</a>'
        : '<a class="dl off" href="' + esc(r.href) + '" data-track="app-' + esc(app.id) + '">' + esc(r.label) + '</a>';
      var sup = app.support
        ? '<a class="sup" href="' + esc(app.support) + '">サポート・FAQ ／ ブックマーク案内</a>'
        : '<a class="sup" href="support.html">サポート・FAQ</a>';
      var partner = app.partnerCta
        ? '<a class="sup partner-hint" href="#panel-ads" onclick="if(window.APEX_SHOW_PANEL){event.preventDefault();window.APEX_SHOW_PANEL(\'ads\');}">' + esc(app.partnerCta) + ' ▸</a>'
        : "";
      /* 公開前導線：公式SNSフォローでリリース通知 + Webコラムで今すぐ体験 */
      var notify = "";
      if (!r.live && (app.snsX || app.snsIg)) {
        notify = '<div class="notify-box">' +
          '<span class="notify-title">App Store 公開を見逃さない</span>' +
          (app.snsX ? '<a class="notify-btn x" href="' + esc(app.snsX) + '" target="_blank" rel="noopener">X ' + esc(app.snsLabel || "") + ' をフォロー</a>' : "") +
          (app.snsIg ? '<a class="notify-btn ig" href="' + esc(app.snsIg) + '" target="_blank" rel="noopener">Instagram で公開速報</a>' : "") +
          (app.article ? '<a class="notify-btn web" href="' + esc(app.article) + '">まずはWebコラムで分析を体験 →</a>' : "") +
          "</div>";
      }
      var anchorId = app.anchor ? ' id="' + esc(app.anchor) + '"' : "";
      return '<div class="apex-card"' + anchorId + ' data-app-card="' + esc(app.id) + '">' +
        '<div class="shine"></div>' +
        badge +
        '<img class="icon" src="' + esc(app.icon) + '" alt="' + esc(app.name) + ' アイコン" loading="lazy">' +
        "<h3>" + esc(app.name) + "</h3>" +
        '<p class="tag">' + esc(app.tagline) + "</p>" +
        preview +
        "<ul class=\"feat\">" + feats + "</ul>" +
        '<p class="price">' + esc(app.pricing) + "</p>" +
        '<p class="plan">' + esc(app.plan) + "</p>" +
        dl + sup + notify + partner + "</div>";
    }).join("");
  }

  /* ---- 特設プロモーション（公式エンタメゲーム『舞台裏のフルレバ芸人』） ---- */
  function renderComedianPromo() {
    var mount = document.getElementById("comedian-promo");
    var p = window.KAIRI_COMEDIAN_PROMO;
    if (!mount || !p) return;
    /* appstore-config.js の comedian.appleId から自動生成（空欄の間は「審査中」表示） */
    var r = window.resolveAppStore
      ? window.resolveAppStore("comedian")
      : { href: "", live: false };
    var feats = (p.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join("");
    var meta = (p.meta || []).map(function (m) {
      return "<span>" + esc(m) + "</span>";
    }).join("");
    var action = r.live
      ? '<a class="cp-dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-comedian">App Storeでダウンロード（無料 / 公開中）</a>'
      : '<div class="cp-status"><span class="cp-dot"></span><b>' +
          esc(p.statusLabel || "iOSアプリ版 近日公開（現在 App Store 審査中）") + '</b><span class="cp-note">' +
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

  /* ---- 特設プロモーション（新作ドット絵ゲーム『LUXE AVENUE - Tokyo』） ---- */
  function renderLuxePromo() {
    var mount = document.getElementById("luxe-avenue");
    var p = window.KAIRI_LUXE_PROMO;
    if (!mount || !p) return;
    var r = window.resolveAppStore ? window.resolveAppStore("luxe") : { href: "", live: false };
    var feats = (p.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join("");
    var meta = (p.meta || []).map(function (m) {
      return "<span>" + esc(m) + "</span>";
    }).join("");
    var macAction = r.live
      ? '<a class="cp-mac-live" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-luxe-mas">Mac App Storeでダウンロード（公開中）</a>'
      : '<div class="cp-status luxe-mas-badge"><span class="cp-dot"></span><b>' +
          esc(p.statusLabel || "Mac App Store（近日公開 / 審査中）") + '</b><span class="cp-note">' +
          esc(p.statusNote || "macOS 1.0 審査待ち（公開準備中）") + "</span></div>";
    mount.innerHTML =
      '<div class="cp-card luxe-card">' +
        '<div class="cp-shine"></div>' +
        '<div class="cp-badge">' + esc(p.label || "") + "</div>" +
        '<img class="cp-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' アイコン" loading="lazy">' +
        '<div class="cp-body">' +
          '<h3 class="cp-name">' + esc(p.name) + ' <span class="cp-jp">（' + esc(p.jp || "") + "）</span></h3>" +
          '<p class="cp-catch">' + esc(p.catch) + "</p>" +
          '<ul class="cp-feat">' + feats + "</ul>" +
          '<div class="cp-meta">' + meta + "</div>" +
          '<div class="cp-actions">' +
            '<a class="cp-dl" href="' + esc(p.webUrl) + '" target="_blank" rel="noopener" data-track="app-luxe-web">ブラウザですぐ遊ぶ（Web版）</a>' +
            macAction +
          "</div>" +
          '<div class="cp-links">' +
            '<a href="' + esc(p.supportUrl) + '" target="_blank" rel="noopener">サポート・FAQ</a>' +
            '<a href="' + esc(p.privacyUrl) + '" target="_blank" rel="noopener">プライバシーポリシー</a>' +
          "</div>" +
        "</div>" +
      "</div>";
  }

  /* ---- コラム等の静的アプリリンク（[data-app]）も一元管理に連動 ---- */
  function syncAppLinks() {
    if (!window.resolveAppStore) return;
    var links = document.querySelectorAll("[data-app]");
    for (var i = 0; i < links.length; i++) {
      var r = window.resolveAppStore(links[i].getAttribute("data-app"));
      links[i].setAttribute("href", r.href);
      if (r.live) {
        links[i].setAttribute("target", "_blank");
        links[i].setAttribute("rel", "noopener");
      } else {
        links[i].removeAttribute("target");
      }
    }
  }

  function boot() {
    renderShowcase();
    renderComedianPromo();
    renderLuxePromo();
    syncAppLinks();
    trackPV();
    trackClicks();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
