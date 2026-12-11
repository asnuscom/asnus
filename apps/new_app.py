#!/usr/bin/env python3
"""Siteye yeni bir uygulama ekler (iskelet sayfaları ve apps.json kaydını oluşturur).

Örnek:
  python3 new_app.py --slug kuvbis --name "Kuvbis" --package com.asnus.kuvbis \
      --tagline "Kısa açıklama" --platforms Android "Android TV" --account

Sonra content/<slug>/ altındaki dosyalarda "DOLDUR" yazan yerleri doldurun,
simgeyi assets/icons/<slug>.png olarak koyun ve `python3 build.py` çalıştırın.
"""
import argparse
import datetime
import json
import re
from pathlib import Path

ROOT = Path(__file__).parent
MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz",
          "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]


def main():
    p = argparse.ArgumentParser(description="Asnus sitesine yeni uygulama ekler.")
    p.add_argument("--slug", required=True, help="Adreste görünecek ad, ör. kuvbis → /kuvbis/")
    p.add_argument("--name", required=True, help="Uygulamanın görünen adı")
    p.add_argument("--package", required=True, help="Android paket adı, ör. com.asnus.kuvbis")
    p.add_argument("--tagline", default="", help="Tek cümlelik açıklama")
    p.add_argument("--platforms", nargs="+", default=["Android"])
    p.add_argument("--account", action="store_true", help="Uygulamada kullanıcı hesabı var")
    a = p.parse_args()

    if not re.fullmatch(r"[a-z0-9-]+", a.slug):
        raise SystemExit("slug yalnızca küçük harf, rakam ve '-' içerebilir.")
    apps_file = ROOT / "apps.json"
    apps = json.loads(apps_file.read_text(encoding="utf-8"))
    if any(x["slug"] == a.slug for x in apps):
        raise SystemExit(f"'{a.slug}' zaten apps.json'da var.")

    dest = ROOT / "content" / a.slug
    dest.mkdir(parents=True, exist_ok=False)
    kind = "account" if a.account else "no-account"
    tpl = ROOT / "templates"
    for out, src in [("about.html", "about.html"),
                     ("privacy.html", f"privacy-{kind}.html"),
                     ("delete.html", f"delete-{kind}.html")]:
        text = (tpl / src).read_text(encoding="utf-8").replace("{{NAME}}", a.name)
        (dest / out).write_text(text, encoding="utf-8")

    today = datetime.date.today()
    apps.append({
        "slug": a.slug,
        "name": a.name,
        "tagline": a.tagline or "DOLDUR: tek cümlelik açıklama",
        "icon": f"assets/icons/{a.slug}.png",
        "package": a.package,
        "platforms": a.platforms,
        "account": a.account,
        "updated": f"{today.day} {MONTHS[today.month - 1]} {today.year}",
    })
    apps_file.write_text(json.dumps(apps, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"✓ content/{a.slug}/ oluşturuldu ve apps.json'a eklendi.")
    print(f"  1) content/{a.slug}/ içindeki 'DOLDUR' yerlerini doldurun")
    print(f"  2) Simgeyi assets/icons/{a.slug}.png olarak kaydedin (512x512)")
    print("  3) python3 build.py")


if __name__ == "__main__":
    main()
