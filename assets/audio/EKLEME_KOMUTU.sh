#!/bin/bash
# Bu script ses dosyanızı doğru yere kopyalar

echo "Ezan ses dosyası ekleme scripti"
echo "================================"
echo ""
echo "Lütfen ses dosyanızın tam yolunu girin:"
echo "Örnek: ~/Downloads/ezan.mp3 veya /Users/yusufaygun/Desktop/ezan.mp3"
read -p "Dosya yolu: " SOURCE_FILE

# Tilde (~) genişletme
SOURCE_FILE="${SOURCE_FILE/#\~/$HOME}"

# Dosya var mı kontrol et
if [ ! -f "$SOURCE_FILE" ]; then
    echo "❌ Hata: Dosya bulunamadı: $SOURCE_FILE"
    exit 1
fi

# Hedef klasör
TARGET_DIR="/Users/yusufaygun/Desktop/ezanPro3/assets/audio"
TARGET_FILE="$TARGET_DIR/adhan.mp3"

# Klasör yoksa oluştur
mkdir -p "$TARGET_DIR"

# Dosyayı kopyala
cp "$SOURCE_FILE" "$TARGET_FILE"

if [ $? -eq 0 ]; then
    echo "✅ Başarılı! Dosya kopyalandı: $TARGET_FILE"
    echo ""
    echo "Dosya bilgileri:"
    ls -lh "$TARGET_FILE"
    echo ""
    echo "Artık uygulamanızı yeniden başlatabilirsiniz!"
else
    echo "❌ Hata: Dosya kopyalanamadı"
    exit 1
fi
