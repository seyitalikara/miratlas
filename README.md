# Miratlas

Tarihe iz bırakmış insanların mezar, türbe ve kümbetlerini haritada gösteren web sitesi.

- Etiketlere göre filtreleme (bilim insanı, komutan, din insanı, şair…)
- Kişi sayfası: eserler, söz, mezar fotoğrafı, konum, Sokak Görünümü
- Şehir bazlı türbe gezisi rotası
- Ziyaretçi fotoğrafları (yönetici onayıyla yayınlanır)
- Yönetici paneli: kod yazmadan kişi ekleme ve düzenleme

## Ayarlar

Tüm ayarlar `index.html` dosyasının başındaki `CONFIG` bölümündedir:

| Alan | Açıklama |
|---|---|
| `GOOGLE_MAPS_API_KEY` | Google Maps anahtarı. Boşsa OpenStreetMap kullanılır. |
| `FIREBASE` | Firebase web uygulaması yapılandırması. `null` ise demo modu. |
| `ADMIN_EMAIL` | Yönetici hesabının e-postası. |
| `EMAILJS` | İsteğe bağlı e-posta bildirimi. |

`firestore.rules` dosyası Firestore güvenlik kurallarıdır. İçindeki e-posta adresini kendi adresinizle değiştirip Firebase konsolundaki **Firestore > Rules** sekmesine yapıştırın.

Not: Firebase yapılandırması ve kısıtlanmış Google Maps anahtarı herkese açık olacak şekilde tasarlanmıştır. Güvenliği Firestore kuralları ve anahtarın alan adı kısıtlaması sağlar.

giriş linki: https://seyitalikara.github.io/miratlas
