/* =========================================================================
 * apex.js — APEX INSIGHT フロントエンド
 * -------------------------------------------------------------------------
 * 1) 自社6アプリショーケースを KAIRI_APPS / APP_STORE_URLS から生成
 * 2) 訪問者数(PV/UV)・アプリ別/広告別クリック数を Abacus Counter で自動計測
 *  （キー不要・無料。日別キー apex-pv-YYYYMMDD / apex-uv-YYYYMMDD も併記）
 * 3) GA4対応スロット: 下の APEX_GA4_ID に測定IDを入れると gtag が有効化
 * ========================================================================= */
(function () {
  "use strict";

  /* ---- 設定 ---- */
  var APEX_GA4_ID = "";    // 例: "G-XXXXXXXXXX"（空なら無効）
  var COUNT_NS = "apexinsight"; // abacus.jasoncameron.dev のネームスペース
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
  hit("apex-pv");    // 累計PV
  hit("apex-pv-" + dk);  // 日別PV
  // UV: ブラウザ×日で1回だけカウント
  var flag = "apex_uv_" + dk;
  try {
  if (!localStorage.getItem(flag)) {
    localStorage.setItem(flag, "1");
    hit("apex-uv");    // 累計UV（近似）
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
  mount.innerHTML =
  '<div class="wt-shell' + (anyOpen ? '' : ' is-closed') + '">' +
    '<div class="wt-banner">' +
    '<div class="wt-status-col">' +
    '<span class="wt-pill"><i class="wt-dot"></i>' +
      (anyOpen ? 'LIMITED FREE WEB // 期間限定・無料Web版公開中（まもなく終了）' : 'APP STORE // 公式iOSアプリ版へ移行済み') +
    '</span>' +
    '<span class="wt-deadline">' +
      (anyOpen
      ? 'App Store 正式版へ完全移行するため、ブラウザ無料Web版はまもなく公開終了となります。登録不要・今すぐ無料で全4大分析ツールをお試しください。'
      : '各アプリカードから公式 iOS アプリ（App Store）または各専門ページの内蔵無料計算ツールをご利用ください。') +
    '</span>' +
    '</div>' +
    '<div class="wt-spoke-quick">' +
    '<a class="wt-sq" href="https://apps.apple.com/jp/app/id6846342943" data-web-trial-key="fx" target="_blank" rel="noopener">KAIROS FX App Store ↗</a>' +
    '<a class="wt-sq" href="https://mopfyui99201-ui.github.io/keiba-ai-system/" data-web-trial-key="keiba" target="_blank" rel="noopener">EQUUS AI Web版 ↗</a>' +
    '<a class="wt-sq" href="https://mopfyui99201-ui.github.io/toto-ai-system/" data-web-trial-key="toto" target="_blank" rel="noopener">STRIKER Web版 ↗</a>' +
    '<a class="wt-sq" href="https://mopfyui99201-ui.github.io/newking-hanahana-v30/" data-web-trial-key="hanahana" target="_blank" rel="noopener">CROWN Web版 ↗</a>' +
    '</div>' +
    '<div class="wt-spoke-quick">' +
    '<a class="wt-sq" href="fx-tools.html">FX計算</a>' +
    '<a class="wt-sq" href="keiba-keirin.html">競馬・競輪</a>' +
    '<a class="wt-sq" href="toto-multi.html">toto計算</a>' +
    '<a class="wt-sq" href="slot-setup.html">スロット・PC</a>' +
    '</div>' +
    '</div>' +
    '<p class="wt-bar-note">※ 各カードの「今すぐ無料で試す ↗」からフルWeb版（期間限定公開）、「専門計算機・厳選比較 →」から解説＆比較ページへ移動できます。</p>' +
  '</div>';
  }

  function tickWebTrial() {
  /* 常時価値提供モード（期限カウントダウン煽りなし） */
  }
  window.APEX_RENDER_WEB_TRIAL = function () {
  renderWebTrial();
  renderShowcase();
  syncWebTrialLinks();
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
    : { href: "", live: false, label: "App Store 正式版へ移行準備中" };
  var webKey = APP_TO_WEB_KEY[app.id];
  var webApp = webKey && wt && wt.apps ? wt.apps[webKey] : null;
  var spokeMap = { kairos: "fx-tools.html", equus: "keiba-keirin.html", striker: "toto-multi.html", crown: "slot-setup.html" };
  var spokeHref = spokeMap[app.id] || "";
  var webOpen = !!(webApp && !isAppTrialClosed(webApp, wt));
  var webBtn = "";
  if (webApp) {
    if (webOpen) {
    webBtn = '<a class="apex-web-btn" href="' + esc(webApp.url) + '" target="_blank" rel="noopener" data-track="card-web-' + esc(webKey) + '">今すぐ無料で試す（Web版起動） ↗</a>';
    } else {
    webBtn = '<div class="apex-web-ended">公式 iOS アプリ版へ移行（解説ページは常時公開中）</div>';
    }
  }
  if (spokeHref) {
    webBtn += '<a class="sup" style="color:#f0d68a;font-weight:700" href="' + esc(spokeHref) + '">専門計算機・厳選比較ページを見る →</a>';
  }
  var feats = (app.features || []).map(function (f) {
    return "<li>" + esc(f) + "</li>";
  }).join("");
  var badge = r.live
    ? '<span class="cs-badge live">App Store 公開中</span>'
    : (webOpen
      ? '<span class="cs-badge">期間限定・無料Web版公開中（まもなく終了）</span>'
      : '<span class="cs-badge">App Store 正式版へ移行準備中</span>');
  var preview = app.previewLabel
    ? '<div class="preview-chip">' + esc(app.previewLabel) + '</div>'
    : "";
  var dl = r.live
    ? '<a class="dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-' + esc(app.id) + '">' + esc(r.label) + '</a>'
    : '<span class="sup" style="opacity:.76;font-size:.72rem;">' + esc(r.label) + '</span>';
  var sup = app.support
    ? '<a class="sup" href="' + esc(app.support) + '">サポート・FAQ ／ ブックマーク案内</a>'
    : '<a class="sup" href="support.html">サポート・FAQ</a>';
  var partner = app.partnerCta
    ? '<a class="sup partner-hint" href="' + esc((spokeHref ? spokeHref + "#spoke-comparison" : "#hub-top3")) + '">' + esc(app.partnerCta) + ' ▸</a>'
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
  if (document.body && document.body.getAttribute("data-hub-mode") === "slim") return;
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
    '<a class="cp-dl" href="' + esc(r.href) + '" target="_blank" rel="noopener" data-track="app-comedian">App Store / Mac App Store で入手 ↗</a>' +
    '<a class="cp-web-btn" href="apps/suijo-no-slit.html">新作『水上のSLIT』 →</a>' +
    '<a class="cp-web-btn" href="apps/ginrin-sprint.html">新作『銀輪のSPRINT』 →</a>' +
    '<a class="cp-web-btn" href="apps/luxe-avenue.html">『LUXE AVENUE』Web版 →</a>' +
    '</div>' +
    '<p class="cp-release-note">iOS / macOS 両対応（App Store / Mac App Store 無料配信中・Ver 1.0）— iPhone・iPad に加え Mac からもダウンロード可能</p>'
  : '<div class="cp-status"><span class="cp-dot"></span><b>' +
    esc(p.statusLabel || "iOSアプリ版 正式移行準備中") + '</b><span class="cp-note">' +
    esc(p.statusNote || "リリース準備中") + "</span></div>";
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
  if (document.body && document.body.getAttribute("data-hub-mode") === "slim") return;
  var mount = document.getElementById("luxe-avenue");
  var p = window.KAIRI_LUXE_PROMO;
  if (!mount || !p) return;
  if (mount.getAttribute("data-compact") === "1") {
    mount.innerHTML =
      '<div class="hub-compact-card">' +
        '<img src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' アイコン" width="60" height="60" loading="lazy">' +
        '<div class="hub-compact-body">' +
          '<span class="hub-compact-kicker">LIVE WEB GAME // PC &amp; iPhone</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>表はセレブ街、裏はサイバー攻防＆遊技場。No.01〜No.20完全統合のドット絵ゲームをブラウザで今すぐ無料プレイ可能。PC（macOS）アプリ版も準備中。</p>' +
        '</div>' +
        '<div class="hub-compact-actions">' +
          '<a class="cp-dl luxe-web-cta" href="' + esc(p.webUrl) + '" target="_blank" rel="noopener" data-track="app-luxe-web">Web版プレイ ↗</a>' +
          '<a class="cp-web-btn" href="apps/luxe-avenue.html">詳細・画面プレビュー →</a>' +
        '</div>' +
      '</div>';
    return;
  }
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
    esc(p.statusLabel || "PC（macOS）アプリ版：近日公開予定（Coming Soon）") + '</b><span class="cp-note">' +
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
    '<a class="cp-dl luxe-web-cta" href="' + esc(p.webUrl) + '" target="_blank" rel="noopener" data-track="app-luxe-web">今すぐブラウザでプレイ（PC・スマホ対応） ↗</a>' +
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
  if (document.body && document.body.getAttribute("data-hub-mode") === "slim") return;
  var mount = document.getElementById("suijo-no-slit");
  var p = window.KAIRI_SLIT_PROMO;
  if (!mount || !p) return;
  if (mount.getAttribute("data-compact") === "1") {
    mount.innerHTML =
      '<div class="hub-compact-card">' +
        '<img src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 公式アイコン" width="60" height="60" loading="lazy">' +
        '<div class="hub-compact-body">' +
          '<span class="hub-compact-kicker">BOAT RACE AI RPG // RELEASE PREVIEW</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>0.01秒大時計・プロペラ整備・引き波物理演算と自己学習AI予想屋「辰っちゃん」を搭載した超本格ボートレース育成RPG。</p>' +
        '</div>' +
        '<div class="hub-compact-actions">' +
          '<a class="cp-web-btn" href="apps/suijo-no-slit.html">詳細・画面プレビューを見る →</a>' +
        '</div>' +
      '</div>';
    return;
  }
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
    '<a class="cp-web-btn" href="keiba-keirin.html" data-track="app-slit-spoke">競馬・競輪・公営競技AI解説＆ケリー計算へ →</a>' +
    '</div>';
  mount.innerHTML =
  '<div class="cp-card slit-card">' +
    '<div class="cp-shine"></div>' +
    '<div class="cp-badge slit-badge-pill">' + esc(p.label || "iOS / macOS 配信中（App Store）") + '</div>' +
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
  if (document.body && document.body.getAttribute("data-hub-mode") === "slim") return;
  var mount = document.getElementById("ginrin-sprint");
  var p = window.KAIRI_GINRIN_PROMO;
  if (!mount || !p) return;
  if (mount.getAttribute("data-compact") === "1") {
    mount.innerHTML =
      '<div class="hub-compact-card">' +
        '<picture><source srcset="' + esc(p.iconWebp || p.icon) + '" type="image/webp"><img src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 公式アイコン" width="60" height="60" loading="lazy"></picture>' +
        '<div class="hub-compact-body">' +
          '<span class="hub-compact-kicker">KEIRIN 43-VELODROME AI RPG // RELEASE PREVIEW</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>NJS規格フレーム整備・9車立てライン戦術・全国43競輪場自己学習AI予想ロボット搭載の超本格競輪育成RPG。</p>' +
        '</div>' +
        '<div class="hub-compact-actions">' +
          '<a class="cp-web-btn" href="apps/ginrin-sprint.html">詳細・画面プレビューを見る →</a>' +
        '</div>' +
      '</div>';
    return;
  }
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
    '<a class="cp-web-btn" href="keiba-keirin.html" data-track="app-ginrin-spoke">競馬・競輪・公営競技AI解説＆ケリー計算へ →</a>' +
    '</div>';
  mount.innerHTML =
  '<div class="cp-card ginrin-card">' +
    '<div class="cp-shine"></div>' +
    '<div class="cp-badge ginrin-badge-pill">' + esc(p.label || "COMING SOON // App Store 近日公開予定") + '</div>' +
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

  /* ---- 特設プロモーション（新作アプリ『舞台裏のフルレバ芸人 〜ラスベガス編〜』） ---- */
  function renderComedianVegasPromo() {
  if (document.body && document.body.getAttribute("data-hub-mode") === "slim") return;
  var mount = document.getElementById("comedian-vegas");
  var p = window.KAIRI_COMEDIAN_VEGAS_PROMO;
  if (!mount || !p) return;
  var feats = (p.features || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
  var meta = (p.meta || []).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
  var videoHtml = p.videoUrl
    ? '<div class="cp-video-wrap"><video controls playsinline preload="metadata" poster="' + esc(p.poster || "") + '"><source src="' + esc(p.videoUrl) + '" type="video/mp4"></video></div>'
    : "";
  mount.innerHTML =
  '<div class="cp-card">' +
    '<div class="cp-shine"></div>' +
    '<div class="cp-badge">' + esc(p.label || "配信中（App Store）") + '</div>' +
    '<picture><source srcset="' + esc(p.iconWebp || p.icon) + '" type="image/webp"><img class="cp-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 公式アイコン" loading="lazy"></picture>' +
    '<div class="cp-body">' +
    '<h3 class="cp-name">' + esc(p.name) + '</h3>' +
    '<p class="cp-catch">' + esc(p.catch) + '</p>' +
    '<ul class="cp-feat">' + feats + '</ul>' +
    videoHtml +
    '<div class="cp-meta">' + meta + '</div>' +
    '<div class="cp-actions"><a class="cp-cta" href="https://apps.apple.com/jp/app/id6854121208" target="_blank" rel="noopener">App Storeで無料ダウンロード ↗</a><a class="cp-web-btn" href="apps/comedian-vegas.html">専用ページ・スクリーンショットを見る →</a></div>' +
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

  /* ---- 全ページの [data-web-trial-key] リンクを web-apps-state.js に自動同期 ---- */
  function syncWebTrialLinks() {
  var wt = window.KAIRI_WEB_TRIAL;
  if (!wt || !wt.apps) return;
  var els = document.querySelectorAll("[data-web-trial-key]");
  for (var i = 0; i < els.length; i++) {
  var k = els[i].getAttribute("data-web-trial-key");
  var app = wt.apps[k];
  if (app && app.url && /^https:\/\//i.test(app.url)) {
    els[i].setAttribute("href", app.url);
  }
  }
  }

  function boot() {
  renderWebTrial();
  renderShowcase();
  renderComedianPromo();
  renderComedianVegasPromo();
  renderSlitPromo();
  renderGinrinPromo();
  renderLuxePromo();
  syncAppLinks();
  syncWebTrialLinks();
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
