# Miratlas

Tarihe iz bırakmış insanların mezar, türbe, kümbet ve müzelerini haritada gösteren web sitesi.

## Özellikler

- **898 kişi**: 104 tarihî şahsiyet ile Allah dostları / evliyalar listesinden 794 kişi. 353 kişi haritada; kabrinin yeri bilinmeyen veya doğrulanamayan 545 kişi yalnızca isim olarak listelenir (“Konumu belirsiz”)
- Filtreler: **bölge** (7 coğrafi bölge + yurt dışı), **mekân türü** (Türbe, Kabir, Kümbet, Anıt mezar, Külliye, Makam, Müze, Konumu belirsiz), etiket, arama (şapkalı harfler ve farklı yazılışlar dikkate alınmaz)
- Sıralama: ada, ile, döneme göre veya **bana en yakın**
- Kişi sayfası: eserler, savaşlar, söz, **ilgili müze ve ziyaret yerleri**, **yakındaki diğer mekânlar**, Sokak Görünümü, ziyaretçi fotoğrafları
- Konumu yaklaşık olan kayıtlarda uyarı ve **“Adıyla ara”** bağlantısı
- **Rotalar**
  - **Tematik**: 13 hazır Türkiye rotası (Osmanlı'nın kuruluş yolu, Selçuklu başkentleri, Anadolu gönül erenleri, İstanbul padişah türbeleri, Doğu Anadolu…)
  - **Şehir**: bir ildeki durakları en kısa sıraya dizer
  - **Rotam**: kişi sayfalarındaki “Rotama ekle” ile kişisel gezi (tarayıcıda saklanır)
  - Gerçek **karayolu / yürüyüş yolu** çizimi ve süre (OpenStreetMap tabanlı OSRM, anahtar gerektirmez); servis yanıt vermezse kuş uçuşu tahmin
  - Ziyaret süreleriyle toplam süre ve önerilen gün sayısı
  - Google Maps'te açma, **GPX indirme** (navigasyon uygulamaları için), **paylaşılabilir bağlantı** (`#rota/osmanli-kurulus`, `#sehir/Bursa`, `#rotam/id1,id2`)
- Ziyaretçiler **kişi önerebilir** ve **fotoğraf gönderebilir**; ikisi de yönetici onayıyla yayınlanır
- Yönetici paneli: kod yazmadan kişi ekleme, düzenleme, silme; önerileri onaylama veya düzeltip yayınlama

## Dosya yapısı

| Dosya | İçerik |
|---|---|
| `index.html` | Uygulama ve ayarlar (`CONFIG`) |
| `veri/kisiler.js` | Hazır kişi listesi. Yeni kişi için buraya bir kayıt ekleyin veya yönetici panelini kullanın. |
| `veri/evliyalar.js` | Allah dostları, veliler ve evliyalar (isim kaynağı: nethaberler.com). `lat`/`lng` alanı olmayan kayıtlar haritada ve rotalarda yer almaz. |
| `veri/rotalar.js` | Tematik rotalar (kişi id'lerinin sırası) |
| `firestore.rules` | Firestore güvenlik kuralları |

## Ayarlar

Tüm ayarlar `index.html` dosyasının başındaki `CONFIG` bölümündedir:

| Alan | Açıklama |
|---|---|
| `GOOGLE_MAPS_API_KEY` | Google Maps anahtarı. Boşsa OpenStreetMap kullanılır. Anahtar faturalandırma veya kısıtlama nedeniyle reddedilirse site kendiliğinden OpenStreetMap'e geçer (24 saat boyunca tekrar denemez). |
| `HARITA_OSM` | `true` ise anahtar olsa bile her zaman OpenStreetMap kullanılır. Google Cloud faturalandırması çözülene kadar önerilir. |
| `FIREBASE` | Firebase web uygulaması yapılandırması. `null` ise demo modu. |
| `ADMIN_EMAILS` | Yönetici e-postaları listesi. Aynı liste `firestore.rules` içinde de olmalı. |
| `EMAILJS` | İsteğe bağlı e-posta bildirimi. |

`firestore.rules` dosyasını Firebase konsolundaki **Firestore > Rules** sekmesine yapıştırın. v1.7'de öneri formuna `tur` alanı eklendiği için kuralların **yeniden yapıştırılması gerekir**; aksi hâlde ziyaretçi önerileri reddedilir.

## GitHub Pages'e yükleme

`index.html`, `veri/` klasörü ve `firestore.rules` birlikte yüklenmelidir. `veri/` klasörü eksik olursa liste boş görünür.

## Notlar

- Kabrinin yeri sonradan bulunan bir kişiyi haritaya eklemek için yönetici panelinde **Düzenle** deyip konumu işaretleyin (veya `evliyalar.js` içindeki kaydına `lat` ve `lng` ekleyin). Yönetici panelinde konum boş bırakılarak da kişi eklenebilir.
- `evliyalar.js` konumlarının bir bölümü © OpenStreetMap katkıcılarından (ODbL) alınmıştır.
- `yaklasik: true` olan kayıtların koordinatları ilçe/semt düzeyinde yaklaşıktır; ziyaret öncesinde doğrulanması önerilir. Doğrulanan kayıtlarda bu alanı silebilirsiniz.
- Firebase yapılandırması ve kısıtlanmış Google Maps anahtarı herkese açık olacak şekilde tasarlanmıştır. Güvenliği Firestore kuralları ve anahtarın alan adı kısıtlaması sağlar.

giriş linki: https://seyitalikara.github.io/miratlas/
