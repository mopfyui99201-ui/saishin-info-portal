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

  /* =========================================================================
   * 名称正規化・6大カテゴリ分類
   * 自動取り込み広告（affiliate-ingested.js）の長い広告文タイトルを
   * 「フレッツ光」「DMM FX」等の正式サービス名へ自動整形し、
   * 同一ブランドの重複カードを自動統合するための共通ロジック。
   * ========================================================================= */
  var PROMO_RE = /キャッシュバック|参加者|受講者|修了者|申し込み|申し込める|申し込む|円|%|最大|最速|限定|還元|無料|キャッシュ|プレゼント|キャンペーン|お得|申込|申請|詳細|特典|no\.?\d|シェア|実績|月額|工事|最短|速度|安心|簡単|比較|おすすめ|募集|参加|教え|完全|日本|初めて|今だけ|期間|ポイント|割引|off|up|down|new|sale|必見|話題|人気|厳選|プロが|達人|専門|高単価|商品|追加中|続々|新着|登場|発売|販売|予約|抽選|買取|査定|見積|相談|診断|体験|レッスン|スクール|養成|求人|在宅|高収入|未経験|副業|稼げ|ママ|主婦|学生|社会人|フリーランス|個人事業|法人|店舗|企業|導入|活用|成功|失敗|秘訣|方法|やり方|コツ|入門|初心者|上級|絶対|徹底|衝撃|驚愕|朗報|緊急|重要|注目|ピックアップ|まとめ|一覧|特集|口コミ|レビュー/i;

  /* 【】内にあってもブランド名ではない汎用語 */
  var GENERIC_BRAND_RE = /^(ヒカリ回線|光回線|ネット回線|インターネット回線|ブロードバンド|プロバイダ|回線窓口|申込窓口|お申込み窓口|インターネット|ネット|ネット回線|回線|光|ひかり|wifi|wi-fi|スマホ|モバイル|携帯|pc|it|web|ai|サービス|公式|キャンペーン|セール|特典|無料|有料|お試し|期間限定|今だけ|限定|会員|登録|申込|購入|注文|予約|利用|使用|契約|加入|入会|対応|提供|販売|実施|開催|配信|掲載|紹介|取扱|保証|サポート|ヘルプ|相談|窓口|問合せ|お問い合わせ|詳細|こちら|クリック|タップ|今すぐ|はじめる|始める|スタート|トライ|ためす|試す|チェック|確認|検討|選ぶ|選び方|使い方|やり方|方法|コツ|注意|効果|結果|実績|証拠|理由|原因|意味|違い|場合|例|時|日|月|年|分|秒|回|件|人|名|社|店|円|万|億|%|割|倍|位|等|的|感|性|力|心|手|目|耳|口|足|体|顔|髪|声|味|色|形|ポイント|口コミ|レビュー|体験|感想|評判|注目|ピックアップ|おすすめ|比較|ランキング|まとめ|特集|一覧|新着|話題|人気|厳選|プロが|達人|専門|完全|絶対|徹底|日本|国内|世界|最大|最速|激安|格安|高級|高性能|高品質|高機能|低価格|定額|従量|トライアル)$/;

  /* 末尾がこれらの語句ならサービス名ではなく広告コピーとみなす */
  var BAD_ENDS = ["買える", "もらえる", "始める", "できる", "使える", "選べる", "見れる", "見られる", "聴ける", "観られる", "楽しめる", "稼げる", "貯められる", "増やせる", "節約できる", "比較できる", "検討できる", "確認できる", "利用できる", "申し込める", "登録できる", "視聴できる", "購入できる", "注文できる", "予約できる", "キャンセルできる", "解約できる", "返金できる", "保証される", "対応している", "提供している", "取り扱っている", "販売している", "実施している", "開催している", "配信している", "掲載している", "紹介している", "届く", "届きます", "送る", "送ります", "来る", "来ます", "行く", "行きます", "見る", "見ます", "読む", "読みます", "聞く", "聞きます", "話す", "話します", "書く", "書きます", "作る", "作ります", "買う", "買います", "売る", "売ります", "払う", "払います", "もらう", "もらいます", "あげる", "あげます", "くれる", "くれます", "おく", "おきます", "いく", "いきます", "くる", "きます", "する", "します", "した", "しました", "して", "しています", "しない", "しません", "される", "されます", "させる", "させます", "れる", "れます", "られる", "られます", "せる", "せます", "たい", "よう", "ため", "など", "こと", "もの", "これ", "それ", "あれ", "どう", "なに", "誰", "何", "高い", "安い", "良い", "悪い", "新しい", "古い", "大きい", "小さい", "早い", "遅い", "強い", "弱い", "難しい", "易しい", "便利", "不便", "安全", "危険", "人気", "有名", "使い方", "選び方", "始め方", "やり方", "方法", "コツ", "注意", "確認", "比較", "検討", "効果", "結果", "実績", "証拠", "理由", "原因", "意味", "違い", "場合", "絞り込み", "込み", "方", "的", "感", "心", "手", "目", "耳", "口", "足", "体", "顔", "髪", "声", "味", "色", "形", "無料", "有料", "お得", "得する", "損する", "割引", "割安", "格安", "激安", "最安", "高級", "高性能", "高品質", "高機能", "低価格", "低コスト", "低料金", "高料金", "定額", "従量", "お試し", "トライアル", "キャンペーン", "セール", "特売", "バーゲン", "福袋", "セット", "単品", "本体", "価格", "料金", "費用", "手数料", "利用料", "月額", "年額", "初期費用", "月々", "毎月", "毎年", "期間", "期限", "締切", "締め切り", "開始", "終了", "受付", "申込", "申込み", "申し込み", "申請", "登録", "入会", "加入", "契約", "購入", "注文", "予約", "利用", "使用", "使う", "使い勝手", "操作", "売上", "利益", "収益", "成果", "経験", "知識", "技術", "スキル", "能力", "才能", "センス", "ノウハウ", "秘訣", "極意", "奥義", "伝説", "神話", "幻想", "夢", "希望", "願い", "祈り", "呪い", "魔法", "錬金"];
  function badEnd(s) {
    for (var i = 0; i < BAD_ENDS.length; i++) {
      if (s.slice(-BAD_ENDS[i].length) === BAD_ENDS[i]) return true;
    }
    return false;
  }

  /* 末尾の広告コピー語句を除去（「動画教材エディター養成コース」→「動画教材エディター」） */
  var TRAIL_RE = /(養成|コース|参加者|受講者|修了者|募集|スクール|方法|やり方|コツ|比較|おすすめ|ランキング|まとめ|特集|一覧|選び方|始め方|入門|初心者|上級者?|プロが|達人|専門|完全|絶対|徹底|申込|申し込み|申請|登録|契約|加入|入会|キャンペーン|セール|特典|無料|有料|お試し|トライアル|価格|料金|費用|手数料|利用料|月額|年額|期間|期限|開始|終了|受付)+$/;
  function trimTrail(s) {
    var p = s, prev;
    do {
      prev = p;
      p = p.replace(TRAIL_RE, "")
        .replace(/[のをがにはもへと\s　]+$/, "").trim();
    } while (p !== prev && p);
    return p;
  }

  /* 広告タイトル → 洗練された短い正式サービス名 */
  function cleanTitle(raw) {
    var t = String(raw == null ? "" : raw).replace(/\s+/g, " ").trim();
    if (!t) return "サービス";
    if (t.length <= 18 && !/[【】＜＞!！?？。、（）()]/.test(t)) return t;
    /* 1) 【】＜＞「」内のブランド名候補（宣伝語を含まない短いもの） */
    var re = /[【＜<「『]([^】＞>」』]{1,24})[】＞>」』]/g, m, cands = [];
    while ((m = re.exec(t))) cands.push({ text: m[1].trim(), index: m.index });
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i].text;
      if (c.length < 2 || c.length > 16 || PROMO_RE.test(c) ||
          GENERIC_BRAND_RE.test(c)) continue;
      /* 直前が短いブランド表記なら「松井証券 iDeCo」形式に結合 */
      var pre = t.slice(0, cands[i].index)
        .replace(/[【＜<「『\s　、。!！?？〜～\-－ー―]+$/, "")
        .replace(/(ではじめる|で始める|の|を|が|に|で|は|も|へ|と|から|より|って|とは|について|なら|！|!)+$/, "")
        .trim();
      if (pre.length >= 2 && pre.length <= 10 && !PROMO_RE.test(pre) &&
          !GENERIC_BRAND_RE.test(pre)) {
        return trimTrail(pre + " " + c);
      }
      return trimTrail(c);
    }
    /* 2) ブラケットを全除去→短いまとまりはそのまま採用 */
    var noBr = t
      .replace(/[【\[［][^】\]］]{0,60}[】\]］]/g, " ")
      .replace(/[＜<「『][^＞>」』]{0,40}[＞>」』]/g, " ")
      .replace(/[（(][^）)]{0,60}[）)]/g, " ");
    var flat = noBr.replace(/\s+/g, " ").trim();
    if (flat.length >= 2 && flat.length <= 16 && !PROMO_RE.test(flat) &&
        !badEnd(flat) && !GENERIC_BRAND_RE.test(flat)) {
      return trimTrail(flat.replace(/^(インターネット|ネット回線|回線|高速|超高速)+/, "") || flat);
    }
    /* 末尾の名詞句を採用 */
    var pieces = [];
    noBr.split(/[、。,，・:：;；\s　]+/).forEach(function (seg) {
      seg.split(/の|が|を|に|で|は|も|へ|と/).forEach(function (p) {
        p = p.replace(/[!！?？。、,，・:：;；()（）\[\]【】＜＞<>「」『』"']/g, "").trim();
        if (p) pieces.push(p);
      });
    });
    for (var j = pieces.length - 1; j >= 0; j--) {
      var s = pieces[j];
      if (s.length >= 2 && s.length <= 16 && !PROMO_RE.test(s) && !badEnd(s) &&
          !GENERIC_BRAND_RE.test(s)) {
        return trimTrail(s.replace(/^(インターネット|ネット回線|回線|高速|超高速)+/, "") || s);
      }
    }
    /* 3) 最終手段：数字・宣伝語を除去したテキスト */
    var s2 = noBr.replace(/[0-9０-９,，]+円?/g, " ").replace(/[0-9,]+%/g, " ")
      .replace(new RegExp(PROMO_RE.source, "gi"), " ")
      .replace(/[\s　・、。!！?？()（）\[\]【】＜＞<>「」『』"']/g, " ").trim();
    if (s2) {
      var parts = s2.split(/の|が|を|に|で|は|も/);
      var last = parts[parts.length - 1].trim();
      var pick = (last.length >= 2 && last.length <= 16 && !badEnd(last)) ? last : s2;
      pick = trimTrail(pick.replace(/^(インターネット|ネット回線|回線|高速|超高速)+/, "") || pick);
      return pick.length > 18 ? pick.slice(0, 18) : (pick || "サービス");
    }
    return "サービス";
  }

  /* 同一ブランド統合キー（「NTTフレッツ光」「インターネットフレッツ光」→「フレッツ光」） */
  function brandKey(raw) {
    var n = cleanTitle(raw).toLowerCase()
      .replace(/^(ntt|インターネット|ネット|回線|高速|超高速|the|公式|おすすめ)+/g, "")
      .replace(/[\s　・、。!！?？~〜ー―\-–—]+/g, "")
      .replace(/^(の|が|を|に|で|は|も)+/, "");
    return n.slice(0, 24) || "service";
  }

  /* ---- 6大カテゴリ ---- */
  var BIG_CATS = [
    { id: "all",     label: "すべて" },
    { id: "finance", label: "金融・FX・証券" },
    { id: "net",     label: "通信・ネット回線" },
    { id: "ent",     label: "エンタメ・音楽・VOD" },
    { id: "it",      label: "PC・サーバー・IT" },
    { id: "biz",     label: "ビジネス・ライフ" }
  ];
  var BIG_LABEL = {};
  BIG_CATS.forEach(function (c) { BIG_LABEL[c.id] = c.label; });

  var LEGACY_CAT = {
    "金融・FX・投資": "finance", "金融": "finance",
    "通信・生活インフラ": "net",
    "音楽・サブスク": "ent", "動画配信・エンタメ": "ent", "スマホアプリ・ゲーム": "ent",
    "PC・デジタル": "it",
    "ライフ・決済": "biz", "仕事・スキルアップ": "biz",
    "婚活・マッチング": "biz", "総合・その他": "biz", "その他": "biz"
  };

  var CAT_KEYS = {
    finance: ["金融", "fx", "証券", "nisa", "ideco", "株", "投資", "為替", "保険", "ローン", "カードローン", "factor", "ファクタリング", "資産", "暗号資産", "仮想通貨", "貯金", "節約", "ポイ活", "せどり", "物販", "転売", "競馬", "toto", "パチンコ", "スロット"],
    net: ["光", "ひかり", "回線", "インターネット", "wi-fi", "wifi", "wi2", "broad", "ネット", "ドコモ", "コミュファ", "biglobe", "フレッツ", "nuro", "mineo", "ソフトバンク", "softbank", "povo", "y!mobile", "ymobile", "楽天モバイル", "ahamo", "linemo", "irumo", "モバイル", "携帯", "スマホ", "bizair", "エア", "bbr", "ipv6", "プロバイダ", "プロバイダー", "j:com", "jcom", "ケーブル", "catv", "5g", "法人", "店舗向け", "工事不要"],
    ent: ["音楽", "動画", "vod", "配信", "エンタメ", "スカパー", "skyperfect", "dazn", "hulu", "netflix", "プライム", "prime", "spotify", "サブスク", "ライブ", "映画", "ドラマ", "アニメ", "ゲーム", "マンガ", "漫画", "電子書籍", "コミック", "ラジオ", "舞台", "チケット", "k-pop", "kpop", "vtuber", "youtube", "ユーチューブ", "ニコニコ", "abema", "tver", "dアニメ", "music", "ミュージック", "着うた", "カラオケ"],
    it: ["pc", "パソコン", "サーバー", "ドメイン", "vpn", "セキュリティ", "クラウド", "レンタルサーバー", "wordpress", "chatgpt", "生成ai", "aiツール", "ソフト", "アプリ", "web", "ホームページ", "サイト制作", "コーディング", "プログラミング", "ガジェット", "タブレット", "windows", "ゲーミング", "モニター", "周辺機器", "デジタル"],
    biz: ["ビジネス", "仕事", "転職", "求人", "スキル", "学習", "資格", "婚活", "マッチング", "保険", "旅行", "グルメ", "暮らし", "生活", "決済", "pay", "プリペイド", "カーリース", "リース", "不動産", "ガス", "電気", "水道", "車", "買取", "査定", "宿", "ホテル", "ダイエット", "美容", "健康", "アンケート", "ポイント", "モニター", "チャットレディ", "在宅", "副業", "スクール", "編集", "体験", "宿泊", "レストラン", "占い", "悩み", "相談", "医療", "クリニック", "サプリ", "育児", "介護", "ペット", "見積", "窓口", "空室", "収益", "借上げ"]
  };
  var CAT_ORDER = ["finance", "net", "it", "ent", "biz"];

  /* ---- 世界観ホワイトリスト：掲載許可ジャンル外・無関係案件の除外フィルタ ----
   * APEX INSIGHT は「金融・FX・証券・暗号資産」「スポーツ配信・エンタメ・VOD」
   * 「PC・通信・ネット回線・データ分析ツール」を軸とする分析メディア。
   * アダルト・チャットレディ・生活インフラ・車/不動産・美容医療・求人副業等の
   * 無関係案件は自動取り込み分も含めて一切掲載しない。 */
  var AD_DENY_RE = /(アダルト|adult|18禁|r-?18|チャットレディ|ライブチャット|チャット|マダム|ギャル|出会い|いちゃいちゃ|風俗|オナクラ|オナホ|アダルトグッズ|ガス|プロパン|都市ガス|電気代|電力会社|水道|下水道|介護保険|葬儀|墓|終活|カーリース|車リース|新車|中古車|買取|査定|車検|自動車|バイク|不動産|賃貸|売買|マンション|戸建|土地|空室|リフォーム|外壁|塗装|ダイエット|美容|脱毛|クリニック|医療|病院|サプリ|育毛|\baga\b|婚活|マッチング|恋活|転職|求人|在宅|副業|高収入|占い|悩み相談|ペット|宿泊|ホテル|旅館|グルメ|レストラン|旅行|ダイエット|健康食品|エステ|ネイル|リラクゼーション|整体|接骨院|歯科|矯正|コンタクト|メガネ|保険相談|ガス屋|ガス会社|プロパンガス)/i;

  /* bizカテゴリでも金融・決済・ポイント系の語を含むものだけ掲載許可 */
  var BIZ_ALLOW_RE = /(決済|プリペイド|pay|ペイ|ポイント|ポイ活|ポイ活|保険|ローン|カード|投資|資産|nisa|ideco|証券|fx|為替|暗号資産|仮想通貨|株|貯金|節約|ふるさと|税|確定申告)/i;

  /* 掲載可否判定：テキストが拒否ジャンルに該当しないこと */
  function allowedAdText(text) {
    return !AD_DENY_RE.test(String(text || ""));
  }
  /* カテゴリ込みの最終判定（bizは金融・決済系のみ許可） */
  function allowedAd(ad) {
    var cat = ad && ad.category ? String(ad.category) : "";
    var big = bigCategoryOf(cat, (ad && (ad.title || ad.name || "")) + " " + (ad && ad.catch ? ad.catch : ""));
    if (big === "biz") {
      var t = [cat, ad.title, ad.name, ad.catch, ad.feature, ad.freebie].join(" ");
      if (!BIZ_ALLOW_RE.test(t)) return false;
    }
    var allText = [cat, ad.title, ad.name, ad.catch, ad.feature, ad.freebie, ad.display].join(" ");
    return allowedAdText(allText);
  }

  /* カテゴリ文字列＋タイトル等から6大カテゴリIDを推定
   * ※カテゴリ名自体はキーワード集計に含めない（旧カテゴリ名の語が
   *   誤って金融等へ引っ張るのを防ぐ）。ヒット無し時のみ旧カテゴリ対応表を使う */
  function bigCategoryOf(cat, text) {
    var t = String(text || "").toLowerCase();
    var best = "", bestN = 0;
    CAT_ORDER.forEach(function (id) {
      var n = 0;
      CAT_KEYS[id].forEach(function (k) {
        if (t.indexOf(k.toLowerCase()) !== -1) n++;
      });
      if (n > bestN) { bestN = n; best = id; }
    });
    return best || LEGACY_CAT[cat] || "biz";
  }

  /* カード見出し用の正式サービス名 */
  function displayName(ad) {
    if (!ad) return "";
    if (ad.display) return ad.display;
    return cleanTitle(ad.title || ad.name || "");
  }

  /* ---- カテゴリ → タブ対応（互換：旧TABS参照を6大カテゴリへ） ---- */
  var TABS = BIG_CATS;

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
      var key = a.service || ("b:" + brandKey(a.title || a.name || ""));
      if (!groups[key]) { groups[key] = { items: [] }; order.push(key); }
      groups[key].items.push(a);
    });
    return order.map(function (key) {
      var items = groups[key].items, rep = items[0], i;
      for (i = 1; i < items.length; i++) { if (score(items[i]) > score(rep)) rep = items[i]; }
      var merged = {}, k;
      for (k in rep) { if (Object.prototype.hasOwnProperty.call(rep, k)) merged[k] = rep[k]; }
      merged.campaigns = items.map(function (it) { return { label: it.campaign || displayName(it), url: it.url }; });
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
      brandHtml(ad) + "<h4>" + esc(displayName(ad)) + "</h4></a>" +
      '<p class="catch">' + esc(ad.catch) + "</p>" +
      body + mcHtml(ad) + campTags(ad) + ctaHtml(ad) + "</div>";
  }

  /* ---- カタログ用の統合案件一覧（seed＋自動取り込み・重複統合済み） ---- */
  var CAT_PAGE = 6;
  var catUI = { tab: "all", q: "", visible: CAT_PAGE };

  function catalogAds() {
    var seed = window.ALL_GENRE_ADS || [];
    var ing = window.AFFILIATE_INGESTED || [];
    var all = seed.concat(ing).filter(function (a) {
      return a && (a.url || a.tag) && allowedAd(a);
    });
    return dedupe(all);
  }

  function adBigCat(ad) {
    return bigCategoryOf(ad.category,
      (ad.title || "") + " " + (ad.name || "") + " " + (ad.catch || ""));
  }

  function matchAd(ad, q) {
    if (!q) return true;
    var camps = (ad.campaigns || []).map(function (c) { return c.label || ""; }).join(" ");
    var hay = [
      displayName(ad), ad.title, ad.name, ad.catch, ad.category,
      BIG_LABEL[adBigCat(ad)], ad.feature, ad.freebie, camps
    ].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function gridList(tab, q) {
    return catalogAds().filter(function (ad) {
      if (tab.id !== "all" && adBigCat(ad) !== tab.id) return false;
      return matchAd(ad, q);
    }).sort(function (a, b) {
      var ra = typeof a.rank === "number" ? a.rank : 99;
      var rb = typeof b.rank === "number" ? b.rank : 99;
      if (ra !== rb) return ra - rb;
      var ds = score(b) - score(a);
      if (ds) return ds;
      return String(a.title || "").localeCompare(String(b.title || ""), "ja");
    });
  }

  function gridHtml(tab, q, visible) {
    var list = gridList(tab, q);
    var slice = list.slice(0, visible);
    var html = slice.length
      ? '<div class="adcat-grid">' + slice.map(cardHtml).join("") + "</div>"
      : '<p class="adcat-none">条件に一致する案件はありません。</p>';
    var rest = list.length - slice.length;
    if (rest > 0) {
      html += '<button class="gold-more" id="adcat-more">他の提携サービスをさらに見る（残り' +
        rest + "件）</button>";
    }
    return { html: html, total: list.length, shown: slice.length };
  }

  function currentTab() {
    for (var i = 0; i < TABS.length; i++) {
      if (TABS[i].id === catUI.tab) return TABS[i];
    }
    return TABS[0];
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
        "<div class=\"pick-txt\"><h4>" + esc(displayName(ad)) + '</h4>' +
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
        '<td class="svc" data-label="サービス">' + rk + esc(displayName(ad)) + '<span class="pr-m">PR（広告）</span></td>' +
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
    var ads = catalogAds();
    if (!ads.length) return;

    if (mount.getAttribute("data-mode") === "top3-only") {
      mount.innerHTML = pickHtml(ads) +
        '<div class="spoke-compare-strip">' +
          '<a class="spoke-compare-link" href="fx-tools.html#spoke-comparison"><b>FX口座・ツール比較</b><span>厳選比較表を見る →</span></a>' +
          '<a class="spoke-compare-link" href="keiba-keirin.html#spoke-comparison"><b>競馬・競輪・資金管理</b><span>厳選比較表を見る →</span></a>' +
          '<a class="spoke-compare-link" href="toto-multi.html#spoke-comparison"><b>サッカー・toto観戦</b><span>厳選比較表を見る →</span></a>' +
          '<a class="spoke-compare-link" href="slot-setup.html#spoke-comparison"><b>パチスロ・PC環境</b><span>厳選比較表を見る →</span></a>' +
        '</div>';
      return;
    }

    var head = document.createElement("div");
    head.innerHTML = pickHtml(ads) + matrixHtml(ads);

    var ctrl = document.createElement("div");
    ctrl.innerHTML =
      '<div class="adcat-tabs adcat-tabs-top">' + TABS.map(function (t) {
        return '<button class="adcat-tab' + (t.id === catUI.tab ? " active" : "") +
          '" data-tab="' + t.id + '">' + esc(t.label) + "</button>";
      }).join("") + "</div>" +
      '<div class="adcat-search"><input id="adcat-q" type="search" autocomplete="off"' +
      ' placeholder="サービス名・キーワードで検索（例：FX・光回線・音楽）" value="' +
      esc(catUI.q) + '"></div>';

    var body = document.createElement("div");
    body.id = "adcat-body";
    function paint() {
      var r = gridHtml(currentTab(), catUI.q.toLowerCase(), catUI.visible);
      body.innerHTML = '<p class="adcat-count">全' + r.total + "件中 " + r.shown +
        "件を表示</p>" + r.html;
      var mb = body.querySelector("#adcat-more");
      if (mb) mb.addEventListener("click", function () {
        catUI.visible += CAT_PAGE; paint();
      });
    }
    paint();

    mount.innerHTML = "";
    mount.appendChild(head);
    mount.appendChild(ctrl);
    mount.appendChild(body);

    mount.querySelectorAll(".adcat-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        catUI.tab = btn.getAttribute("data-tab");
        catUI.visible = CAT_PAGE;
        mount.querySelectorAll(".adcat-tab").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        paint();
      });
    });
    var q = mount.querySelector("#adcat-q");
    if (q) q.addEventListener("input", function () {
      catUI.q = q.value; catUI.visible = CAT_PAGE; paint();
    });
  }

  /* 他スクリプト（affiliate-auto.js / reviews.js）と共用する描画ヘルパ */
  window.APEX_AD_UI = {
    esc: esc, favicon: favicon, brand: brandHtml, cta: ctaHtml, dedupe: dedupe,
    cleanTitle: cleanTitle, brandKey: brandKey, bigCategoryOf: bigCategoryOf,
    displayName: displayName, bigCats: BIG_CATS, bigLabel: BIG_LABEL,
    allowedAd: allowedAd, allowedAdText: allowedAdText
  };

  function boot() { render(); renderCatalog(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
