# Miratlas

Tarihe iz bırakmış insanların mezar, türbe ve kümbetlerini haritada gösteren web sitesi.

- Etiketlere göre filtreleme (bilim insanı, komutan, din insanı, şair…)
- Kişi sayfası: eserler, söz, mezar fotoğrafı, konum, Sokak Görünümü
- Şehir bazlı türbe gezisi rotası
- Ziyaretçiler **kişi önerebilir** ve **fotoğraf gönderebilir**; ikisi de yönetici onayıyla yayınlanır
- Yönetici paneli: kod yazmadan kişi ekleme, düzenleme, silme; önerileri onaylama veya düzeltip yayınlama
- Birden fazla yönetici tanımlanabilir

## Ayarlar

Tüm ayarlar `index.html` dosyasının başındaki `CONFIG` bölümündedir:

| Alan | Açıklama |
|---|---|
| `GOOGLE_MAPS_API_KEY` | Google Maps anahtarı. Boşsa OpenStreetMap kullanılır. |
| `FIREBASE` | Firebase web uygulaması yapılandırması. `null` ise demo modu. |
| `ADMIN_EMAILS` | Yönetici e-postaları listesi, ör. `["ben@ornek.com", "ekip@ornek.com"]`. |
| `EMAILJS` | İsteğe bağlı e-posta bildirimi. |

`firestore.rules` dosyası Firestore güvenlik kurallarıdır. İçindeki yönetici e-posta listesini `ADMIN_EMAILS` ile aynı olacak şekilde değiştirip Firebase konsolundaki **Firestore > Rules** sekmesine yapıştırın.

Not: Firebase yapılandırması ve kısıtlanmış Google Maps anahtarı herkese açık olacak şekilde tasarlanmıştır. Güvenliği Firestore kuralları ve anahtarın alan adı kısıtlaması sağlar.

giriş linki (adresi): https://seyitalikara.github.io/miratlas/
