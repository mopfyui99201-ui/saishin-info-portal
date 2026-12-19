/* =========================================================================
 * apex.js — APEX INSIGHT フロントエンド
 * -------------------------------------------------------------------------
 * 1) 自社6アプリショーケースを KAIRI_APPS / APP_STORE_URLS から生成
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
  var APP_TO_WEB_KEY = {
    equus: "keiba",
    striker: "toto",
    crown: "hanahana",
    kairos: "fx"
  };
  var WEB_TRIAL_DEFAULT_ORDER = ["keiba", "toto", "hanahana", "fx"];
  var webTrialTimer = null;

  function isAppTrialClosed(app, globalTrial) {
    if (globalTrial && (globalTrial.mode === "closed" || globalTrial.mode === "promo")) return true;
    var mode = (app && app.mode) || (globalTrial && globalTrial.mode) || "countdown";
    if (mode === "closed" || mode === "promo") return true;
    var iso = (app && app.closeTargetDate) || (globalTrial && globalTrial.closeTargetDate) || "";
    var ms = Date.parse(iso);
    if (!isNaN(ms) && Date.now() >= ms) return true;
    return false;
  }

  function formatJstDeadline(iso) {
    var ms = Date.parse(iso || "");
    if (isNaN(ms)) return "未設定";
    var d = new Date(ms + 9 * 3600 * 1000);
    var z = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getUTCFullYear() + "年" + (d.getUTCMonth() + 1) + "月" + d.getUTCDate() + "日 " +
      z(d.getUTCHours()) + ":" + z(d.getUTCMinutes()) + " JST";
  }

  function computeRemain(iso) {
    var ms = Date.parse(iso || "");
    if (isNaN(ms)) return null;
    var diff = ms - Date.now();
    if (diff <= 0) return { expired: true, d: 0, h: 0, m: 0, s: 0 };
    var sec = Math.floor(diff / 1000);
    return {
      expired: false,
      d: Math.floor(sec / 86400),
      h: Math.floor((sec % 86400) / 3600),
      m: Math.floor((sec % 3600) / 60),
      s: sec % 60
    };
  }

  function renderWebTrial() {
    var mount = document.getElementById("web-trial-mount");
    var wt = window.KAIRI_WEB_TRIAL;
    if (!mount || !wt || !wt.apps) return;
    var order = Array.isArray(wt.order) && wt.order.length ? wt.order : WEB_TRIAL_DEFAULT_ORDER;
    var appsList = order.map(function (k) {
      return wt.apps[k] ? { key: k, data: wt.apps[k] } : null;
    }).filter(Boolean);

    var anyOpen = appsList.some(function (item) { return !isAppTrialClosed(item.data, wt); });
    var allClosed = !anyOpen;
    var targetIso = wt.closeTargetDate || "";
    var rem = computeRemain(targetIso);
    var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };

    var timerHtml;
    var noteHtml;
    if (allClosed || !rem || rem.expired) {
      timerHtml = '<div class="wt-closed-msg">期間限定公開は終了しました — 下の各カードより公式 iOS アプリ（App Store）をご利用ください</div>';
      noteHtml = '※ Web版の期間限定公開は終了しました。各カードから公式 iOS アプリ版へお進みいただけます（AETHER COMMAND 連動）。';
    } else {
      timerHtml =
        '<div class="wt-timer-wrap">' +
          '<div class="wt-tlabel">TIME REMAINING // 公開終了まで</div>' +
          '<div class="wt-timer" id="wt-countdown">' +
            '<div class="wt-unit"><div class="wt-flip"><b id="wt-d">' + pad2(rem.d) + '</b></div><span class="wt-ulabel">DAYS</span></div>' +
            '<span class="wt-sep" aria-hidden="true"></span>' +
            '<div class="wt-unit"><div class="wt-flip"><b id="wt-h">' + pad2(rem.h) + '</b></div><span class="wt-ulabel">HOURS</span></div>' +
            '<span class="wt-sep" aria-hidden="true"></span>' +
            '<div class="wt-unit"><div class="wt-flip"><b id="wt-m">' + pad2(rem.m) + '</b></div><span class="wt-ulabel">MINS</span></div>' +
            '<span class="wt-sep" aria-hidden="true"></span>' +
            '<div class="wt-unit"><div class="wt-flip"><b id="wt-s">' + pad2(rem.s) + '</b></div><span class="wt-ulabel">SECS</span></div>' +
          '</div>' +
        '</div>';
      noteHtml = '※ 下の各アプリカード内の「期間限定・Web版を今すぐ体験 ↗」ボタンから今すぐブラウザ体験できます（AETHER COMMAND 連動）。';
    }

    mount.innerHTML =
      '<div class="wt-shell' + (allClosed ? ' is-closed' : '') + '">' +
        '<div class="wt-banner">' +
          '<div class="wt-status-col">' +
            '<span class="wt-pill"><i class="wt-dot"></i>' +
              (allClosed ? 'LIMITED TRIAL ENDED // 期間限定公開終了' : 'LIMITED TIME // 期間限定 Web版4アプリ特別公開中') +
            '</span>' +
            '<span class="wt-deadline">' +
              (allClosed
                ? '終了予定日時：<b>' + esc(formatJstDeadline(targetIso)) + '</b>（現在は App Store 移行案内中）'
                : '公開終了予定：<b>' + esc(formatJstDeadline(targetIso)) + '</b>（期限後は公式 iOS アプリへ完全移行）') +
            '</span>' +
          '</div>' +
          timerHtml +
        '</div>' +
        '<p class="wt-bar-note">' + noteHtml + '</p>' +
      '</div>';
  }

  function tickWebTrial() {
    var wt = window.KAIRI_WEB_TRIAL;
    if (!wt || !wt.apps) return;
    var order = Array.isArray(wt.order) && wt.order.length ? wt.order : WEB_TRIAL_DEFAULT_ORDER;
    var anyOpen = order.some(function (k) { return wt.apps[k] && !isAppTrialClosed(wt.apps[k], wt); });
    if (!anyOpen) return;
    var rem = computeRemain(wt.closeTargetDate || "");
    if (!rem || rem.expired) {
      renderWebTrial();
      renderShowcase();
      return;
    }
    var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
    var elD = document.getElementById("wt-d");
    var elH = document.getElementById("wt-h");
    var elM = document.getElementById("wt-m");
    var elS = document.getElementById("wt-s");
    if (!elD || !elH || !elM || !elS) {
      renderWebTrial();
      return;
    }
    elD.textContent = pad2(rem.d);
    elH.textContent = pad2(rem.h);
    elM.textContent = pad2(rem.m);
    elS.textContent = pad2(rem.s);
  }
  window.APEX_RENDER_WEB_TRIAL = function () {
    renderWebTrial();
    renderShowcase();
  };

  function renderShowcase() {
    var mount = document.getElementById("apex-showcase");
    var apps = window.KAIRI_APPS || [];
    if (!mount || !apps.length) return;
    var wt = window.KAIRI_WEB_TRIAL;
    mount.innerHTML = apps.map(function (app) {
      /* appstore-config.js の appleId から自動生成（公開中＝直リンク / 審査中＝fallbackUrl） */
      var r = window.resolveAppStore
        ? window.resolveAppStore(app.id)
        : { href: "", live: false, label: "App Store 近日公開（現在審査中）" };
      var webKey = APP_TO_WEB_KEY[app.id];
      var webApp = webKey && wt && wt.apps ? wt.apps[webKey] : null;
      var webBtn = "";
      if (webApp) {
        if (!isAppTrialClosed(webApp, wt)) {
          webBtn = '<a class="apex-web-btn" href="' + esc(webApp.url) + '" target="_blank" rel="noopener" data-track="card-web-' + esc(webKey) + '">期間限定・Web版を今すぐ体験 ↗</a>';
        } else {
          webBtn = '<div class="apex-web-ended">Web版 期間限定公開終了（App Store版へ移行）</div>';
        }
      }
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
        webBtn + dl + sup + notify + partner + "</div>";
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
      ? '<div class="cp-actions">' +
          '<a class="cp-dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-comedian">App Storeで入手 ↗</a>' +
          '<a class="cp-web-btn" href="#web-trial-section" data-track="app-comedian-web">他5アプリの期間限定Web版を無料体験 →</a>' +
        '</div>' +
        '<p class="cp-release-note">🎉 Ver 1.0 配信準備完了・無料ダウンロード公開中（他5タイトルも順次リリース予定）</p>'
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
      ? '<a class="cp-mac-live" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-luxe-mas">App Storeでダウンロード（公開中）</a>'
      : '<div class="cp-status luxe-mas-badge"><span class="cp-dot"></span><b>' +
          esc(p.statusLabel || "💻 PC（macOS）アプリ版：近日公開予定（Coming Soon）") + '</b><span class="cp-note">' +
          esc(p.statusNote || "PC（macOS）アプリ版 近日公開予定｜Apple ID: 6848663995") + "</span></div>";
    var mobileNotice = p.mobileNotice
      ? '<p class="luxe-mobile-notice">' + esc(p.mobileNotice) + "</p>"
      : "";
    mount.innerHTML =
      '<div class="cp-card luxe-card">' +
        '<div class="cp-shine"></div>' +
        '<div class="cp-badge">' + esc(p.label || "") + "</div>" +
        '<img class="cp-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' アイコン" loading="lazy">' +
        '<div class="cp-body">' +
          '<h3 class="cp-name">' + esc(p.name) + ' <span class="cp-jp">（' + esc(p.jp || "") + "）</span></h3>" +
          mobileNotice +
          '<p class="cp-catch">' + esc(p.catch) + "</p>" +
          '<ul class="cp-feat">' + feats + "</ul>" +
          '<div class="cp-meta">' + meta + "</div>" +
          '<div class="cp-actions">' +
            '<a class="cp-dl luxe-web-cta" href="' + esc(p.webUrl) + '" target="_blank" rel="noopener" data-track="app-luxe-web">🌐 今すぐブラウザでプレイ（PC・スマホ対応） ↗</a>' +
            macAction +
          "</div>" +
          '<div class="cp-links">' +
            '<a href="' + esc(p.supportUrl) + '" target="_blank" rel="noopener">サポート・FAQ</a>' +
            '<a href="' + esc(p.privacyUrl) + '" target="_blank" rel="noopener">プライバシーポリシー</a>' +
          "</div>" +
        "</div>" +
      "</div>";
  }

  /* ---- 特設プロモーション（新作アプリ『水上のSLIT〜賞金王への航跡〜』） ---- */
  function renderSlitPromo() {
    var mount = document.getElementById("suijo-no-slit");
    var p = window.KAIRI_SLIT_PROMO;
    if (!mount || !p) return;
    var r = window.resolveAppStore ? window.resolveAppStore("slit") : { href: "", live: false };
    var feats = (p.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join("");
    var meta = (p.meta || []).map(function (m) {
      return "<span>" + esc(m) + "</span>";
    }).join("");
    var gallery = (p.previews || []).map(function (pv) {
      return '<figure class="slit-shot">' +
        '<img src="' + esc(pv.src) + '" alt="' + esc(pv.cap) + '" loading="lazy">' +
        '<figcaption>' + esc(pv.cap) + '</figcaption>' +
      '</figure>';
    }).join("");
    var action = r.live
      ? '<div class="cp-actions"><a class="cp-dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-slit">App Storeでダウンロード（公開中）</a></div>'
      : '<div class="cp-actions">' +
          '<div class="cp-status slit-cs-badge"><span class="cp-dot"></span><b>' +
            esc(p.statusLabel || "COMING SOON // App Store 近日公開予定") + '</b><span class="cp-note">' +
            esc(p.statusNote || "App Store 近日リリース") + '</span></div>' +
          '<a class="cp-web-btn" href="https://x.com/toppoki_pick" target="_blank" rel="noopener" data-track="app-slit-x">公式X @toppoki_pick で公開速報を受け取る ↗</a>' +
        '</div>';
    mount.innerHTML =
      '<div class="cp-card slit-card">' +
        '<div class="cp-shine"></div>' +
        '<div class="cp-badge slit-badge-pill">🚤 ' + esc(p.label || "COMING SOON // App Store 近日公開予定") + '</div>' +
        '<img class="cp-icon slit-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 公式アイコン" loading="lazy">' +
        '<div class="cp-body">' +
          '<h3 class="cp-name">' + esc(p.name) + '</h3>' +
          '<p class="cp-catch">' + esc(p.catch) + '</p>' +
          (p.overview ? '<p class="slit-overview">' + esc(p.overview) + '</p>' : '') +
          '<ul class="cp-feat slit-feat">' + feats + '</ul>' +
          (gallery ? '<div class="slit-gallery">' + gallery + '</div>' : '') +
          '<div class="cp-meta">' + meta + '</div>' +
          action +
        '</div>' +
      '</div>';
  }

  /* ---- 特設プロモーション（新作アプリ『銀輪のSPRINT〜KEIRINグランプリへの軌跡〜』） ---- */
  function renderGinrinPromo() {
    var mount = document.getElementById("ginrin-sprint");
    var p = window.KAIRI_GINRIN_PROMO;
    if (!mount || !p) return;
    var r = window.resolveAppStore ? window.resolveAppStore("ginrin") : { href: "", live: false };
    var feats = (p.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join("");
    var meta = (p.meta || []).map(function (m) {
      return "<span>" + esc(m) + "</span>";
    }).join("");
    var gallery = (p.previews || []).map(function (pv) {
      return '<figure class="slit-shot">' +
        '<img src="' + esc(pv.src) + '" alt="' + esc(pv.cap) + '" loading="lazy">' +
        '<figcaption>' + esc(pv.cap) + '</figcaption>' +
      '</figure>';
    }).join("");
    var iconHtml = p.iconWebp
      ? '<picture><source srcset="' + esc(p.iconWebp) + '" type="image/webp"><img class="cp-icon ginrin-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 公式アイコン" loading="lazy"></picture>'
      : '<img class="cp-icon ginrin-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 公式アイコン" loading="lazy">';
    var action = r.live
      ? '<div class="cp-actions"><a class="cp-dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-ginrin">App Storeでダウンロード（公開中）</a></div>'
      : '<div class="cp-actions">' +
          '<div class="cp-status ginrin-cs-badge"><span class="cp-dot"></span><b>' +
            esc(p.statusLabel || "COMING SOON // App Store 近日公開予定") + '</b><span class="cp-note">' +
            esc(p.statusNote || "App Store 近日リリース") + '</span></div>' +
          '<a class="cp-web-btn" href="https://x.com/toppoki_pick" target="_blank" rel="noopener" data-track="app-ginrin-x">公式X @toppoki_pick で公開速報を受け取る ↗</a>' +
        '</div>';
    mount.innerHTML =
      '<div class="cp-card ginrin-card">' +
        '<div class="cp-shine"></div>' +
        '<div class="cp-badge ginrin-badge-pill">🚴 ' + esc(p.label || "COMING SOON // App Store 近日公開予定") + '</div>' +
        iconHtml +
        '<div class="cp-body">' +
          '<h3 class="cp-name">' + esc(p.name) + '</h3>' +
          '<p class="cp-catch">' + esc(p.catch) + '</p>' +
          (p.overview ? '<p class="slit-overview">' + esc(p.overview) + '</p>' : '') +
          '<ul class="cp-feat slit-feat">' + feats + '</ul>' +
          (gallery ? '<div class="slit-gallery">' + gallery + '</div>' : '') +
          '<div class="cp-meta">' + meta + '</div>' +
          action +
        '</div>' +
      '</div>';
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
    renderWebTrial();
    renderShowcase();
    renderComedianPromo();
    renderSlitPromo();
    renderGinrinPromo();
    renderLuxePromo();
    syncAppLinks();
    trackPV();
    trackClicks();
    if (!window.__APEX_PRERENDER__ && !webTrialTimer) {
      webTrialTimer = setInterval(tickWebTrial, 1000);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
