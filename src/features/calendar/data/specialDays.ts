export type SpecialDayType = 'kandil' | 'ramadan' | 'eid' | 'hajj';

export type SpecialDay = {
  id: string;
  name: string;
  nameArabic: string;
  type: SpecialDayType;
  gregorianDate: Date;
  hijriDay: number;
  hijriMonth: number;
  hijriMonthName: string;
  description: string;
  importance: string;
};

// 2025-2026 özel günler (yaklaşık tarihler)
export const SPECIAL_DAYS: SpecialDay[] = [
  {
    id: 'regaib-2025',
    name: 'Regaib Kandili',
    nameArabic: 'ليلة الرغائب',
    type: 'kandil',
    gregorianDate: new Date(2025, 11, 21), // 21 Aralık 2025
    hijriDay: 1,
    hijriMonth: 7,
    hijriMonthName: 'Recep',
    description: 'Regaib Kandili, Recep ayının ilk Cuma gecesidir. Bu gece duaların kabul olduğu mübarek bir gecedir.',
    importance: 'Bu gece yapılan ibadetler, dualar ve tövbeler çok büyük sevap kazandırır.',
  },
  {
    id: 'miraj-2026',
    name: 'Miraç Kandili',
    nameArabic: 'ليلة المعراج',
    type: 'kandil',
    gregorianDate: new Date(2026, 0, 16), // 16 Ocak 2026
    hijriDay: 27,
    hijriMonth: 7,
    hijriMonthName: 'Recep',
    description: 'Miraç Kandili, Hz. Muhammed\'in (s.a.v.) göğe yükseldiği mübarek gecedir.',
    importance: 'Bu gece yapılan ibadetler ve dualar çok büyük sevap kazandırır.',
  },
  {
    id: 'berat-2026',
    name: 'Berat Kandili',
    nameArabic: 'ليلة البراءة',
    type: 'kandil',
    gregorianDate: new Date(2026, 1, 14), // 14 Şubat 2026
    hijriDay: 15,
    hijriMonth: 8,
    hijriMonthName: 'Şaban',
    description: 'Berat Kandili, Şaban ayının 15. gecesidir. Bu gece günahların affedildiği mübarek bir gecedir.',
    importance: 'Bu gece yapılan tövbeler ve ibadetler çok büyük sevap kazandırır.',
  },
  {
    id: 'kadir-2026',
    name: 'Kadir Gecesi',
    nameArabic: 'ليلة القدر',
    type: 'kandil',
    gregorianDate: new Date(2026, 2, 16), // 16 Mart 2026
    hijriDay: 27,
    hijriMonth: 9,
    hijriMonthName: 'Ramazan',
    description: 'Kadir Gecesi, Ramazan ayının 27. gecesidir. Kur\'an-ı Kerim bu gecede indirilmeye başlanmıştır. Bu gece bin aydan daha hayırlıdır.',
    importance: 'Kadir Gecesi, Kur\'an-ı Kerim\'de özel olarak zikredilen ve bin aydan daha hayırlı olduğu belirtilen mübarek bir gecedir. Bu gecede yapılan ibadetler, dualar ve iyilikler çok büyük sevap kazandırır.',
  },
  {
    id: 'ramadan-2026',
    name: 'Ramazan Başlangıcı',
    nameArabic: 'رمضان',
    type: 'ramadan',
    gregorianDate: new Date(2026, 1, 18), // 18 Şubat 2026
    hijriDay: 1,
    hijriMonth: 9,
    hijriMonthName: 'Ramazan',
    description: 'Ramazan ayı, İslam\'ın beş şartından biri olan orucun tutulduğu mübarek aydır.',
    importance: 'Ramazan ayı, Kur\'an-ı Kerim\'in indirildiği, oruç tutulan ve ibadetlerin kat kat sevap kazandırdığı mübarek bir aydır.',
  },
  {
    id: 'eid-fitr-2026',
    name: 'Ramazan Bayramı',
    nameArabic: 'عيد الفطر',
    type: 'eid',
    gregorianDate: new Date(2026, 2, 20), // 20 Mart 2026
    hijriDay: 1,
    hijriMonth: 10,
    hijriMonthName: 'Şevval',
    description: 'Ramazan Bayramı, Ramazan ayının sonunda kutlanan mübarek bir bayramdır.',
    importance: 'Ramazan Bayramı, Müslümanların bir araya geldiği, sevindiği ve birbirlerini ziyaret ettiği mübarek bir gündür.',
  },
];

export const getUpcomingSpecialDays = (limit: number = 5): SpecialDay[] => {
  const now = new Date();
  return SPECIAL_DAYS
    .filter((day) => day.gregorianDate >= now)
    .sort((a, b) => a.gregorianDate.getTime() - b.gregorianDate.getTime())
    .slice(0, limit);
};

export const getSpecialDaysByMonth = (month: number, year: number): SpecialDay[] => {
  return SPECIAL_DAYS.filter(
    (day) =>
      day.gregorianDate.getMonth() === month && day.gregorianDate.getFullYear() === year
  );
};

