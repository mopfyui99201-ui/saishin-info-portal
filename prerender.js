/* prerender.js — index.html のJS描画コンテンツを静的HTMLとして出力する。
 * 各JSファイルをDOMスタブ上で実行し、生成される innerHTML をそのまま回収する。 */
"use strict";
const fs = require("fs");
const path = require("path");
const DIR = __dirname;

/* ---------- DOMスタブ ---------- */
function makeEl(tag) {
  return {
    tagName: (tag || "div").toUpperCase(),
    id: "", innerHTML: "", textContent: "", className: "", value: "",
    children: [], style: {},
    setAttribute() {}, getAttribute(k) { return this._attrs && this._attrs[k]; },
    appendChild(c) { this.children.push(c); return c; },
    querySelectorAll() { return []; },
    querySelector() { return makeEl("div"); },
    addEventListener() {}, classList: { add() {}, remove() {}, toggle() {} },
    scrollIntoView() {},
    _attrs: {}
  };
}

const els = {};          // id -> element
const adSlots = [];      // .ad-slot[data-affiliate] fake elements

const documentStub = {
  readyState: "complete",
  getElementById(id) {
    if (!els[id]) { els[id] = makeEl("div"); els[id].id = id; }
    return els[id];
  },
  createElement(tag) { return makeEl(tag); },
  querySelectorAll(sel) {
    if (sel === ".ad-slot[data-affiliate]") {
      // index.html 内の実スロットを模倣
      [{ id: "fx_dmm_300x250" }].forEach(s => {
        const el = makeEl("div");
        el._attrs = { "data-affiliate": s.id, "data-track": "ad-dmm-fx" };
        adSlots.push(el);
      });
      return adSlots;
    }
    return [];
  },
  querySelector() { return null; },
  addEventListener() {},
  head: makeEl("head"), body: makeEl("body")
};

global.window = {
  addEventListener() {},
  KAIRI_APPS_META: undefined,
  __APEX_PRERENDER__: true
};
global.document = documentStub;
global.location = { hash: "" };
global.localStorage = { getItem: () => null, setItem: () => {} };
global.Image = function () { return { src: "" }; };

const reviewsJson = JSON.parse(fs.readFileSync(path.join(DIR, "reviews.json"), "utf8"));
global.fetch = function (url) {
  return Promise.resolve({ ok: true, json: () => Promise.resolve(reviewsJson) });
};

function load(f) {
  const code = fs.readFileSync(path.join(DIR, f), "utf8");
  // ブラウザの classic script と同様にグローバルスコープで実行
  (0, eval)(code + "\n//# sourceURL=" + f);
}

/* 読込順は index.html の script 順に合わせる */
["appstore-config.js", "web-apps-state.js", "affiliate-ingested.js", "review-meta.js",
 "affiliate-config.js", "reviews.js", "apex.js"].forEach(load);

/* reviews.js / apex.js は非同期(fetch/DOMContentLoaded)なので少し待つ */
setTimeout(() => {
  const out = {
    webTrial: els["web-trial-mount"] ? els["web-trial-mount"].innerHTML : "",
    showcase: els["apex-showcase"] ? els["apex-showcase"].innerHTML : "",
    comedian: els["comedian-promo"] ? els["comedian-promo"].innerHTML : "",
    suijoSlit: els["suijo-no-slit"] ? els["suijo-no-slit"].innerHTML : "",
    ginrinSprint: els["ginrin-sprint"] ? els["ginrin-sprint"].innerHTML : "",
    luxe: els["luxe-avenue"] ? els["luxe-avenue"].innerHTML : "",
    reviewApp: els["review-app"] ? els["review-app"].innerHTML : "",
    adSlot: adSlots[0] ? adSlots[0].innerHTML : ""
  };
  // ad-catalog: renderCatalog は head/ctrl/body を appendChild する
  const cat = els["ad-catalog"];
  if (cat && cat.children.length >= 3) {
    out.adCatalog =
      cat.children[0].innerHTML +          // pick + matrix
      cat.children[1].innerHTML +          // tabs + search
      '<div id="adcat-body">' + cat.children[2].innerHTML + "</div>";
  } else {
    out.adCatalog = "";
  }
  fs.writeFileSync(path.join(DIR, "prerender-out.json"), JSON.stringify(out));
  console.log("webTrial:", out.webTrial.length, "showcase:", out.showcase.length, "comedian:", out.comedian.length,
    "suijoSlit:", out.suijoSlit.length, "ginrinSprint:", out.ginrinSprint.length, "adCatalog:", out.adCatalog.length, "adSlot:", out.adSlot.length,
    "reviewApp:", out.reviewApp.length);
}, 300);
