// Basit Hicri takvim dönüşümü (yaklaşık)
// Gerçek uygulamada daha doğru bir kütüphane kullanılmalı

export const convertToHijri = (gregorianDate: Date): { year: number; month: number; day: number; monthName: string } => {
  // Hicri takvim başlangıcı: 16 Temmuz 622 (Miladi)
  const hijriEpoch = new Date(622, 6, 16);
  const diffTime = gregorianDate.getTime() - hijriEpoch.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  // Hicri yıl yaklaşık 354.37 gün
  const hijriYear = Math.floor(diffDays / 354.37) + 1;
  const remainingDays = diffDays % 354.37;
  
  // Hicri ay yaklaşık 29.53 gün
  const hijriMonth = Math.floor(remainingDays / 29.53) + 1;
  const hijriDay = Math.floor(remainingDays % 29.53) + 1;

  const monthNames = [
    'Muharrem',
    'Safer',
    'Rebiülevvel',
    'Rebiülahir',
    'Cemaziyelevvel',
    'Cemaziyelahir',
    'Recep',
    'Şaban',
    'Ramazan',
    'Şevval',
    'Zilkade',
    'Zilhicce',
  ];

  // Daha doğru yıl hesaplama (2024 için yaklaşık 1445-1446)
  const currentYear = gregorianDate.getFullYear();
  const approximateHijriYear = currentYear - 622 + Math.floor((currentYear - 622) / 33);

  return {
    year: approximateHijriYear,
    month: hijriMonth > 12 ? hijriMonth - 12 : hijriMonth,
    day: Math.max(1, Math.min(30, hijriDay)),
    monthName: monthNames[Math.min(11, Math.max(0, hijriMonth - 1))],
  };
};

export const formatHijriDate = (date: Date): string => {
  const hijri = convertToHijri(date);
  return `${hijri.day} ${hijri.monthName} ${hijri.year}`;
};

export const formatHijriDateShort = (date: Date): string => {
  const hijri = convertToHijri(date);
  return `${hijri.day} ${hijri.monthName}`;
};

// Hicri'den Gregoryen'e dönüştürme (yaklaşık)
export const convertToGregorian = (hijriYear: number, hijriMonth: number, hijriDay: number): Date => {
  // Hicri takvim başlangıcı: 16 Temmuz 622 (Miladi)
  const hijriEpoch = new Date(622, 6, 16);
  
  // Hicri yıl sayısı
  const yearsSinceEpoch = hijriYear - 1;
  const daysFromYears = yearsSinceEpoch * 354.37;
  
  // Hicri ay sayısı (yıl içinde)
  const monthsSinceYearStart = hijriMonth - 1;
  const daysFromMonths = monthsSinceYearStart * 29.53;
  
  // Toplam gün
  const totalDays = daysFromYears + daysFromMonths + (hijriDay - 1);
  
  // Miladi tarih
  const gregorianDate = new Date(hijriEpoch.getTime() + totalDays * 24 * 60 * 60 * 1000);
  
  return gregorianDate;
};
