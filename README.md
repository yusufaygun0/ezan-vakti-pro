# Ezan Pro

React Native (Expo) tabanlı, iOS ve Android için üretime hazır ezan uygulaması temeli.

## Başlangıç

```bash
npm install
npm run start
```

Expo geliştirici menüsünden `i` veya `a` ile iOS / Android emülatöründe çalıştırabilirsiniz.

## Özellikler

- Türkçe ve İngilizce için hazır i18n altyapısı (`i18next`, `expo-localization`)
- Premium yeşil/beyaz tema, Manrope font ailesi ve degrade kart tasarımları
- Namaz vakitleri ekranında sıradaki vakit vitrini, manuel/otomatik ezan oynatma
- Otomatik ezan bildirimleri için `expo-notifications` entegrasyonu ve ezan sesi test butonu
- Kıble pusulası (`expo-sensors` Magnetometer) ile canlı yön gösterimi
- Zikir sayacı, dua detay modalları ve zengin zikir içerikleri
- Konum izni yönetimi, otomatik koordinat ve şehir belirleme (`expo-location`)
- `zustand` + `AsyncStorage` ile kalıcı ayarlar (hesaplama metodu, mezhep, ezan tercihleri)

## Mimari

- `src/app` – Navigasyon, tema ve uygulama sağlayıcıları
- `src/features` – Özellik bazlı klasörler (namaz vakitleri, kıble, zikir, ayarlar)
- `src/core` – Ortak servisler (konum, bildirim, ses, depolama)

Durum yönetimi `zustand` ile sağlanır. Namaz vakti hesaplamaları için `adhan`, bildirimler için `expo-notifications`, ses için `expo-av`, konum ve kıble için `expo-location` ve `expo-sensors` kütüphaneleri hazırlanmıştır.

