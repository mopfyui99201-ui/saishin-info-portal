#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate sitemap.xml, robots.txt, and CNAME.template for APEX INSIGHT.

Supports optional custom domain override via env APEX_DOMAIN (e.g. apex-insight.jp).
"""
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
    ("", "1.0", "daily"),
    ("fx-tools.html", "0.9", "weekly"),
    ("keiba-keirin.html", "0.9", "weekly"),
    ("toto-multi.html", "0.9", "weekly"),
    ("slot-setup.html", "0.9", "weekly"),
    ("articles/fx-risk-reward-calculation.html", "0.8", "monthly"),
    ("articles/keiba-expected-value-kelly.html", "0.8", "monthly"),
    ("articles/toto-multi-optimization.html", "0.8", "monthly"),
    ("articles/30phi-okisuro-setting-guide.html", "0.8", "monthly"),
    ("support.html", "0.5", "monthly"),
    ("privacy.html", "0.4", "yearly"),
]


def main() -> int:
    urls = []
    for rel, prio, freq in PAGES:
        fpath = SITE_DIR / (rel if rel else "index.html")
        if not fpath.is_file():
            continue
        loc = f"{BASE_URL}{rel}"
        urls.append(
            f"  <url>\n"
            f"    <loc>{loc}</loc>\n"
            f"    <lastmod>{TODAY}</lastmod>\n"
            f"    <changefreq>{freq}</changefreq>\n"
            f"    <priority>{prio}</priority>\n"
            f"  </url>"
        )

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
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

    print(f"Generated sitemap.xml ({len(urls)} URLs), robots.txt, CNAME.template")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
