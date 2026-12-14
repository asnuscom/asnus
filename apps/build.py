#!/usr/bin/env python3
"""Asnus sitesini üretir.

Kullanım:  python3 apps/build.py   → static/apps/ klasörüne yazar; Gatsby static/ içeriğini olduğu gibi
           yayınlar, sayfalar asnus.com/apps/<slug>/ adresinde açılır.

Yeni uygulama eklemek:
  1. apps.json'a bir kayıt ekleyin (slug, ad, kısa açıklama, simge, paket adı, platformlar, account).
  2. content/<slug>/ altına about.html, privacy.html ve delete.html yazın (yalnızca gövde içeriği).
  3. python3 build.py
"""
import html
import json
import shutil
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).parent
OUT = ROOT.parent / "static" / "apps"
SUPPORT = "destek@asnus.com"
DOMAIN = ""  # asnus.com ana sitesinin alt yolu; CNAME gerekmez.
SITE_NAME = "Asnus"
YEAR = "2026"

LOGO_SVG = (
    '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">'
    '<stop offset="0" stop-color="#5B8CFF"/><stop offset="1" stop-color="#7B4DFF"/></linearGradient></defs>'
    '<rect width="32" height="32" rx="9" fill="url(#lg)"/>'
    '<path d="M9.5 23 15 9h2l5.5 14h-2.7l-1.3-3.6h-5L12.2 23zm4.3-5.9h3.4L15.5 12z" fill="#fff"/></svg>'
)


def page(title: str, body: str, depth: int, description: str = "") -> str:
    """Ortak sayfa iskeleti. depth: kök dizine göre derinlik (göreli bağlantılar için)."""
    up = "../" * depth
    desc = html.escape(description or "Asnus uygulamaları: gizlilik politikaları ve hesap silme.")
    return f"""<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="{up}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{up}assets/style.css">
</head>
<body>
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="{up or './'}">{LOGO_SVG}<span>{SITE_NAME}</span></a>
    <nav><a href="{up}#uygulamalar">Uygulamalar</a><a href="{up}#iletisim">İletişim</a></nav>
  </div>
</header>
<main class="wrap">
{body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <span>© {YEAR} {SITE_NAME}</span>
    <a href="mailto:{SUPPORT}">{SUPPORT}</a>
  </div>
</footer>
</body>
</html>
"""


def chips(items):
    return "".join(f'<span class="chip">{html.escape(i)}</span>' for i in items)


def delete_label(app) -> str:
    return "Hesap ve veri silme" if app["account"] else "Veri silme"


def app_links(app, prefix: str) -> str:
    s = app["slug"]
    return (
        f'<a class="btn" href="{prefix}{s}/gizlilik/">Gizlilik politikası</a>'
        f'<a class="btn" href="{prefix}{s}/hesap-silme/">{delete_label(app)}</a>'
    )


def app_header(app, depth: int, subtitle: str) -> str:
    up = "../" * depth
    return f"""
<div class="app-head">
  <img class="app-icon" src="{up}{app['icon']}" alt="" width="72" height="72">
  <div>
    <p class="eyebrow"><a href="{up}{app['slug']}/">{html.escape(app['name'])}</a></p>
    <h1>{html.escape(subtitle)}</h1>
    <p class="muted">Son güncelleme: {app['updated']} · Geliştirici: {SITE_NAME}</p>
  </div>
</div>"""


def build():
    apps = json.loads((ROOT / "apps.json").read_text(encoding="utf-8"))
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "assets").mkdir(parents=True)
    shutil.copytree(ROOT / "assets", OUT / "assets", dirs_exist_ok=True)
    (OUT / "assets" / "favicon.svg").write_text(LOGO_SVG.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"'), encoding="utf-8")

    # ---- Ana sayfa ----
    cards = []
    for a in apps:
        cards.append(f"""
<article class="card">
  <a class="card-top" href="{a['slug']}/">
    <img class="app-icon" src="{a['icon']}" alt="" width="64" height="64">
    <div>
      <h3>{html.escape(a['name'])}</h3>
      <div class="chips">{chips(a['platforms'])}</div>
    </div>
  </a>
  <p>{html.escape(a['tagline'])}</p>
  <div class="links">{app_links(a, '')}</div>
</article>""")
    home = f"""
<section class="hero">
  <h1>Basit, kullanışlı ve gizliliğinize saygılı uygulamalar.</h1>
  <p>{SITE_NAME}, günlük hayatı kolaylaştıran Android ve Android TV uygulamaları geliştirir.
  Her uygulamanın gizlilik politikasına ve hesap/veri silme adımlarına bu sayfadan ulaşabilirsiniz.</p>
</section>
<section id="uygulamalar">
  <h2 class="section-title">Uygulamalar</h2>
  <div class="grid">{''.join(cards)}</div>
</section>
<section id="iletisim" class="contact">
  <h2 class="section-title">İletişim</h2>
  <p>Soru, öneri, hata bildirimi veya veri talepleriniz için bize yazın. Genellikle birkaç iş günü içinde yanıt veririz.</p>
  <a class="btn primary" href="mailto:{SUPPORT}">{SUPPORT}</a>
</section>"""
    (OUT / "index.html").write_text(page(f"{SITE_NAME}: Uygulamalar", home, 0), encoding="utf-8")

    # ---- Uygulama sayfaları ----
    for a in apps:
        s = a["slug"]
        src = ROOT / "content" / s
        about = (src / "about.html").read_text(encoding="utf-8")
        privacy = (src / "privacy.html").read_text(encoding="utf-8")
        delete = (src / "delete.html").read_text(encoding="utf-8")
        mail_subject = f"{a['name']} {'hesap silme talebi' if a['account'] else 'veri talebi'}"
        mail_body = (
            "Merhaba,\r\n\r\n"
            + ("Hesabımın ve verilerimin silinmesini istiyorum.\r\nHesap e-postam: \r\n" if a["account"]
               else "Uygulamayla ilgili verilerim hakkında bilgi/silme talep ediyorum.\r\n")
            + "\r\nTeşekkürler."
        )
        mailto = f"mailto:{SUPPORT}?subject={quote(mail_subject)}&body={quote(mail_body)}"

        overview = f"""
{app_header(a, 1, a['name'])}
<p class="lead">{html.escape(a['tagline'])}</p>
<div class="chips">{chips(a['platforms'])}</div>
<div class="prose">{about}</div>
<div class="links big">{app_links(a, '../')}</div>
<p class="muted small">Paket adı: <code>{a['package']}</code></p>"""
        d = OUT / s
        (d / "gizlilik").mkdir(parents=True)
        (d / "hesap-silme").mkdir(parents=True)
        (d / "index.html").write_text(page(f"{a['name']} · {SITE_NAME}", overview, 1, a["tagline"]), encoding="utf-8")

        priv_body = f"""{app_header(a, 2, 'Gizlilik Politikası')}
<div class="prose">{privacy}</div>"""
        (d / "gizlilik" / "index.html").write_text(
            page(f"{a['name']}: Gizlilik Politikası", priv_body, 2, f"{a['name']} gizlilik politikası"), encoding="utf-8")

        del_body = f"""{app_header(a, 2, 'Hesap ve Veri Silme' if a['account'] else 'Veri Silme')}
<div class="prose">{delete.replace('{{MAILTO}}', mailto).replace('{{SUPPORT}}', SUPPORT)}</div>"""
        (d / "hesap-silme" / "index.html").write_text(
            page(f"{a['name']}: {delete_label(a)}", del_body, 2, f"{a['name']} hesap ve veri silme"), encoding="utf-8")

    # ---- Yayın öncesi kontroller ----
    warnings = []
    for a in apps:
        if not (ROOT / a["icon"]).is_file():
            warnings.append(f"{a['slug']}: simge yok → {a['icon']}")
        if "DOLDUR" in a.get("tagline", ""):
            warnings.append(f"{a['slug']}: apps.json'daki tagline doldurulmamış")
        for f in ("about.html", "privacy.html", "delete.html"):
            if "DOLDUR" in (ROOT / "content" / a["slug"] / f).read_text(encoding="utf-8"):
                warnings.append(f"{a['slug']}: content/{a['slug']}/{f} içinde doldurulmamış yer var")
    for w in warnings:
        print(f"⚠ {w}")

    print(f"✓ {len(apps)} uygulama, {3 * len(apps) + 1} sayfa → {OUT}")


if __name__ == "__main__":
    build()
