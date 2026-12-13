/* =========================================================================
 * KAIRI TERMINAL SERIES — 4アプリ ラインナップ設定（一元管理ファイル）
 * -------------------------------------------------------------------------
 * App Store で各アプリが公開されたら、下の APP_STORE_URLS のURLを書き換えるだけで
 * ポータル閲覧者サイト（および各Web版の移行モジュール）の全リンクに一括反映されます。
 * ========================================================================= */

/* ★ここ1箇所を書き換えるだけで4アプリのApp Store URLが一括反映されます★ */
window.APP_STORE_URLS = {
  kairos:  "https://apps.apple.com/jp/search?term=KAIROS%20FX",        // TODO: 公開後 /app/idXXXXXX に差替
  equus:   "https://apps.apple.com/jp/search?term=EQUUS%20AI",         // TODO: 公開後 /app/idXXXXXX に差替
  striker: "https://apps.apple.com/jp/search?term=STRIKER%20TERMINAL", // TODO: 公開後 /app/idXXXXXX に差替
  crown:   "https://apps.apple.com/jp/search?term=CROWN%20COUNTER",    // TODO: 公開後 /app/idXXXXXX に差替
  /* ★『舞台裏のフルレバ芸人』（審査中）★
     公開されたら、下の "" の中に App Store の公開URL（https://apps.apple.com/jp/app/idXXXXXXXXXX）を
     1行貼るだけで、ポータルの特設プロモーション枠が自動で「App Storeでダウンロード」ボタンに切り替わります。 */
  comedian: ""
};

/* =========================================================================
 * 公式エンタメゲーム『舞台裏のフルレバ芸人』特設プロモーション設定
 * -------------------------------------------------------------------------
 * トップページの特設プロモ枠の文言を一元管理。App Store URL は上記
 * APP_STORE_URLS.comedian を参照します（空の間は「審査中」表示）。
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
