/* =====================================================================
 * affiliate-auto.js — セクション別アフィリエイト自動最適配置
 * ---------------------------------------------------------------------
 * affiliate-config.js の window.ALL_GENRE_ADS（＋ affiliate-ingested.js の
 * 自動取り込み分）から、各セクション（#kairos-fx / #equus-ai /
 * #striker-terminal / #crown-counter / 総合枠）に最適な案件を自動配置する。
 *
 * ・DBに実URL/実タグを持つ案件のみ表示（URL捏造ゼロ）
 * ・既存の .ad-slot スタイルを再利用するため見た目が崩れない
 * ・再実行しても [data-affiliate-auto] を消してから再生成するため冪等
 * ===================================================================== */
(function () {
  "use strict";

  /* セクション定義：data-app 属性 → 表示ジャンル（カテゴリ）優先度 */
  var SECTIONS = [
    {
      key: "kairos-fx", app: "kairos", title: "FX・金融のおすすめ案件",
      cats: ["金融・FX・投資", "通信・生活インフラ", "PC・デジタル"]
    },
    {
      key: "equus-ai", app: "equus", title: "競馬・エンタメのおすすめ案件",
      cats: ["動画配信・エンタメ", "音楽・サブスク", "PC・デジタル"]
    },
    {
      key: "striker-terminal", app: "striker", title: "サッカー・動画のおすすめ案件",
      cats: ["動画配信・エンタメ", "音楽・サブスク", "PC・デジタル"]
    },
    {
      key: "crown-counter", app: "crown", title: "サブスク・アプリのおすすめ案件",
      cats: ["音楽・サブスク", "スマホアプリ・ゲーム", "動画配信・エンタメ"]
    }
  ];
  /* 総合枠（高単価・比較検討向けをまとめて表示） */
  var GENERAL = {
    key: "general", title: "総合おすすめ（高単価・比較検討）",
    cats: ["金融・FX・投資", "通信・生活インフラ", "仕事・スキルアップ",
           "婚活・マッチング", "PC・デジタル"]
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* BAN防止安全ガードレール: 1ページあたり最大4件（3〜5件制限）・PR（広告）表記必須 */
  var MAX_AUTO_ADS_PER_PAGE = 4;
  var REQUIRED_PR_LABEL = "PR（広告）";
  var AD_NETWORK_RE = /adsbygoogle|ca-pub-|googlesyndication|adm\.shinobi\.jp|shinobi\.jp\/(?:s|st)\/|i-mobile|ad-stir|adstir/i;

  function isProtectedTagOrUrl(ad) {
    var blob = String((ad && ad.url) || "") + " " + String((ad && ad.tag) || "");
    return AD_NETWORK_RE.test(blob);
  }

  function allAds() {
    /* 厳選seed（affiliate-config.js）＋ 自動取り込み分（affiliate-ingested.js）を統合。
       実URL/実タグを持つ案件のみ＝URL捏造ゼロ。重複は service 単位で自動統合。
       アドネットワークタグ（AdSense / 忍者AdMax / i-mobile / AdStir）は完全除外。 */
    var seed = window.ALL_GENRE_ADS || [];
    var ingested = window.AFFILIATE_INGESTED || [];
    var all = seed.concat(ingested).filter(function (a) {
      return a && (a.url || a.tag) && !isProtectedTagOrUrl(a);
    });
    if (window.APEX_AD_UI && window.APEX_AD_UI.dedupe) all = window.APEX_AD_UI.dedupe(all);
    return all;
  }

  function pick(ads, cats, limit, used) {
    var pool = ads.filter(function (a) { return cats.indexOf(a.category) !== -1; });
    if (!pool.length) pool = ads.slice();  /* 該当なしは全体から */
    pool.sort(function (a, b) {
      var ra = (typeof a.rank === "number") ? a.rank : 99;
      var rb = (typeof b.rank === "number") ? b.rank : 99;
      return ra - rb;
    });
    var out = [];
    for (var i = 0; i < pool.length && out.length < limit; i++) {
      var key = pool[i].service || pool[i].title;
      if (used[key]) continue;
      used[key] = true;
      out.push(pool[i]);
    }
    return out;
  }

  function cardHtml(ad) {
    var U = window.APEX_AD_UI || {};
    var brand = U.brand ? U.brand(ad) : "";
    var head = "<b>" + esc(U.displayName ? U.displayName(ad) : ad.title) + "</b>";
    var sub = ad.catch ? "<span>" + esc(ad.catch) + "</span>" : "";
    var ctaTxt = ad.cta || "詳しく見る";
    var inner = brand + '<span class="aff-txt">' + head + sub + "</span>" +
      '<span class="aff-go">' + esc(ctaTxt) + ' <span class="cta-arrow">\u2192</span></span>';
    if (!ad.url) return '<span class="aff-mini" data-affiliate-auto="1">' + inner + "</span>";
    return '<a class="aff-mini" data-affiliate-auto="1" href="' + esc(ad.url) +
      '" target="_blank" rel="noopener noreferrer sponsored">' + inner + "</a>";
  }

  function blockHtml(sec, ads, limit, globalUsed) {
    if (limit <= 0) return "";
    var chosen = pick(ads, sec.cats, limit, globalUsed);
    if (!chosen.length) return "";
    var inner = chosen.map(cardHtml).join("");
    return {
      count: chosen.length,
      html: '<div class="apex-aff-auto" data-aff-auto="' + esc(sec.key) + '">' +
        '<div class="sec-head" style="margin:14px 0 8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<span style="font-size:.7rem;font-weight:700;letter-spacing:.04em;color:#d4af37;border:1px solid rgba(212,175,55,.55);padding:1px 6px;border-radius:3px;">' + esc(REQUIRED_PR_LABEL) + '</span>' +
        '<h3 style="font-size:.95rem;opacity:.92;border-left:3px solid #d4af37;padding-left:9px;margin:0;">' +
        esc(sec.title) + '</h3></div>' +
        '<div class="aff-mini-grid">' + inner + "</div></div>"
    };
  }

  function clearOld() {
    document.querySelectorAll("div.apex-aff-auto[data-aff-auto]").forEach(function (el) {
      el.parentNode.removeChild(el);
    });
  }

  function render() {
    if (document.body && document.body.getAttribute("data-hub-mode") === "slim") return;
    var ads = allAds();
    if (!ads.length) return;
    clearOld();

    var remaining = MAX_AUTO_ADS_PER_PAGE;
    var globalUsed = {};

    /* --- 各アプリカードの直後にジャンル別おすすめを自動配置（ページ全体で上限4件） --- */
    SECTIONS.forEach(function (sec) {
      if (remaining <= 0) return;
      var link = document.querySelector('[data-app="' + sec.app + '"]');
      if (!link) return;
      var host = link.closest("article.genre-col") || link.parentNode;
      var res = blockHtml(sec, ads, 1, globalUsed);
      if (!res || !res.html || !host || !host.parentNode) return;
      remaining -= res.count;
      var wrap = document.createElement("div");
      wrap.innerHTML = res.html;
      host.parentNode.insertBefore(wrap.firstChild, host.nextSibling);
    });

    /* --- 総合枠：残り枠数のみ自動配置（最大MAX_AUTO_ADS_PER_PAGE=4件） --- */
    if (remaining > 0) {
      var grid = document.querySelector(".genre-grid");
      if (grid && grid.parentNode) {
        var res2 = blockHtml(GENERAL, ads, remaining, globalUsed);
        if (res2 && res2.html) {
          remaining -= res2.count;
          var wrap2 = document.createElement("div");
          wrap2.innerHTML = res2.html;
          grid.parentNode.insertBefore(wrap2.firstChild, grid.nextSibling);
        }
      }
    }
  }

  function boot() {
    try { render(); } catch (e) { /* 失敗してもページ表示は止めない */ }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 60); });
  } else {
    setTimeout(boot, 60);
  }
})();
