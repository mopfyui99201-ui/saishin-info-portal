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

  var PAGE = 6;
  var SORT_OPTIONS = [
    { id: "rating_desc", label: "評価が高い順" },
    { id: "rating_asc", label: "評価が低い順" },
    { id: "newest", label: "新しい投稿順" },
    { id: "oldest", label: "古い投稿順" }
  ];
  var state = { services: {}, reviews: [], cat: "all", q: "", svc: null,
                sort: "rating_desc", visible: PAGE, data: null };
  var UI = window.APEX_AD_UI || {};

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

  /* ---- サービス表示名・カテゴリ（長い広告文を正式名へ自動整形） ---- */
  function svcInfo(key) {
    var s = state.services[key] || {};
    var raw = s.name || key;
    var name = UI.cleanTitle ? UI.cleanTitle(raw) : raw;
    var cat = UI.bigCategoryOf
      ? UI.bigCategoryOf(s.cat, raw + " " + name)
      : "biz";
    return { name: name, cat: cat, rawCat: s.cat || "" };
  }

  /* ---- レンダリング ---- */
  function reviewCard(r) {
    var info = svcInfo(r.service);
    var d = r.ts ? new Date(r.ts) : null;
    var dateStr = d ? (d.getFullYear() + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + ("0" + d.getDate()).slice(-2)) : "";
    var pin = r.pin ? '<span class="rv-pin">PIN</span>' : "";
    var local = r.local ? '<span class="rv-local">投稿</span>' : "";
    var srcTag = "";
    if (r.source_label) {
      if (r.source_url && /^https:\/\//.test(r.source_url)) {
        srcTag = '<a class="rv-src" href="' + esc(r.source_url) + '" target="_blank" rel="noopener noreferrer">出典: ' + esc(r.source_label) + "</a>";
      } else {
        srcTag = '<span class="rv-src">出典: ' + esc(r.source_label) + "</span>";
      }
    }
    return '<div class="rv-card" data-svc="' + esc(r.service) + '">' +
      '<div class="rv-head"><span class="rv-nick">' + esc(r.nick || "匿名") + "</span>" +
      '<button type="button" class="rv-svc rv-svc-btn" data-goto="' + esc(r.service) + '">' +
      esc(info.name) + "</button>" + pin + local + srcTag +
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

  /* ---- 絞り込み ---- */
  function filteredReviews() {
    var q = (state.q || "").trim().toLowerCase();
    return state.reviews.filter(function (r) {
      var s = state.services[r.service] || {};
      if (state.svc && r.service !== state.svc) return false;
      if (!state.services[r.service]) return false;
      var info = svcInfo(r.service);
      if (state.cat !== "all" && info.cat !== state.cat) return false;
      if (q) {
        var hay = (info.name + " " + (s.name || "") + " " + info.rawCat + " " +
          (r.body || "") + " " + (r.nick || "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function compareReviews(a, b) {
    var pinDiff = (b.pin ? 1 : 0) - (a.pin ? 1 : 0);
    if (pinDiff) return pinDiff;
    var ra = parseInt(a.rating, 10) || 0;
    var rb = parseInt(b.rating, 10) || 0;
    var ta = Number(a.ts) || 0;
    var tb = Number(b.ts) || 0;
    if (state.sort === "rating_asc") return (ra - rb) || (tb - ta);
    if (state.sort === "newest") return (tb - ta) || (rb - ra);
    if (state.sort === "oldest") return (ta - tb) || (rb - ra);
    return (rb - ra) || (tb - ta);
  }

  function render() {
    var mount = document.getElementById("review-app");
    if (!mount || !state.data) return;

    var ae = (typeof document !== "undefined") ? document.activeElement : null;
    var refocus = ae && ae.id === "rv-q";
    var selS = refocus ? ae.selectionStart : 0;
    var selE = refocus ? ae.selectionEnd : 0;

    /* 大カテゴリタブ（6種） */
    var cats = UI.bigCats || [{ id: "all", label: "すべて" }];
    var tabs = cats.map(function (c) {
      return '<button class="rv-tab' + (state.cat === c.id ? " active" : "") +
        '" data-cat="' + c.id + '">' + esc(c.label) + "</button>";
    }).join("");

    /* サービス絞り込みチップ */
    var chip = "";
    if (state.svc && state.services[state.svc]) {
      chip = '<button type="button" class="rv-chip" id="rv-chip">' +
        esc(svcInfo(state.svc).name) + " ×</button>";
    }

    /* 一覧（ピン留め優先→選択中の並び替え順、既定は評価が高い順、6件ずつ） */
    var list = filteredReviews().sort(compareReviews);
    var total = list.length;
    var shown = Math.min(state.visible, total);
    var slice = list.slice(0, shown);
    var avg = total ? (list.reduce(function (s, r) {
      return s + (parseInt(r.rating, 10) || 0);
    }, 0) / total).toFixed(1) : "—";
    var sortOpts = SORT_OPTIONS.map(function (o) {
      return '<option value="' + o.id + '"' + (state.sort === o.id ? " selected" : "") + ">" + esc(o.label) + "</option>";
    }).join("");
    var meta = '<div class="rv-meta-bar">' +
      '<p class="rv-meta">全' + total + "件中 " + shown + "件を表示 ・ 平均評価 " + avg + "</p>" +
      '<label class="rv-sort-wrap"><span class="rv-sort-lbl">並び替え</span>' +
      '<select id="rv-sort" class="rv-sort" aria-label="口コミの並び替え">' + sortOpts + "</select></label>" +
      "</div>";
    var listHtml = slice.length
      ? slice.map(reviewCard).join("")
      : '<p class="rv-empty">' + (state.reviews.length
          ? "条件に一致する口コミはありません。"
          : "まだ口コミは投稿されていません。実際に利用したサービスの感想をぜひご投稿ください。") + "</p>";
    var more = (total > shown)
      ? '<button type="button" class="gold-more" id="rv-more">他の口コミをさらに見る（残り' +
        (total - shown) + "件）</button>"
      : "";

    /* 投稿フォーム */
    var svcKeys = Object.keys(state.services);
    var opts = svcKeys.map(function (k) {
      return '<option value="' + k + '">' + esc(svcInfo(k).name) + "</option>";
    }).join("");

    mount.innerHTML =
      '<div class="rv-controls">' +
      '<div class="rv-cat-tabs">' + tabs + "</div>" +
      '<div class="rv-search"><input id="rv-q" type="search" autocomplete="off"' +
      ' placeholder="サービス名・キーワードで検索（例：FX・光回線・音楽）" value="' +
      esc(state.q) + '">' + chip + "</div></div>" +
      meta +
      '<div class="rv-list">' + listHtml + "</div>" +
      '<div class="rv-more-wrap">' + more + "</div>" +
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
        "※投稿された口コミは利用者の実際の感想です。URLを含む投稿や不適切な表現は自動的にブロックされます。") + "</p>";

    if (refocus) {
      var qi = mount.querySelector("#rv-q");
      if (qi) {
        qi.focus();
        try { qi.setSelectionRange(selS, selE); } catch (e) {}
      }
    }

    /* イベント */
    mount.querySelectorAll(".rv-cat-tabs .rv-tab").forEach(function (b) {
      b.addEventListener("click", function () {
        state.cat = b.getAttribute("data-cat"); state.visible = PAGE; render();
      });
    });
    var qin = mount.querySelector("#rv-q");
    if (qin) qin.addEventListener("input", function () {
      state.q = qin.value; state.visible = PAGE; render();
    });
    var sortSel = mount.querySelector("#rv-sort");
    if (sortSel) sortSel.addEventListener("change", function () {
      state.sort = sortSel.value || "rating_desc";
      state.visible = PAGE;
      render();
    });
    var chipBtn = mount.querySelector("#rv-chip");
    if (chipBtn) chipBtn.addEventListener("click", function () {
      state.svc = null; state.visible = PAGE; render();
    });
    var moreBtn = mount.querySelector("#rv-more");
    if (moreBtn) moreBtn.addEventListener("click", function () {
      state.visible += PAGE; render();
    });
    mount.querySelectorAll(".rv-svc-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        state.svc = b.getAttribute("data-goto"); state.cat = "all";
        state.visible = PAGE; render();
      });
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
      state.svc = svc; state.cat = "all"; state.visible = PAGE;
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
        state.svc = svc; state.cat = "all"; state.visible = PAGE;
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
    var m = /#reviews\/([a-z0-9_-]+)/i.exec(location.hash || "");
    if (m && state.services[m[1]]) state.svc = m[1];
  }

  function boot() {
    parseHash();
    fetchRemote().then(function (data) {
      state.data = data || { services: {}, reviews: [] };
      /* 掲載ジャンル外（アダルト/生活インフラ/車・不動産/求人副業等）の
         サービス口コミは非表示にする（affiliate-config.js の allowedAd と連動） */
      var rawSvcs = state.data.services || {};
      state.services = {};
      Object.keys(rawSvcs).forEach(function (k) {
        var s = rawSvcs[k] || {};
        var name = s.name || k;
        var cat = s.cat || "";
        var ok = UI.allowedAd
          ? UI.allowedAd({ category: cat, title: name, name: name, catch: "" })
          : true;
        if (ok) state.services[k] = s;
      });
      mergeLocal();
      render();
      decorateCards();
    });
    window.addEventListener("hashchange", function () {
      var before = state.svc;
      parseHash();
      if (state.svc !== before) render();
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
