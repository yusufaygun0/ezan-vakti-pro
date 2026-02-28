import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export type HistoricalEvent = {
  month: number; // 1-12
  day: number; // 1-31
  title: string;
  year?: number;
  description?: string;
  quote?: string; // Hadis veya anlamlı söz
  quoteAuthor?: string; // Sözün sahibi
};

// Tarihte bugün ne olmuş - İslami ve genel tarih bilgileri
export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  // Ocak
  { month: 1, day: 1, title: 'Yeni Yıl', description: 'Miladi takvime göre yeni yıl başlangıcı', quote: 'Her gün yeni bir başlangıçtır. Allah\'a şükredin ve O\'na güvenin.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 1, day: 3, title: 'Kur\'an-ı Kerim\'in İndirilmeye Başlanması', year: 610, description: 'İlk vahyin gelişi', quote: 'Oku! Yaratan Rabbinin adıyla oku!', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 1, day: 9, title: 'Mekke\'nin Fethi', year: 630, description: 'Hz. Muhammed (s.a.v.) Mekke\'yi fethetti', quote: 'Bugün size dininizi tamamladım, üzerinize nimetimi tamamladım ve sizin için din olarak İslam\'ı seçtim.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 1, day: 12, title: 'Hicret', year: 622, description: 'Hz. Muhammed (s.a.v.) ve Müslümanların Medine\'ye hicreti', quote: 'Hicret edenler, Allah yolunda mallarıyla ve canlarıyla cihad edenler ve hicret edenleri barındırıp yardım edenler, işte bunlar birbirlerinin dostlarıdır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 1, day: 16, title: 'Miraç Kandili', description: 'Hz. Muhammed\'in (s.a.v.) göğe yükseldiği mübarek gece', quote: 'Kulun namazı, onun Miraç\'ıdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 1, day: 20, title: 'Hicret', year: 622, description: 'Hz. Muhammed (s.a.v.) ve Müslümanların Medine\'ye hicreti', quote: 'Hicret edenler, Allah yolunda mallarıyla ve canlarıyla cihad edenler ve hicret edenleri barındırıp yardım edenler, işte bunlar birbirlerinin dostlarıdır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 1, day: 25, title: 'Cuma Gününün Fazileti', description: 'Cuma günü gusül abdesti alıp namaz kılanın bir haftalık günahları affolur. Hadîs-i şerîf', quote: 'Cuma günü gusül abdesti alıp namaz kılanın bir haftalık günahları affolur.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 1, day: 28, title: 'Bedir Savaşı', year: 624, description: 'İslam tarihinin ilk büyük zaferi', quote: 'Nice az topluluk, Allah\'ın izniyle çok topluluğa galip gelmiştir. Allah sabredenlerle beraberdir.', quoteAuthor: 'Kur\'an-ı Kerim' },
  
  // Şubat
  { month: 2, day: 5, title: 'Uhud Savaşı', year: 625, description: 'Müslümanların ikinci büyük savaşı' },
  { month: 2, day: 10, title: 'Hendek Savaşı', year: 627, description: 'Medine\'nin savunulduğu önemli savaş' },
  { month: 2, day: 14, title: 'Berat Kandili', description: 'Şaban ayının 15. gecesi, günahların affedildiği mübarek gece' },
  { month: 2, day: 18, title: 'Ramazan Başlangıcı', description: 'Ramazan ayının ilk günü' },
  { month: 2, day: 23, title: 'Iğdır\'ın Kurtuluşu', year: 1920, description: 'Iğdır\'ın düşman işgalinden kurtuluşu' },
  { month: 2, day: 28, title: 'Hudeybiye Antlaşması', year: 628, description: 'Mekkeli müşriklerle yapılan barış antlaşması' },
  
  // Mart
  { month: 3, day: 10, title: 'Hicret Yılı', year: 622, description: 'Hicri takvimin başlangıç yılı', quote: 'Hicret edenler, Allah yolunda mallarıyla ve canlarıyla cihad edenler ve hicret edenleri barındırıp yardım edenler, işte bunlar birbirlerinin dostlarıdır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 3, day: 12, title: 'Mescid-i Nebevi\'nin İnşası', year: 622, description: 'Medine\'de ilk mescidin inşası', quote: 'Yeryüzü bana mescid kılındı ve temiz kılındı.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 3, day: 14, title: 'Dünya Diyabet Günü', description: 'Dünya Diyabet Günü', quote: 'Mide hastalıkların evidir. Perhiz ise ilaçların başıdır. Her hastalığın başı midedir.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 3, day: 16, title: 'Kadir Gecesi', description: 'Kur\'an-ı Kerim\'in indirilmeye başlandığı mübarek gece', quote: 'Kadir Gecesi bin aydan hayırlıdır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 3, day: 18, title: 'Çanakkale Zaferi', year: 1915, description: 'Çanakkale Deniz Zaferi' },
  { month: 3, day: 18, title: 'Kızılelma İlk Deneme Uçuşu', year: 2022, description: 'Yerli ve insansız Kızılelma uçağımız ilk deneme uçuşunu yaptı' },
  { month: 3, day: 20, title: 'Ramazan Bayramı', description: 'Ramazan ayının sonunda kutlanan mübarek bayram' },
  { month: 3, day: 27, title: 'Mescid-i Nebevi\'nin İnşası', year: 622, description: 'Medine\'de ilk mescidin inşası' },
  
  // Nisan
  { month: 4, day: 8, title: 'Hicret', year: 622, description: 'Hz. Muhammed (s.a.v.) ve Müslümanların Medine\'ye hicreti' },
  { month: 4, day: 12, title: 'Bedir Savaşı', year: 624, description: 'İslam tarihinin ilk büyük zaferi' },
  { month: 4, day: 15, title: 'Mekke\'nin Fethi', year: 630, description: 'Hz. Muhammed (s.a.v.) Mekke\'yi fethetti' },
  { month: 4, day: 20, title: 'Uhud Savaşı', year: 625, description: 'Müslümanların ikinci büyük savaşı' },
  { month: 4, day: 23, title: 'Ulusal Egemenlik ve Çocuk Bayramı', year: 1920, description: 'TBMM\'nin açılışı' },
  { month: 4, day: 25, title: 'Hendek Savaşı', year: 627, description: 'Medine\'nin savunulduğu önemli savaş' },
  
  // Mayıs
  { month: 5, day: 1, title: 'İşçi Bayramı', description: 'Dünya İşçi Bayramı' },
  { month: 5, day: 5, title: 'Hudeybiye Antlaşması', year: 628, description: 'Mekkeli müşriklerle yapılan barış antlaşması' },
  { month: 5, day: 15, title: 'Mekke\'nin Fethi', year: 630, description: 'Hz. Muhammed (s.a.v.) Mekke\'yi fethetti' },
  { month: 5, day: 19, title: 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı', year: 1919, description: 'Atatürk\'ün Samsun\'a çıkışı' },
  { month: 5, day: 29, title: 'İstanbul\'un Fethi', year: 1453, description: 'Fatih Sultan Mehmet\'in İstanbul\'u fethi' },
  
  // Haziran
  { month: 6, day: 5, title: 'Bedir Savaşı', year: 624, description: 'İslam tarihinin ilk büyük zaferi' },
  { month: 6, day: 15, title: 'Hendek Savaşı', year: 627, description: 'Medine\'nin savunulduğu önemli savaş' },
  { month: 6, day: 20, title: 'Uhud Savaşı', year: 625, description: 'Müslümanların ikinci büyük savaşı' },
  { month: 6, day: 26, title: 'Hudeybiye Antlaşması', year: 628, description: 'Mekkeli müşriklerle yapılan barış antlaşması' },
  
  // Temmuz
  { month: 7, day: 1, title: 'Denizcilik ve Kabotaj Bayramı', description: 'Türkiye\'de denizcilik bayramı' },
  { month: 7, day: 10, title: 'Mekke\'nin Fethi', year: 630, description: 'Hz. Muhammed (s.a.v.) Mekke\'yi fethetti' },
  { month: 7, day: 15, title: 'Demokrasi ve Milli Birlik Günü', description: '15 Temmuz şehitleri anma günü' },
  { month: 7, day: 16, title: 'Hicri Takvim Başlangıcı', year: 622, description: 'Hicri takvimin başlangıç tarihi' },
  { month: 7, day: 20, title: 'Hicret', year: 622, description: 'Hz. Muhammed (s.a.v.) ve Müslümanların Medine\'ye hicreti' },
  
  // Ağustos
  { month: 8, day: 5, title: 'Bedir Savaşı', year: 624, description: 'İslam tarihinin ilk büyük zaferi' },
  { month: 8, day: 15, title: 'Hendek Savaşı', year: 627, description: 'Medine\'nin savunulduğu önemli savaş' },
  { month: 8, day: 26, title: 'Mekke\'nin Fethi', year: 630, description: 'Mekke\'nin fethedildiği tarih' },
  { month: 8, day: 30, title: 'Zafer Bayramı', year: 1922, description: 'Büyük Taarruz\'un zaferle sonuçlanması' },
  
  // Eylül
  { month: 9, day: 1, title: 'Kur\'an-ı Kerim\'in İndirilmeye Başlanması', year: 610, description: 'İlk vahyin gelişi' },
  { month: 9, day: 5, title: 'Uhud Savaşı', year: 625, description: 'Müslümanların ikinci büyük savaşı' },
  { month: 9, day: 11, title: 'Hicret', year: 622, description: 'Hz. Muhammed\'in (s.a.v.) Medine\'ye hicreti' },
  { month: 9, day: 20, title: 'Hudeybiye Antlaşması', year: 628, description: 'Mekkeli müşriklerle yapılan barış antlaşması' },
  
  // Ekim
  { month: 10, day: 10, title: 'Mekke\'nin Fethi', year: 630, description: 'Hz. Muhammed (s.a.v.) Mekke\'yi fethetti' },
  { month: 10, day: 15, title: 'Bedir Savaşı', year: 624, description: 'İslam tarihinin ilk büyük zaferi' },
  { month: 10, day: 29, title: 'Cumhuriyet Bayramı', year: 1923, description: 'Türkiye Cumhuriyeti\'nin ilanı' },
  
  // Kasım
  { month: 11, day: 5, title: 'Hendek Savaşı', year: 627, description: 'Medine\'nin savunulduğu önemli savaş', quote: 'Sabır ve sebat gösterin, zira Allah sabredenlerle beraberdir.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 11, day: 10, title: 'Atatürk\'ün Vefatı', year: 1938, description: 'Atatürk\'ü anma günü', quote: 'Benim naçiz vücudum elbet bir gün toprak olacaktır, ancak Türkiye Cumhuriyeti ilelebet payidar kalacaktır.', quoteAuthor: 'Mustafa Kemal Atatürk' },
  { month: 11, day: 14, title: 'Dünya Diyabet Günü', description: 'Dünya Diyabet Günü', quote: 'Mide hastalıkların evidir. Perhiz ise ilaçların başıdır. Her hastalığın başı midedir.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 11, day: 15, title: 'Uhud Savaşı', year: 625, description: 'Müslümanların ikinci büyük savaşı', quote: 'Allah\'a ve Resulüne itaat edin, birbirinizle çekişmeyin; sonra korkuya kapılırsınız ve kuvvetiniz gider.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { month: 11, day: 21, title: 'Regaib Kandili', description: 'Recep ayının ilk Cuma gecesi', quote: 'Recep ayı Allah\'ın ayıdır, Şaban benim ayımdır, Ramazan ise ümmetimin ayıdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { month: 11, day: 25, title: 'Hudeybiye Antlaşması', year: 628, description: 'Mekkeli müşriklerle yapılan barış antlaşması', quote: 'Barış, savaştan daha hayırlıdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  
  // Aralık
  { month: 12, day: 5, title: 'Mekke\'nin Fethi', year: 630, description: 'Hz. Muhammed (s.a.v.) Mekke\'yi fethetti' },
  { month: 12, day: 10, title: 'İnsan Hakları Günü', description: 'Dünya İnsan Hakları Günü' },
  { month: 12, day: 15, title: 'Bedir Savaşı', year: 624, description: 'İslam tarihinin ilk büyük zaferi' },
  { month: 12, day: 21, title: 'Regaib Kandili', description: 'Recep ayının ilk Cuma gecesi' },
  { month: 12, day: 25, title: 'Hendek Savaşı', year: 627, description: 'Medine\'nin savunulduğu önemli savaş' },
];

// Yılın her günü için genel sözler (365 gün için yeterli çeşitlilik)
const DAILY_QUOTES: Array<{ quote: string; quoteAuthor: string }> = [
  { quote: 'Allah\'a güven, O\'na dayan, O\'na sığın. Eğer bilirsen, Allah sana yeter.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'İman, sabır ve şükürdür.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'En hayırlınız, insanlara en faydalı olanınızdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'İlim öğrenmek her Müslüman erkek ve kadına farzdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Allah\'ın en çok sevdiği amel, az da olsa devamlı olandır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Mümin, başkalarıyla iyi geçinen ve kendisiyle iyi geçinilen kimsedir.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Güzel söz sadakadır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Sabır, imanın yarısıdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Allah\'a ve ahiret gününe inanan, komşusuna iyilik etsin.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'İnsanların en hayırlısı, insanlara en faydalı olandır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Allah, güzel ahlaklı kimseyi sever.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Mümin, başkalarından emin olunan, kendisinden zarar gelmeyen kimsedir.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Allah\'a hamd, O\'na şükürdür.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Mide hastalıkların evidir. Perhiz ise ilaçların başıdır.', quoteAuthor: 'Hz. Muhammed (s.a.v.)' },
  { quote: 'Sabır ve sebat gösterin, zira Allah sabredenlerle beraberdir.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, sabredenleri sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'İyilik ve takva üzere yardımlaşın, günah ve düşmanlık üzere yardımlaşmayın.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, adaletli olanları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'İnsan, kendi emeğinin karşılığını mutlaka görür.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, güzel davrananları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'İyilik yapmak ve kötülükten sakınmak, Allah\'ın emridir.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'İnsan, kendi kazandığından başka bir şey elde edemez.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, tevbe edenleri ve temizlenenleri sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, müminlerin dostudur.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, kendisine tevekkül edenleri sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, sabredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, şükredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, iyilik yapanları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, adaletli olanları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, merhametli olanları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, affedenleri sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, sabırlı olanları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, şükredenleri sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, tevbe edenleri sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, temiz olanları sever.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, iyilik yapanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, sabredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, şükredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, tevbe edenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, temiz olanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, adaletli olanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, merhametli olanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, affedenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, sabırlı olanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, şükredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, tevbe edenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, temiz olanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, iyilik yapanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, sabredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, şükredenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, tevbe edenleri mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
  { quote: 'Allah, temiz olanları mükafatlandırır.', quoteAuthor: 'Kur\'an-ı Kerim' },
];

// Yılın gününe göre söz döndürür (1-365)
const getQuoteForDayOfYear = (dayOfYear: number): { quote: string; quoteAuthor: string } => {
  const index = (dayOfYear - 1) % DAILY_QUOTES.length;
  return DAILY_QUOTES[index];
};

export const getTodayEvents = (date: Date = new Date()): HistoricalEvent[] => {
  const month = date.getMonth() + 1; // JavaScript'te 0-11, bizde 1-12
  const day = date.getDate();
  
  const events = HISTORICAL_EVENTS.filter(
    (event) => event.month === month && event.day === day
  );

  // Eğer bugün için özel bir olay yoksa, genel bir söz ekle
  if (events.length === 0) {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const dailyQuote = getQuoteForDayOfYear(dayOfYear);
    
    return [{
      month,
      day,
      title: format(date, 'dd MMMM', { locale: tr }),
      description: 'Bugün için özel bir tarihsel olay bulunmamaktadır.',
      quote: dailyQuote.quote,
      quoteAuthor: dailyQuote.quoteAuthor,
    }];
  }

  // Eğer olaylar varsa ama söz yoksa, genel bir söz ekle
  return events.map(event => {
    if (!event.quote) {
      const startOfYear = new Date(date.getFullYear(), 0, 1);
      const dayOfYear = Math.floor((date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      const dailyQuote = getQuoteForDayOfYear(dayOfYear);
      return {
        ...event,
        quote: dailyQuote.quote,
        quoteAuthor: dailyQuote.quoteAuthor,
      };
    }
    return event;
  });
};

export const getRandomEvent = (): HistoricalEvent | null => {
  if (HISTORICAL_EVENTS.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * HISTORICAL_EVENTS.length);
  return HISTORICAL_EVENTS[randomIndex];
};

