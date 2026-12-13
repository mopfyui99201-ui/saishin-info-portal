/* =========================================================================
 * affiliate-config.js — APEX INSIGHT アフィリエイト広告枠 一元管理
 * -------------------------------------------------------------------------
 * ジャンル別の広告スロットをここで管理します。
 * index.html 内の <div class="ad-slot" data-affiliate="スロットID"> が
 * 自動的に「PR（広告）」ラベル付きの広告枠へ置き換わります。
 *
 * 【広告タグの追加方法】
 *   tag に各ASP（DMMアフィリエイト / アクセストレード / A8.net 等）の
 *   発行された広告タグ（HTML/スクリプト）をそのまま貼り付けるだけです。
 *   tag が空のスロットは「準備中」プレースホルダが表示されます。
 * ========================================================================= */
(function () {
  "use strict";

  window.AFFILIATE_SLOTS = {
    /* ---- FX ジャンル ---- */
    fx_dmm_300x250: {
      genre: "fx",
      name: "DMM FX（300×250）",
      size: "300x250",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213622127&wid=001&eno=01&mid=s00000008903001069000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" alt="">'
    },
    fx_dmm_text: {
      genre: "fx",
      name: "DMM FX（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- 競馬ジャンル ---- */
    keiba_access_300x250: {
      genre: "keiba",
      name: "競馬関連サービス（300×250）",
      size: "300x250",
      tag: ""
    },
    keiba_text: {
      genre: "keiba",
      name: "競馬関連サービス（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- サッカー（toto）ジャンル ---- */
    soccer_access_300x250: {
      genre: "soccer",
      name: "スポーツくじ・関連サービス（300×250）",
      size: "300x250",
      tag: ""
    },
    soccer_text: {
      genre: "soccer",
      name: "スポーツ関連サービス（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- パチスロ（30φ）ジャンル ---- */
    slot_access_300x250: {
      genre: "slot",
      name: "エンタメ・グッズ関連（300×250）",
      size: "300x250",
      tag: ""
    },
    slot_text: {
      genre: "slot",
      name: "エンタメ関連サービス（テキスト）",
      size: "text",
      tag: ""
    },
    /* ---- 音楽・サブスク ジャンル ---- */
    music_rakuten_300x250: {
      genre: "music",
      name: "楽天ミュージック（300×250）",
      size: "300x250",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001005000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" alt="">'
    },
    music_text: {
      genre: "music",
      name: "音楽・サブスク関連（テキスト）",
      size: "text",
      tag: ""
    }
  };

  /* =========================================================================
   * ALL_GENRE_ADS — 全ジャンル広告＆サービスカタログ案件配列
   * -------------------------------------------------------------------------
   * 1件追加するだけで #ad-catalog にカテゴリ別カードとして自動整列します。
   *   category : カテゴリ名（同名は同一グループにまとまります）
   *   title    : サービス/案件タイトル
   *   catch    : キャッチコピー（1行）
   *   tag      : ASP発行の広告タグHTML（バナー/テキスト）。空なら準備中表示
   *   url      : 任意。カード下部のリンクボタン先
   *   badge    : 任意。"RECOMMENDED" / "POPULAR" 等の注目バッジ
   * ========================================================================= */
  window.ALL_GENRE_ADS = [
    {
      category: "金融・FX・投資",
      title: "DMM FX",
      service: "dmm_fx",
      catch: "業界トップクラスのスプレッドで初心者も安心。口座開設で取引ツールが充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213622127&wid=001&eno=01&mid=s00000008903001069000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH",
      badge: "RECOMMENDED",
      rank: 1,
      price: "取引手数料 無料",
      feature: "30通貨ペア超・業界最狭水準スプレッド・高機能チャート",
      freebie: "口座開設キャンペーン実施中（詳細は公式サイト）"
    },
    {
      category: "音楽・サブスク",
      title: "楽天ミュージック（スタンダード・基本）",
      service: "rakuten_music",
      catch: "国内最大級の楽曲数を定額で楽しめる音楽ストリーミング。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001005000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP",
      badge: "POPULAR",
      rank: 3,
      price: "月額980円（税込）",
      feature: "7,000万曲以上・オフライン再生・歌詞表示対応",
      freebie: "初回30日間無料トライアル"
    },
    {
      category: "音楽・サブスク",
      title: "楽天ミュージック 60日間無料キャンペーン",
      service: "rakuten_music",
      catch: "60日間無料で楽天ミュージックをフル活用できる期間限定特典。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+609HT" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www21.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001009000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+609HT" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+609HT",
      badge: "RECOMMENDED",
      rank: 2,
      price: "月額980円（税込）",
      feature: "60日間無料＋7,000万曲以上のフル機能",
      freebie: "60日間無料キャンペーン実施中"
    },
    {
      category: "音楽・サブスク",
      title: "楽天ミュージック 3か月分半額ポイント還元",
      service: "rakuten_music",
      catch: "楽天ポイント還元で実質負担を抑えて音楽ライフを充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+601S1" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001008000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+601S1" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+601S1",
      rank: 4,
      price: "月額980円（税込）",
      feature: "楽天ポイント半額還元キャンペーン併用可",
      freebie: "3か月分半額ポイント還元"
    },
    {
      category: "音楽・サブスク",
      title: "楽天ミュージック 5と0がつく日キャンペーン",
      service: "rakuten_music",
      catch: "毎月5日・15日・25日にポイント還元率がアップする定期特典。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61C2P" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001014000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+61C2P" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61C2P",
      price: "月額980円（税込）",
      feature: "5と0がつく日にポイント還元率アップ",
      freebie: "5と0がつく日キャンペーン"
    },
    {
      category: "音楽・サブスク",
      title: "楽天ミュージック 60日間無料＋Nintendoプリカ特典",
      service: "rakuten_music",
      catch: "無料期間に加えNintendoプリカがもらえる注目の特典付きプラン。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61Z81" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001017000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+61Z81" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61Z81",
      price: "月額980円（税込）",
      feature: "60日間無料＋Nintendoプリカ特典付き",
      freebie: "Nintendoプリカプレゼント"
    },
    {
      category: "金融・FX・投資",
      title: "FXスプレッド比較サービス",
      catch: "主要FX会社のスプレッド・スワップを一覧比較。口座選びの参考に。",
      tag: "",
      url: "",
      price: "無料",
      feature: "主要FX会社のスプレッド・スワップを一覧比較",
      freebie: "比較・閲覧は無料"
    },
    {
      category: "公営競技・スポーツ",
      title: "スポーツくじ・toto分析ツール",
      catch: "AI勝敗予想とマルチ買い最適化で回収率アップを狙う。",
      tag: "",
      url: "",
      badge: "POPULAR",
      price: "基本無料",
      feature: "AI勝敗予想・マルチ買い最適化",
      freebie: "基本機能は無料で利用可"
    },
    {
      category: "公営競技・スポーツ",
      title: "競馬データ分析サービス",
      catch: "5大ファクターAI分析と資金配分シミュレーションを搭載。",
      tag: "",
      url: "",
      price: "基本無料",
      feature: "5大ファクターAI分析・資金配分シミュレーション",
      freebie: "基本機能は無料で利用可"
    },
    {
      category: "動画配信・エンタメ",
      title: "動画配信サービス（VOD）",
      catch: "人気ドラマ・映画・アニメが見放題。無料トライアル実施中。",
      tag: "",
      url: "",
      price: "月額1,000円前後〜",
      feature: "見放題作品数が豊富・対応デバイス多数",
      freebie: "無料トライアル実施中"
    },
    {
      category: "動画配信・エンタメ",
      title: "音楽・動画サブスク",
      catch: "月額定額で最新コンテンツを楽しめるサブスクリプション。",
      tag: "",
      url: "",
      price: "月額数百円〜",
      feature: "定額で聴き放題・見放題",
      freebie: "初回無料期間あり"
    },
    {
      category: "通信・暮らし・ショッピング",
      title: "格安SIM・通信サービス",
      catch: "月額料金を大幅削減。データ容量別プランを比較。",
      tag: "",
      url: "",
      price: "月額1,000円台〜",
      feature: "大手キャリアより大幅に安い月額",
      freebie: "乗り換えキャンペーン実施中"
    },
    {
      category: "通信・暮らし・ショッピング",
      title: "ネット通販・ポイント還元",
      catch: "高還元モールやポイントサイト経由でお買い物を節約。",
      tag: "",
      url: "",
      price: "無料",
      feature: "ポイント二重取り・高還元ショップ多数",
      freebie: "登録・利用は無料"
    },
    {
      category: "PC・デジタル",
      title: "PC WRAP（中古パソコン・ゲーミングPC専門店）",
      catch: "中古パソコンからハイエンドゲーミングPC、ゲーミングモニターまで豊富な品揃え。",
      service: "pc_wrap",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+59BVX6+4U56+5ZMCH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213625318&wid=002&eno=01&mid=s00000022569001006000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIPQ1+59BVX6+4U56+5ZMCH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+59BVX6+4U56+5ZMCH",
      badge: "RECOMMENDED",
      price: "中古PC 1万円台〜 / ゲーミングPC 10万円台〜",
      feature: "厳選中古PC・自作PC・周辺機器の専門通販",
      freebie: "初回購入クーポン・送料無料キャンペーン実施"
    },
    {
      category: "ライフ・決済",
      title: "スマホプリペイド（バリエーション1）",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      service: "sumaho_prepaid",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61Z81" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001017000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61Z81" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61Z81",
      price: "都度課金・プリペイド制",
      feature: "スマホ完結・クレカ不要で利用開始",
      freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済",
      title: "スマホプリペイド（バリエーション2）",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      service: "sumaho_prepaid",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+614CX" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001013000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+614CX" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+614CX",
      price: "都度課金・プリペイド制",
      feature: "スマホ完結・クレカ不要で利用開始",
      freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済",
      title: "スマホプリペイド（バリエーション3）",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      service: "sumaho_prepaid",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61JSH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001015000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61JSH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61JSH",
      price: "都度課金・プリペイド制",
      feature: "スマホ完結・クレカ不要で利用開始",
      freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済",
      title: "スマホプリペイド（バリエーション4）",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      service: "sumaho_prepaid",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61C2P" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001014000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61C2P" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61C2P",
      price: "都度課金・プリペイド制",
      feature: "スマホ完結・クレカ不要で利用開始",
      freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済",
      title: "スマホプリペイド（バリエーション5）",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      service: "sumaho_prepaid",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61RI9" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001016000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61RI9" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61RI9",
      price: "都度課金・プリペイド制",
      feature: "スマホ完結・クレカ不要で利用開始",
      freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "PC・デジタル",
      title: "お名前.com（独自ドメイン 国内シェアNo.1）",
      catch: "GMOインターネット運営。独自ドメイン取得・レンタルサーバー・メールまでワンストップ。",
      service: "onamae",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+230NRU+50+2HMT4H" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www21.a8.net/svt/bgt?aid=261213622126&wid=002&eno=01&mid=s00000000018015055000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPPY+230NRU+50+2HMT4H" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPPY+230NRU+50+2HMT4H",
      badge: "RECOMMENDED",
      price: "ドメイン .com 年額1,000円台〜",
      feature: "国内シェアNo.1・豊富なTLD・取得と同時にサーバー設定可",
      freebie: "ドメイン取得キャンペーン・初期費用割引実施中"
    },
    {
      category: "PC・デジタル",
      title: "ExpressVPN（海外通信保護・セキュリティ）",
      catch: "世界200以上のロケーション。暗号化通信で公共Wi-Fiも安心のVPNサービス。",
      service: "expressvpn",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BA1O4A+5JSS+5YZ75" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213625682&wid=002&eno=01&mid=s00000025894001003000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIPQ1+BA1O4A+5JSS+5YZ75" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BA1O4A+5JSS+5YZ75",
      price: "月額1,000円台〜（プランにより変動）",
      feature: "高速・安定接続／ノーログポリシー／最大8台同時接続",
      freebie: "30日間返金保証・割引キャンペーン実施中"
    },
    {
      category: "動画配信・エンタメ",
      title: "スカパー！（スポーツ・サッカー・ライブ中継）",
      catch: "Jリーグ・海外サッカー・映画・ドラマ・アニメまで網羅する衛星・光テレビサービス。",
      service: "skyperfectv",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+6HES1" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213625689&wid=002&eno=01&mid=s00000019447001089000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIPQ1+BE7PCQ+461Y+6HES1" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+6HES1",
      badge: "RECOMMENDED",
      price: "基本プラン 月額4,000円台〜",
      feature: "Jリーグ全試合・欧州サッカー・4K対応・見逃し配信",
      freebie: "2ヶ月間無料キャンペーン実施中"
    },
    {
      category: "動画配信・エンタメ",
      title: "スカパー！（1chから選べる自由プラン・初月0円）",
      catch: "見たいチャンネルだけ選べる自由プラン。初月0円でお試し開始。",
      service: "skyperfectv",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+5ZEMP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www29.a8.net/svt/bgt?aid=261213625689&wid=002&eno=01&mid=s00000019447001005000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BIPQ1+BE7PCQ+461Y+5ZEMP" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+5ZEMP",
      price: "1ch月額1,000円台〜（初月0円）",
      feature: "チャンネル単位で自由に選択・追加・解約が簡単",
      freebie: "初月0円キャンペーン"
    }
  ];

  /* ---- カテゴリ → タブ対応 ---- */
  var TABS = [
    { id: "all", label: "すべて", cats: null },
    { id: "fx", label: "FX・金融", cats: ["金融・FX・投資"] },
    { id: "sports", label: "スポーツ・公営競技", cats: ["公営競技・スポーツ"] },
    { id: "music", label: "音楽・サブスク", cats: ["音楽・サブスク"] },
    { id: "pc", label: "PC・デジタル", cats: ["PC・デジタル"] },
    { id: "pay", label: "ライフ・決済", cats: ["ライフ・決済"] },
    { id: "ent", label: "エンタメ・VOD", cats: ["動画配信・エンタメ"] },
    { id: "life", label: "ライフ・お得情報", cats: ["通信・暮らし・ショッピング", "その他"] }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render() {
    var slots = window.AFFILIATE_SLOTS || {};
    var targets = document.querySelectorAll(".ad-slot[data-affiliate]");
    targets.forEach(function (el) {
      var id = el.getAttribute("data-affiliate");
      var slot = slots[id];
      if (!slot) {
        el.innerHTML = '<div class="ad-frame"><div class="ad-pr">PR（広告）</div>' +
          '<div class="ad-box"><div class="ad-empty">広告枠「' + esc(id) + '」が affiliate-config.js に未定義です</div></div></div>';
        return;
      }
      var inner = slot.tag
        ? '<div class="ad-content">' + slot.tag + '</div>'
        : '<div class="ad-empty"><b>' + esc(slot.name) + '</b><br>広告枠は準備中です<br>' +
          '（affiliate-config.js の tag に広告コードを貼り付けると自動表示されます）</div>';
      el.innerHTML = '<div class="ad-frame"><div class="ad-pr">PR（広告）</div>' +
        '<div class="ad-box size-' + esc(slot.size) + '">' + inner + '</div></div>';
    });
  }

  /* ---- 全ジャンル広告カタログ（#ad-catalog）をタブ付きで生成 ---- */
  function cardHtml(ad, idx) {
    var body = ad.tag
      ? '<div class="ad-body">' + ad.tag + '</div>'
      : '<div class="ad-body"><div class="ad-empty">広告枠は準備中です</div></div>';
    var badges = "";
    if (ad.badge === "RECOMMENDED") badges += '<span class="badge-r">RECOMMENDED</span>';
    if (ad.badge === "POPULAR") badges += '<span class="badge-p">POPULAR</span>';
    var go = ad.url
      ? '<a class="go" href="' + esc(ad.url) + '" target="_blank" rel="nofollow noopener">詳細を見る</a>'
      : "";
    return '<div class="adcat-card" data-track="ad-' + idx + '"' +
      (ad.service ? ' data-service="' + esc(ad.service) + '"' : "") + '>' +
      '<span class="pr">PR（広告）</span>' +
      (badges ? '<span class="badges">' + badges + '</span>' : "") +
      '<h4>' + esc(ad.title) + '</h4>' +
      '<p class="catch">' + esc(ad.catch) + '</p>' +
      body + go + '</div>';
  }

  function gridHtml(tab) {
    var ads = window.ALL_GENRE_ADS || [];
    var order = [], groups = {};
    ads.forEach(function (ad, idx) {
      ad._idx = idx;
      if (tab.cats && tab.cats.indexOf(ad.category || "その他") === -1) return;
      var c = ad.category || "その他";
      if (!groups[c]) { groups[c] = []; order.push(c); }
      groups[c].push(ad);
    });
    var html = "";
    order.forEach(function (cat) {
      html += '<div class="adcat-cat"><h3>' + esc(cat) + '</h3><div class="adcat-grid">';
      groups[cat].forEach(function (ad) { html += cardHtml(ad, ad._idx); });
      html += '</div></div>';
    });
    return html || '<p style="text-align:center;color:#6f7887;font-size:.85rem;padding:30px 0;">このカテゴリの掲載案件は現在準備中です。</p>';
  }

  /* ---- 注目ランキング（rank フィールド持ちを RANK 01〜 で表示） ---- */
  function rankHtml(ads) {
    var ranked = ads.filter(function (a) { return typeof a.rank === "number"; })
      .sort(function (a, b) { return a.rank - b.rank; });
    if (!ranked.length) return "";
    var html = '<div class="rank-grid">' + ranked.map(function (ad) {
      var body = ad.tag
        ? '<div class="ad-body">' + ad.tag + '</div>'
        : '<div class="ad-body"><div class="ad-empty">広告枠は準備中です</div></div>';
      var go = ad.url
        ? '<a class="go" href="' + esc(ad.url) + '" target="_blank" rel="nofollow noopener">詳細を見る</a>'
        : "";
      return '<div class="rank-card" data-track="rank-' + ad.rank + '"' +
        (ad.service ? ' data-service="' + esc(ad.service) + '"' : "") + '>' +
        '<span class="rk">RANK ' + ("0" + ad.rank).slice(-2) + '</span>' +
        '<h4>' + esc(ad.title) + '</h4>' +
        '<p class="catch">' + esc(ad.catch) + '</p>' +
        body + go + '</div>';
    }).join("") + '</div>';
    return '<div class="sec-head" style="margin-bottom:14px;"><h2 style="font-size:1.1rem;">注目ランキング</h2>' +
      '<p>厳選ピックアップ — 比較検討におすすめの案件</p></div>' + html;
  }

  /* ---- 比較マトリクス表（price/feature/freebie を持つ案件を一覧比較） ---- */
  function matrixHtml(ads) {
    var rows = ads.filter(function (a) { return a.price || a.feature || a.freebie; });
    if (!rows.length) return "";
    var html = '<div class="matrix-wrap"><table class="matrix"><thead><tr>' +
      '<th>サービス</th><th>カテゴリ</th><th>料金・価格</th><th>主な特徴</th><th>無料特典・キャンペーン</th><th>リンク</th>' +
      '</tr></thead><tbody>';
    rows.forEach(function (ad) {
      var rk = typeof ad.rank === "number" ? '<span class="rk-mini">RANK ' + ("0" + ad.rank).slice(-2) + '</span>' : "";
      var go = ad.url
        ? '<a class="mx-go" href="' + esc(ad.url) + '" target="_blank" rel="nofollow noopener">公式サイト ▸</a>'
        : '<span style="color:#5b6472;">準備中</span>';
      html += '<tr' + (ad.service ? ' data-service="' + esc(ad.service) + '"' : "") + '><td class="svc">' + rk + esc(ad.title) +
        '<span class="pr-m">PR（広告）</span></td>' +
        '<td>' + esc(ad.category || "その他") + '</td>' +
        '<td>' + esc(ad.price || "—") + '</td>' +
        '<td>' + esc(ad.feature || "—") + '</td>' +
        '<td>' + esc(ad.freebie || "—") + '</td>' +
        '<td>' + go + '</td></tr>';
    });
    html += '</tbody></table></div>';
    return '<div class="sec-head" style="margin-bottom:14px;"><h2 style="font-size:1.1rem;">比較マトリクス</h2>' +
      '<p>料金・特徴・無料特典を一覧で比較 — ぴったりのサービスが見つかります</p></div>' + html;
  }

  function renderCatalog() {
    var mount = document.getElementById("ad-catalog");
    var ads = window.ALL_GENRE_ADS || [];
    if (!mount || !ads.length) return;

    var tabsHtml = '<div class="adcat-tabs">' + TABS.map(function (t) {
      return '<button class="adcat-tab' + (t.id === "all" ? " active" : "") + '" data-tab="' + t.id + '">' + esc(t.label) + '</button>';
    }).join("") + '</div>';
    var body = document.createElement("div");
    body.id = "adcat-body";
    body.innerHTML = gridHtml(TABS[0]);
    var head = document.createElement("div");
    head.innerHTML = rankHtml(ads) + matrixHtml(ads);
    var tabsWrap = document.createElement("div");
    tabsWrap.innerHTML = tabsHtml;
    mount.innerHTML = "";
    mount.appendChild(head);
    mount.appendChild(tabsWrap);
    mount.appendChild(body);

    mount.querySelectorAll(".adcat-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mount.querySelectorAll(".adcat-tab").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var tab = TABS.filter(function (t) { return t.id === btn.getAttribute("data-tab"); })[0];
        body.innerHTML = gridHtml(tab);
      });
    });
  }

  function boot() { render(); renderCatalog(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
