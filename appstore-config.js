/* =========================================================================
 * KAIRI APPS — App Store 直リンク「一元管理」ファイル（全9アプリ）
 * =========================================================================
 *  [IMPORTANT] 審査通過後にやることは、たった1つ [IMPORTANT]
 *  ─────────────────────────────────────────────
 *  下の KAIRI_APPS_META の該当アプリの  appleId: ""  に、
 *  App Store の「10桁のApple ID」を貼るだけ。
 * 例)  appleId: "6478123456",
 *  → ポータル内の該当ボタンが自動で
 *   https://apps.apple.com/jp/app/id6478123456
 *   へ切り替わり、表記が
 *   「App Storeでダウンロード（無料 / 公開中）」になります。
 *  appleId が空欄の間は「App Store 審査中（近日公開）」を表示し、
 *  安全に fallbackUrl へ誘導します。
 *  ※ appleId が未入力でも、url に App Store のフルURL
 *  （例: https://apps.apple.com/jp/app/id6478123456 や検索URL）を入れると
 *  そちらが優先して使用されます（AETHER COMMAND の一括反映が自動で入稿）。
 * ========================================================================= */

/* ここ1箇所を書き換えるだけで全9アプリの App Store リンクが一括反映されます */
window.KAIRI_APPS_META = {
  /* 1. 『舞台裏のフルレバ芸人』（広告塔ゲームアプリ / Bundle ID: com.kairi.comedianprobability / iOS / macOS 両対応・App Store / Mac App Store 配信中 / Apple ID: 6846773171） */
  comedian: { appleId: "6846773171", url: "https://apps.apple.com/jp/app/id6846773171", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#comedian-promo" },
  /* 2. 『LUXE AVENUE - Tokyo』（超高級セレブ街ドット絵ライフ・シミュレーション / Apple ID: 6848663995 / macOS 1.0 審査待ち） */
  luxe:   { appleId: "", url: "", pendingAppleId: "6848663995", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/apps/luxe-avenue.html" },
  /* 3. 『KAIROS FX』（FX分析ツール / Bundle ID: com.kairi.kairosfx / Apple ID: 6846342943 / iOS 1.0 公開中・macOS 1.0 審査待ち） */
  kairos: { appleId: "6846342943", url: "https://apps.apple.com/jp/app/id6846342943", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#kairos-fx" },
  /* 4. 『EQUUS AI』（競馬データ分析） */
  equus:  { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#equus-ai" },
  /* 5. 『STRIKER TERMINAL』（toto・サッカー分析） */
  striker:  { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#striker-terminal" },
  /* 6. 『CROWN COUNTER』（スロット設定判別＆小役カウンター） */
  crown:  { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/#crown-counter" },
  /* 7. 『水上のSLIT〜賞金王への航跡〜』（超本格ボートレース育成RPG / Bundle ID: com.kairi.suijounoslit.ios / Apple ID: 6849536401 / iOS / macOS 配信中） */
  slit:   { appleId: "6849536401", url: "https://apps.apple.com/jp/app/id6849536401", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/apps/suijo-no-slit.html" },
  /* 8. 『銀輪のSPRINT〜KEIRINグランプリへの軌跡〜』（超本格競輪育成＆全国43競輪場AI予想RPG / Release Preview） */
  ginrin: { appleId: "", url: "", fallbackUrl: "https://mopfyui99201-ui.github.io/saishin-info-portal/apps/ginrin-sprint.html" },
  /* 9. 『舞台裏のフルレバ芸人 〜ラスベガス編〜』（コメディ×サバイバル×本場カジノ＆海外ハイレバFX / iOS版 App Store 配信中 / Apple ID: 6854121208） */
  comedianVegas: { appleId: "6854121208", url: "https://apps.apple.com/jp/app/id6854121208", fallbackUrl: "https://portal.kairi-solutions.com/apps/comedian-vegas.html" }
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
 * live=true  … App Store 公開中（href = 直リンク）
 * live=false … 審査中（href = fallbackUrl へ安全誘導）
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
  label: url ? "App Storeでダウンロード（公開中）" : "App Store 正式版へ移行準備中"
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
  label: "第1弾 iOS / macOS 両対応（App Store / Mac App Store 無料配信中）",
  icon: "assets/series/comedian-icon.png",
  catch: "感覚ではなく期待値で勝て――売れないお笑いコンビが『データ分析』で頂点を目指す人生逆転シミュレーション！",
  features: [
  "全11話の熱い漫才ストーリー",
  "放置収益対応（アプリを閉じている間も笑いが貯まる）",
  "チャート分析・小役カウンター・競馬展開・試合戦術の4大シミュレーション搭載"
  ],
  meta: ["iOS / iPadOS / macOS 両対応", "無料", "App Store / Mac App Store 配信中", "全11話"],
  statusLabel: "iOS / macOS 両対応（App Store / Mac App Store 配信中・Ver 1.0）",
  statusNote: "iPhone / iPad に加え Mac App Store からも無料ダウンロード可能（Apple ID: 6846773171）｜全9タイトル体制で順次公開中",
  previewStats: ["全11話・1話3分", "放置収益システム", "4大シミュレーター内蔵"]
};

/* =========================================================================
 * 新作ゲーム『LUXE AVENUE - Tokyo（リュクス・アベニュー）』特設プロモーション設定
 * ========================================================================= */
window.KAIRI_LUXE_PROMO = {
  name: "LUXE AVENUE - Tokyo",
  jp: "リュクス・アベニュー",
  label: "新作ドット絵ライフ＆裏街ゲーム（Web版 公開中・PC/スマホ対応）",
  icon: "assets/series/luxe-avenue.png",
  mobileNotice: "Webブラウザ版 今すぐプレイ可能（PC・iPhoneスマホ対応）",
  catch: "表は超高級セレブ街、裏は白熱のサイバー攻防＆遊技場——高精細ドット絵で遊ぶ着せ替え・カプセルガチャ・ZERO-DAY ARENA No.2・PACHINKO PARLOR No.3 を完全収録！",
  features: [
  "高精細ドット絵アバター着せ替え＆2種類のテーマ別カプセルガチャ（GALERIE CAPSULE）",
  "白熱のリアルタイム・ハッカーバトル「ZERO-DAY ARENA No.2」搭載",
  "88台稼働のネオン遊技場「PACHINKO PARLOR No.3」＆秘密の隠し部屋探索"
  ],
  meta: ["Webブラウザ版（PC・iPhoneスマホ対応）", "PC（macOS）アプリ版 近日公開", "基本プレイ無料"],
  webUrl: "https://luxe-avenue-tokyo.vercel.app/",
  supportUrl: "https://luxe-avenue-tokyo.vercel.app/support.html",
  privacyUrl: "https://luxe-avenue-tokyo.vercel.app/privacy.html",
  appleId: "6848663995",
  statusLabel: "PC（macOS）アプリ版：近日公開予定（Coming Soon）",
  statusNote: "PC（macOS）アプリ版 近日公開予定｜Apple ID: 6848663995"
};

/* =========================================================================
 * 新作アプリ『水上のSLIT〜賞金王への航跡〜』特設プロモーション設定
 * ========================================================================= */
window.KAIRI_SLIT_PROMO = {
  name: "水上のSLIT〜賞金王への航跡〜",
  label: "iOS / macOS 両対応（App Store / Mac App Store 配信中）",
  icon: "assets/series/suijo-no-slit.png",
  catch: "コンマ01秒のスリットに人生を賭けろ！整備・予想・リアル物理レースが融合した、超本格ボートレース育成RPG。",
  overview: "実際のボートレース（競艇）のルール・物理演算・選手生活をドット絵の世界で徹底再現した本格シミュレーション＆育成RPG。新人レーサーとして頂点の「賞金王（SGグランプリ制覇）」を目指す【レーサーモード】と、自己学習するAI予想屋「辰っちゃん」と共に展開を読み解き舟券で一攫千金を狙う【レース予想モード】の2つの楽しみ方が融合。",
  features: [
  "本物のボートレースを完全再現したリアル物理＆整備システム（気温・水温・風速を読むプロペラ叩き、チルト角度 -0.5°〜+3.0°、部品交換、大時計0.01秒勝負とフライングF休み、イン逃げ・差し・まくり・まくり差し・引き波キャビテーション演算）",
  "現実レベルの分析＆自己学習する「AI予想屋・辰っちゃん」（展示タイム4種・モーター2連率・平均ST・風向風速・進入予想を多変量解析し、レース結果から学習進化する3連単・期待値ロジック）",
  "4つの広大なエリアとリアルな選手宿舎ライフ（「選手宿舎」「整備場」「競艇場ピット・水面」「一般スタンド・舟券場」探索、体力・睡眠不足度・入浴経過日数管理＆3日未入浴でハエが湧くリアル仕様）",
  "半年ごとの級別審査＆グレード制覇ロード（B2→B1→A2→A1昇格、一般戦〜G3〜G2〜G1〜年末頂上決戦「SGグランプリ」制覇）"
  ],
  meta: ["iOS / macOS 両対応（配信中・Ver 1.0）", "App Store / Mac App Store", "基本プレイ無料", "レーサー育成 × AI舟券予想"],
  previews: [
  { src: "assets/series/suijo-slit-race.jpg", cap: "0.01秒大時計＆リアル物理レース" },
  { src: "assets/series/suijo-slit-garage.jpg", cap: "プロペラ叩き＆チルト整備場" },
  { src: "assets/series/suijo-slit-tatsu.jpg", cap: "自己学習型AI予想屋・辰っちゃん" },
  { src: "assets/series/suijo-slit-dorm.jpg", cap: "4大エリア＆リアル選手宿舎ライフ" }
  ],
  statusLabel: "iOS / macOS 両対応（App Store / Mac App Store 無料配信中・Ver 1.0）",
  statusNote: "iPhone / iPad に加え Mac App Store からも無料ダウンロード可能（Apple ID: 6849536401）"
};

/* =========================================================================
 * 新作アプリ『銀輪のSPRINT〜KEIRINグランプリへの軌跡〜』特設プロモーション設定
 * ========================================================================= */
window.KAIRI_GINRIN_PROMO = {
  name: "銀輪のSPRINT〜KEIRINグランプリへの軌跡〜",
  label: "COMING SOON // App Store 近日公開予定",
  icon: "assets/series/ginrin-sprint.png",
  iconWebp: "assets/series/ginrin-sprint.webp",
  catch: "打鐘（ジャン）が鳴れば、勝負は1周半の極限スプリント——NJS規格フレーム・9車立てライン戦術・全国43競輪場自己学習AI予想ロボット搭載の超本格競輪育成RPG。",
  overview: "養成所卒業（A級3班）からKEIRINグランプリ制覇・赤パンツ「S級S班」を目指す【レーサー育成モード】と、ゲーム内レースとは完全分離した【現実競輪専用・全国43競輪場自己学習AI予想ロボット（全機能開放）】が融合した本格シミュレーションRPG。",
  features: [
  "NJS規格フレーム＆全26種パーツ整備・ギア比調整（クロモリ／チタンハイブリッドフレーム、大ギア・小ギアの黄金比セッティング、シームレスタイヤ・クランク・スキル18種で脚質を極める）",
  "9車立てライン戦術＆リアル物理バンクレース（333m／400m／500mカント特性、先行・捲り・差し・ブロック接触、打鐘からの1周半スプリントをリアル物理演算）",
  "全国43競輪場対応「現実競輪専用・自己学習AI予想ロボット」（バンク直線長・カント・風向・ライン構成・選手スコアを多変量解析し、1R〜12R全着順から学習進化・3連単EV期待値を即時算出）",
  "A3→A2→A1→S2→S1→赤パンツ「S級S班」昇格ロード（F2〜F1〜G3〜G2〜G1〜年末頂上決戦「KEIRINグランプリ」制覇＆6大エリアのリアル選手宿舎ライフ）"
  ],
  meta: ["iOS / macOS（予定）", "基本プレイ無料（予定）", "Coming Soon", "NJS整備 × 9車ライン戦術 × 43競輪場AI予想"],
  previews: [
  { src: "assets/series/ginrin-sprint-race.jpg", cap: "9車立てライン戦術＆誘導員付きバンクレース" },
  { src: "assets/series/ginrin-sprint-garage.jpg", cap: "NJS規格フレーム＆全26種パーツ整備" },
  { src: "assets/series/ginrin-sprint-ai.jpg", cap: "全国43競輪場・自己学習AI予想ロボット" },
  { src: "assets/series/ginrin-sprint-dorm.jpg", cap: "タイトル画面＆赤パンツSS班への軌跡" }
  ],
  statusLabel: "COMING SOON // App Store 近日公開予定",
  statusNote: "App Store 近日リリースに向けて最終調整中｜公開速報は公式X（@toppoki_pick）でお届けします"
};

/* =========================================================================
 * 新作アプリ『舞台裏のフルレバ芸人 〜ラスベガス編〜』特設プロモーション設定
 * ========================================================================= */
window.KAIRI_COMEDIAN_VEGAS_PROMO = {
  name: "舞台裏のフルレバ芸人 〜ラスベガス編〜",
  label: "配信中（App Store）// iOS版 無料配信開始",
  icon: "assets/series/comedian-vegas.png",
  iconWebp: "assets/series/comedian-vegas.webp",
  videoUrl: "assets/media/vegas_sns_promo_60s.mp4",
  poster: "assets/series/vegas-promo-poster.jpg",
  catch: "一文無しから海外オーディション頂点へ——コメディ×サバイバル×本場カジノ＆海外ハイレバFXが融合した人生逆転シミュレーション（全10種以上のマルチエンディング搭載）！",
  overview: "舞台は日本から夢と狂気のラスベガスへ。昼は路上・海外オーディション『STAR CROWN STAGE』の漫才バトルで会場を沸かせ、夜は本場カジノ＆最大1000倍の海外ハイレバFXで勝負。家賃・空腹・睡眠・衣装まで管理しながら全10種以上の結末を掴み取れ！",
  features: [
  "海外オーディション『STAR CROWN STAGE』頂点を目指す本格漫才バトル＆空気読みコンボ",
  "家賃・空腹・睡眠・健康・衣装までリアルに管理する一文無しサバイバル生活",
  "本場カジノ（スロット・ダービー・スポーツブック）＆海外ハイレバFX最大1000倍シミュレーション",
  "ハッピーエンドから衝撃のバッドエンドまで全10種以上のマルチエンディング＆エンディング図鑑"
  ],
  meta: ["iOS版 App Store 配信中", "無料ダウンロード", "全10種以上のマルチエンディング", "コメディ × サバイバル × カジノ＆FX"],
  previews: [
  { src: "assets/series/comedian-vegas-01.jpg", cap: "ネオン輝くラスベガスのメインビジュアル" },
  { src: "assets/series/comedian-vegas-02.jpg", cap: "ボケ×ツッコミの海外オーディション漫才バトル" },
  { src: "assets/series/comedian-vegas-03.jpg", cap: "一文無しからの生活・サバイバル＆衣装管理" },
  { src: "assets/series/comedian-vegas-04.jpg", cap: "本場カジノ＆最大1000倍・海外ハイレバFX" },
  { src: "assets/series/comedian-vegas-05.jpg", cap: "全10種以上のマルチエンディング＆図鑑" }
  ],
  statusLabel: "配信中（App Store） / iOS版 App Store 無料配信中（Apple ID: 6854121208）",
  statusNote: "App Storeにて無料ダウンロード可能（Apple ID: 6854121208）｜1分プロモ動画公開中"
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
