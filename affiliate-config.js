/* =========================================================================
 * affiliate-config.js — 最新情報ポータル アフィリエイト広告枠 一元管理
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
      tag: ""   // TODO: アクセストレード等の審査通過後に貼付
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
   * ========================================================================= */
  window.ALL_GENRE_ADS = [
    {
      category: "金融・FX・投資",
      title: "DMM FX",
      catch: "業界トップクラスのスプレッドで初心者も安心。口座開設で取引ツールが充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213622127&wid=001&eno=01&mid=s00000008903001069000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH"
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
      url: ""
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

  var CSS = [
    ".ad-slot{margin:14px 0;}",
    ".ad-frame{border:1px solid #334155;border-radius:10px;overflow:hidden;background:#0f172a;}",
    ".ad-pr{font-size:.68rem;color:#94a3b8;letter-spacing:.08em;padding:4px 10px;background:#1e293b;border-bottom:1px solid #334155;}",
    ".ad-box{display:flex;align-items:center;justify-content:center;min-height:250px;padding:18px;text-align:center;}",
    ".ad-box.size-300x250{width:300px;height:250px;margin:0 auto;}",
    ".ad-box.size-text{min-height:90px;}",
    ".ad-empty{color:#64748b;font-size:.8rem;line-height:1.7;}",
    ".ad-empty b{color:#94a3b8;}",
    ".ad-content{max-width:100%;}",
    "#ad-catalog{margin:30px 0 10px;}",
    "#ad-catalog .adcat-head{margin-bottom:16px;}",
    "#ad-catalog .adcat-head h2{font-size:1.25rem;color:#d4af37;margin:0 0 6px;font-family:Georgia,'Hiragino Mincho ProN',serif;letter-spacing:.06em;}",
    "#ad-catalog .adcat-head p{font-size:.85rem;color:#94a3b8;margin:0;line-height:1.7;}",
    ".adcat-cat{margin:22px 0 10px;}",
    ".adcat-cat h3{font-size:1rem;color:#f2e7c8;margin:0 0 10px;font-family:Georgia,'Hiragino Mincho ProN',serif;letter-spacing:.05em;border-left:3px solid #d4af37;padding-left:9px;}",
    ".adcat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;}",
    ".adcat-card{background:linear-gradient(160deg,#141414,#0b0b0b);border:1px solid rgba(212,175,55,.35);border-radius:12px;padding:14px;display:flex;flex-direction:column;}",
    ".adcat-card .pr{align-self:flex-start;font-size:.66rem;color:#94a3b8;letter-spacing:.08em;background:#1e293b;border:1px solid #334155;border-radius:8px;padding:2px 8px;margin-bottom:8px;}",
    ".adcat-card h4{font-size:.92rem;color:#f2e7c8;margin:0 0 5px;line-height:1.45;}",
    ".adcat-card .catch{font-size:.78rem;color:#9aa3b2;line-height:1.6;margin:0 0 10px;flex:1 1 auto;}",
    ".adcat-card .ad-body{display:flex;align-items:center;justify-content:center;min-height:120px;margin-bottom:8px;}",
    ".adcat-card .ad-body img{max-width:100%;height:auto;}",
    ".adcat-card .go{display:block;text-align:center;text-decoration:none;background:linear-gradient(180deg,#e7cd82,#c9a233);color:#1a1607;font-weight:700;font-size:.78rem;border-radius:8px;padding:8px 10px;}",
    ".adcat-card .go:hover{filter:brightness(1.08);}"
  ].join("");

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

  /* ---- 全ジャンル広告カタログ（#ad-catalog）を生成 ---- */
  function renderCatalog() {
    var mount = document.getElementById("ad-catalog");
    var ads = window.ALL_GENRE_ADS || [];
    if (!mount || !ads.length) return;

    // カテゴリ順を維持しつつグループ化
    var order = [], groups = {};
    ads.forEach(function (ad) {
      var c = ad.category || "その他";
      if (!groups[c]) { groups[c] = []; order.push(c); }
      groups[c].push(ad);
    });

    var html = '<div class="adcat-head"><h2>🏷️ おすすめサービス＆広告カタログ</h2>' +
      '<p>金融・公営競技・動画配信・通信・ショッピングなど、全ジャンルの注目サービスを掲載しています。</p></div>';

    order.forEach(function (cat) {
      html += '<div class="adcat-cat"><h3>' + esc(cat) + '</h3><div class="adcat-grid">';
      groups[cat].forEach(function (ad) {
        var body = ad.tag
          ? '<div class="ad-body">' + ad.tag + '</div>'
          : '<div class="ad-body"><div class="ad-empty">広告枠は準備中です</div></div>';
        var go = ad.url
          ? '<a class="go" href="' + esc(ad.url) + '" target="_blank" rel="nofollow noopener">詳細を見る</a>'
          : '';
        html += '<div class="adcat-card">' +
          '<span class="pr">PR（広告）</span>' +
          '<h4>' + esc(ad.title) + '</h4>' +
          '<p class="catch">' + esc(ad.catch) + '</p>' +
          body + go + '</div>';
      });
      html += '</div></div>';
    });

    mount.innerHTML = html;
  }

  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  function boot() { render(); renderCatalog(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
