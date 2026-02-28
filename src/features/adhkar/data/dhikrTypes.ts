export type DhikrType = {
  id: string;
  name: string;
  arabic: string;
  turkishPronunciation: string;
  turkishTranslation: string;
  recommendedCount: number;
};

export const DHIKR_TYPES: DhikrType[] = [
  {
    id: 'subhanallah',
    name: 'Sübhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    turkishPronunciation: 'Sübhanallah',
    turkishTranslation: 'Allah noksan sıfatlardan münezzehtir.',
    recommendedCount: 33,
  },
  {
    id: 'alhamdulillah',
    name: 'Elhamdülillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    turkishPronunciation: 'Elhamdülillah',
    turkishTranslation: 'Hamd Allah\'a mahsustur.',
    recommendedCount: 33,
  },
  {
    id: 'allahu-ekber',
    name: 'Allahu Ekber',
    arabic: 'اللَّهُ أَكْبَرُ',
    turkishPronunciation: 'Allahu ekber',
    turkishTranslation: 'Allah en büyüktür.',
    recommendedCount: 33,
  },
  {
    id: 'la-ilaha',
    name: 'La İlahe İllallah',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    turkishPronunciation: 'La ilahe illallah',
    turkishTranslation: 'Allah\'tan başka ilah yoktur.',
    recommendedCount: 100,
  },
  {
    id: 'astaghfirullah',
    name: 'Estağfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    turkishPronunciation: 'Estağfirullah',
    turkishTranslation: 'Allah\'tan bağışlanma dilerim.',
    recommendedCount: 100,
  },
  {
    id: 'salawat',
    name: 'Salavat',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    turkishPronunciation: 'Allahümme salli ala Muhammed',
    turkishTranslation: 'Allah\'ım, Muhammed\'e salat eyle.',
    recommendedCount: 100,
  },
];

