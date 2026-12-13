/* =========================================================================
 * affiliate-config.js — APEX INSIGHT アフィリエイト広告枠 一元管理
 * -------------------------------------------------------------------------
 * ジャンル別の広告スロットをここで管理します。
 * index.html 内の <div class="ad-slot" data-affiliate="スロットID"> が
 * 自動的に「PR（広告）」ラベル付きの広告枠へ置き換わります。
 *
 * 【広告タグの追加方法】
 *   tag に各ASP（DMMアフィリエイト / アクセストレード / A8.net 等）の
 *   発行された広告タグ（HTML/スクリプト）をそのまま貼り付けるだけです。
 *   tag が空のスロットは「準備中」プレースホルダが表示されます。
 * ========================================================================= */
(function () {
  "use strict";

  window.AFFILIATE_SLOTS = {
    /* ---- FX ジャンル ---- */
    fx_dmm_300x250: {
      genre: "fx",
      name: "DMM FX（300×250）",
      size: "300x250",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213622127&wid=001&eno=01&mid=s00000008903001069000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" alt="">'
    },
    fx_dmm_text: {
      genre: "fx",
      name: "DMM FX（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- 競馬ジャンル ---- */
    keiba_access_300x250: {
      genre: "keiba",
      name: "競馬関連サービス（300×250）",
      size: "300x250",
      tag: ""
    },
    keiba_text: {
      genre: "keiba",
      name: "競馬関連サービス（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- サッカー（toto）ジャンル ---- */
    soccer_access_300x250: {
      genre: "soccer",
      name: "スポーツくじ・関連サービス（300×250）",
      size: "300x250",
      tag: ""
    },
    soccer_text: {
      genre: "soccer",
      name: "スポーツ関連サービス（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- パチスロ（30φ）ジャンル ---- */
    slot_access_300x250: {
      genre: "slot",
      name: "エンタメ・グッズ関連（300×250）",
      size: "300x250",
      tag: ""
    },
    slot_text: {
      genre: "slot",
      name: "エンタメ関連サービス（テキスト）",
      size: "text",
      tag: ""
    }
  };

  /* =========================================================================
   * ALL_GENRE_ADS — 全ジャンル広告＆サービスカタログ案件配列
   * -------------------------------------------------------------------------
   * 1件追加するだけで #ad-catalog にカテゴリ別カードとして自動整列します。
   *   category : カテゴリ名（同名は同一グループにまとまります）
   *   title    : サービス/案件タイトル
   *   catch    : キャッチコピー（1行）
   *   tag      : ASP発行の広告タグHTML（バナー/テキスト）。空なら準備中表示
   *   url      : 任意。カード下部のリンクボタン先
   *   badge    : 任意。"RECOMMENDED" / "POPULAR" 等の注目バッジ
   * ========================================================================= */
  window.ALL_GENRE_ADS = [
    {
      category: "金融・FX・投資",
      title: "DMM FX",
      catch: "業界トップクラスのスプレッドで初心者も安心。口座開設で取引ツールが充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213622127&wid=001&eno=01&mid=s00000008903001069000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH",
      badge: "RECOMMENDED"
    },
    {
      category: "金融・FX・投資",
      title: "FXスプレッド比較サービス",
      catch: "主要FX会社のスプレッド・スワップを一覧比較。口座選びの参考に。",
      tag: "",
      url: ""
    },
    {
      category: "公営競技・スポーツ",
      title: "スポーツくじ・toto分析ツール",
      catch: "AI勝敗予想とマルチ買い最適化で回収率アップを狙う。",
      tag: "",
      url: "",
      badge: "POPULAR"
    },
    {
      category: "公営競技・スポーツ",
      title: "競馬データ分析サービス",
      catch: "5大ファクターAI分析と資金配分シミュレーションを搭載。",
      tag: "",
      url: ""
    },
    {
      category: "動画配信・エンタメ",
      title: "動画配信サービス（VOD）",
      catch: "人気ドラマ・映画・アニメが見放題。無料トライアル実施中。",
      tag: "",
      url: ""
    },
    {
      category: "動画配信・エンタメ",
      title: "音楽・動画サブスク",
      catch: "月額定額で最新コンテンツを楽しめるサブスクリプション。",
      tag: "",
      url: ""
    },
    {
      category: "通信・暮らし・ショッピング",
      title: "格安SIM・通信サービス",
      catch: "月額料金を大幅削減。データ容量別プランを比較。",
      tag: "",
      url: ""
    },
    {
      category: "通信・暮らし・ショッピング",
      title: "ネット通販・ポイント還元",
      catch: "高還元モールやポイントサイト経由でお買い物を節約。",
      tag: "",
      url: ""
    }
  ];

  /* ---- カテゴリ → タブ対応 ---- */
  var TABS = [
    { id: "all", label: "すべて", cats: null },
    { id: "fx", label: "FX・金融", cats: ["金融・FX・投資"] },
    { id: "sports", label: "スポーツ・公営競技", cats: ["公営競技・スポーツ"] },
    { id: "ent", label: "エンタメ・VOD", cats: ["動画配信・エンタメ"] },
    { id: "life", label: "ライフ・お得情報", cats: ["通信・暮らし・ショッピング", "その他"] }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render() {
    var slots = window.AFFILIATE_SLOTS || {};
    var targets = document.querySelectorAll(".ad-slot[data-affiliate]");
    targets.forEach(function (el) {
      var id = el.getAttribute("data-affiliate");
      var slot = slots[id];
      if (!slot) {
        el.innerHTML = '<div class="ad-frame"><div class="ad-pr">PR（広告）</div>' +
          '<div class="ad-box"><div class="ad-empty">広告枠「' + esc(id) + '」が affiliate-config.js に未定義です</div></div></div>';
        return;
      }
      var inner = slot.tag
        ? '<div class="ad-content">' + slot.tag + '</div>'
        : '<div class="ad-empty"><b>' + esc(slot.name) + '</b><br>広告枠は準備中です<br>' +
          '（affiliate-config.js の tag に広告コードを貼り付けると自動表示されます）</div>';
      el.innerHTML = '<div class="ad-frame"><div class="ad-pr">PR（広告）</div>' +
        '<div class="ad-box size-' + esc(slot.size) + '">' + inner + '</div></div>';
    });
  }

  /* ---- 全ジャンル広告カタログ（#ad-catalog）をタブ付きで生成 ---- */
  function cardHtml(ad, idx) {
    var body = ad.tag
      ? '<div class="ad-body">' + ad.tag + '</div>'
      : '<div class="ad-body"><div class="ad-empty">広告枠は準備中です</div></div>';
    var badges = "";
    if (ad.badge === "RECOMMENDED") badges += '<span class="badge-r">RECOMMENDED</span>';
    if (ad.badge === "POPULAR") badges += '<span class="badge-p">POPULAR</span>';
    var go = ad.url
      ? '<a class="go" href="' + esc(ad.url) + '" target="_blank" rel="nofollow noopener">詳細を見る</a>'
      : "";
    return '<div class="adcat-card" data-track="ad-' + idx + '">' +
      '<span class="pr">PR（広告）</span>' +
      (badges ? '<span class="badges">' + badges + '</span>' : "") +
      '<h4>' + esc(ad.title) + '</h4>' +
      '<p class="catch">' + esc(ad.catch) + '</p>' +
      body + go + '</div>';
  }

  function gridHtml(tab) {
    var ads = window.ALL_GENRE_ADS || [];
    var order = [], groups = {};
    ads.forEach(function (ad, idx) {
      ad._idx = idx;
      if (tab.cats && tab.cats.indexOf(ad.category || "その他") === -1) return;
      var c = ad.category || "その他";
      if (!groups[c]) { groups[c] = []; order.push(c); }
      groups[c].push(ad);
    });
    var html = "";
    order.forEach(function (cat) {
      html += '<div class="adcat-cat"><h3>' + esc(cat) + '</h3><div class="adcat-grid">';
      groups[cat].forEach(function (ad) { html += cardHtml(ad, ad._idx); });
      html += '</div></div>';
    });
    return html || '<p style="text-align:center;color:#6f7887;font-size:.85rem;padding:30px 0;">このカテゴリの掲載案件は現在準備中です。</p>';
  }

  function renderCatalog() {
    var mount = document.getElementById("ad-catalog");
    var ads = window.ALL_GENRE_ADS || [];
    if (!mount || !ads.length) return;

    var tabsHtml = '<div class="adcat-tabs">' + TABS.map(function (t) {
      return '<button class="adcat-tab' + (t.id === "all" ? " active" : "") + '" data-tab="' + t.id + '">' + esc(t.label) + '</button>';
    }).join("") + '</div>';
    var body = document.createElement("div");
    body.id = "adcat-body";
    body.innerHTML = gridHtml(TABS[0]);
    mount.innerHTML = tabsHtml;
    mount.appendChild(body);

    mount.querySelectorAll(".adcat-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mount.querySelectorAll(".adcat-tab").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var tab = TABS.filter(function (t) { return t.id === btn.getAttribute("data-tab"); })[0];
        body.innerHTML = gridHtml(tab);
      });
    });
  }

  function boot() { render(); renderCatalog(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
