/* =========================================================================
 * KAIRI APPS — App Store 直リンク「一元管理」ファイル（全5アプリ）
 * =========================================================================
 *  ★★★ 審査通過後にやることは、たった1つ ★★★
 *  ─────────────────────────────────────────────
 *  下の KAIRI_APPS_META の該当アプリの  appleId: ""  に、
 *  App Store の「10桁のApple ID」を貼るだけ。
 *   例)  appleId: "6478123456",
 *  → ポータル内の該当ボタンが自動で
 *     https://apps.apple.com/jp/app/id6478123456
 *     へ切り替わり、表記が
 *     「App Storeでダウンロード（無料 / 公開中）」になります。
 *  appleId が空欄の間は「App Store 審査中（近日公開）」を表示し、
 *  安全に fallbackUrl へ誘導します。
 *  ※ appleId が未入力でも、url に App Store のフルURL
 *    （例: https://apps.apple.com/jp/app/id6478123456 や検索URL）を入れると
 *    そちらが優先して使用されます（AETHER COMMAND の一括反映が自動で入稿）。
 * ========================================================================= */

/* ★ここ1箇所を書き換えるだけで全5アプリの App Store リンクが一括反映されます★ */
window.KAIRI_APPS_META = {
  /* 1. 『舞台裏のフルレバ芸人』（広告塔ゲームアプリ / Bundle ID: com.kairi.fulllevercomedian2026） */
  comedian: { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/" },
  /* 2. 『KAIROS FX』（FX分析ツール） */
  kairos:   { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/" },
  /* 3. 『EQUUS AI』（競馬データ分析） */
  equus:    { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/" },
  /* 4. 『STRIKER TERMINAL』（toto・サッカー分析） */
  striker:  { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/" },
  /* 5. 『CROWN COUNTER』（スロット設定判別＆小役カウンター） */
  crown:    { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/" }
};

/* =========================================================================
 * 自動URL生成ロジック（10桁の数字 → App Store直リンク / 空欄 → fallbackUrl）
 * ========================================================================= */
window.APPLE_ID_PATTERN = /^\d{10}$/;

/** 10桁の数字かどうかを判定 */
window.isAppleIdValid = function (id) {
  return window.APPLE_ID_PATTERN.test(String(id == null ? "" : id).trim());
};

/**
 * appleId（10桁）→ https://apps.apple.com/jp/app/id{appleId}
 *  appleId が無効でも url に App Store のフルURLがあればそれを返す（無ければ ""）。
 */
window.appStoreUrlFor = function (key) {
  var m = (window.KAIRI_APPS_META || {})[key];
  if (!m) return "";
  var id = String(m.appleId || "").trim();
  if (window.isAppleIdValid(id)) return "https://apps.apple.com/jp/app/id" + id;
  var u = String(m.url || "").trim();
  return /^https:\/\/apps\.apple\.com\//i.test(u) ? u : "";
};

/**
 * アプリ1件分の解決結果を返す（全カード・全ボタンがこの関数に連動）。
 *   live=true  … App Store 公開中（href = 直リンク）
 *   live=false … 審査中（href = fallbackUrl へ安全誘導）
 */
window.resolveAppStore = function (key) {
  var m = (window.KAIRI_APPS_META || {})[key] || {};
  var fallback = m.fallbackUrl || "https://mopfyui99201-ui.github.io/saishin-info-portal/";
  var url = window.appStoreUrlFor(key);
  return {
    key: key,
    live: !!url,
    url: url,
    fallbackUrl: fallback,
    href: url || fallback,
    label: url ? "App Storeでダウンロード（無料 / 公開中）" : "App Store 審査中（近日公開）"
  };
};

/* 後方互換: 旧 APP_STORE_URLS 参照コードのため appleId から自動生成（公開中のもののみ実URL） */
window.APP_STORE_URLS = (function () {
  var out = {};
  Object.keys(window.KAIRI_APPS_META).forEach(function (k) { out[k] = window.appStoreUrlFor(k); });
  return out;
})();

/* =========================================================================
 * 公式エンタメゲーム『舞台裏のフルレバ芸人』特設プロモーション設定
 * -------------------------------------------------------------------------
 * トップページの特設プロモ枠の文言を一元管理。App Store URL は上記
 * KAIRI_APPS_META.comedian.appleId から自動生成します（空の間は「審査中」表示）。
 * ========================================================================= */
window.KAIRI_COMEDIAN_PROMO = {
  name: "舞台裏のフルレバ芸人",
  label: "公式エンタメゲーム（無料プレイ）",
  icon: "assets/series/comedian-icon.png",
  catch: "感覚ではなく期待値で勝て――売れないお笑いコンビが『データ分析』で頂点を目指す人生逆転シミュレーション！",
  features: [
    "全11話の熱い漫才ストーリー",
    "放置収益対応（アプリを閉じている間も笑いが貯まる）",
    "チャート分析・小役カウンター・競馬展開・試合戦術の4大シミュレーション搭載"
  ],
  meta: ["iOS / iPadOS", "無料", "全11話"],
  statusLabel: "App Store 審査中",
  statusNote: "近日公開・iOS / iPadOS 無料"
};

/* ブランドロゴ（Hg kairi 星図エンブレム） */
window.KAIRI_BRAND_LOGO = "assets/series/hg-kairi-logo.jpg";

/* 各アプリの紹介データ（ポータルのショーケース用・アイコンはポータル内に同梱） */
window.KAIRI_APPS = [
  {
    id: "kairos",
    name: "KAIROS FX",
    icon: "assets/series/kairos.png",
    tagline: "FX市場分析・マルチ通貨・損益シミュレーター",
    features: [
      "30通貨ペア以上のリアルタイム分析エンジン",
      "9種の時間軸チャート（1分〜月足）",
      "収益カレンダー＆損益シミュレーター"
    ],
    pricing: "基本無料",
    plan: "VIP 月額480円 / 年額3,980円",
    support: ""
  },
  {
    id: "equus",
    name: "EQUUS AI",
    icon: "assets/series/equus.png",
    tagline: "競馬5大ファクター分析・資金配分シミュレーション",
    features: [
      "5大ファクター（馬場/枠脚質/血統/騎手/ラップ）AI分析",
      "券種別の最適資金配分シミュレーション",
      "指数バー・印・グレードの即時算出"
    ],
    pricing: "基本無料",
    plan: "VIP 月額980円 / 年額7,890円",
    support: "https://mopfyui99201-ui.github.io/equus-ai-legal/support.html"
  },
  {
    id: "striker",
    name: "STRIKER TERMINAL",
    icon: "assets/series/striker.png",
    tagline: "サッカーAI勝敗予想・totoマルチ買い最適化",
    features: [
      "toto／mini toto／totoGOAL のAI勝敗・得点予想",
      "マルチ買い最適化オプティマイザー",
      "チーム戦績・フォームの自動反映"
    ],
    pricing: "基本無料",
    plan: "VIP 月額1,280円 / 年額9,800円",
    support: "https://mopfyui99201-ui.github.io/striker-terminal-legal/support.html"
  },
  {
    id: "crown",
    name: "CROWN COUNTER",
    icon: "assets/series/crown.png",
    tagline: "30φ設定判別＆小役カウンター",
    features: [
      "30φ対応の高精度設定判別",
      "小役カウント＆差枚数リアルタイム管理",
      "履歴・収支の自動記録"
    ],
    pricing: "本体980円 買い切り",
    plan: "広告非表示オプション 480円",
    support: "https://mopfyui99201-ui.github.io/hibiscus-analyzer-legal/support.html"
  }
];
