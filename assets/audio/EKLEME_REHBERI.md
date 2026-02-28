# Ezan Ses Dosyası Ekleme Rehberi

## Yöntem 1: Finder ile (Mac)

1. **Ses dosyanızı bulun**
   - Masaüstünde veya İndirilenler klasöründe ezan ses dosyanızı bulun

2. **Proje klasörünü açın**
   - Finder'da şu yolu açın: `/Users/yusufaygun/Desktop/ezanPro3/assets/audio/`
   - Veya Terminal'de şu komutu çalıştırın:
     ```bash
     open /Users/yusufaygun/Desktop/ezanPro3/assets/audio/
     ```

3. **Dosyayı kopyalayın**
   - Ses dosyanızı bu klasöre sürükleyin
   - Dosya adını `adhan.mp3` olarak değiştirin

## Yöntem 2: Terminal ile

1. **Ses dosyanızın bulunduğu yere gidin**
   ```bash
   cd ~/Downloads  # veya ses dosyanızın olduğu klasör
   ```

2. **Dosyayı kopyalayın ve adını değiştirin**
   ```bash
   cp "ses_dosyanız.mp3" /Users/yusufaygun/Desktop/ezanPro3/assets/audio/adhan.mp3
   ```

   Örnek:
   ```bash
   cp ~/Downloads/ezan.mp3 /Users/yusufaygun/Desktop/ezanPro3/assets/audio/adhan.mp3
   ```

## Yöntem 3: VS Code / Cursor ile

1. **VS Code/Cursor'da projeyi açın**
2. **Sol panelde `assets/audio/` klasörüne sağ tıklayın**
3. **"Reveal in Finder" veya "Show in Explorer" seçin**
4. **Ses dosyanızı bu klasöre kopyalayın**
5. **Dosya adını `adhan.mp3` yapın**

## Kontrol

Dosyanın doğru yerde olduğunu kontrol etmek için Terminal'de:

```bash
ls -lh /Users/yusufaygun/Desktop/ezanPro3/assets/audio/adhan.mp3
```

Bu komut dosya bilgilerini gösterecektir.

## Önemli Notlar

- ✅ Dosya adı tam olarak `adhan.mp3` olmalı (büyük/küçük harf duyarlı)
- ✅ Format MP3 olmalı (diğer formatlar da çalışabilir ama MP3 önerilir)
- ✅ Dosya boyutu: Mümkün olduğunca küçük tutun (1-3 MB önerilir)
- ✅ Dosyayı ekledikten sonra uygulamayı yeniden başlatın

## Sorun Giderme

Eğer ses çalmıyorsa:
1. Dosya adının `adhan.mp3` olduğundan emin olun
2. Dosyanın `assets/audio/` klasöründe olduğunu kontrol edin
3. Uygulamayı tamamen kapatıp yeniden açın
4. Metro bundler'ı yeniden başlatın: `npm start` veya `npx expo start --clear`

