export interface AnimalCatalogItem {
  id: string;
  name: string;
  role: string;
  category: 'wild' | 'domestic' | 'birds' | 'mythic';
  icon: string;
  avatarBg: string;
  avatarBorder?: string;
  roleColor?: string;
  details: string;
  badge?: string;
  defaultScale?: number;
}

export interface AnimalCategoryConfig {
  id: string;
  name: string;
  icon: string;
}

export const ANIMAL_CATEGORIES: AnimalCategoryConfig[] = [
  { id: 'all', name: 'Barchasi', icon: '🌟' },
  { id: 'wild', name: 'Yirtqichlar & O‘rmon', icon: '🐺' },
  { id: 'domestic', name: 'Uy & Ferma', icon: '🐎' },
  { id: 'birds', name: 'Qushlar & Parvoz', icon: '🦅' },
  { id: 'mythic', name: 'Afsonaviy & Suv', icon: '🐉' },
];

export const ALL_ANIMALS: AnimalCatalogItem[] = [
  // ── 1. YIRTQICHLAR & O‘RMON ──
  {
    id: 'wolf',
    name: 'Yovvoyi Bo‘ri',
    role: 'O‘rmon Ovchisi · To‘da Yetakchisi',
    category: 'wild',
    icon: '🐺',
    avatarBg: 'linear-gradient(135deg, #334155, #0f172a)',
    avatarBorder: '#94a3b8',
    roleColor: '#94a3b8',
    details: 'O‘tkir quloqlar, kulrang qalin mo‘yna, chaqqon tana, qalin dumi va kuchli tirnoqlar.',
    badge: 'Yirtqich',
    defaultScale: 1.0,
  },
  {
    id: 'bear',
    name: 'Qo‘ng‘ir Ayiq',
    role: 'Tayga Pahlavoni · Ulkan Kuch',
    category: 'wild',
    icon: '🐻',
    avatarBg: 'linear-gradient(135deg, #78350f, #451a03)',
    avatarBorder: '#d97706',
    roleColor: '#f59e0b',
    details: 'Bahaybat gavda, qo‘ng‘ir qalin jun, dumaloq quloqlar va ulkan o‘tkir tirnoqli panjalar.',
    badge: 'Baquvvat',
    defaultScale: 1.15,
  },
  {
    id: 'lion',
    name: 'Shohona Arslon (Sher)',
    role: 'Hayvonlar Qiroli · Sahro Hukmdori',
    category: 'wild',
    icon: '🦁',
    avatarBg: 'linear-gradient(135deg, #b45309, #78350f)',
    avatarBorder: '#f59e0b',
    roleColor: '#fbbf24',
    details: 'Shohona qalin yoli, oltin tusli baquvvat gavda, qora popukli dumi va viqorli qiyofa.',
    badge: 'Qirol',
    defaultScale: 1.1,
  },
  {
    id: 'tiger',
    name: 'Yo‘lbars (Tiger)',
    role: 'Chaqqon Yirtqich · Chiziqli Qoplon',
    category: 'wild',
    icon: '🐯',
    avatarBg: 'linear-gradient(135deg, #ea580c, #9a3412)',
    avatarBorder: '#f97316',
    roleColor: '#fb923c',
    details: 'Yorqin to‘q sariq mo‘yna, qora yo‘l-yo‘l chiziqlar, baquvvat jag‘ va chaqmoqdek chaqqonlik.',
    badge: 'Yirtqich',
    defaultScale: 1.05,
  },
  {
    id: 'fox',
    name: 'Ayyor Qizil Tulki',
    role: 'O‘rmon Donishmandi & Ayyor Ovchi',
    category: 'wild',
    icon: '🦊',
    avatarBg: 'linear-gradient(135deg, #f97316, #c2410c)',
    avatarBorder: '#ea580c',
    roleColor: '#fdba74',
    details: 'Olovrang qizil mo‘yna, oppoq ko‘krak va tomoq, uzun uchburchak quloqlar va ulkan momiq dum.',
    badge: 'Chaqqon',
    defaultScale: 0.9,
  },

  // ── 2. UY & FERMA HAYVONLARI ──
  {
    id: 'horse',
    name: 'Jangovar Ot (Tulpor)',
    role: 'Chopqir Ritsar Ulovi',
    category: 'domestic',
    icon: '🐎',
    avatarBg: 'linear-gradient(135deg, #854d0e, #451a03)',
    avatarBorder: '#eab308',
    roleColor: '#facc15',
    details: 'Ritsarlar va qahramonlar uchun baquvvat chopqir tulpor, qizil egar va jilov.',
    badge: 'Tulpor',
    defaultScale: 1.0,
  },
  {
    id: 'dog',
    name: 'Vafodor It (Dog)',
    role: 'Qorovul & Detektivning Sodiq Do‘sti',
    category: 'domestic',
    icon: '🐕',
    avatarBg: 'linear-gradient(135deg, #d97706, #78350f)',
    avatarBorder: '#f59e0b',
    roleColor: '#fcd34d',
    details: 'Qizil tasmali yoqa, oltin nishon, quvnoq dumi va do‘stona sodiq ko‘zlar.',
    badge: 'Do‘st',
    defaultScale: 0.85,
  },
  {
    id: 'cat',
    name: 'Yumron Mushuk (Cat)',
    role: 'Mayin Uy Mushugi',
    category: 'domestic',
    icon: '🐈',
    avatarBg: 'linear-gradient(135deg, #f97316, #9a3412)',
    avatarBorder: '#fb923c',
    roleColor: '#fed7aa',
    details: 'Zangori ko‘zlar, nozik mo‘ylovlar, egri nafis dumi va o‘ynoqi harakatlar.',
    badge: 'Yoqimtoy',
    defaultScale: 0.75,
  },
  {
    id: 'bull',
    name: 'Baquvvat Buqa (Bull)',
    role: 'Ferma Baquvvati · Egri Shoxlar',
    category: 'domestic',
    icon: '🐂',
    avatarBg: 'linear-gradient(135deg, #292524, #0c0a09)',
    avatarBorder: '#78716c',
    roleColor: '#a8a29e',
    details: 'Qudratli gavda, o‘tkir egri shoxlar, oltin burun halqasi va baquvvat tuyoqlar.',
    badge: 'Baquvvat',
    defaultScale: 1.1,
  },
  {
    id: 'sheep',
    name: 'Momiq Qo‘zichoq (Sheep)',
    role: 'Dala Jonivori · Mayin Jun',
    category: 'domestic',
    icon: '🐑',
    avatarBg: 'linear-gradient(135deg, #f8fafc, #cbd5e1)',
    avatarBorder: '#94a3b8',
    roleColor: '#e2e8f0',
    details: 'Bulutdek momiq oq jun, qora yoqimtoy yuz, osilgan quloqlar va quvnoq qadamlar.',
    badge: 'Momiq',
    defaultScale: 0.8,
  },

  // ── 3. QUSHLAR & PARVOZ ──
  {
    id: 'eagle',
    name: 'Qoya Burguti (Eagle)',
    role: 'Osmon Hukmdori · Yirtqich Qush',
    category: 'birds',
    icon: '🦅',
    avatarBg: 'linear-gradient(135deg, #78350f, #1c1917)',
    avatarBorder: '#f59e0b',
    roleColor: '#fde047',
    details: 'Keng yoyilgan bahaybat qanotlar, oppoq bosh, sariq ilgak tumshuq va o‘tkir changallar.',
    badge: 'Qush',
    defaultScale: 1.0,
  },
  {
    id: 'owl',
    name: 'Donishmand Boyo‘g‘li (Owl)',
    role: 'Tungi Donishmand Qush',
    category: 'birds',
    icon: '🦉',
    avatarBg: 'linear-gradient(135deg, #451a03, #1e1b4b)',
    avatarBorder: '#818cf8',
    roleColor: '#a5b4fc',
    details: 'Katta yumaloq sariq ko‘zlar, patli quloq tutamlari, qalin qanotlar va donishmand nigoh.',
    badge: 'Donishmand',
    defaultScale: 0.85,
  },
  {
    id: 'dove',
    name: 'Tinchlik Kabutari (Dove)',
    role: 'Oppoq Parvoz Qushi · Ezgulik Ramzi',
    category: 'birds',
    icon: '🕊️',
    avatarBg: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
    avatarBorder: '#38bdf8',
    roleColor: '#38bdf8',
    details: 'Qor kabi oppoq patlar, yoyilgan qanotlar va tumshug‘idagi yashil zaytun novdasi.',
    badge: 'Tinchlik',
    defaultScale: 0.75,
  },

  // ── 4. AFSONAVIY & SUV JONZOTLARI ──
  {
    id: 'dragon',
    name: 'Olov Purkovchi Ajdarho (Dragon)',
    role: 'Epik Olov Nafasi · Afsonaviy Yirtqich',
    category: 'mythic',
    icon: '🐉',
    avatarBg: 'linear-gradient(135deg, #14532d, #7f1d1d)',
    avatarBorder: '#ef4444',
    roleColor: '#f87171',
    details: 'Bahaybat qanotlar, qudratli tikanli dum, o‘tkir ko‘zlar va jangovar olov purkash xususiyati.',
    badge: 'Epik',
    defaultScale: 1.2,
  },
  {
    id: 'snake',
    name: 'Zaharli Kobra (Snake)',
    role: 'Xavfli Ilon · Yoyilgan Qalpoq',
    category: 'mythic',
    icon: '🐍',
    avatarBg: 'linear-gradient(135deg, #14532d, #052e16)',
    avatarBorder: '#22c55e',
    roleColor: '#4ade80',
    details: 'Keng yoyilgan kobra qalprog‘i, sariq xavfli naqshlar, miltillovchi tili va silliq tana.',
    badge: 'Xavfli',
    defaultScale: 0.9,
  },
  {
    id: 'shark',
    name: 'Yirtqich Akula (Shark)',
    role: 'Ummon Qo‘rquvi · O‘tkir Jag‘',
    category: 'mythic',
    icon: '🦈',
    avatarBg: 'linear-gradient(135deg, #0369a1, #082f49)',
    avatarBorder: '#38bdf8',
    roleColor: '#38bdf8',
    details: 'Torpedo shaklidagi ko‘k tanasi, uchburchak o‘tkir suzgichi, qator-qator oq tishlari va jabralar.',
    badge: 'Suv osti',
    defaultScale: 1.1,
  },
];

