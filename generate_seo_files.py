#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate sitemap.xml (with Google image:image extension), robots.txt, and CNAME.template."""
from __future__ import annotations

import os
from datetime import date
from pathlib import Path

SITE_DIR = Path(__file__).resolve().parent
BASE_URL = os.environ.get(
    "APEX_BASE_URL",
    "https://mopfyui99201-ui.github.io/saishin-info-portal/",
).rstrip("/") + "/"
TODAY = date.today().isoformat()

PAGES = [
    ("", "1.0", "daily", [
        ("assets/luxury/ogp/ogp_00_apex_hub.png", "APEX INSIGHT 次世代データ分析＆4大専門計算ツール総合ハブ"),
        ("assets/luxury/banners/banner_01_apex_insight.png", "APEX INSIGHT 全8公式アプリ・4大専門Webツール"),
        ("assets/luxury/banners/banner_06_ginrin_sprint.png", "銀輪のSPRINT 全国43競輪場自己学習AI予想"),
        ("assets/luxury/banners/banner_07_suijo_no_slit.png", "水上のSLIT ボートレース育成＆AI予想RPG"),
        ("assets/luxury/banners/banner_08_luxe_avenue.png", "LUXE AVENUE - Tokyo Web版公開中・PC版近日公開"),
        ("assets/luxury/banners/banner_09_fulleva_geinin.png", "舞台裏のフルレバ芸人 iOS / macOS 両対応（App Store / Mac App Store 配信中）"),
    ]),
    ("fx-tools.html", "0.9", "weekly", [
        ("assets/luxury/ogp/ogp_01_fx_tools.png", "KAIROS FX リスクリワード計算・損益シミュレーター"),
        ("assets/luxury/infographics/info_01_fx_risk_ruin.png", "バルサラの破産確率マップ"),
        ("assets/luxury/infographics/info_02_fx_pnl_simulation.png", "FX 200トレード複利損益曲線とドローダウン構造比較"),
        ("assets/luxury/banners/banner_10_fx_specialist_site.png", "FX リスクリワード＆厳選口座比較"),
    ]),
    ("keiba-keirin.html", "0.9", "weekly", [
        ("assets/luxury/ogp/ogp_02_keiba_keirin.png", "EQUUS AI & 銀輪のSPRINT 競馬ケリー基準・競輪バンク解析"),
        ("assets/luxury/infographics/info_03_kelly_allocation.png", "ケリー基準 最適資金配分＆対数成長率カーブ"),
        ("assets/luxury/infographics/info_04_keirin_bank_strategy.png", "全国43競輪場 バンク周長別戦術適性マトリクス"),
        ("assets/luxury/banners/banner_11_keiba_keirin_site.png", "競馬ケリー基準＆全国43競輪場AI分析"),
    ]),
    ("toto-multi.html", "0.9", "weekly", [
        ("assets/luxury/ogp/ogp_03_toto_multi.png", "STRIKER TERMINAL totoマルチ買い組み合わせ計算＆AI予想"),
        ("assets/luxury/infographics/info_05_toto_multi_matrix.png", "toto マルチ買い組み合わせ点数＆購入金額マトリクス"),
        ("assets/luxury/infographics/info_06_toto_expected_value_flow.png", "toto 期待値予算最適化フロー"),
        ("assets/luxury/banners/banner_12_toto_slot_site.png", "totoマルチ計算＆スロット・PC環境比較"),
    ]),
    ("slot-setup.html", "0.9", "weekly", [
        ("assets/luxury/ogp/ogp_04_slot_setup.png", "CROWN COUNTER ハナハナ小役カウント＆デイトレード中古PC環境"),
        ("assets/luxury/infographics/info_07_slot_confidence_interval.png", "回転数別 95%信頼区間収束チャート"),
        ("assets/luxury/infographics/info_08_pc_spec_structure.png", "デイトレード解析PC 推奨スペック構成とコスト比較"),
        ("assets/luxury/banners/banner_12_toto_slot_site.png", "totoマルチ計算＆スロット・PC環境比較"),
    ]),
    ("apps/suijo-no-slit.html", "0.9", "weekly", [
        ("assets/luxury/banners/banner_07_suijo_no_slit.png", "水上のSLIT〜賞金王への航跡〜 公式バナー"),
        ("assets/series/suijo-slit-race.jpg", "0.01秒大時計＆リアル物理レース"),
        ("assets/series/suijo-slit-garage.jpg", "プロペラ叩き＆チルト整備場"),
        ("assets/series/suijo-slit-tatsu.jpg", "自己学習型AI予想屋・辰っちゃん"),
        ("assets/series/suijo-slit-dorm.jpg", "4大エリア＆リアル選手宿舎ライフ"),
    ]),
    ("apps/ginrin-sprint.html", "0.9", "weekly", [
        ("assets/luxury/banners/banner_06_ginrin_sprint.png", "銀輪のSPRINT〜KEIRINグランプリへの軌跡〜 公式バナー"),
        ("assets/series/ginrin-sprint-race.jpg", "9車立てライン戦術＆誘導員付きバンクレース"),
        ("assets/series/ginrin-sprint-garage.jpg", "NJS規格フレーム＆全26種パーツ整備"),
        ("assets/series/ginrin-sprint-ai.jpg", "全国43競輪場・自己学習AI予想ロボット"),
        ("assets/series/ginrin-sprint-dorm.jpg", "タイトル画面＆赤パンツSS班への軌跡"),
    ]),
    ("apps/luxe-avenue.html", "0.9", "weekly", [
        ("assets/luxury/banners/banner_08_luxe_avenue.png", "LUXE AVENUE - Tokyo 公式バナー"),
        ("assets/series/luxe-avenue-street.jpg", "表の超高級セレブ街＆メインストリート探索"),
        ("assets/series/luxe-avenue-wardrobe.jpg", "ドット絵アバター着せ替え＆GALERIE CAPSULE"),
        ("assets/series/luxe-avenue-arena.jpg", "ZERO-DAY ARENA No.2 対戦画面"),
        ("assets/series/luxe-avenue-parlor.jpg", "PACHINKO PARLOR No.3 遊技場画面"),
    ]),
    ("articles/fx-risk-reward-calculation.html", "0.8", "monthly", []),
    ("articles/keiba-expected-value-kelly.html", "0.8", "monthly", []),
    ("articles/toto-multi-optimization.html", "0.8", "monthly", []),
    ("articles/30phi-okisuro-setting-guide.html", "0.8", "monthly", []),
    ("support.html", "0.5", "monthly", []),
    ("privacy.html", "0.4", "yearly", []),
]


def xml_esc(s: str) -> str:
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def main() -> int:
    urls = []
    img_total = 0
    for rel, prio, freq, images in PAGES:
        fpath = SITE_DIR / (rel if rel else "index.html")
        if not fpath.is_file():
            continue
        loc = f"{BASE_URL}{rel}"
        img_xml = ""
        for img_rel, title in images:
            if (SITE_DIR / img_rel).is_file():
                img_total += 1
                img_xml += (
                    f"\n    <image:image>"
                    f"<image:loc>{xml_esc(BASE_URL + img_rel)}</image:loc>"
                    f"<image:title>{xml_esc(title)}</image:title>"
                    f"</image:image>"
                )
        urls.append(
            f"  <url>\n"
            f"    <loc>{xml_esc(loc)}</loc>\n"
            f"    <lastmod>{TODAY}</lastmod>\n"
            f"    <changefreq>{freq}</changefreq>\n"
            f"    <priority>{prio}</priority>{img_xml}\n"
            f"  </url>"
        )

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
        '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )
    (SITE_DIR / "sitemap.xml").write_text(sitemap, encoding="utf-8")

    robots = f"User-agent: *\nAllow: /\n\nSitemap: {BASE_URL}sitemap.xml\n"
    (SITE_DIR / "robots.txt").write_text(robots, encoding="utf-8")

    cname_tpl = (
        "# ==================================================================\n"
        "# GitHub Pages カスタムドメイン移行テンプレート（APEX INSIGHT）\n"
        "# ------------------------------------------------------------------\n"
        "# 1. お名前.com 等で独自ドメイン（例: apex-insight.jp）を取得\n"
        "# 2. DNS設定に以下を追加:\n"
        "#      A     @  185.199.108.153\n"
        "#      A     @  185.199.109.153\n"
        "#      A     @  185.199.110.153\n"
        "#      A     @  185.199.111.153\n"
        "#      CNAME www mopfyui99201-ui.github.io\n"
        "# 3. このファイルのコメントを削除して 1行だけ `apex-insight.jp` と記述し、\n"
        "#    ファイル名を `CNAME` へリネームして push\n"
        "# 4. APEX_BASE_URL=https://apex-insight.jp/ python3 generate_seo_files.py\n"
        "#    を実行して sitemap.xml / robots.txt を独自ドメイン向けに再生成\n"
        "# ※全専門ページ・内部リンクは相対パス統一済みのため、そのまま動作します。\n"
        "# ==================================================================\n"
        "apex-insight.jp\n"
    )
    (SITE_DIR / "CNAME.template").write_text(cname_tpl, encoding="utf-8")

    print(f"Generated sitemap.xml ({len(urls)} URLs, {img_total} <image:image>), robots.txt, CNAME.template")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
