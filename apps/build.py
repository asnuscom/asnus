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
SITE_NAME = "asnus"
YEAR = "2026"

# Logo, simge ve yazı tipi ana siteden gelir (static/images, static/assets/fonts).
LOGO = ('<img class="logo-acik" src="/images/logo.svg" alt="asnus" width="496" height="100">'
        '<img class="logo-koyu" src="/images/logo-koyu.svg" alt="asnus" width="496" height="100">')


def parca(ad: str) -> str:
    """Üst ve alt bölüm /araclar/ sayfalarıyla aynı dosyadan gelir."""
    return (ROOT / "ortak" / f"{ad}.html").read_text(encoding="utf-8").strip()


UST = parca("ust").replace('<a href="/apps/">', '<a href="/apps/" aria-current="page">')
ALT = parca("alt")


def page(title: str, body: str, depth: int, description: str = "") -> str:
    """Ortak sayfa iskeleti. depth: kök dizine göre derinlik (göreli bağlantılar için)."""
    up = "../" * depth
    desc = html.escape(description or "asnus uygulamaları: gizlilik politikaları ve hesap silme.")
    return f"""<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{desc}">
<meta property="og:site_name" content="asnus">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://asnus.com/images/paylasim.png">
<link rel="icon" href="/images/favicon.ico" sizes="48x48">
<link rel="icon" href="/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<meta name="theme-color" content="#ffffff">
<script src="/assets/js/tema.js"></script>
<link rel="stylesheet" href="/assets/fonts/outfit.css">
<link rel="stylesheet" href="/assets/css/ortak.css">
<link rel="stylesheet" href="{up}assets/style.css">
</head>
<body>
{UST}
<main class="wrap">
{body}
</main>
{ALT}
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


def magaza_linkleri(app) -> str:
    return "".join(f'<a class="btn" href="{app[k]}">{ad}</a>' for k, ad in (("apple", "App Store"), ("play", "Google Play")) if app.get(k))


def app_header(app, depth: int, subtitle: str) -> str:
    up = "../" * depth
    # Uygulamanın kendi sayfasında başlık zaten adıdır, üstte tekrar yazılmaz.
    ust = "" if subtitle == app["name"] else f'<p class="eyebrow"><a href="{up}{app["slug"]}/">{html.escape(app["name"])}</a></p>'
    return f"""
<div class="app-head">
  <img class="app-icon" src="{up}{app['icon']}" alt="" width="72" height="72">
  <div>
    {ust}
    <h1>{html.escape(subtitle)}</h1>
    <p class="muted">Son güncelleme: {app['updated']} · Geliştirici: {SITE_NAME}</p>
  </div>
</div>"""


def gorsel(app) -> str:
    """Uygulama sayfasındaki tanıtım panosu (apps.json → vitrin)."""
    v = app.get("vitrin", {})
    if not v.get("gorsel"):
        return ""
    telefon = f'<img class="pano-telefon" src="../{v["telefon"]}" alt="">' if v.get("telefon") else ""
    return (f'<div class="pano pano--{v["duzen"]}" style="background:{v["zemin"]}">'
            f'<img class="pano-gorsel" src="../{v["gorsel"]}" alt="{html.escape(app["name"])} ekran görüntüsü">{telefon}</div>')


def build():
    apps = json.loads((ROOT / "apps.json").read_text(encoding="utf-8"))
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "assets").mkdir(parents=True)
    shutil.copytree(ROOT / "assets", OUT / "assets", dirs_exist_ok=True)
    # Eski adresi kullanan önbellekler için simge burada da durur.
    shutil.copy(ROOT.parent / "static" / "images" / "a.svg", OUT / "assets" / "favicon.svg")

    # ---- Ana sayfa ----
    cards = []
    for a in apps:
        baglanti = a.get("url") or a["slug"] + "/"
        linkler = magaza_linkleri(a) + ('<a class="btn" href="/gizlilik-politikasi/">Gizlilik politikası</a>'
                                        if a.get("url") else app_links(a, ""))
        cards.append(f"""
<article class="card" id="{a['slug']}">
  <a class="card-top" href="{baglanti}">
    <img class="app-icon" src="{a['icon']}" alt="" width="64" height="64">
    <div>
      <h3>{html.escape(a['name'])}</h3>
      <div class="chips">{chips(a['platforms'])}</div>
    </div>
  </a>
  <p>{html.escape(a['tagline'])}</p>
  <div class="links">{linkler}</div>
</article>""")
    home = f"""
<section class="hero">
  <h1>Uygulamalar</h1>
  <p>Günlük hayatı kolaylaştıran Android, iOS ve Android TV uygulamaları geliştiriyoruz.
  Gizlilik politikaları ve hesap/veri silme adımları da bu sayfadadır.</p>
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
    (OUT / "index.html").write_text(page(f"Uygulamalar | {SITE_NAME}", home, 0), encoding="utf-8")

    # ---- Uygulama sayfaları ---- ("url" alanı olanların sayfası burada üretilmez)
    apps = [a for a in apps if not a.get("url")]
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
{gorsel(a)}
<div class="prose">{about}</div>
<div class="links big">{magaza_linkleri(a)}{app_links(a, '../')}</div>
<p class="muted small">Paket adı: <code>{a['package']}</code></p>
<p class="imza">bir <a href="/">{LOGO}</a> uygulaması</p>"""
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
