/* spoke-ads.js — affiliate-routed.js を読み込み、各専門ページの厳選比較表＆CVR最適化PRカードを描画（絵文字ゼロ） */
(function () {
  "use strict";

  var EXT_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-left:5px;" aria-hidden="true"><path d="M13 5h6v6M19 5l-8 8"/><path d="M17 13v5H5V6h5"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function safeUrl(u) {
    var s = String(u || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }

  function tierClass(tier) {
    if (tier === "gold" || tier === "silver" || tier === "amber") return "tier-" + tier;
    return "tier-muted";
  }

  /* BAN防止安全ガードレール: 1ページ最大4件（3〜5件制限）・アドネットワークタグ非接触・PR表記必須 */
  var MAX_SPOKE_ADS_PER_PAGE = 4;
  var AD_NETWORK_RE = /adsbygoogle|ca-pub-|googlesyndication|adm\.shinobi\.jp|shinobi\.jp\/(?:s|st)\/|i-mobile|ad-stir|adstir/i;

  function renderSpokeComparison() {
    var mount = document.getElementById("spoke-comparison");
    if (!mount) return;
    var spoke = mount.getAttribute("data-spoke") || "";
    var routed = window.AFFILIATE_ROUTED;
    var rawItems = (routed && routed.spokes && routed.spokes[spoke]) || [];
    var items = rawItems.filter(function (it) {
      var blob = String((it && it.url) || "") + " " + String((it && it.tag) || "");
      return !AD_NETWORK_RE.test(blob);
    }).slice(0, MAX_SPOKE_ADS_PER_PAGE);
    if (!items.length) {
      mount.innerHTML = '<p class="pr-note">現在このジャンルの厳選提携サービスは準備中です。</p>';
      return;
    }

    var rows = items.map(function (it) {
      var u = safeUrl(it.url);
      var badge = it.rankBadge || ("NO.0" + it.rank);
      var btn = u
        ? '<a class="mini-btn" href="' + esc(u) + '" target="_blank" rel="nofollow sponsored noopener">公式を見る' + EXT_SVG + "</a>"
        : "—";
      return "<tr>" +
        '<td class="rank"><span class="rank-pill ' + tierClass(it.badgeTier) + '">' + esc(badge) + "</span></td>" +
        "<td><b>" + esc(it.title) + "</b></td>" +
        "<td>" + esc(it.feature) + "</td>" +
        "<td>" + esc(it.price) + "</td>" +
        "<td>" + btn + "</td>" +
        "</tr>";
    }).join("");

    var cards = items.map(function (it) {
      var u = safeUrl(it.url);
      var badge = it.rankBadge || ("NO.0" + it.rank + " SELECTED");
      var fav = it.domain
        ? '<img src="https://www.google.com/s2/favicons?sz=64&domain=' + encodeURIComponent(it.domain) + '" alt="" width="30" height="30" loading="lazy" onerror="this.style.display=\'none\'">'
        : "";
      var meritHtml = it.merit
        ? '<div class="ad-merit"><span class="ad-lbl">KEY MERIT</span>' + esc(it.merit) + "</div>"
        : "";
      var tipHtml = it.toolTip
        ? '<div class="ad-synergy"><span class="ad-lbl">FREE TOOL SYNERGY</span>' + esc(it.toolTip) + "</div>"
        : "";
      var btn = u
        ? '<a class="sp-btn cvr-btn" href="' + esc(u) + '" target="_blank" rel="nofollow sponsored noopener">' + esc(it.cta || "公式サイトで詳細を見る") + EXT_SVG + "</a>"
        : "";
      return '<div class="spoke-ad-card ' + tierClass(it.badgeTier) + '">' +
        '<div class="spoke-ad-top">' + fav + '<span class="spoke-ad-rank ' + tierClass(it.badgeTier) + '">' + esc(badge) + "</span></div>" +
        "<h3>" + esc(it.title) + "</h3>" +
        '<p class="ad-feat">' + esc(it.feature) + "</p>" +
        meritHtml +
        tipHtml +
        '<p class="ad-price">料金・条件：' + esc(it.price) + "</p>" +
        '<p class="ad-feat">特典：' + esc(it.freebie) + "</p>" +
        btn +
        "</div>";
    }).join("");

    mount.innerHTML =
      '<p class="pr-note">PR（アフィリエイト広告を含みます）。当サイトテーマに合致する上位' + items.length + "社のみを報酬条件・信頼性・ツール適性で厳選掲載しています（更新: " + esc((routed && routed.updatedAt) || "") + "）。</p>" +
      '<div class="cmp-wrap"><table class="cmp-table"><thead><tr><th>評価</th><th>サービス名</th><th>主な特徴</th><th>料金・条件</th><th>詳細</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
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
