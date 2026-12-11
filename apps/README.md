# Asnus web sitesi (şablon)

Asnus uygulamalarının tanıtım, **gizlilik politikası** ve **hesap/veri silme** sayfalarını üreten
küçük, bağımlılıksız bir statik site şablonu. Python 3 dışında hiçbir şey gerekmez.
Çıktı ana sitenin `static/apps/` klasörüne yazılır; Gatsby bunu olduğu gibi yayınlar ve sayfalar
`https://asnus.com/apps/<slug>/` adresinde açılır. Komut repo kökünden: `python3 apps/build.py`.

## Klasör yapısı

| Yol | Ne işe yarar |
|---|---|
| `apps.json` | Uygulama listesi (ad, açıklama, simge, paket adı, platformlar, hesap var mı) |
| `content/<slug>/` | Her uygulamanın `about.html`, `privacy.html`, `delete.html` metinleri (yalnızca gövde) |
| `templates/` | Yeni uygulama için hazır metin şablonları (hesaplı / hesapsız) |
| `assets/` | Ortak stil (`style.css`) ve uygulama simgeleri (`icons/`) |
| `build.py` | Sayfaları `../static/apps/` içine üretir, eksikleri uyarır |
| `new_app.py` | Yeni uygulama iskeleti oluşturur |
| `../static/apps/` | Üretilen sayfalar (elle düzenlemeyin, `build.py` her seferinde yeniden yazar) |

## Üretilen adresler

| Adres | Play Console'da nereye |
|---|---|
| `/<slug>/` | Mağaza kaydı → Web sitesi |
| `/<slug>/gizlilik/` | App content → **Privacy policy** |
| `/<slug>/hesap-silme/` | App content → Data safety → **Account deletion URL** (hesabı olan uygulamalar) |

## Yeni uygulama ekleme

```bash
python3 new_app.py --slug kuvbis --name "Kuvbis" --package com.asnus.kuvbis \
    --tagline "Tek cümlelik açıklama" --platforms Android "Android TV" --account
```

1. `content/kuvbis/` içindeki **DOLDUR** yazan yerleri uygulamanın gerçek veri kullanımına göre doldurun
   (hangi izinler, hangi SDK'lar, bulutta ne tutuluyor). Play'deki **Data safety** cevaplarıyla aynı olmalı.
2. Simgeyi `assets/icons/kuvbis.png` olarak koyun (512x512).
3. `python3 build.py` çalıştırın. Uyarı (⚠) kalmayana kadar düzeltin.

Hesap olmayan uygulamada `--account` vermeyin; bu durumda silme sayfası "hesap yok, verileri şöyle silersiniz" metniyle gelir.

Metinlerde iki yer tutucu kullanılabilir: `{{SUPPORT}}` (destek e-postası) ve `{{MAILTO}}` (konusu ve gövdesi hazır silme talebi e-postası).
Destek adresi `build.py` başındaki `SUPPORT` değişkenindedir.

## Yerel önizleme

```bash
python3 build.py
python3 -m http.server 8765 --directory docs
```
Tarayıcıda: http://127.0.0.1:8765

## GitHub Pages ile yayınlama

1. GitHub'da **herkese açık** bir depo açın (ör. `asnus-web`) ve bu klasörü gönderin:
   ```bash
   git init && git add . && git commit -m "Asnus sitesi"
   git branch -M main
   git remote add origin https://github.com/KULLANICI/asnus-web.git
   git push -u origin main
   ```
2. Depo → **Settings → Pages → Source: Deploy from a branch → Branch: `main`, klasör: `/docs`** → Save.
3. Birkaç dakika sonra site `https://KULLANICI.github.io/asnus-web/` adresinde yayında olur.

### Kendi alan adınızı bağlamak (isteğe bağlı)

- **Alt alan adı (önerilen, ör. `apps.asnus.com`):** Alan adı panelinizde
  `apps` → **CNAME** → `KULLANICI.github.io` kaydı ekleyin. `build.py` başındaki `DOMAIN = "apps.asnus.com"`
  yapıp yeniden üretin (CNAME dosyası otomatik oluşur), gönderin. GitHub → Settings → Pages'te **Enforce HTTPS**'i açın.
- **Ana alan adı (`asnus.com`):** GitHub'ın dört **A** kaydını (185.199.108.153, .109.153, .110.153, .111.153)
  ekleyin; adımlar aynı. E-posta (MX) kayıtlarına dokunmayın, `destek@asnus.com` etkilenmez.

Alan adını sonradan değiştirirseniz Play Console'daki gizlilik ve hesap silme bağlantılarını da güncelleyin.

## Güncelleme akışı

Metni değiştir → `python3 build.py` → `apps.json`'daki `updated` tarihini güncelle → commit + push.
