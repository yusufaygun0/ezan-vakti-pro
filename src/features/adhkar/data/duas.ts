export type DuaCategory = 'daily' | 'prayer';

export type Dua = {
  id: string;
  name: string;
  arabic: string;
  turkishPronunciation: string;
  turkishTranslation: string;
  category: DuaCategory;
};

export const DUAS: Dua[] = [
  // Günlük Dualar
  {
    id: 'daily-1',
    name: 'Sabah Duası',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    turkishPronunciation: 'Asbahna ve asbahal mulku lillahi vel hamdu lillah',
    turkishTranslation: 'Sabah oldu ve mülk Allah\'a aittir. Hamd Allah\'a mahsustur.',
    category: 'daily',
  },
  {
    id: 'daily-2',
    name: 'Akşam Duası',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    turkishPronunciation: 'Amsayna ve amsal mulku lillahi vel hamdu lillah',
    turkishTranslation: 'Akşam oldu ve mülk Allah\'a aittir. Hamd Allah\'a mahsustur.',
    category: 'daily',
  },
  {
    id: 'daily-3',
    name: 'Yemek Duası',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    turkishPronunciation: 'Elhamdulillahillezi etamena ve sekana ve cealena muslimin',
    turkishTranslation: 'Bizi yediren, içiren ve Müslüman kılan Allah\'a hamd olsun.',
    category: 'daily',
  },
  {
    id: 'daily-4',
    name: 'Evden Çıkarken',
    arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    turkishPronunciation: 'Bismillahi tevekkeltu alallahi ve la havle ve la kuvvete illa billah',
    turkishTranslation: 'Allah\'ın adıyla, Allah\'a tevekkül ettim. Güç ve kuvvet ancak Allah\'tandır.',
    category: 'daily',
  },
  {
    id: 'daily-5',
    name: 'Eve Girerken',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ',
    turkishPronunciation: 'Allahumme inni es\'eluke hayral mevlic ve hayral mahric',
    turkishTranslation: 'Allah\'ım, girişin ve çıkışın hayrını senden istiyorum.',
    category: 'daily',
  },
  {
    id: 'daily-6',
    name: 'Uyku Duası',
    arabic: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ',
    turkishPronunciation: 'Bismike rabbi veda\'tu cenbi ve bike erfeuhu',
    turkishTranslation: 'Rabbim, senin adınla yanımı yere koydum ve senin adınla kaldıracağım.',
    category: 'daily',
  },
  {
    id: 'daily-7',
    name: 'Uyanma Duası',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    turkishPronunciation: 'Elhamdulillahillezi ahyana ba\'de ma ematena ve ileyhin nushur',
    turkishTranslation: 'Bizi öldürdükten sonra dirilten Allah\'a hamd olsun. Dönüş O\'nadır.',
    category: 'daily',
  },
  {
    id: 'daily-8',
    name: 'Banyo Duası',
    arabic: 'اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ',
    turkishPronunciation: 'Allahumme nekkini minel hataya kema yunekkal sevbul ebyadu mined denes',
    turkishTranslation: 'Allah\'ım, beni hatalardan temizle, tıpkı beyaz elbisenin kirden temizlendiği gibi.',
    category: 'daily',
  },
  {
    id: 'daily-9',
    name: 'Yolculuk Duası',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ',
    turkishPronunciation: 'Sübhanellezi sahhara lena haza ve ma kunna lehu mukrinin',
    turkishTranslation: 'Bunu bizim hizmetimize veren Allah\'ı tesbih ederim. Biz buna güç yetiremezdik.',
    category: 'daily',
  },
  {
    id: 'daily-10',
    name: 'İstiğfar',
    arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    turkishPronunciation: 'Estağfirullahal azim ellezi la ilahe illa huvel hayyul kayyum',
    turkishTranslation: 'Büyük Allah\'tan bağışlanma dilerim. O\'ndan başka ilah yoktur. O, Hayy ve Kayyum\'dur.',
    category: 'daily',
  },
  {
    id: 'daily-11',
    name: 'Sübhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    turkishPronunciation: 'Sübhanallah',
    turkishTranslation: 'Allah noksan sıfatlardan münezzehtir.',
    category: 'daily',
  },
  {
    id: 'daily-12',
    name: 'Elhamdülillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    turkishPronunciation: 'Elhamdülillah',
    turkishTranslation: 'Hamd Allah\'a mahsustur.',
    category: 'daily',
  },
  {
    id: 'daily-13',
    name: 'Allahu Ekber',
    arabic: 'اللَّهُ أَكْبَرُ',
    turkishPronunciation: 'Allahu ekber',
    turkishTranslation: 'Allah en büyüktür.',
    category: 'daily',
  },
  {
    id: 'daily-14',
    name: 'La İlahe İllallah',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    turkishPronunciation: 'La ilahe illallah',
    turkishTranslation: 'Allah\'tan başka ilah yoktur.',
    category: 'daily',
  },
  {
    id: 'daily-15',
    name: 'Hasbunallah',
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    turkishPronunciation: 'Hasbunallahu ve ni\'mel vekil',
    turkishTranslation: 'Allah bize yeter, O ne güzel vekildir.',
    category: 'daily',
  },
  {
    id: 'daily-16',
    name: 'İnna Lillahi',
    arabic: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    turkishPronunciation: 'İnna lillahi ve inna ileyhi raciun',
    turkishTranslation: 'Biz Allah\'a aidiz ve O\'na döneceğiz.',
    category: 'daily',
  },
  {
    id: 'daily-17',
    name: 'Rızık Duası',
    arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا',
    turkishPronunciation: 'Allahumme barik lena fima razaktana',
    turkishTranslation: 'Allah\'ım, bize verdiğin rızıkta bereket ver.',
    category: 'daily',
  },
  {
    id: 'daily-18',
    name: 'Sağlık Duası',
    arabic: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي',
    turkishPronunciation: 'Allahumme afini fi bedeni',
    turkishTranslation: 'Allah\'ım, bedenimde bana afiyet ver.',
    category: 'daily',
  },
  {
    id: 'daily-19',
    name: 'İlim Duası',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    turkishPronunciation: 'Rabbi zidni ilmen',
    turkishTranslation: 'Rabbim, ilmimi artır.',
    category: 'daily',
  },
  {
    id: 'daily-20',
    name: 'Sabır Duası',
    arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا',
    turkishPronunciation: 'Rabbenâ efriğ aleyna sabren',
    turkishTranslation: 'Rabbimiz, üzerimize sabır dök.',
    category: 'daily',
  },

  // Namaz Duaları
  {
    id: 'prayer-1',
    name: 'Sübhaneke',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ',
    turkishPronunciation: 'Sübhanekellahümme ve bihamdik ve tebarekesmük ve teala ceddük ve la ilahe gayruk',
    turkishTranslation: 'Allah\'ım, seni tesbih ederim, sana hamd ederim. İsmin mübarektir, şanın yücedir. Senden başka ilah yoktur.',
    category: 'prayer',
  },
  {
    id: 'prayer-2',
    name: 'Ettehiyyatü',
    arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ',
    turkishPronunciation: 'Ettehiyyatü lillahi vessalevati vettayyibat. Esselamu aleyke eyyuhen nebiyyu',
    turkishTranslation: 'Tüm dualar, salavatlar ve güzel sözler Allah\'a mahsustur. Ey Nebi, selam sana.',
    category: 'prayer',
  },
  {
    id: 'prayer-3',
    name: 'Allahümme Salli',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
    turkishPronunciation: 'Allahümme salli ala Muhammedin ve ala ali Muhammed',
    turkishTranslation: 'Allah\'ım, Muhammed\'e ve Muhammed\'in ailesine salat eyle.',
    category: 'prayer',
  },
  {
    id: 'prayer-4',
    name: 'Allahümme Barik',
    arabic: 'اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
    turkishPronunciation: 'Allahümme barik ala Muhammedin ve ala ali Muhammed',
    turkishTranslation: 'Allah\'ım, Muhammed\'e ve Muhammed\'in ailesine bereket ver.',
    category: 'prayer',
  },
  {
    id: 'prayer-5',
    name: 'Rabbena Atina',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    turkishPronunciation: 'Rabbenâ âtinâ fid dünyâ haseneten ve fil âhireti haseneten ve kınâ azâben nâr',
    turkishTranslation: 'Rabbimiz, bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi cehennem azabından koru.',
    category: 'prayer',
  },
  {
    id: 'prayer-6',
    name: 'Rabbenağfirli',
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    turkishPronunciation: 'Rabbenâğfir li ve li valideyye ve lil mü\'minine yevme yekumul hisab',
    turkishTranslation: 'Rabbimiz, beni, anne-babamı ve müminleri hesap gününde bağışla.',
    category: 'prayer',
  },
  {
    id: 'prayer-7',
    name: 'Kunut Duası 1',
    arabic: 'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ',
    turkishPronunciation: 'Allahümme innâ nesteînuke ve nestağfiruke ve nü\'minu bike',
    turkishTranslation: 'Allah\'ım, senden yardım isteriz, senden bağışlanma dileriz ve sana iman ederiz.',
    category: 'prayer',
  },
  {
    id: 'prayer-8',
    name: 'Kunut Duası 2',
    arabic: 'اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ',
    turkishPronunciation: 'Allahümme iyyake na\'budu ve leke nüsalli ve nescud',
    turkishTranslation: 'Allah\'ım, yalnız sana ibadet ederiz, yalnız senin için namaz kılarız ve secde ederiz.',
    category: 'prayer',
  },
  {
    id: 'prayer-9',
    name: 'Rükû Duası',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    turkishPronunciation: 'Sübhan rabbiyel azim',
    turkishTranslation: 'Büyük Rabbimi tesbih ederim.',
    category: 'prayer',
  },
  {
    id: 'prayer-10',
    name: 'Secde Duası',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    turkishPronunciation: 'Sübhan rabbiyel a\'la',
    turkishTranslation: 'Yüce Rabbimi tesbih ederim.',
    category: 'prayer',
  },
  {
    id: 'prayer-11',
    name: 'Tahiyyat Duası',
    arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ',
    turkishPronunciation: 'Ettehiyyatül mübarekatüs salevatüt tayyibatü lillah',
    turkishTranslation: 'Mübarek dualar, salavatlar ve güzel sözler Allah\'a mahsustur.',
    category: 'prayer',
  },
];

export const getDuasByCategory = (category: DuaCategory): Dua[] => {
  return DUAS.filter((dua) => dua.category === category);
};

export const getDailyDuas = (): Dua[] => getDuasByCategory('daily');
export const getPrayerDuas = (): Dua[] => getDuasByCategory('prayer');
