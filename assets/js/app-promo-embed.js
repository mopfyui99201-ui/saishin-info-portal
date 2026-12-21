/* app-promo-embed.js — 4サイト＋05_APEX_INSIGHT共通「公式統合アプリ」バナー差し込みスクリプト */
(function () {
  'use strict';
  var APP_URL = (window.KAIRI_ALL_IN_ONE_URL || 'https://kairi-tools-app.pages.dev/');
  function mount(targetId) {
    var host = document.getElementById(targetId || 'kairi-app-promo-slot');
    if (!host) return;
    host.innerHTML =
      '<div style="margin:24px auto;max-width:1080px;padding:22px 24px;border-radius:16px;' +
      'border:1px solid rgba(212,175,106,.55);background:linear-gradient(135deg,#141724,#1f1c18);' +
      'color:#f5f2ea;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">' +
      '<div><span style="display:inline-block;font-size:11px;font-weight:800;letter-spacing:.08em;' +
      'color:#d4af6a;border:1px solid rgba(212,175,106,.65);padding:2px 9px;border-radius:999px;margin-bottom:6px;">' +
      'ALL-IN-ONE PWA / 無料</span>' +
      '<h3 style="margin:0 0 6px;font-size:19px;color:#fff;">公式統合アプリ（無料）で全17ツールを使う</h3>' +
      '<p style="margin:0;font-size:13px;color:#d6d2c8;max-width:620px;">計算・マネー診断・ミニゲーム・スマホ診断を1つに集約。オフライン動作＆ホーム画面追加対応。</p></div>' +
      '<a href="' + APP_URL + '" target="_blank" rel="noopener noreferrer" style="padding:12px 20px;border-radius:10px;' +
      'background:linear-gradient(135deg,#e2c27f,#c5a059);color:#14110b;font-weight:800;font-size:14px;text-decoration:none;">' +
      '統合アプリを開く &rarr;</a></div>';
  }
  window.KAIRI_APP_PROMO_MOUNT = mount;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(); });
  else mount();
})();
