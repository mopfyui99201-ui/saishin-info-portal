/* =========================================================================
 * KAIRI APPS — App Store 直リンク「一元管理」ファイル（全6アプリ）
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

/* ★ここ1箇所を書き換えるだけで全6アプリの App Store リンクが一括反映されます★ */
window.KAIRI_APPS_META = {
  /* 1. 『舞台裏のフルレバ芸人』（広告塔ゲームアプリ / Bundle ID: com.kairi.comedianprobability / Apple ID: 6846773171） */
  comedian: { appleId: "6846773171", url: "https://apps.apple.com/jp/app/id6846773171", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#comedian-promo" },
  /* 2. 『LUXE AVENUE - Tokyo』（超高級セレブ街ドット絵ライフ・シミュレーション / Apple ID: 6848663995 / macOS 1.0 審査待ち） */
  luxe:     { appleId: "", url: "", pendingAppleId: "6848663995", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#luxe-avenue" },
  /* 3. 『KAIROS FX』（FX分析ツール） */
  kairos:   { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#kairos-fx" },
  /* 4. 『EQUUS AI』（競馬データ分析） */
  equus:    { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#equus-ai" },
  /* 5. 『STRIKER TERMINAL』（toto・サッカー分析） */
  striker:  { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#striker-terminal" },
  /* 6. 『CROWN COUNTER』（スロット設定判別＆小役カウンター） */
  crown:    { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#crown-counter" }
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
    label: url ? "App Storeでダウンロード（公開中）" : "App Store 近日公開（現在審査中）"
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
  label: "🎉 第1弾 App Store 正式リリース（無料公開中）",
  icon: "assets/series/comedian-icon.png",
  catch: "感覚ではなく期待値で勝て――売れないお笑いコンビが『データ分析』で頂点を目指す人生逆転シミュレーション！",
  features: [
    "全11話の熱い漫才ストーリー",
    "放置収益対応（アプリを閉じている間も笑いが貯まる）",
    "チャート分析・小役カウンター・競馬展開・試合戦術の4大シミュレーション搭載"
  ],
  meta: ["iOS / iPadOS", "無料", "App Store 公開中", "全11話"],
  statusLabel: "App Store 正式配信中（Ver 1.0 公開中）",
  statusNote: "iOS / iPadOS 向け無料配信中（Apple ID: 6846773171）｜他5タイトルも順次公開予定",
  previewStats: ["全11話・1話3分", "放置収益システム", "4大シミュレーター内蔵"]
};

/* =========================================================================
 * 新作ゲーム『LUXE AVENUE - Tokyo（リュクス・アベニュー）』特設プロモーション設定
 * ========================================================================= */
window.KAIRI_LUXE_PROMO = {
  name: "LUXE AVENUE - Tokyo",
  jp: "リュクス・アベニュー",
  label: "新作ドット絵ライフ＆裏街ゲーム（Web版 永久稼働中）",
  icon: "assets/series/luxe-avenue.png",
  catch: "表は超高級セレブ街、裏は白熱のサイバー攻防＆遊技場——高精細ドット絵で遊ぶ着せ替え・カプセルガチャ・ZERO-DAY ARENA No.2・PACHINKO PARLOR No.3 を完全収録！",
  features: [
    "高精細ドット絵アバター着せ替え＆2種類のテーマ別カプセルガチャ（GALERIE CAPSULE）",
    "白熱のリアルタイム・ハッカーバトル「ZERO-DAY ARENA No.2」搭載",
    "88台稼働のネオン遊技場「PACHINKO PARLOR No.3」＆秘密の隠し部屋探索"
  ],
  meta: ["Web版（全端末対応・永久稼働）", "Mac App Store（macOS 1.0 審査待ち）", "基本プレイ無料"],
  webUrl: "https://luxe-avenue-tokyo.netlify.app",
  supportUrl: "https://luxe-avenue-tokyo.netlify.app/support.html",
  privacyUrl: "https://luxe-avenue-tokyo.netlify.app/privacy.html",
  appleId: "6848663995",
  statusLabel: "Mac App Store（近日公開 / 審査中）",
  statusNote: "macOS 1.0 審査待ち（公開準備中）｜Apple ID: 6848663995"
};

/* ブランドロゴ（Hg kairi 星図エンブレム） */
window.KAIRI_BRAND_LOGO = "assets/series/hg-kairi-logo.jpg";

/* 各アプリの紹介データ（ポータルのショーケース用・アイコンはポータル内に同梱） */
window.KAIRI_APPS = [
  {
    id: "kairos",
    anchor: "kairos-fx",
    name: "KAIROS FX",
    icon: "assets/series/kairos.png",
    tagline: "FX市場分析・マルチ通貨・損益シミュレーター",
    previewLabel: "APP PREVIEW // 30+通貨 × 9時間足",
    features: [
      "30通貨ペア以上のリアルタイム分析エンジン",
      "9種の時間軸チャート（1分〜月足）",
      "収益カレンダー＆損益シミュレーター"
    ],
    pricing: "基本無料",
    plan: "VIP 月額480円 / 年額3,980円",
    support: "support.html#kairos-fx",
    privacy: "privacy.html",
        snsX: "https://x.com/kairos_fx_lab",
    snsIg: "https://www.instagram.com/kairos_fx_data/",
    snsLabel: "@kairos_fx_lab",
    article: "articles/fx-risk-reward-calculation.html",
    partnerId: "dmm_fx",
    partnerCta: "公開までのおすすめ：DMM FXで取引環境を準備"
  },
  {
    id: "equus",
    anchor: "equus-ai",
    name: "EQUUS AI",
    icon: "assets/series/equus.png",
    tagline: "競馬5大ファクター分析・資金配分シミュレーション",
    previewLabel: "APP PREVIEW // 5大ファクター × ケリー配分",
    features: [
      "5大ファクター（馬場/枠脚質/血統/騎手/ラップ）AI分析",
      "券種別の最適資金配分シミュレーション",
      "指数バー・印・グレードの即時算出"
    ],
    pricing: "基本無料",
    plan: "VIP 月額980円 / 年額7,890円",
    support: "support.html#equus-ai",
    privacy: "privacy.html",
        snsX: "https://x.com/equus_ai_keiba",
    snsIg: "https://www.instagram.com/equus_ai_keiba/",
    snsLabel: "@equus_ai_keiba",
    article: "articles/keiba-expected-value-kelly.html",
    partnerId: "matsui_nisa",
    partnerCta: "公開までのおすすめ：資産運用・投資基礎を無料でチェック"
  },
  {
    id: "striker",
    anchor: "striker-terminal",
    name: "STRIKER TERMINAL",
    icon: "assets/series/striker.png",
    tagline: "サッカーAI勝敗予想・totoマルチ買い最適化",
    previewLabel: "APP PREVIEW // AI勝敗確率 × マルチ最適化",
    features: [
      "toto／mini toto／totoGOAL のAI勝敗・得点予想",
      "マルチ買い最適化オプティマイザー",
      "チーム戦績・フォームの自動反映"
    ],
    pricing: "基本無料",
    plan: "VIP 月額1,280円 / 年額9,800円",
    support: "support.html#striker-terminal",
    privacy: "privacy.html",
        snsX: "https://x.com/striker_toto_ai",
    snsIg: "https://www.instagram.com/striker_toto_ai/",
    snsLabel: "@striker_toto_ai",
    article: "articles/toto-multi-optimization.html",
    partnerId: "skyperfectv",
    partnerCta: "公開までのおすすめ：スカパー！でJリーグ・欧州サッカー観戦"
  },
  {
    id: "crown",
    anchor: "crown-counter",
    name: "CROWN COUNTER",
    icon: "assets/series/crown.png",
    tagline: "30φ設定判別＆小役カウンター",
    previewLabel: "APP PREVIEW // 30φ設定推測 × 収支記録",
    features: [
      "30φ対応の高精度設定判別",
      "小役カウント＆差枚数リアルタイム管理",
      "履歴・収支の自動記録"
    ],
    pricing: "本体980円 買い切り",
    plan: "広告非表示オプション 480円",
    support: "support.html#crown-counter",
    privacy: "privacy.html",
        snsX: "https://x.com/crown_slot30",
    snsIg: "https://www.instagram.com/crown_slot30/",
    snsLabel: "@crown_slot30",
    article: "articles/30phi-okisuro-setting-guide.html",
    partnerId: "rakuten_music",
    partnerCta: "公開までのおすすめ：楽天ミュージック60日間無料キャンペーン"
  }
];
