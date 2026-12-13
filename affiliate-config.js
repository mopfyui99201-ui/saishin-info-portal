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

  var CSS = [
    ".ad-slot{margin:14px 0;}",
    ".ad-frame{border:1px solid #334155;border-radius:10px;overflow:hidden;background:#0f172a;}",
    ".ad-pr{font-size:.68rem;color:#94a3b8;letter-spacing:.08em;padding:4px 10px;background:#1e293b;border-bottom:1px solid #334155;}",
    ".ad-box{display:flex;align-items:center;justify-content:center;min-height:250px;padding:18px;text-align:center;}",
    ".ad-box.size-300x250{width:300px;height:250px;margin:0 auto;}",
    ".ad-box.size-text{min-height:90px;}",
    ".ad-empty{color:#64748b;font-size:.8rem;line-height:1.7;}",
    ".ad-empty b{color:#94a3b8;}",
    ".ad-content{max-width:100%;}"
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

  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
