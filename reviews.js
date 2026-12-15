/* =========================================================================
 * reviews.js — APEX INSIGHT 広告サービス専用 口コミ・評価システム
 * -------------------------------------------------------------------------
 * - 対象は affiliate-config.js の広告案件に紐づく「サービス」（自社アプリではない）
 * - 正規データは reviews.json（GitHub管理・アプリから削除/ピン留め可能）
 * - 訪問者の投稿はブラウザ localStorage に保存され即時反映（オフライン投稿も可）
 * - NGワード・URLスパムを自動ブロック
 * ========================================================================= */
(function () {
  "use strict";

  var LS_KEY = "apex_reviews_local_v1";
  var NG_WORDS = ["死ね", "殺す", "乞食", "きもい", "キモい", "うざい", "ウザい", "ブス", "バカ", "ばか", "アホ", "あほ", "クズ", "くず", "詐欺確定", "死"];
  var URL_RE = /(https?:\/\/|www\.|[a-z0-9-]+\.(com|jp|net|org|io|co|me|info|xyz|site|top)\b)/i;

  var state = { services: {}, reviews: [], filter: "all", data: null };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---- SVG 星アイコン（ゴールド極細） ---- */
  function starSvg(fill) {
    var c = fill ? "#d4af37" : "rgba(212,175,55,.25)";
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="' + c + '" stroke="#d4af37" stroke-width="1.2" aria-hidden="true">' +
      '<path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47-4.7-4.58 6.5-.95z"/></svg>';
  }
  function starsHtml(rating) {
    var h = "";
    for (var i = 1; i <= 5; i++) h += starSvg(i <= rating);
    return '<span class="rv-stars">' + h + "</span>";
  }

  /* ---- データ読込 ---- */
  function loadLocal() {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); }
    catch (e) { return []; }
  }
  function saveLocal(list) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(list.slice(-200))); } catch (e) {}
  }

  function fetchRemote() {
    return fetch("reviews.json?_=" + Date.now()).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).catch(function () { return null; });
  }

  /* ---- 統計 ---- */
  function svcReviews(svc) {
    return state.reviews.filter(function (r) { return r.service === svc; });
  }
  function stats(svc) {
    var list = svc === "all" ? state.reviews : svcReviews(svc);
    if (!list.length) return { avg: 0, count: 0, dist: [0, 0, 0, 0, 0] };
    var sum = 0, dist = [0, 0, 0, 0, 0];
    list.forEach(function (r) {
      var v = Math.max(1, Math.min(5, parseInt(r.rating, 10) || 5));
      sum += v; dist[5 - v]++;
    });
    return { avg: sum / list.length, count: list.length, dist: dist };
  }

  /* ---- レンダリング ---- */
  function reviewCard(r) {
    var svcName = (state.services[r.service] || {}).name || r.service;
    var d = r.ts ? new Date(r.ts) : null;
    var dateStr = d ? (d.getFullYear() + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + ("0" + d.getDate()).slice(-2)) : "";
    var pin = r.pin ? '<span class="rv-pin">PIN</span>' : "";
    var local = r.local ? '<span class="rv-local">投稿</span>' : "";
    return '<div class="rv-card" data-svc="' + esc(r.service) + '">' +
      '<div class="rv-head"><span class="rv-nick">' + esc(r.nick || "匿名") + "</span>" +
      '<span class="rv-svc">' + esc(svcName) + "</span>" + pin + local +
      '<span class="rv-date">' + dateStr + "</span></div>" +
      '<div class="rv-rate">' + starsHtml(r.rating) + "</div>" +
      '<p class="rv-body">' + esc(r.body) + "</p></div>";
  }

  function distributionBar(dist, total) {
    var h = '<div class="rv-dist">';
    for (var i = 5; i >= 1; i--) {
      var pct = total ? Math.round((dist[5 - i] / total) * 100) : 0;
      h += '<div class="rv-dist-row"><span class="rv-dist-n">' + i + "</span>" +
        '<span class="rv-dist-bar"><span style="width:' + pct + '%"></span></span>' +
        '<span class="rv-dist-c">' + dist[5 - i] + "</span></div>";
    }
    return h + "</div>";
  }

  function render() {
    var mount = document.getElementById("review-app");
    if (!mount || !state.data) return;

    var svcKeys = Object.keys(state.services);
    /* タブ */
    var tabs = '<button class="rv-tab' + (state.filter === "all" ? " active" : "") + '" data-f="all">すべて</button>' +
      svcKeys.map(function (k) {
        return '<button class="rv-tab' + (state.filter === k ? " active" : "") + '" data-f="' + k + '">' +
          esc(state.services[k].name) + "</button>";
      }).join("");

    /* サマリーカード */
    var summaries = svcKeys.map(function (k) {
      var s = state.services[k], st = stats(k);
      var active = state.filter === k ? " active" : "";
      var mc = "";
      if (s.merit && s.merit.length) {
        mc += '<div class="rv-mc"><span class="rv-mc-tag merit">MERIT</span>' +
          s.merit.slice(0, 2).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>";
      }
      if (s.caution && s.caution.length) {
        mc += '<div class="rv-mc"><span class="rv-mc-tag caution">CAUTION</span>' +
          s.caution.slice(0, 2).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>";
      }
      return '<div class="rv-sum' + active + '" data-goto="' + k + '">' +
        '<div class="rv-sum-name">' + esc(s.name) + '</div>' +
        '<div class="rv-sum-cat">' + esc(s.cat || "") + "</div>" +
        '<div class="rv-sum-score"><span class="rv-avg">' + (st.count ? st.avg.toFixed(1) : "—") + "</span>" +
        starsHtml(st.count ? Math.round(st.avg) : 0) + "</div>" +
        '<div class="rv-sum-count">' + st.count + "件の口コミ</div>" +
        distributionBar(st.dist, st.count) + mc + "</div>";
    }).join("");

    /* 一覧 */
    var list = state.filter === "all" ? state.reviews.slice() : svcReviews(state.filter);
    list.sort(function (a, b) { return (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (b.ts || 0) - (a.ts || 0); });
    var listHtml = list.length
      ? list.map(reviewCard).join("")
      : '<p class="rv-empty">このサービスの口コミはまだありません。最初の投稿をお待ちしています。</p>';

    /* 投稿フォーム */
    var opts = svcKeys.map(function (k) {
      return '<option value="' + k + '">' + esc(state.services[k].name) + "</option>";
    }).join("");

    mount.innerHTML =
      '<div class="rv-tabs">' + tabs + "</div>" +
      '<div class="rv-sum-grid">' + summaries + "</div>" +
      '<div class="rv-list">' + listHtml + "</div>" +
      '<div class="rv-form-box"><h3 class="rv-form-title">口コミを投稿する</h3>' +
      '<div class="rv-form-row"><label>サービス</label><select id="rvf-svc">' + opts + "</select></div>" +
      '<div class="rv-form-row"><label>ニックネーム（未入力は匿名）</label><input type="text" id="rvf-nick" maxlength="20" placeholder="匿名"></div>' +
      '<div class="rv-form-row"><label>評価</label><div class="rv-starpick" id="rvf-stars">' +
      [1, 2, 3, 4, 5].map(function (i) {
        return '<button type="button" class="rv-starbtn" data-v="' + i + '" aria-label="' + i + '点">' + starSvg(false) + "</button>";
      }).join("") + "</div></div>" +
      '<div class="rv-form-row"><label>良かった点・気になった点（300文字まで）</label>' +
      '<textarea id="rvf-body" maxlength="300" rows="4" placeholder="実際に使ってみた感想を書いてください"></textarea></div>' +
      '<div class="rv-form-msg" id="rvf-msg"></div>' +
      '<button class="rv-submit" id="rvf-submit">口コミを投稿する</button>' +
      '<p class="rv-form-note">※ 投稿はこのブラウザに保存され、即時反映されます。URLを含む投稿や不適切な内容は自動的にブロックされます。</p>' +
      "</div>" +
      '<p class="rv-disclaimer">' + esc((state.data && state.data.disclaimer) ||
        "※Web上の利用者の評判・公式サービス仕様をもとに独自集計・要約した参考レビューです。") + "</p>";

    /* イベント */
    mount.querySelectorAll(".rv-tab").forEach(function (b) {
      b.addEventListener("click", function () { state.filter = b.getAttribute("data-f"); render(); });
    });
    mount.querySelectorAll(".rv-sum").forEach(function (c) {
      c.addEventListener("click", function () { state.filter = c.getAttribute("data-goto"); render(); });
    });
    var picked = 0;
    var starBtns = mount.querySelectorAll(".rv-starbtn");
    function paintStars(v) {
      picked = v;
      starBtns.forEach(function (b) {
        var on = parseInt(b.getAttribute("data-v"), 10) <= v;
        b.innerHTML = starSvg(on);
        b.classList.toggle("on", on);
      });
    }
    starBtns.forEach(function (b) {
      b.addEventListener("click", function () { paintStars(parseInt(b.getAttribute("data-v"), 10)); });
    });
    mount.querySelector("#rvf-submit").addEventListener("click", function () {
      var msg = mount.querySelector("#rvf-msg");
      var svc = mount.querySelector("#rvf-svc").value;
      var nick = mount.querySelector("#rvf-nick").value.trim();
      var body = mount.querySelector("#rvf-body").value.trim();
      if (!picked) { msg.textContent = "星評価を選択してください"; msg.className = "rv-form-msg err"; return; }
      if (!body) { msg.textContent = "口コミ本文を入力してください"; msg.className = "rv-form-msg err"; return; }
      if (URL_RE.test(body) || URL_RE.test(nick)) {
        msg.textContent = "URLを含む投稿はできません"; msg.className = "rv-form-msg err"; return;
      }
      var ng = NG_WORDS.filter(function (w) { return body.indexOf(w) !== -1 || nick.indexOf(w) !== -1; });
      if (ng.length) { msg.textContent = "不適切な内容が含まれています"; msg.className = "rv-form-msg err"; return; }
      var list = loadLocal();
      list.push({
        id: "u-" + Date.now(), service: svc, nick: nick || "匿名",
        rating: picked, body: body.slice(0, 300), ts: Date.now(), local: true
      });
      saveLocal(list);
      mergeLocal();
      state.filter = svc;
      render();
      msg = mount.querySelector("#rvf-msg");
      msg.textContent = "投稿しました。ありがとうございます。"; msg.className = "rv-form-msg ok";
      if (window.APEX_SHOW_PANEL) window.APEX_SHOW_PANEL("reviews", false);
      var sec = document.getElementById("reviews");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    });
  }

  function mergeLocal() {
    var remote = state.data.reviews || [];
    var local = loadLocal();
    var ids = {};
    remote.forEach(function (r) { ids[r.id] = 1; });
    state.reviews = remote.concat(local.filter(function (r) { return !ids[r.id]; }));
  }

  /* ---- 広告カードへの評価バッジ連動 ---- */
  function decorateCards() {
    document.querySelectorAll(".adcat-card[data-service], .rank-card[data-service]").forEach(function (el) {
      if (el.querySelector(".rv-badge")) return;
      var svc = el.getAttribute("data-service");
      var st = stats(svc);
      if (!st.count) return;
      var badge = document.createElement("a");
      badge.className = "rv-badge";
      badge.href = "#reviews/" + svc;
      badge.innerHTML = starSvg(Math.round(st.avg)) +
        '<span class="rv-badge-score">' + st.avg.toFixed(1) + "</span>" +
        '<span class="rv-badge-count">(' + st.count + ")</span>";
      badge.addEventListener("click", function (ev) {
        ev.preventDefault();
        state.filter = svc;
        render();
        if (window.APEX_SHOW_PANEL) window.APEX_SHOW_PANEL("reviews", false);
        var sec = document.getElementById("reviews");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
      var h4 = el.querySelector("h4");
      if (h4) {
        h4.style.paddingRight = "110px";
        h4.appendChild(document.createTextNode(" "));
        h4.appendChild(badge);
      } else {
        el.insertBefore(badge, el.firstChild);
      }
    });
  }

  /* ---- ハッシュルーティング: #reviews/<service> ---- */
  function parseHash() {
    var m = /#reviews\/([a-z_]+)/.exec(location.hash || "");
    if (m && state.services[m[1]]) state.filter = m[1];
  }

  function boot() {
    parseHash();
    fetchRemote().then(function (data) {
      state.data = data || { services: {}, reviews: [] };
      state.services = state.data.services || {};
      mergeLocal();
      render();
      decorateCards();
    });
    window.addEventListener("hashchange", function () {
      var before = state.filter;
      parseHash();
      if (state.filter !== before) render();
    });
    /* カタログのタブ切替で再描画されるカードにもバッジを再付与 */
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".adcat-tab")) {
        setTimeout(decorateCards, 60);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
