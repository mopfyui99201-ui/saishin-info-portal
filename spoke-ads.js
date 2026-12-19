/* spoke-ads.js — affiliate-routed.js を読み込み、各専門ページの厳選比較表＆PRカードを描画 */
(function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function safeUrl(u) {
    var s = String(u || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }

  function renderSpokeComparison() {
    var mount = document.getElementById("spoke-comparison");
    if (!mount) return;
    var spoke = mount.getAttribute("data-spoke") || "";
    var routed = window.AFFILIATE_ROUTED;
    var items = (routed && routed.spokes && routed.spokes[spoke]) || [];
    if (!items.length) {
      mount.innerHTML = '<p class="pr-note">現在このジャンルの厳選提携サービスは準備中です。</p>';
      return;
    }

    var rows = items.map(function (it) {
      var u = safeUrl(it.url);
      var btn = u
        ? '<a class="mini-btn" href="' + esc(u) + '" target="_blank" rel="sponsored nofollow noopener">公式を見る ↗</a>'
        : "—";
      return "<tr>" +
        '<td class="rank">#' + esc(it.rank) + "</td>" +
        "<td><b>" + esc(it.title) + "</b></td>" +
        "<td>" + esc(it.feature) + "</td>" +
        "<td>" + esc(it.price) + "</td>" +
        "<td>" + btn + "</td>" +
        "</tr>";
    }).join("");

    var cards = items.map(function (it) {
      var u = safeUrl(it.url);
      var fav = it.domain
        ? '<img src="https://www.google.com/s2/favicons?sz=64&domain=' + encodeURIComponent(it.domain) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
        : "";
      var btn = u
        ? '<a class="sp-btn" href="' + esc(u) + '" target="_blank" rel="sponsored nofollow noopener">' + esc(it.cta || "公式サイトで詳細を見る") + " ↗</a>"
        : "";
      return '<div class="spoke-ad-card">' +
        '<div class="spoke-ad-top">' + fav + '<span class="spoke-ad-rank">厳選 #' + esc(it.rank) + "</span></div>" +
        "<h3>" + esc(it.title) + "</h3>" +
        '<p class="ad-feat">' + esc(it.feature) + "</p>" +
        '<p class="ad-price">料金/条件：' + esc(it.price) + "</p>" +
        '<p class="ad-feat">特典：' + esc(it.freebie) + "</p>" +
        btn +
        "</div>";
    }).join("");

    mount.innerHTML =
      '<p class="pr-note">※本セクションはPR（アフィリエイト広告）を含みます。当サイトテーマに合致する上位' + items.length + "社のみを厳選掲載しています（更新: " + esc((routed && routed.updatedAt) || "") + "）。</p>" +
      '<div class="cmp-wrap"><table class="cmp-table"><thead><tr><th>順位</th><th>サービス名</th><th>主な特徴</th><th>料金・条件</th><th>詳細</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<div class="spoke-ad-grid">' + cards + "</div>";
  }

  function syncWebToolLink() {
    if (!window.KAIRI_WEB_TRIAL || !window.KAIRI_WEB_TRIAL.apps) return;
    var btns = document.querySelectorAll("[data-web-trial-key]");
    for (var i = 0; i < btns.length; i++) {
      var k = btns[i].getAttribute("data-web-trial-key");
      var app = window.KAIRI_WEB_TRIAL.apps[k];
      if (app && app.url && /^https:\/\//i.test(app.url)) {
        btns[i].setAttribute("href", app.url);
      }
    }
  }

  function boot() {
    renderSpokeComparison();
    syncWebToolLink();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
