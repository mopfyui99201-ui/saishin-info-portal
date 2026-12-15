/* =========================================================================
 * affiliate-config.js — APEX INSIGHT アフィリエイト広告枠 一元管理
 * -------------------------------------------------------------------------
 * ・window.AFFILIATE_SLOTS : <div class="ad-slot" data-affiliate="ID"> を広告枠化
 * ・window.ALL_GENRE_ADS   : #ad-catalog のカタログ案件（カテゴリ別に自動整列）
 * ・window.APEX_AD_UI      : アイコン/CTA/重複統合の共通レンダラ（affiliate-auto.js と共用）
 *
 * 【1件追加するだけでOK】
 *   category/title/catch/tag/url に加え、
 *   domain（公式ドメイン）/ init（ロゴ取れない時の頭文字）/ cta（CTA文言）/
 *   campaign（複数キャンペーンの特典タグ）/ service（重複統合キー）を任意で付与。
 *   → ブランドアイコンはGoogle S2 Faviconから高解像度取得し、
 *     失敗時はジャンル別イニシャルバッジを自動表示。重複は自動統合されます。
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
    /* ---- 音楽・サブスク ジャンル ---- */
    music_rakuten_300x250: {
      genre: "music",
      name: "楽天ミュージック（300×250）",
      size: "300x250",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001005000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" alt="">'
    }
  };

  /* =========================================================================
   * ALL_GENRE_ADS — 全ジャンル広告＆サービスカタログ案件配列
   *   category : カテゴリ名（同名は同一グループにまとまります）
   *   url      : カード下部CTAの飛び先（アフィリエイトリンク）
   *   domain   : 公式ドメイン（ブランドアイコン取得に使用）
   *   init     : アイコン取得失敗時のイニシャル/略号
   *   cta      : CTAボタン文言
   *   campaign : 複数キャンペーン統合時の特典タグ
   * ========================================================================= */
  window.ALL_GENRE_ADS = [
    {
      category: "金融・FX・投資", title: "DMM FX", service: "dmm_fx",
      catch: "業界トップクラスのスプレッドで初心者も安心。口座開設で取引ツールが充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213622127&wid=001&eno=01&mid=s00000008903001069000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPPY+23M2LU+1WP2+6D4GH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPPY+23M2LU+1WP2+6D4GH",
      domain: "fx.dmm.com", init: "DMM", cta: "無料で口座開設する", campaign: "口座開設キャンペーン",
      badge: "RECOMMENDED", rank: 1,
      price: "取引手数料 無料",
      feature: "30通貨ペア超・業界最狭水準スプレッド・高機能チャート",
      freebie: "口座開設キャンペーン実施中（詳細は公式サイト）"
    },
    {
      category: "金融・FX・投資", title: "松井証券 iDeCo", service: "matsui_ideco",
      catch: "口座管理手数料無料のiDeCo。豊富な投資信託ラインナップで老後資金を準備。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5RSBOA+3XCC+BYT9D" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213625349&wid=002&eno=01&mid=s00000018318002010000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIPQ1+5RSBOA+3XCC+BYT9D" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5RSBOA+3XCC+BYT9D",
      domain: "matsui.co.jp", init: "松井", cta: "iDeCoを始める", campaign: "iDeCo",
      rank: 5, price: "口座管理手数料 無料",
      feature: "iDeCo取扱ファンド多数・ネットで手続き完結・ロボアド相談可",
      freebie: "口座開設キャンペーン実施中（詳細は公式サイト）"
    },
    {
      category: "金融・FX・投資", title: "松井証券 株式取引", service: "matsui_kabu",
      catch: "現物株は約定代金に応じた手数料体系。1日定額プランでコストを抑えたい方向け。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5SDRA2+3XCC+6CWQP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261213625350&wid=002&eno=01&mid=s00000018318001068000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIPQ1+5SDRA2+3XCC+6CWQP" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5SDRA2+3XCC+6CWQP",
      domain: "matsui.co.jp", init: "松井", cta: "口座開設を申し込む", campaign: "株式取引",
      rank: 6, price: "現物株 手数料は約定代金に応じた体系",
      feature: "1日定額プランあり・信用取引・IPO取扱も充実",
      freebie: "口座開設キャンペーン実施中（詳細は公式サイト）"
    },
    {
      category: "金融・FX・投資", title: "松井証券 新NISA", service: "matsui_nisa",
      catch: "新NISAの成長投資枠・つみたて投資枠に対応。低コスト投信で長期積立を。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5SDRA2+3XCC+6L9O1" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www26.a8.net/svt/bgt?aid=261213625350&wid=002&eno=01&mid=s00000018318001107000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BIPQ1+5SDRA2+3XCC+6L9O1" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5SDRA2+3XCC+6L9O1",
      domain: "matsui.co.jp", init: "松井", cta: "新NISAを始める", campaign: "新NISA",
      rank: 7, price: "NISA口座管理手数料 無料",
      feature: "つみたて投資枠・成長投資枠の両方に対応・低コスト投信が豊富",
      freebie: "口座開設キャンペーン実施中（詳細は公式サイト）"
    },
    {
      category: "音楽・サブスク", title: "楽天ミュージック", service: "rakuten_music",
      catch: "7,000万曲以上を定額で楽しめる音楽ストリーミング。今なら無料期間の特典が充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+609HT" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www21.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001009000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+609HT" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+609HT",
      domain: "music.rakuten.co.jp", init: "楽", cta: "60日間無料で試す", campaign: "60日間無料",
      badge: "RECOMMENDED", rank: 2, price: "月額980円（税込）",
      feature: "60日間無料＋7,000万曲以上のフル機能",
      freebie: "60日間無料キャンペーン実施中"
    },
    {
      category: "音楽・サブスク", title: "楽天ミュージック（スタンダード・基本）", service: "rakuten_music",
      catch: "国内最大級の楽曲数を定額で楽しめるスタンダードプラン。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001005000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+5ZEMP",
      domain: "music.rakuten.co.jp", init: "楽", cta: "無料トライアルを試す", campaign: "スタンダード（初回30日無料）",
      badge: "POPULAR", rank: 3, price: "月額980円（税込）",
      feature: "7,000万曲以上・オフライン再生・歌詞表示対応",
      freebie: "初回30日間無料トライアル"
    },
    {
      category: "音楽・サブスク", title: "楽天ミュージック 3か月分半額ポイント還元", service: "rakuten_music",
      catch: "楽天ポイント還元で実質負担を抑えて音楽ライフを充実。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+601S1" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001008000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+601S1" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+601S1",
      domain: "music.rakuten.co.jp", init: "楽", cta: "詳細・キャンペーンを見る", campaign: "3か月分半額還元",
      rank: 4, price: "月額980円（税込）",
      feature: "楽天ポイント半額還元キャンペーン併用可", freebie: "3か月分半額ポイント還元"
    },
    {
      category: "音楽・サブスク", title: "楽天ミュージック 5と0がつく日キャンペーン", service: "rakuten_music",
      catch: "毎月5日・15日・25日にポイント還元率がアップする定期特典。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61C2P" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001014000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+61C2P" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61C2P",
      domain: "music.rakuten.co.jp", init: "楽", cta: "詳細・キャンペーンを見る", campaign: "5と0のつく日 還元UP",
      price: "月額980円（税込）", feature: "5と0がつく日にポイント還元率アップ", freebie: "5と0がつく日キャンペーン"
    },
    {
      category: "音楽・サブスク", title: "楽天ミュージック 60日間無料＋Nintendoプリカ特典", service: "rakuten_music",
      catch: "無料期間に加えNintendoプリカがもらえる注目の特典付きプラン。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61Z81" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213624678&wid=002&eno=01&mid=s00000027553001017000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIPQ0+B7NXP6+5WLM+61Z81" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ0+B7NXP6+5WLM+61Z81",
      domain: "music.rakuten.co.jp", init: "楽", cta: "詳細・キャンペーンを見る", campaign: "Nintendoプリカ特典",
      price: "月額980円（税込）", feature: "60日間無料＋Nintendoプリカ特典付き", freebie: "Nintendoプリカプレゼント"
    },
    {
      category: "PC・デジタル", title: "PC WRAP（中古パソコン・ゲーミングPC専門店）", service: "pc_wrap",
      catch: "中古パソコンからハイエンドゲーミングPC、モニターまで豊富な品揃え。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+59BVX6+4U56+5ZMCH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www27.a8.net/svt/bgt?aid=261213625318&wid=002&eno=01&mid=s00000022569001006000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIPQ1+59BVX6+4U56+5ZMCH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+59BVX6+4U56+5ZMCH",
      domain: "pcwrap.jp", init: "PC", cta: "商品ラインナップを見る", campaign: "PC購入クーポン",
      badge: "RECOMMENDED", price: "中古PC 1万円台〜 / ゲーミングPC 10万円台〜",
      feature: "厳選中古PC・自作PC・周辺機器の専門通販", freebie: "初回購入クーポン・送料無料キャンペーン実施"
    },
    {
      category: "ライフ・決済", title: "スマホプリペイド", service: "sumaho_prepaid",
      catch: "スマホでかんたん購入できるプリペイド型サービス。クレカ不要で利用開始。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61Z81" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001017000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61Z81" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61Z81",
      domain: "a8.net", init: "PR", cta: "詳細をチェックする", campaign: "プラン1（初回特典）",
      price: "都度課金・プリペイド制", feature: "スマホ完結・クレカ不要で利用開始", freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済", title: "スマホプリペイド（バリエーション2）", service: "sumaho_prepaid",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+614CX" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001013000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+614CX" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+614CX",
      domain: "a8.net", init: "PR", cta: "詳細をチェックする", campaign: "プラン2（初回特典）",
      price: "都度課金・プリペイド制", feature: "スマホ完結・クレカ不要で利用開始", freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済", title: "スマホプリペイド（バリエーション3）", service: "sumaho_prepaid",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61JSH" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001015000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61JSH" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61JSH",
      domain: "a8.net", init: "PR", cta: "詳細をチェックする", campaign: "プラン3（初回特典）",
      price: "都度課金・プリペイド制", feature: "スマホ完結・クレカ不要で利用開始", freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済", title: "スマホプリペイド（バリエーション4）", service: "sumaho_prepaid",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61C2P" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001014000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61C2P" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61C2P",
      domain: "a8.net", init: "PR", cta: "詳細をチェックする", campaign: "プラン4（初回特典）",
      price: "都度課金・プリペイド制", feature: "スマホ完結・クレカ不要で利用開始", freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "ライフ・決済", title: "スマホプリペイド（バリエーション5）", service: "sumaho_prepaid",
      catch: "スマホでかんたん購入できるプリペイド型サービス。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61RI9" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=261213625357&wid=002&eno=01&mid=s00000025786001016000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BIPQ1+5WJSII+5IYS+61RI9" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+5WJSII+5IYS+61RI9",
      domain: "a8.net", init: "PR", cta: "詳細をチェックする", campaign: "プラン5（初回特典）",
      price: "都度課金・プリペイド制", feature: "スマホ完結・クレカ不要で利用開始", freebie: "初回特典・キャンペーン実施中"
    },
    {
      category: "PC・デジタル", title: "お名前.com（独自ドメイン 国内シェアNo.1）", service: "onamae",
      catch: "GMOインターネット運営。独自ドメイン取得・サーバー・メールまでワンストップ。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPPY+230NRU+50+2HMT4H" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www21.a8.net/svt/bgt?aid=261213622126&wid=002&eno=01&mid=s00000000018015055000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIPPY+230NRU+50+2HMT4H" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPPY+230NRU+50+2HMT4H",
      domain: "onamae.com", init: "お名", cta: "ドメインを取得する", campaign: "独自ドメイン取得",
      badge: "RECOMMENDED", price: "ドメイン .com 年額1,000円台〜",
      feature: "国内シェアNo.1・豊富なTLD・取得と同時にサーバー設定可", freebie: "ドメイン取得キャンペーン・初期費用割引実施中"
    },
    {
      category: "PC・デジタル", title: "ExpressVPN（海外通信保護・セキュリティ）", service: "expressvpn",
      catch: "世界200以上のロケーション。暗号化通信で公共Wi-Fiも安心のVPNサービス。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BA1O4A+5JSS+5YZ75" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213625682&wid=002&eno=01&mid=s00000025894001003000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BIPQ1+BA1O4A+5JSS+5YZ75" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BA1O4A+5JSS+5YZ75",
      domain: "expressvpn.com", init: "VPN", cta: "30日返金保証で試す", campaign: "30日間返金保証",
      price: "月額1,000円台〜（プランにより変動）",
      feature: "高速・安定接続／ノーログポリシー／最大8台同時接続", freebie: "30日間返金保証・割引キャンペーン実施中"
    },
    {
      category: "動画配信・エンタメ", title: "スカパー！（スポーツ・サッカー・ライブ中継）", service: "skyperfectv",
      catch: "Jリーグ・海外サッカー・映画・ドラマ・アニメまで網羅する衛星・光テレビサービス。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+6HES1" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www23.a8.net/svt/bgt?aid=261213625689&wid=002&eno=01&mid=s00000019447001089000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BIPQ1+BE7PCQ+461Y+6HES1" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+6HES1",
      domain: "skyperfectv.co.jp", init: "スカ", cta: "2ヶ月無料で視聴する", campaign: "2ヶ月間無料",
      badge: "RECOMMENDED", price: "基本プラン 月額4,000円台〜",
      feature: "Jリーグ全試合・欧州サッカー・4K対応・見逃し配信", freebie: "2ヶ月間無料キャンペーン実施中"
    },
    {
      category: "動画配信・エンタメ", title: "スカパー！（1chから選べる自由プラン・初月0円）", service: "skyperfectv",
      catch: "見たいチャンネルだけ選べる自由プラン。初月0円でお試し開始。",
      tag: '<a href="https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+5ZEMP" rel="nofollow">\n<img border="0" width="300" height="250" alt="" src="https://www29.a8.net/svt/bgt?aid=261213625689&wid=002&eno=01&mid=s00000019447001005000&mc=1"></a>\n<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BIPQ1+BE7PCQ+461Y+5ZEMP" alt="">',
      url: "https://px.a8.net/svt/ejp?a8mat=4BIPQ1+BE7PCQ+461Y+5ZEMP",
      domain: "skyperfectv.co.jp", init: "スカ", cta: "初月0円プランを見る", campaign: "初月0円 自由プラン",
      price: "1ch月額1,000円台〜（初月0円）",
      feature: "チャンネル単位で自由に選択・追加・解約が簡単", freebie: "初月0円キャンペーン"
    }
  ];

  /* ---- カテゴリ → タブ対応 ---- */
  var TABS = [
    { id: "all", label: "すべて", cats: null },
    { id: "fx", label: "金融・FX・証券", cats: ["金融・FX・投資"] },
    { id: "ent", label: "スポーツ・エンタメ", cats: ["動画配信・エンタメ", "ライフ・決済"] },
    { id: "music", label: "音楽・サブスク", cats: ["音楽・サブスク"] },
    { id: "pc", label: "PC・通信", cats: ["PC・デジタル"] }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---- ブランドアイコン：Google S2 Favicon（高解像度）＋失敗時は頭文字バッジ ---- */
  function favicon(domain) {
    return "https://www.google.com/s2/favicons?domain=" +
      encodeURIComponent(domain || "example.com") + "&sz=128";
  }
  function brandHtml(ad) {
    var init = ad.init || String(ad.title || "?").slice(0, 2);
    var img = ad.domain
      ? '<img class="bk-img" src="' + esc(favicon(ad.domain)) + '" alt="" loading="lazy" onerror="this.remove()">'
      : "";
    return '<span class="bk" aria-hidden="true"><span class="bk-fb">' + esc(init) + "</span>" + img + "</span>";
  }

  /* ---- 上品なゴールドCTA（光沢アニメ＋矢印） ---- */
  function ctaHtml(ad, label) {
    if (!ad || !ad.url) return "";
    var txt = label || ad.cta || "詳細・キャンペーンを見る";
    return '<a class="cta-gold" href="' + esc(ad.url) +
      '" target="_blank" rel="noopener noreferrer">' + esc(txt) +
      ' <span class="cta-arrow">\u2192</span></a>';
  }

  /* ---- 重複統合：service 単位で1枚の代表カードに集約（特典は特典タグへ） ---- */
  function score(a) {
    var s = a.badge === "RECOMMENDED" ? 100 : a.badge === "POPULAR" ? 60 : 0;
    if (typeof a.rank === "number") s += (60 - a.rank);
    return s;
  }
  function dedupe(ads) {
    var order = [], groups = {};
    ads.forEach(function (a) {
      if (!a) return;
      var key = a.service || a.title;
      if (!groups[key]) { groups[key] = { items: [] }; order.push(key); }
      groups[key].items.push(a);
    });
    return order.map(function (key) {
      var items = groups[key].items, rep = items[0], i;
      for (i = 1; i < items.length; i++) { if (score(items[i]) > score(rep)) rep = items[i]; }
      var merged = {}, k;
      for (k in rep) { if (Object.prototype.hasOwnProperty.call(rep, k)) merged[k] = rep[k]; }
      merged.campaigns = items.map(function (it) { return { label: it.campaign || it.title, url: it.url }; });
      merged.count = items.length;
      return merged;
    });
  }

  function campTags(ad) {
    var c = (ad.campaigns || []).filter(function (x) { return x && x.label; });
    if (c.length < 2) return "";
    return '<div class="camp-tags">' + c.slice(0, 6).map(function (x) {
      return '<span class="camp-tag">' + esc(x.label) + "</span>";
    }).join("") + "</div>";
  }

  /* ---- メリット/デメリット（review-meta.js 由来・自動生成口コミDBと連動） ---- */
  function metaFor(ad) {
    var M = window.REVIEW_META || {};
    return M[ad.service] || M[ad.title] || null;
  }
  function mcHtml(ad) {
    var m = metaFor(ad);
    if (!m) return "";
    var merits = (m.merit || []).slice(0, 2), cautions = (m.caution || []).slice(0, 2);
    if (!merits.length && !cautions.length) return "";
    var h = '<div class="ad-mc">';
    merits.forEach(function (t) {
      h += '<div class="mc-row mc-merit"><span class="mc-tag">MERIT</span><span>' + esc(t) + "</span></div>";
    });
    cautions.forEach(function (t) {
      h += '<div class="mc-row mc-caution"><span class="mc-tag">CAUTION</span><span>' + esc(t) + "</span></div>";
    });
    return h + "</div>";
  }

  /* ---- カード（アイコン/サービス名クリッカブル＋ゴールドCTA） ---- */
  function cardHtml(ad) {
    var url = ad.url || "#";
    var body = ad.tag ? '<div class="ad-body">' + ad.tag + "</div>" : "";
    var badges = "";
    if (ad.badge === "RECOMMENDED") badges += '<span class="badge-r">RECOMMENDED</span>';
    if (ad.badge === "POPULAR") badges += '<span class="badge-p">POPULAR</span>';
    return '<div class="adcat-card"' + (ad.service ? ' data-service="' + esc(ad.service) + '"' : "") + ">" +
      '<span class="pr">PR（広告）</span>' +
      (badges ? '<span class="badges">' + badges + "</span>" : "") +
      '<a class="ad-head" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
      brandHtml(ad) + "<h4>" + esc(ad.title) + "</h4></a>" +
      '<p class="catch">' + esc(ad.catch) + "</p>" +
      body + mcHtml(ad) + campTags(ad) + ctaHtml(ad) + "</div>";
  }

  function gridHtml(tab) {
    var ads = dedupe(window.ALL_GENRE_ADS || []);
    var order = [], groups = {};
    ads.forEach(function (ad) {
      if (tab.cats && tab.cats.indexOf(ad.category || "その他") === -1) return;
      var c = ad.category || "その他";
      if (!groups[c]) { groups[c] = []; order.push(c); }
      groups[c].push(ad);
    });
    var html = "";
    order.forEach(function (cat) {
      html += '<div class="adcat-cat"><h3>' + esc(cat) + '</h3><div class="adcat-grid">';
      groups[cat].forEach(function (ad) { html += cardHtml(ad); });
      html += "</div></div>";
    });
    return html || '<p class="adcat-none">このカテゴリの掲載案件は現在準備中です。</p>';
  }

  /* ---- 厳選ピックアップ（TOP3 プレミアムカード） ---- */
  function pickHtml(ads) {
    var ranked = ads.filter(function (a) { return typeof a.rank === "number"; })
      .sort(function (a, b) { return a.rank - b.rank; }).slice(0, 3);
    if (ranked.length < 1) return "";
    var cards = ranked.map(function (ad, i) {
      var n = i + 1;
      return '<div class="pick-card' + (n === 1 ? " top1" : "") + '"' +
        (ad.service ? ' data-service="' + esc(ad.service) + '"' : "") + ">" +
        '<span class="pick-rank">TOP ' + n + "</span>" +
        '<div class="pick-body">' + brandHtml(ad) +
        "<div class=\"pick-txt\"><h4>" + esc(ad.title) + '</h4>' +
        '<p class="pick-catch">' + esc(ad.catch) + "</p></div></div>" +
        ctaHtml(ad) + "</div>";
    }).join("");
    return '<div class="sec-head" style="margin-bottom:14px;"><h2 style="font-size:1.1rem;">厳選ピックアップ</h2>' +
      "<p>注目サービス TOP3 — 今もっともおすすめの提携案件</p></div>" +
      '<div class="pick-grid">' + cards + "</div>";
  }

  /* ---- 比較マトリクス表（モバイルは縦積みカードへ自動切替） ---- */
  function matrixHtml(ads) {
    var rows = ads.filter(function (a) { return a.price || a.feature || a.freebie; });
    if (!rows.length) return "";
    var html = '<div class="matrix-wrap"><table class="matrix"><thead><tr>' +
      "<th>サービス</th><th>カテゴリ</th><th>料金・価格</th><th>主な特徴</th><th>無料特典・キャンペーン</th><th>リンク</th>" +
      "</tr></thead><tbody>";
    rows.forEach(function (ad) {
      var rk = typeof ad.rank === "number"
        ? '<span class="rk-mini">RANK ' + ("0" + ad.rank).slice(-2) + "</span>" : "";
      var go = ad.url
        ? '<a class="cta-gold sm" href="' + esc(ad.url) + '" target="_blank" rel="noopener noreferrer">公式サイト <span class="cta-arrow">\u2192</span></a>'
        : '<span class="mx-off">準備中</span>';
      html += "<tr" + (ad.service ? ' data-service="' + esc(ad.service) + '"' : "") + ">" +
        '<td class="svc" data-label="サービス">' + rk + esc(ad.title) + '<span class="pr-m">PR（広告）</span></td>' +
        '<td data-label="カテゴリ">' + esc(ad.category || "その他") + "</td>" +
        '<td data-label="料金・価格">' + esc(ad.price || "\u2014") + "</td>" +
        '<td data-label="主な特徴">' + esc(ad.feature || "\u2014") + "</td>" +
        '<td data-label="無料特典">' + esc(ad.freebie || "\u2014") + "</td>" +
        '<td data-label="リンク">' + go + "</td></tr>";
    });
    html += "</tbody></table></div>";
    return '<div class="sec-head" style="margin-bottom:14px;"><h2 style="font-size:1.1rem;">比較マトリクス</h2>' +
      "<p>料金・特徴・無料特典を一覧で比較 — ぴったりのサービスが見つかります</p></div>" + html;
  }

  function render() {
    var slots = window.AFFILIATE_SLOTS || {};
    document.querySelectorAll(".ad-slot[data-affiliate]").forEach(function (el) {
      var id = el.getAttribute("data-affiliate");
      var slot = slots[id];
      if (!slot) return;
      var inner = slot.tag
        ? '<div class="ad-content">' + slot.tag + "</div>"
        : '<div class="ad-empty"><b>' + esc(slot.name) + "</b><br>広告枠は準備中です</div>";
      el.innerHTML = '<div class="ad-frame"><div class="ad-pr">PR（広告）</div>' +
        '<div class="ad-box size-' + esc(slot.size) + '">' + inner + "</div></div>";
    });
  }

  function renderCatalog() {
    var mount = document.getElementById("ad-catalog");
    if (!mount) return;
    var ads = dedupe(window.ALL_GENRE_ADS || []);
    if (!ads.length) return;

    var tabsWrap = document.createElement("div");
    tabsWrap.innerHTML = '<div class="adcat-tabs">' + TABS.map(function (t) {
      return '<button class="adcat-tab' + (t.id === "all" ? " active" : "") +
        '" data-tab="' + t.id + '">' + esc(t.label) + "</button>";
    }).join("") + "</div>";

    var body = document.createElement("div");
    body.id = "adcat-body";
    body.innerHTML = gridHtml(TABS[0]);

    var head = document.createElement("div");
    head.innerHTML = pickHtml(ads) + matrixHtml(ads);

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

  /* 他スクリプト（affiliate-auto.js）と共用する描画ヘルパ */
  window.APEX_AD_UI = { esc: esc, favicon: favicon, brand: brandHtml, cta: ctaHtml, dedupe: dedupe };

  function boot() { render(); renderCatalog(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
