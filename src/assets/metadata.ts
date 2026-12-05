// ============================================================
// ASSET METADATA SYSTEM
// Every asset in Stickman Studio has structured metadata.
// This enables the prompt parser and asset matcher to find,
// tag-match, and compose scenes automatically.
// ============================================================

export type AssetCategory =
  | 'character'
  | 'prop'
  | 'environment'
  | 'background'
  | 'clothing'
  | 'expression'
  | 'pose';

export type DepthLayer = 'sky' | 'background' | 'midground' | 'foreground';

export interface AnchorPoint {
  x: number;
  y: number;
}

export interface AttachmentPoints {
  head?: AnchorPoint;
  neck?: AnchorPoint;
  leftHand?: AnchorPoint;
  rightHand?: AnchorPoint;
  hip?: AnchorPoint;
  back?: AnchorPoint;
  feet?: AnchorPoint;
}

export interface AssetMetadata {
  id: string;
  category: AssetCategory;
  name: string;
  tags: string[];
  width: number;
  height: number;
  anchor: AnchorPoint;
  defaultDepth: DepthLayer;
  defaultScale: number;
  attachmentPoints?: AttachmentPoints;
  supportedPoses?: string[];
  supportedExpressions?: string[];
  compatibleClothes?: string[];
  compatibleProps?: string[];
  isProcedural?: boolean;
  rendererId: string;
}

// ============================================================
// MASTER ASSET METADATA REGISTRY
// ============================================================
export const ASSET_METADATA: Record<string, AssetMetadata> = {
  // ── CHARACTERS (RIGGED FORWARD KINEMATICS) ───────────────
  sherlock: {
    id: 'sherlock',
    category: 'character',
    name: 'Sherlok Xolms',
    tags: ['sherlock', 'holmes', 'detective', 'detektiv', 'serlok', 'xolms', 'investigator', 'inspector'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'inspect', 'think', 'notebook', 'explain', 'deduce', 'search', 'walk', 'chase', 'bow'],
    supportedExpressions: ['neutral', 'confident', 'surprised', 'happy'],
    compatibleClothes: ['coat', 'deerstalker', 'cape', 'none'],
    compatibleProps: ['magnifier', 'pipe', 'book'],
    rendererId: 'sherlock',
  },

  warrior: {
    id: 'warrior',
    category: 'character',
    name: 'Ritsar (Jangchi)',
    tags: ['warrior', 'knight', 'fighter', 'soldier', 'guard', 'defender', 'hero', 'champion', 'ritsar', 'retsor', 'retser', 'jangchi'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'midground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 100, y: -55 },
      leftHand: { x: -65, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'attack', 'defense', 'walk', 'run', 'jump', 'wave', 'victory', 'attackSword', 'holdSpear'],
    supportedExpressions: ['neutral', 'angry', 'confident', 'scared', 'happy'],
    compatibleClothes: ['armor', 'helmet', 'cape', 'none'],
    compatibleProps: ['sword', 'spear', 'shield', 'crown'],
    rendererId: 'warrior',
  },

  king: {
    id: 'king',
    category: 'character',
    name: 'Qirol (Shoh)',
    tags: ['king', 'shoh', 'qirol', 'podshoh', 'podsho', 'shahanshoh', 'hukmdor', 'monarch', 'emperor', 'sulton'],
    width: 110, height: 210, anchor: { x: 55, y: 105 },
    defaultDepth: 'foreground', defaultScale: 1.15,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 50, y: -10 },
      leftHand: { x: -50, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'command', 'scepter_high', 'sit', 'walk', 'think'],
    supportedExpressions: ['confident', 'neutral', 'angry', 'happy'],
    compatibleClothes: ['none'],
    compatibleProps: ['spear', 'sword', 'crown'],
    rendererId: 'king',
  },

  zombie: {
    id: 'zombie',
    category: 'character',
    name: 'Vahimali Zombi (Tirik Murda)',
    tags: ['zombie', 'undead', 'zombi', 'murda', 'monster', 'ghoul', 'walker'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 4, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'walk', 'attack', 'reach', 'scared'],
    supportedExpressions: ['neutral', 'angry', 'scared'],
    compatibleClothes: ['none'],
    compatibleProps: [],
    rendererId: 'zombie',
  },

  pirate: {
    id: 'pirate',
    category: 'character',
    name: 'Qaroqchi (Kapitan)',
    tags: ['pirate', 'qaroqchi', 'corsair', 'captain', 'kapitan', 'dengizchi', 'dengiz qaroqchisi'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'slash', 'charge', 'laugh', 'lookout', 'walk'],
    supportedExpressions: ['confident', 'angry', 'happy'],
    compatibleClothes: ['coat', 'boots', 'tricorne'],
    compatibleProps: ['sword', 'cutlass', 'flintlock'],
    rendererId: 'pirate',
  },

  chef: {
    id: 'chef',
    category: 'character',
    name: 'Bosh Oshpaz',
    tags: ['chef', 'cook', 'oshpaz', 'povar', 'oshxona', 'taom', 'bakery', 'kitchen'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'taste', 'fry', 'serve', 'walk'],
    supportedExpressions: ['happy', 'confident', 'neutral'],
    compatibleClothes: ['apron', 'toque'],
    compatibleProps: ['pan', 'spatula'],
    rendererId: 'chef',
  },

  soldier: {
    id: 'soldier',
    category: 'character',
    name: 'Harbiy Askar',
    tags: ['soldier', 'askar', 'harbiy', 'military', 'trooper', 'commando', 'army', 'snayper'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'aim', 'patrol', 'salute', 'charge'],
    supportedExpressions: ['serious', 'confident', 'angry'],
    compatibleClothes: ['helmet', 'vest', 'camo'],
    compatibleProps: ['rifle', 'radio'],
    rendererId: 'soldier',
  },

  scientist: {
    id: 'scientist',
    category: 'character',
    name: 'Olim (Tadqiqotchi)',
    tags: ['scientist', 'olim', 'professor', 'researcher', 'doktor', 'laboratoriya', 'chemist'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'experiment', 'think', 'discover', 'walk'],
    supportedExpressions: ['neutral', 'happy', 'surprised'],
    compatibleClothes: ['coat', 'glasses'],
    compatibleProps: ['flask', 'magnifier'],
    rendererId: 'scientist',
  },

  taxi_driver: {
    id: 'taxi_driver',
    category: 'character',
    name: 'Taksi Haydovchisi',
    tags: ['taxi_driver', 'taxist', 'taksist', 'taxi', 'taksi', 'haydovchi', 'shofyor', 'driver', 'cab', 'cabbie', 'chauffeur'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['drive', 'call_passenger', 'stand', 'drink_coffee', 'check_watch', 'walk'],
    supportedExpressions: ['confident', 'happy', 'neutral', 'surprised'],
    compatibleClothes: ['jacket', 'cap', 'sunglasses'],
    compatibleProps: ['steering_wheel', 'coffee_cup', 'keys'],
    rendererId: 'taxi_driver',
  },

  daydi: {
    id: 'daydi',
    category: 'character',
    name: 'Daydi (Ko‘cha sayog‘i)',
    tags: ['daydi', 'boshpanasiz', 'darbadar', 'sarson', 'hobo', 'vagrant', 'wanderer', 'beggar', 'kucha', 'ko‘cha'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'ask', 'walk', 'warm_hands', 'sit', 'rest'],
    supportedExpressions: ['neutral', 'sad', 'happy', 'surprised'],
    compatibleClothes: ['coat', 'scarf', 'beanie'],
    compatibleProps: ['staff', 'bindle', 'cup'],
    rendererId: 'daydi',
  },

  civilian: {
    id: 'civilian',
    category: 'character',
    name: 'Oddiy Inson (Fuqaro)',
    tags: ['civilian', 'oddiy_inson', 'odiy_inson', 'inson', 'odam', 'fuqaro', 'yigit', 'person', 'human', 'shahar'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'phone_chat', 'phone_text', 'coffee_sip', 'walk', 'wave'],
    supportedExpressions: ['neutral', 'happy', 'confident', 'surprised'],
    compatibleClothes: ['hoodie', 'jeans', 'sneakers'],
    compatibleProps: ['phone', 'coffee'],
    rendererId: 'civilian',
  },

  street_musician: {
    id: 'street_musician',
    category: 'character',
    name: 'Ko‘cha Musiqachisi (Gitarachi Daydi)',
    tags: ['street_musician', 'kocha_musiqachisi', 'gitarachi', 'gitarachi_daydi', 'sozanda', 'busker', 'musiqachi', 'daydi'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['play_guitar', 'sing', 'stand', 'sit', 'bow', 'walk'],
    supportedExpressions: ['confident', 'happy', 'sad', 'neutral'],
    compatibleClothes: ['jacket', 'scarf', 'cap'],
    compatibleProps: ['guitar'],
    rendererId: 'street_musician',
  },

  noir_detective: {
    id: 'noir_detective',
    category: 'character',
    name: 'Maxfiy Detektiv (Noir)',
    tags: ['noir_detective', 'maxfiy_detektiv', 'detektiv', 'agent', 'izquvar', 'tergovchi', 'fbi', 'police_detective', 'inspector', 'noir'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['badge', 'stand', 'investigate', 'comms', 'walk', 'interrogate'],
    supportedExpressions: ['confident', 'serious', 'neutral', 'angry'],
    compatibleClothes: ['trench_coat', 'fedora', 'holster'],
    compatibleProps: ['badge', 'dossier', 'flashlight'],
    rendererId: 'noir_detective',
  },

  police_officer: {
    id: 'police_officer',
    category: 'character',
    name: 'Politsiya Xodimi (Patrul)',
    tags: ['police_officer', 'politsiya_xodimi', 'palitsa_xodimi', 'politsiya', 'politsiyachi', 'palitsa', 'ment', 'militsiya', 'post_xodimi', 'patrul', 'police', 'cop', 'officer'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'stop', 'cuff', 'radio', 'salute', 'patrol', 'interrogate'],
    supportedExpressions: ['confident', 'serious', 'neutral', 'stern'],
    compatibleClothes: ['police_uniform', 'peaked_cap', 'duty_belt'],
    compatibleProps: ['baton', 'handcuffs', 'radio', 'bodycam'],
    rendererId: 'police_officer',
  },

  trump: {
    id: 'trump',
    category: 'character',
    name: 'Prezident Donald Trump',
    tags: ['trump', 'donald_trump', 'president_trump', 'trampt', 'donilt_trampt', 'prezident', 'president', 'usa', 'maga', 'potus'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['speech', 'thumbs_up', 'sign_order', 'fist_pump', 'dance', 'wave', 'walk'],
    supportedExpressions: ['confident', 'energetic', 'serious', 'smile'],
    compatibleClothes: ['navy_suit', 'red_tie', 'white_shirt'],
    compatibleProps: ['executive_order', 'gold_pen', 'microphone'],
    rendererId: 'trump',
  },

  toxic_zombie: {
    id: 'toxic_zombie',
    category: 'character',
    name: 'Toksik Zombi (Radiatsion Mutatsiyalangan)',
    tags: ['toxic_zombie', 'toksik_zombi', 'mutant_zombie', 'biohazard_zombie', 'radioactive_zombie', 'mutant', 'toxic', 'zombi', 'undead'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'attack', 'crawl', 'roar', 'walk'],
    supportedExpressions: ['angry', 'scary', 'mutant', 'roar'],
    compatibleClothes: ['hazmat_suit', 'gas_mask', 'hazard_stripes'],
    compatibleProps: ['toxic_canister', 'mutant_claw', 'acid_vial'],
    rendererId: 'toxic_zombie',
  },

  frost_zombie: {
    id: 'frost_zombie',
    category: 'character',
    name: 'Muz Zombi (Qor & Qahraton Tirik Murdasi)',
    tags: ['frost_zombie', 'muz_zombi', 'muzlagan_zombi', 'ice_zombie', 'arctic_zombie', 'frostbite', 'blizzard', 'glacier', 'undead'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 45, y: -10 },
      leftHand: { x: -45, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'strike', 'claw_swipe', 'howl', 'walk'],
    supportedExpressions: ['frozen', 'scary', 'piercing', 'cold'],
    compatibleClothes: ['frozen_tunic', 'frost_fur', 'ice_crown'],
    compatibleProps: ['ice_club', 'frost_claws', 'icicles'],
    rendererId: 'frost_zombie',
  },

  schoolboy: {
    id: 'schoolboy',
    category: 'character',
    name: 'Maktab O‘quvchisi (O‘g‘il bola)',
    tags: ['schoolboy', 'maktab_uquvchisi', 'maktab_oquvchisi', 'oquvchi_bola', 'uquvchi_bola', 'ugol_bola', 'ogil_bola', 'student_boy', 'school', 'o‘quvchi', 'maktab'],
    width: 90, height: 185, anchor: { x: 45, y: 95 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 40, y: -10 },
      leftHand: { x: -40, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -18, y: -50 },
    },
    supportedPoses: ['stand', 'raise_hand', 'read', 'write', 'walk', 'cheer'],
    supportedExpressions: ['happy', 'confident', 'studious', 'smart'],
    compatibleClothes: ['school_uniform', 'navy_vest', 'school_tie'],
    compatibleProps: ['backpack', 'notebook', 'pencil', 'textbook'],
    rendererId: 'schoolboy',
  },

  schoolgirl: {
    id: 'schoolgirl',
    category: 'character',
    name: 'Maktab O‘quvchisi (Qiz bola)',
    tags: ['schoolgirl', 'maktab_qizi', 'oquvchi_qiz', 'uquvchi_qiz', 'qizbola_oquvchi', 'qizbola_uquvchi', 'qizbola', 'student_girl', 'school', 'o‘quvchi', 'maktab'],
    width: 90, height: 180, anchor: { x: 45, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 40, y: -10 },
      leftHand: { x: -40, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -18, y: -50 },
    },
    supportedPoses: ['stand', 'raise_hand', 'read', 'wave', 'walk', 'thinking'],
    supportedExpressions: ['happy', 'smiling', 'cheerful', 'sweet'],
    compatibleClothes: ['school_blouse', 'pleated_skirt', 'ribbon_bow', 'white_socks'],
    compatibleProps: ['pink_backpack', 'textbook', 'ruler'],
    rendererId: 'schoolgirl',
  },

  student_girl: {
    id: 'student_girl',
    category: 'character',
    name: "Talaba Qiz (Uzun och soch, pushti kofta)",
    tags: [
      'student_girl',
      'talaba_qiz',
      'talaba',
      'studentka',
      'talaba_qiz_1',
      'talaba_qiz1',
      'universitet_qizi',
      'och_soch',
      'uzun_soch',
      'pushti_kofta',
      'hoodie',
      'qiz'
    ],
    width: 90, height: 180, anchor: { x: 45, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 40, y: -10 },
      leftHand: { x: -40, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -18, y: -50 },
    },
    supportedPoses: ['stand', 'wave', 'study', 'coffee', 'walk', 'think', 'sit'],
    supportedExpressions: ['happy', 'smiling', 'cheerful', 'sweet', 'confident'],
    compatibleClothes: ['pink_hoodie', 'blue_jeans', 'white_sneakers'],
    compatibleProps: ['laptop', 'coffee_cup'],
    rendererId: 'student_girl',
  },

  student_girl_2: {
    id: 'student_girl_2',
    category: 'character',
    name: "Talaba Qiz 2 (Uzun to’q soch, yashil sviter)",
    tags: [
      'student_girl_2',
      'talaba_qiz_2',
      'talaba_qiz2',
      'studentka_2',
      'uzun_toq_soch',
      'toq_soch',
      'yashil_sviter',
      'knitted_sweater',
      'talaba',
      'qiz',
      'darslik',
      'planshet'
    ],
    width: 90, height: 180, anchor: { x: 45, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 40, y: -10 },
      leftHand: { x: -40, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -18, y: -50 },
    },
    supportedPoses: ['stand', 'wave', 'study', 'walk', 'think', 'sit'],
    supportedExpressions: ['happy', 'smiling', 'studious', 'smart', 'calm'],
    compatibleClothes: ['green_sweater', 'dark_jeans', 'black_shoes'],
    compatibleProps: ['books', 'tablet'],
    rendererId: 'student_girl_2',
  },

  student_girl_3: {
    id: 'student_girl_3',
    category: 'character',
    name: "Talaba Qiz 3 (O’rta jigarrang soch, ko’k kurtka)",
    tags: [
      'student_girl_3',
      'talaba_qiz_3',
      'talaba_qiz3',
      'studentka_3',
      'orta_soch',
      'jigarrang_soch',
      'kok_kurtka',
      'blue_jacket',
      'talaba',
      'qiz',
      'smartfon',
      'sumka'
    ],
    width: 90, height: 180, anchor: { x: 45, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 40, y: -10 },
      leftHand: { x: -40, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -18, y: -50 },
    },
    supportedPoses: ['stand', 'wave', 'study', 'walk', 'think', 'sit'],
    supportedExpressions: ['happy', 'smiling', 'active', 'cheerful', 'confident'],
    compatibleClothes: ['blue_jacket', 'white_tee', 'dark_pants'],
    compatibleProps: ['phone', 'bag'],
    rendererId: 'student_girl_3',
  },

  student_guy: {
    id: 'student_guy',
    category: 'character',
    name: "Talaba Yigit (Qisqa jigarrang soch, universitet futbolkasi)",
    tags: [
      'student_guy',
      'talaba_yigit',
      'talaba_bola',
      'yigit_talaba',
      'qisqa_soch',
      'universitet_futbolkasi',
      'hayol_univ',
      'talaba',
      'yigit',
      'talaba_yigit'
    ],
    width: 95, height: 185, anchor: { x: 47, y: 92 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -92 },
      rightHand: { x: 42, y: -10 },
      leftHand: { x: -42, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['stand', 'wave', 'study', 'walk', 'think', 'sit'],
    supportedExpressions: ['happy', 'confident', 'smiling', 'sporty'],
    compatibleClothes: ['university_tshirt', 'blue_jeans', 'sneakers'],
    compatibleProps: ['water_bottle', 'backpack'],
    rendererId: 'student_guy',
  },

  roommates: {
    id: 'roommates',
    category: 'character',
    name: "Ikki Uy Sherigi (Oddiy uy kiyimi, qo‘rqqan talaba qizlar)",
    tags: [
      'roommates',
      'student_roommates',
      'ikki_uy_sherigi',
      'uy_sheriklari',
      'sherik_qizlar',
      'talaba_qizlar',
      'qorqqan_qizlar',
      'qorquv',
      'uy_kiyimi',
      'pijama',
      'xudi',
      'shippak',
      'telefon',
      'talaba'
    ],
    width: 140, height: 180, anchor: { x: 70, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: {
      head: { x: 0, y: -90 },
      rightHand: { x: 50, y: -10 },
      leftHand: { x: -50, y: -10 },
      hip: { x: 0, y: 0 },
      back: { x: -20, y: -50 },
    },
    supportedPoses: ['scared', 'listen', 'hide', 'whisper', 'call', 'stand'],
    supportedExpressions: ['scared', 'surprised', 'neutral', 'sad'],
    compatibleClothes: ['hoodie', 'pajama', 'fluffy_slippers'],
    compatibleProps: ['smartphone', 'blanket'],
    rendererId: 'roommates',
  },

  investigation_detective: {
    id: 'investigation_detective',
    category: 'character',
    name: 'Tergovchi Detektiv (Idaho Detective)',
    tags: ['investigation_detective', 'idaho_detective', 'tergovchi', 'detektiv', 'suit', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'point', 'sit', 'wave'],
    supportedExpressions: ['neutral', 'serious', 'confident', 'thoughtful'],
    compatibleClothes: ['suit', 'trenchcoat'],
    compatibleProps: ['badge', 'notepad', 'magnifying_glass'],
    rendererId: 'investigation_detective',
  },

  police_chief: {
    id: 'police_chief',
    category: 'character',
    name: 'Politsiya boshlig‘i (Police Chief)',
    tags: ['police_chief', 'policeChief', 'politsiya_boshligi', 'boshliq', 'chief', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'point', 'sit', 'wave'],
    supportedExpressions: ['neutral', 'serious', 'confident', 'angry'],
    compatibleClothes: ['chief_uniform', 'police_uniform'],
    compatibleProps: ['radio', 'badge', 'handcuffs'],
    rendererId: 'police_chief',
  },

  fbi_agent: {
    id: 'fbi_agent',
    category: 'character',
    name: 'FBI agenti (Federal Agent)',
    tags: ['fbi_agent', 'fbiAgent', 'fbi', 'federal_agent', 'agent', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'point', 'sit', 'wave'],
    supportedExpressions: ['neutral', 'serious', 'confident'],
    compatibleClothes: ['fbi_vest', 'suit'],
    compatibleProps: ['fbi_badge', 'gun', 'radio'],
    rendererId: 'fbi_agent',
  },

  dna_expert: {
    id: 'dna_expert',
    category: 'character',
    name: 'DNK mutaxassisi (DNA Expert / Genealog)',
    tags: ['dna_expert', 'dnaExpert', 'dnk_mutaxassisi', 'genealog', 'laborant', 'scientist', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'point', 'sit', 'wave'],
    supportedExpressions: ['neutral', 'serious', 'happy'],
    compatibleClothes: ['lab_coat', 'gloves'],
    compatibleProps: ['test_tube', 'microscope', 'clipboard'],
    rendererId: 'dna_expert',
  },

  suspect: {
    id: 'suspect',
    category: 'character',
    name: 'Gumondor (Bryan Kohberger)',
    tags: ['suspect', 'gumondor', 'kohberger', 'bryan', 'casual', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'sit', 'sad'],
    supportedExpressions: ['neutral', 'serious', 'sad', 'scared'],
    compatibleClothes: ['jacket', 'jeans'],
    compatibleProps: ['none'],
    rendererId: 'suspect',
  },

  suspect_court: {
    id: 'suspect_court',
    category: 'character',
    name: 'Gumondor — Sud kiyimi (Suspect in Custody)',
    tags: ['suspect_court', 'suspectCourt', 'gumondor_sud', 'sud_kiyimi', 'custody', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'sit', 'sad'],
    supportedExpressions: ['neutral', 'serious', 'sad', 'scared'],
    compatibleClothes: ['orange_prison_uniform'],
    compatibleProps: ['handcuffs'],
    rendererId: 'suspect_court',
  },

  judge: {
    id: 'judge',
    category: 'character',
    name: 'Sudya (Judge)',
    tags: ['judge', 'sudya', 'sud_raisi', 'court', 'robes', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'sit', 'point', 'wave'],
    supportedExpressions: ['neutral', 'serious', 'confident'],
    compatibleClothes: ['judge_robe'],
    compatibleProps: ['gavel', 'law_book'],
    rendererId: 'judge',
  },

  roommate_one: {
    id: 'roommate_one',
    category: 'character',
    name: 'Uy sherigi 1 (Dylan Mortensen)',
    tags: ['roommate_one', 'roommateOne', 'uy_sherigi_1', 'dylan', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'sit', 'scared'],
    supportedExpressions: ['scared', 'surprised', 'sad', 'neutral'],
    compatibleClothes: ['casual', 'hoodie'],
    compatibleProps: ['smartphone'],
    rendererId: 'roommate_one',
  },

  roommate_two: {
    id: 'roommate_two',
    category: 'character',
    name: 'Uy sherigi 2 (Bethany Funke)',
    tags: ['roommate_two', 'roommateTwo', 'uy_sherigi_2', 'bethany', 'investigation'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'walk', 'sit', 'scared'],
    supportedExpressions: ['scared', 'surprised', 'sad', 'neutral'],
    compatibleClothes: ['casual', 'sweater'],
    compatibleProps: ['smartphone'],
    rendererId: 'roommate_two',
  },

  // ── Antwerp Diamond Heist Characters (Bob's Case Files) ──
  bob: {
    id: 'bob',
    category: 'character',
    name: "Bob (Boshlovchi Detektiv)",
    tags: ['bob', 'detective_bob', 'bobs_case_files', 'fedora', 'glasses', 'trenchcoat', 'antwerp', 'host', 'detektiv'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['thinkChin', 'point', 'shrug', 'talk', 'idle', 'stand', 'walk'],
    supportedExpressions: ['neutral', 'serious', 'confident', 'thoughtful', 'happy'],
    compatibleClothes: ['trenchcoat', 'fedora'],
    compatibleProps: ['briefcase', 'halfEatenSandwich', 'diamond'],
    rendererId: 'bob',
  },

  leonardo: {
    id: 'leonardo',
    category: 'character',
    name: "Leonardo Notarbartolo (Olmos savdogari)",
    tags: ['leonardo', 'notarbartolo', 'leonardo_notarbartolo', 'thief', 'suit', 'antwerp', 'gang_leader'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['stand', 'talk', 'idle', 'whisper', 'crouchTinker', 'carryBriefcase'],
    supportedExpressions: ['confident', 'neutral', 'serious'],
    compatibleClothes: ['suit', 'tie'],
    compatibleProps: ['briefcase', 'diamond', 'blueprint', 'key'],
    rendererId: 'leonardo',
  },

  leonardoCourt: {
    id: 'leonardoCourt',
    category: 'character',
    name: "Leonardo (Sudlanuvchi mahbus)",
    tags: ['leonardoCourt', 'leonardo_court', 'prison', 'orange_uniform', 'handcuffs', 'antwerp', 'mahbus'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['handcuffed', 'stand', 'sit', 'idle', 'talk'],
    supportedExpressions: ['sad', 'neutral', 'serious'],
    compatibleClothes: ['orange_prison_uniform'],
    compatibleProps: ['handcuffs'],
    rendererId: 'leonardoCourt',
  },

  electronicsExpert: {
    id: 'electronicsExpert',
    category: 'character',
    name: "The Genius (Elektronik daho)",
    tags: ['electronicsExpert', 'electronics_expert', 'the_genius', 'genius', 'sensor_bypass', 'antwerp', 'hacker'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['crouchTinker', 'stand', 'idle', 'talk', 'sneakRun'],
    supportedExpressions: ['neutral', 'serious', 'confident'],
    compatibleClothes: ['tactical_jacket', 'backpack'],
    compatibleProps: ['hairSprayCan', 'blueprint'],
    rendererId: 'electronicsExpert',
  },

  locksmith: {
    id: 'locksmith',
    category: 'character',
    name: "The King of Keys (Qulf ustasi)",
    tags: ['locksmith', 'the_king_of_keys', 'king_of_keys', 'vault_keys', 'antwerp', 'qulfbuzar'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['holdKeyUp', 'crouchTinker', 'stand', 'idle', 'talk'],
    supportedExpressions: ['confident', 'neutral', 'serious'],
    compatibleClothes: ['overalls', 'toolbelt'],
    compatibleProps: ['key'],
    rendererId: 'locksmith',
  },

  lookout: {
    id: 'lookout',
    category: 'character',
    name: "Speedy (Kuzatuvchi)",
    tags: ['lookout', 'speedy', 'driver', 'nervous', 'antwerp', 'posbon'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['nervous', 'binoculars', 'phoneCall', 'runWithBag', 'stand', 'idle'],
    supportedExpressions: ['scared', 'serious', 'neutral'],
    compatibleClothes: ['hoodie'],
    compatibleProps: ['phone', 'binoculars', 'trashBag'],
    rendererId: 'lookout',
  },

  monster: {
    id: 'monster',
    category: 'character',
    name: "The Monster (Qora siluet)",
    tags: ['monster', 'the_monster', 'brute_force', 'silhouette', 'antwerp', 'siluet'],
    width: 90, height: 180, anchor: { x: 45, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.15,
    attachmentPoints: { head: { x: 0, y: -100 }, rightHand: { x: 48, y: 10 }, leftHand: { x: -48, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -60 } },
    supportedPoses: ['stand', 'walk', 'idle', 'crouchTinker', 'runWithBag'],
    supportedExpressions: ['neutral'],
    compatibleClothes: ['dark_silhouette'],
    compatibleProps: ['duffelBag', 'trashBag'],
    rendererId: 'monster',
  },

  forestOwner: {
    id: 'forestOwner',
    category: 'character',
    name: "August Van Camp (O‘rmon egasi)",
    tags: ['forestOwner', 'forest_owner', 'august_van_camp', 'farmer', 'hunter', 'stick', 'antwerp', 'fermer'],
    width: 80, height: 160, anchor: { x: 40, y: 80 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    attachmentPoints: { head: { x: 0, y: -90 }, rightHand: { x: 42, y: 10 }, leftHand: { x: -42, y: 10 }, hip: { x: 0, y: 0 }, back: { x: 0, y: -50 } },
    supportedPoses: ['walkWithStick', 'stand', 'point', 'shockedFreeze', 'talk', 'idle'],
    supportedExpressions: ['neutral', 'serious', 'surprised'],
    compatibleClothes: ['country_hat', 'vest', 'boots'],
    compatibleProps: ['halfEatenSandwich', 'envelope', 'receipt'],
    rendererId: 'forestOwner',
  },

  superman: {
    id: 'superman',
    category: 'character',
    name: 'Superman (Supermen)',
    tags: ['superman', 'supermen', 'super_man', 'superhero', 'clark_kent', 'hero', 'kripton'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stand', 'fly', 'punch', 'laser', 'power', 'walk'],
    supportedExpressions: ['confident', 'heroic', 'determined'],
    rendererId: 'superman',
  },

  batman: {
    id: 'batman',
    category: 'character',
    name: 'Batman (Dark Knight — Masterpiece)',
    tags: ['batman', 'betman', 'dark_knight', 'qora_ritsar', 'bruce_wayne', 'gotham', 'posbon', 'batarang', 'cape'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stand', 'guard', 'punch', 'batarang', 'cape_spread', 'crouch', 'glide', 'strike', 'walk'],
    supportedExpressions: ['serious', 'stern', 'intense'],
    rendererId: 'batman',
  },

  thor: {
    id: 'thor',
    category: 'character',
    name: 'Thor (Tor)',
    tags: ['thor', 'tor', 'asgard', 'mjolnir', 'momaqaldiroq', 'thunder', 'god_of_thunder'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['hammer_high', 'strike', 'stand', 'fly', 'roar', 'walk'],
    supportedExpressions: ['confident', 'fierce', 'heroic'],
    rendererId: 'thor',
  },

  goblin: {
    id: 'goblin',
    category: 'character',
    name: 'Goblin',
    tags: ['goblin', 'pakana_yirtqich', 'yovuz_maxluq', 'orq', 'monster'],
    width: 90, height: 160, anchor: { x: 45, y: 80 },
    defaultDepth: 'foreground', defaultScale: 0.9,
    supportedPoses: ['sneak', 'cackle', 'stab', 'steal', 'stand', 'walk'],
    supportedExpressions: ['scary', 'cackling', 'sneaky'],
    rendererId: 'goblin',
  },

  vampire: {
    id: 'vampire',
    category: 'character',
    name: 'Vampir (Graf Drakula)',
    tags: ['vampire', 'vamper', 'vampir', 'drakula', 'dracula', 'qonxor', 'qonxo‘r'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['hypnotize', 'bite', 'sip', 'stand', 'stalk', 'transform'],
    supportedExpressions: ['scary', 'hypnotic', 'smirking'],
    rendererId: 'vampire',
  },

  skeleton: {
    id: 'skeleton',
    category: 'character',
    name: 'Skelet (Skilit Jangchi)',
    tags: ['skeleton', 'skilit', 'skelet', 'suyak_odam', 'undead', 'bones'],
    width: 95, height: 195, anchor: { x: 47, y: 97 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['attack', 'shield_block', 'rattle', 'stand', 'collapse', 'walk'],
    supportedExpressions: ['scary', 'spooky', 'rattling'],
    rendererId: 'skeleton',
  },

  cyclops: {
    id: 'cyclops',
    category: 'character',
    name: 'Siklop (Dev Kilop)',
    tags: ['cyclops', 'kilop', 'siklop', 'kiklop', 'bir_kozli_dev', 'dev', 'giant'],
    width: 130, height: 230, anchor: { x: 65, y: 115 },
    defaultDepth: 'foreground', defaultScale: 1.15,
    supportedPoses: ['smash', 'roar', 'throw_rock', 'stand', 'stomp', 'walk'],
    supportedExpressions: ['angry', 'furious', 'roaring'],
    rendererId: 'cyclops',
  },

  centaur: {
    id: 'centaur',
    category: 'character',
    name: 'Kentavr (Kentaver)',
    tags: ['centaur', 'kentaver', 'kentavr', 'ot_odam', 'mythology', 'archer'],
    width: 150, height: 220, anchor: { x: 75, y: 110 },
    defaultDepth: 'foreground', defaultScale: 1.1,
    supportedPoses: ['aim_bow', 'rear_up', 'gallop', 'stand', 'charge', 'walk'],
    supportedExpressions: ['confident', 'focused', 'fierce'],
    rendererId: 'centaur',
  },

  griffin: {
    id: 'griffin',
    category: 'character',
    name: 'Grifon (Burgut-Arslon)',
    tags: ['griffin', 'grifon', 'gryphon', 'burgut_arslon', 'mythology', 'winged_beast'],
    width: 160, height: 220, anchor: { x: 80, y: 110 },
    defaultDepth: 'foreground', defaultScale: 1.15,
    supportedPoses: ['spread_wings', 'swoop', 'stand', 'hover', 'pounce', 'walk'],
    supportedExpressions: ['angry', 'fierce', 'majestic'],
    rendererId: 'griffin',
  },

  wizard: {
    id: 'wizard',
    category: 'character',
    name: 'Sehrgar (Donishmand Mag)',
    tags: ['wizard', 'sehrgar', 'jodugar', 'mag', 'mage', 'afsungar', 'sorcerer', 'magic'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['cast_spell', 'read_tome', 'summon', 'stand', 'ponder', 'walk'],
    supportedExpressions: ['neutral', 'wise', 'mysterious'],
    rendererId: 'wizard',
  },

  ninja: {
    id: 'ninja',
    category: 'character',
    name: 'Yapon Ninja (Shinobi)',
    tags: ['ninja', 'ninzya', 'shinobi', 'katana', 'shuriken', 'japan'],
    width: 95, height: 195, anchor: { x: 47, y: 97 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stealth', 'slash', 'shuriken_throw', 'stand', 'wall_crouch', 'walk'],
    supportedExpressions: ['neutral', 'focused', 'fierce'],
    rendererId: 'ninja',
  },

  astronaut: {
    id: 'astronaut',
    category: 'character',
    name: 'Kosmonavt (Fazogir)',
    tags: ['astronaut', 'kosmonavt', 'fazogir', 'space', 'nasa', 'skafandr'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['moon_walk', 'zero_gravity', 'plant_flag', 'stand', 'salute', 'scanner'],
    supportedExpressions: ['happy', 'confident', 'neutral'],
    rendererId: 'astronaut',
  },

  samurai: {
    id: 'samurai',
    category: 'character',
    name: 'Samuray (Ronin)',
    tags: ['samurai', 'samuray', 'ronin', 'kabuto', 'katana', 'bushido'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['draw_blade', 'iaido_strike', 'stand', 'meditate', 'guard', 'walk'],
    supportedExpressions: ['confident', 'stoic', 'fierce'],
    rendererId: 'samurai',
  },

  viking: {
    id: 'viking',
    category: 'character',
    name: 'Viking (Shimol Jangchisi)',
    tags: ['viking', 'vikinglar', 'bolta', 'qalqon', 'valhalla', 'nordic'],
    width: 105, height: 200, anchor: { x: 52, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['axe_smash', 'shield_bash', 'war_cry', 'stand', 'charge', 'walk'],
    supportedExpressions: ['angry', 'fierce', 'confident'],
    rendererId: 'viking',
  },

  cyborg: {
    id: 'cyborg',
    category: 'character',
    name: 'Kiborg (Robot)',
    tags: ['cyborg', 'kiborg', 'robot', 'terminator', 'plasma', 'laser'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['target_lock', 'laser_blast', 'reboot', 'stand', 'hover', 'walk'],
    supportedExpressions: ['neutral', 'robotic', 'focused'],
    rendererId: 'cyborg',
  },

  mummy: {
    id: 'mummy',
    category: 'character',
    name: 'Mumiya (Qadimgi Fir’avn)',
    tags: ['mummy', 'mumiya', 'pharaoh', 'firavn', 'pyramid', 'curse'],
    width: 95, height: 195, anchor: { x: 47, y: 97 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['curse', 'lurch', 'reach', 'stand', 'unwrap', 'walk'],
    supportedExpressions: ['scary', 'spooky', 'curious'],
    rendererId: 'mummy',
  },

  joker: {
    id: 'joker',
    category: 'character',
    name: 'Joker (Arthur Fleck — Illustrated FK Masterpiece)',
    tags: [
      'joker', 'jokey', 'masharaboz', 'telba_joker', 'clown', 'kloun',
      'arthur_fleck', 'joaquin_phoenix', 'xoakin_feniks', 'joker_puppet',
      'illustrated_joker', 'smile_hands', 'revolver', 'dance', 'staircase_dance'
    ],
    width: 95, height: 195, anchor: { x: 47, y: 97 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['staircase_dance', 'put_on_smile', 'stand', 'theatrical_bow', 'mad_laugh', 'bang_pistol'],
    supportedExpressions: ['happy', 'crazy', 'smiling'],
    rendererId: 'joker',
  },

  cowboy: {
    id: 'cowboy',
    category: 'character',
    name: 'Kovboy (G‘arb Mergani)',
    tags: ['cowboy', 'kovboy', 'sheriff', 'revolver', 'lasso', 'western'],
    width: 95, height: 195, anchor: { x: 47, y: 97 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['quick_draw', 'twirl_lasso', 'aim_revolver', 'stand', 'lean', 'walk'],
    supportedExpressions: ['confident', 'calm', 'smirking'],
    rendererId: 'cowboy',
  },

  sea_king: {
    id: 'sea_king',
    category: 'character',
    name: 'Dengiz Qiroli (Poseydon)',
    tags: ['sea_king', 'neptun', 'poseydon', 'poseidon', 'trident', 'ocean', 'king'],
    width: 105, height: 205, anchor: { x: 52, y: 102 },
    defaultDepth: 'foreground', defaultScale: 1.05,
    supportedPoses: ['raise_trident', 'summon_wave', 'swim', 'stand', 'point', 'dive'],
    supportedExpressions: ['commanding', 'majestic', 'fierce'],
    rendererId: 'sea_king',
  },

  mountaineer: {
    id: 'mountaineer',
    category: 'character',
    name: 'Alpinist (Tog‘ Sayyohi)',
    tags: ['mountaineer', 'alpinist', 'climbing', 'ice_axe', 'mountain', 'snow'],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['climb_ice', 'plant_flag', 'binoculars', 'stand', 'rest', 'trek'],
    supportedExpressions: ['determined', 'adventurous', 'calm'],
    rendererId: 'mountaineer',
  },

  pennywise: {
    id: 'pennywise',
    category: 'character',
    name: 'Pennywise (IT — Raqqos Kloun)',
    tags: [
      'pennywise', 'pennivays', 'it', 'it_clown', 'dancing_clown', 'qonli_kloun',
      'vahimali_kloun', 'balloon', 'red_balloon', 'clown', 'horror', 'scary'
    ],
    width: 95, height: 195, anchor: { x: 47, y: 97 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stand', 'balloon', 'dance', 'beckon', 'laugh', 'bow'],
    supportedExpressions: ['scary', 'cackling', 'sneaky', 'happy'],
    rendererId: 'pennywise',
  },

  dead_elder: {
    id: 'dead_elder',
    category: 'character',
    name: 'Murda Qari Boboy (Deceased Elder)',
    tags: [
      'dead_elder', 'corpse_grandpa', 'murda_boboy', 'murda_bobo', 'qari_murda',
      'murda', 'mayyit', 'olgan_boboy', 'old_corpse', 'dead_old_man', 'corpse',
      'boboy_murda', 'jonsiz_boboy', 'chol_murdasi', 'horror', 'undead', 'ghost'
    ],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stand', 'dead', 'coffin_rest', 'rise', 'walk', 'reach', 'curse', 'collapse', 'lean_cane'],
    supportedExpressions: ['neutral', 'angry', 'scared'],
    compatibleProps: ['cane', 'staff'],
    rendererId: 'dead_elder',
  },

  grandpa: {
    id: 'grandpa',
    category: 'character',
    name: 'Qari Boboy (Oqsoqol Bobo)',
    tags: [
      'grandpa', 'qari_boboy', 'boboy', 'bobo', 'oqsoqol', 'otaxon', 'chol', 'qariya',
      'dono_boboy', 'choyxona_boboy', 'wise_grandfather', 'elder_grandpa', 'bobo_dehqon',
      'doppi', 'chapan', 'uzbek_elder'
    ],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stand', 'duo', 'walk', 'tea', 'story', 'think', 'sit', 'laugh', 'wave'],
    supportedExpressions: ['happy', 'neutral', 'confident'],
    compatibleProps: ['cane', 'piyola', 'tasbeh'],
    rendererId: 'grandpa',
  },

  grandma: {
    id: 'grandma',
    category: 'character',
    name: 'Qari Kampir (Buvijon / Momojon)',
    tags: [
      'grandma', 'qari_kampir', 'kampir', 'kamper', 'qari_kamper', 'buvijon', 'momojon', 'onaxon',
      'buvi', 'momo', 'mushtipar_ona', 'romol', 'non', 'patir', 'choynak', 'elder_grandma',
      'wise_grandmother', 'grand_mother', 'uzbek_elder_woman'
    ],
    width: 100, height: 200, anchor: { x: 50, y: 100 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    supportedPoses: ['stand', 'duo', 'walk', 'cane', 'story', 'sit', 'laugh', 'hug', 'tea'],
    supportedExpressions: ['happy', 'neutral', 'confident'],
    compatibleProps: ['cane', 'handkerchief', 'piyola', 'tasbeh'],
    rendererId: 'grandma',
  },

  // ── ENVIRONMENT OBJECTS ──────────────────────────────────
  smallRock: {
    id: 'smallRock',
    category: 'environment',
    name: 'Small Rock',
    tags: ['rock', 'stone', 'pebble', 'small rock', 'small stone', 'tiny rock'],
    width: 80, height: 45, anchor: { x: 40, y: 22 },
    defaultDepth: 'foreground', defaultScale: 0.6,
    rendererId: 'smallRock',
  },

  largeRock: {
    id: 'largeRock',
    category: 'environment',
    name: 'Large Rock',
    tags: ['rock', 'boulder', 'stone', 'large rock', 'big rock', 'huge boulder', 'huge rock', 'pedestal', 'platform', 'cliff top'],
    width: 180, height: 90, anchor: { x: 90, y: 45 },
    defaultDepth: 'foreground', defaultScale: 1.4,
    rendererId: 'largeRock',
  },

  mediumRock: {
    id: 'mediumRock',
    category: 'environment',
    name: 'Medium Rock',
    tags: ['rock', 'stone', 'boulder', 'medium rock', 'medium stone'],
    width: 120, height: 65, anchor: { x: 60, y: 32 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'mediumRock',
  },

  tree: {
    id: 'tree',
    category: 'environment',
    name: 'Tree',
    tags: ['tree', 'forest', 'oak', 'pine', 'plant', 'nature', 'wood'],
    width: 120, height: 280, anchor: { x: 60, y: 140 },
    defaultDepth: 'midground', defaultScale: 0.8,
    rendererId: 'tree',
  },

  cloud: {
    id: 'cloud',
    category: 'environment',
    name: 'Cloud',
    tags: ['cloud', 'clouds', 'sky', 'fluffy', 'weather'],
    width: 150, height: 70, anchor: { x: 75, y: 35 },
    defaultDepth: 'sky', defaultScale: 1.0,
    rendererId: 'cloud',
  },

  castle: {
    id: 'castle',
    category: 'environment',
    name: 'Castle',
    tags: ['castle', 'fortress', 'keep', 'tower', 'citadel', 'stronghold', 'palace', 'fort'],
    width: 280, height: 380, anchor: { x: 140, y: 190 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'castle',
  },

  mountain: {
    id: 'mountain',
    category: 'environment',
    name: 'Mountain',
    tags: ['mountain', 'mountains', 'hill', 'hills', 'peak', 'peaks', 'mountain range', 'range', 'highland', 'alps'],
    width: 400, height: 250, anchor: { x: 200, y: 125 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'mountain',
  },

  grass: {
    id: 'grass',
    category: 'environment',
    name: 'Grass',
    tags: ['grass', 'meadow', 'field', 'ground'],
    width: 200, height: 30, anchor: { x: 100, y: 15 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'grass',
  },

  bush: {
    id: 'bush',
    category: 'environment',
    name: 'Bush',
    tags: ['bush', 'shrub', 'plant', 'hedge'],
    width: 80, height: 55, anchor: { x: 40, y: 27 },
    defaultDepth: 'foreground', defaultScale: 0.8,
    rendererId: 'bush',
  },

  table: {
    id: 'table',
    category: 'environment',
    name: 'Table',
    tags: ['table', 'desk', 'furniture', 'lab table', 'workbench', 'surface'],
    width: 320, height: 90, anchor: { x: 160, y: 45 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'table',
  },

  chair: {
    id: 'chair',
    category: 'environment',
    name: 'Chair',
    tags: ['chair', 'seat', 'bench', 'furniture'],
    width: 60, height: 100, anchor: { x: 30, y: 50 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'chair',
  },

  // ── PROCEDURAL ENVIRONMENT OBJECTS (Support Simple Procedural Generators) ──
  woodenSign: {
    id: 'woodenSign',
    category: 'environment',
    name: 'Wooden Sign',
    tags: ['wooden sign', 'sign', 'signpost', 'notice', 'wood sign', 'board'],
    width: 90, height: 130, anchor: { x: 45, y: 65 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    isProcedural: true,
    rendererId: 'woodenSign',
  },

  crate: {
    id: 'crate',
    category: 'environment',
    name: 'Crate',
    tags: ['crate', 'box', 'wooden crate', 'wooden box', 'container', 'small crate'],
    width: 70, height: 70, anchor: { x: 35, y: 35 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    isProcedural: true,
    rendererId: 'crate',
  },

  house: {
    id: 'house',
    category: 'environment',
    name: 'Simple House',
    tags: ['house', 'cottage', 'cabin', 'building', 'home', 'hut'],
    width: 220, height: 180, anchor: { x: 110, y: 90 },
    defaultDepth: 'background', defaultScale: 1.0,
    isProcedural: true,
    rendererId: 'house',
  },

  tower: {
    id: 'tower',
    category: 'environment',
    name: 'Simple Tower',
    tags: ['tower', 'watchtower', 'turret', 'spire', 'belfry'],
    width: 140, height: 300, anchor: { x: 70, y: 150 },
    defaultDepth: 'background', defaultScale: 1.0,
    isProcedural: true,
    rendererId: 'tower',
  },

  wall: {
    id: 'wall',
    category: 'environment',
    name: 'Simple Wall',
    tags: ['wall', 'fence', 'stone wall', 'brick wall', 'barrier'],
    width: 250, height: 100, anchor: { x: 125, y: 50 },
    defaultDepth: 'midground', defaultScale: 1.0,
    isProcedural: true,
    rendererId: 'wall',
  },

  // ── PROPS ─────────────────────────────────────────────
  sword: {
    id: 'sword',
    category: 'prop',
    name: 'Sword',
    tags: ['sword', 'blade', 'weapon', 'medieval', 'knight', 'saber'],
    width: 20, height: 100, anchor: { x: 10, y: 90 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'sword',
  },

  spear: {
    id: 'spear',
    category: 'prop',
    name: 'Spear',
    tags: ['spear', 'lance', 'pike', 'pole', 'weapon', 'medieval', 'javelin'],
    width: 20, height: 200, anchor: { x: 10, y: 180 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'spear',
  },

  shield: {
    id: 'shield',
    category: 'prop',
    name: 'Shield',
    tags: ['shield', 'buckler', 'defense', 'protection', 'medieval'],
    width: 50, height: 75, anchor: { x: 25, y: 37 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'shield',
  },

  crown: {
    id: 'crown',
    category: 'prop',
    name: 'Crown',
    tags: ['crown', 'tiara', 'royalty', 'king', 'queen', 'jewel', 'gold'],
    width: 55, height: 35, anchor: { x: 27, y: 17 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'crown',
  },

  bow: {
    id: 'bow',
    category: 'prop',
    name: 'Bow',
    tags: ['bow', 'longbow', 'archery', 'weapon', 'arrow'],
    width: 30, height: 120, anchor: { x: 15, y: 60 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'bow',
  },

  book: {
    id: 'book',
    category: 'prop',
    name: 'Book',
    tags: ['book', 'tome', 'scroll', 'grimoire', 'manuscript'],
    width: 40, height: 50, anchor: { x: 20, y: 25 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'book',
  },

  flask: {
    id: 'flask',
    category: 'prop',
    name: 'Chemical Flask',
    tags: ['flask', 'potion', 'chemistry', 'science', 'liquid', 'bottle'],
    width: 40, height: 50, anchor: { x: 20, y: 45 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'flask',
  },

  testTube: {
    id: 'testTube',
    category: 'prop',
    name: 'Test Tube',
    tags: ['test tube', 'vial', 'tube', 'chemistry', 'lab'],
    width: 15, height: 45, anchor: { x: 7, y: 40 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'testTube',
  },

  flag: {
    id: 'flag',
    category: 'prop',
    name: 'Flag',
    tags: ['flag', 'banner', 'pennant', 'standard', 'symbol'],
    width: 60, height: 160, anchor: { x: 10, y: 150 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    isProcedural: true,
    rendererId: 'flag',
  },

  horse: {
    id: 'horse',
    category: 'prop',
    name: 'Cartoon Horse',
    tags: ['horse', 'stallion', 'mount', 'steed', 'cavalry', 'equine'],
    width: 280, height: 200, anchor: { x: 140, y: 180 },
    defaultDepth: 'foreground', defaultScale: 1.0,
    rendererId: 'horse',
  },

  // ── BACKGROUNDS ─────────────────────────────────────────
  bgWhite: {
    id: 'bgWhite',
    category: 'background',
    name: 'White Background',
    tags: ['white', 'blank', 'clean', 'empty', 'plain'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'white',
  },

  bgMountains: {
    id: 'bgMountains',
    category: 'background',
    name: 'Mountain Landscape',
    tags: ['mountains', 'mountain', 'highlands', 'peaks', 'range', 'hills', 'alpine', 'mountain range'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'mountains',
  },

  bgBattlefield: {
    id: 'bgBattlefield',
    category: 'background',
    name: 'Battlefield',
    tags: ['battlefield', 'war', 'battle', 'combat', 'fight', 'army', 'medieval war'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'battlefield',
  },

  bgGrassField: {
    id: 'bgGrassField',
    category: 'background',
    name: 'Grass Field',
    tags: ['grass', 'field', 'meadow', 'plain', 'outdoors', 'green', 'grasslands'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'grassField',
  },

  bgLaboratory: {
    id: 'bgLaboratory',
    category: 'background',
    name: 'Laboratory',
    tags: ['laboratory', 'lab', 'science', 'research', 'chemistry'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'laboratory',
  },

  bgRoom: {
    id: 'bgRoom',
    category: 'background',
    name: 'Cozy Room',
    tags: ['room', 'indoor', 'house', 'home', 'interior', 'chamber'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'room',
  },

  bgCastleLandscape: {
    id: 'bgCastleLandscape',
    category: 'background',
    name: 'Castle Landscape',
    tags: ['castleLandscape', 'castle landscape', 'fortress landscape'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'mountains', // maps to mountain/castle background
  },

  bgForest: {
    id: 'bgForest',
    category: 'background',
    name: 'Forest Landscape',
    tags: ['forest', 'woods', 'jungle', 'trees background'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'grassField',
  },

  bgVillage: {
    id: 'bgVillage',
    category: 'background',
    name: 'Village',
    tags: ['village', 'town', 'settlement', 'rural village'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'grassField',
  },

  bgClassroom: {
    id: 'bgClassroom',
    category: 'background',
    name: 'Classroom',
    tags: ['classroom', 'school', 'sinfxona', 'maktab', 'darsxona'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'classroom',
  },

  bgArcticTundra: {
    id: 'bgArcticTundra',
    category: 'background',
    name: 'Arctic Tundra',
    tags: ['arctic', 'tundra', 'glacier', 'snow', 'muzlik', 'qahraton'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'arcticTundra',
  },

  bgToxicZone: {
    id: 'bgToxicZone',
    category: 'background',
    name: 'Toxic Zone',
    tags: ['toxic', 'biohazard', 'acid', 'zaharli', 'toksik'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'toxicZone',
  },

  bgLondonStreet: {
    id: 'bgLondonStreet',
    category: 'background',
    name: 'London Foggy Street',
    tags: ['london', 'street', 'gaslight', 'tumanli ko‘cha', 'sherlock'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'londonStreet',
  },

  bgCastleHall: {
    id: 'bgCastleHall',
    category: 'background',
    name: 'Castle Throne Hall',
    tags: ['castle', 'throne', 'palace', 'qasr zali', 'saroy', 'ritsar'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'castleHall',
  },

  bgPoliceCity: {
    id: 'bgPoliceCity',
    category: 'background',
    name: 'Police Night City',
    tags: ['police', 'city', 'night', 'politsiya', 'shahar'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'policeCity',
  },

  bgNeonHighway: {
    id: 'bgNeonHighway',
    category: 'background',
    name: 'Neon Cyber Highway',
    tags: ['neon', 'highway', 'cyberpunk', 'magistral', 'taksi'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'neonHighway',
  },

  bgChefKitchen: {
    id: 'bgChefKitchen',
    category: 'background',
    name: 'Restaurant Kitchen',
    tags: ['kitchen', 'chef', 'restaurant', 'oshxona', 'oshpaz'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'chefKitchen',
  },

  bgMilitaryCamp: {
    id: 'bgMilitaryCamp',
    category: 'background',
    name: 'Military Base Camp',
    tags: ['military', 'army', 'camp', 'harbiy', 'baza'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'militaryCamp',
  },

  bgQuantumLab: {
    id: 'bgQuantumLab',
    category: 'background',
    name: 'Quantum Science Lab',
    tags: ['quantum', 'lab', 'science', 'kvant', 'laboratoriya'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'quantumLab',
  },

  bgStreetAlley: {
    id: 'bgStreetAlley',
    category: 'background',
    name: 'Night Street Alley',
    tags: ['alley', 'street', 'tor ko‘cha', 'daydi'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'streetAlley',
  },

  bgOvalOffice: {
    id: 'bgOvalOffice',
    category: 'background',
    name: 'Oval Office',
    tags: ['oval office', 'white house', 'president', 'oval kabinet', 'prezident'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'ovalOffice',
  },

  bgPirateCove: {
    id: 'bgPirateCove',
    category: 'background',
    name: 'Pirate Ship & Ocean',
    tags: ['pirate', 'ship', 'ocean', 'cove', 'qaroqchi', 'dengiz'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'pirateCove',
  },

  bgDeepSpace: {
    id: 'bgDeepSpace',
    category: 'background',
    name: 'Deep Space Nebula',
    tags: ['deep space', 'space', 'galaxy', 'universe', 'koinot', 'fazo', 'kosmonavt'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'deepSpace',
  },

  bgWildWest: {
    id: 'bgWildWest',
    category: 'background',
    name: 'Wild West Red Canyon',
    tags: ['wild west', 'canyon', 'desert', 'western', 'kovboy', 'sahro'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'wildWest',
  },

  bgPyramidDesert: {
    id: 'bgPyramidDesert',
    category: 'background',
    name: 'Egyptian Desert Pyramids',
    tags: ['pyramid', 'egypt', 'mummy', 'misr', 'ehromlar', 'sfinks'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'pyramidDesert',
  },

  bgDojoTemple: {
    id: 'bgDojoTemple',
    category: 'background',
    name: 'Japanese Dojo & Sakura Temple',
    tags: ['dojo', 'sakura', 'japanese temple', 'ninja', 'samurai', 'pagoda'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'dojoTemple',
  },

  bgUnderwaterPalace: {
    id: 'bgUnderwaterPalace',
    category: 'background',
    name: 'Atlantis Underwater Palace',
    tags: ['underwater', 'atlantis', 'sea_king', 'ocean', 'poseidon', 'saroy'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'underwaterPalace',
  },

  bgVikingFjord: {
    id: 'bgVikingFjord',
    category: 'background',
    name: 'Nordic Viking Fjord',
    tags: ['fjord', 'viking', 'drakkar', 'nordic', 'shimol', 'dengiz'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'vikingFjord',
  },

  // ── Idaho Hikoyasi (6 ta Jonli Fon) ──
  bgTown: {
    id: 'bgTown',
    category: 'background',
    name: 'Moskva Shaharchasi (1-sahna, Tun)',
    tags: ['town', 'moscow', 'moskva', 'tun', 'night', 'snow', 'stars', 'qor', 'chiroq', 'sham', 'idaho', 'sahna 1', '1-sahna'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'town',
  },

  bgHouse: {
    id: 'bgHouse',
    category: 'background',
    name: 'Ijara Uy (2-sahna, Tun / Tong)',
    tags: ['house', 'rental', 'ijara uy', 'king road', 'uy', 'tuman', 'politsiya lentasi', 'idaho', 'sahna 2', '2-sahna'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'house',
  },

  bgStation: {
    id: 'bgStation',
    category: 'background',
    name: 'Politsiya Bo‘limi (3-sahna, Tergov doskasi)',
    tags: ['station', 'police station', 'politsiya', 'tergov doskasi', 'xarita', 'monitor', 'kuzatuv', 'idaho', 'sahna 3', '3-sahna'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'station',
  },

  bgLab: {
    id: 'bgLab',
    category: 'background',
    name: 'DNK Laboratoriyasi (4-sahna, Oila daraxti)',
    tags: ['lab', 'dna', 'dnk', 'laboratoriya', 'oila daraxti', 'sentrifuga', 'genealogiya', 'idaho', 'sahna 4', '4-sahna'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'lab',
  },

  bgHome: {
    id: 'bgHome',
    category: 'background',
    name: 'Ota-ona Uyi (5-sahna, Pensilvaniya tongi)',
    tags: ['home', 'parents home', 'ota ona uyi', 'pensilvaniya', 'tong', 'sirena', 'qor', 'idaho', 'sahna 5', '5-sahna'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'home',
  },

  bgCourt: {
    id: 'bgCourt',
    category: 'background',
    name: 'Sud Zali (6-sahna, Yakuniy hukm)',
    tags: ['court', 'courtroom', 'sud', 'sud zali', 'hukm', 'adolat tarozisi', 'bayroq', 'shamdon', 'idaho', 'sahna 6', '6-sahna'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'court',
  },

  // ── Antwerp Olmos O‘g‘irligi (13 ta Jonli Fon) ──
  detective_office: {
    id: 'detective_office',
    category: 'background',
    name: "Bobning Detektiv Ofisi",
    tags: ['detective_office', 'bob_office', 'office', 'detective', 'antwerp', 'blinds', 'skyline', 'desk'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'detective_office',
  },
  antwerp_street: {
    id: 'antwerp_street',
    category: 'background',
    name: "Antverpen Olmos Markazi Ko‘chasi",
    tags: ['antwerp_street', 'diamond_district', 'street', 'antwerp', 'diamond_centre', 'city'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'antwerp_street',
  },
  leonardo_office: {
    id: 'leonardo_office',
    category: 'background',
    name: "Leonardo Ofisi (Olmos savdogari)",
    tags: ['leonardo_office', 'office', 'merchant', 'antwerp', 'mahogany'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'leonardo_office',
  },
  vault_corridor: {
    id: 'vault_corridor',
    category: 'background',
    name: "Yerosti Maxfiy Yo‘lak (Sensorli)",
    tags: ['vault_corridor', 'corridor', 'underground', 'security', 'antwerp', 'sensor'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'vault_corridor',
  },
  vault_door: {
    id: 'vault_door',
    category: 'background',
    name: "Ulkan Po‘lat Seyf Eshigi",
    tags: ['vault_door', 'vault', 'steel_door', 'lock', 'antwerp', 'heist'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'vault_door',
  },
  vault_inside_night: {
    id: 'vault_inside_night',
    category: 'background',
    name: "Seyf Ichkarisi (Tungi o‘g‘irlik)",
    tags: ['vault_inside_night', 'safe_deposit_boxes', 'inside_vault', 'diamonds', 'antwerp'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'vault_inside_night',
  },
  gang_hideout: {
    id: 'gang_hideout',
    category: 'background',
    name: "Turin To‘dasi Boshpanasi",
    tags: ['gang_hideout', 'hideout', 'lair', 'apartment', 'antwerp', 'turin'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'gang_hideout',
  },
  forest_road: {
    id: 'forest_road',
    category: 'background',
    name: "E19 O‘rmon Yo‘li (Chiqindi tashlangan joy)",
    tags: ['forest_road', 'forest', 'woods', 'e19', 'dump_site', 'antwerp', 'autumn'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'forest_road',
  },
  police_lab: {
    id: 'police_lab',
    category: 'background',
    name: "Politsiya DNK Laboratoriyasi",
    tags: ['police_lab', 'forensics', 'dna_lab', 'laboratory', 'antwerp', 'police'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'police_lab',
  },
  vault_monday_empty: {
    id: 'vault_monday_empty',
    category: 'background',
    name: "Dushanba Tongi Seyf (Talon-taroj sahnasi)",
    tags: ['vault_monday_empty', 'ransacked_vault', 'crime_scene', 'police_tape', 'antwerp'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'vault_monday_empty',
  },
  courtroom: {
    id: 'courtroom',
    category: 'background',
    name: "Belgiya Sud Zali (Apellyatsiya)",
    tags: ['courtroom', 'court', 'appeals', 'belgian_court', 'antwerp', 'trial'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'courtroom',
  },
  night_road: {
    id: 'night_road',
    category: 'background',
    name: "Tungi Trassa E19 (Qochish yo‘li)",
    tags: ['night_road', 'highway', 'night', 'getaway', 'antwerp', 'road'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'night_road',
  },
  plain_dark: {
    id: 'plain_dark',
    category: 'background',
    name: "To‘q Qora Fon (Buyumlar yaqindan)",
    tags: ['plain_dark', 'dark_vignette', 'prop_closeup', 'navy', 'antwerp'],
    width: 1280, height: 720, anchor: { x: 640, y: 360 },
    defaultDepth: 'background', defaultScale: 1.0,
    rendererId: 'plain_dark',
  },
};

export function getAssetMetadata(id: string): AssetMetadata | undefined {
  return ASSET_METADATA[id];
}

export function searchAssetsByTags(tags: string[]): AssetMetadata[] {
  const lower = tags.map((t) => t.toLowerCase());
  return Object.values(ASSET_METADATA).filter((meta) =>
    meta.tags.some((tag) => lower.some((l) => tag.includes(l) || l.includes(tag)))
  );
}

export function getAssetsByCategory(category: AssetCategory): AssetMetadata[] {
  return Object.values(ASSET_METADATA).filter((m) => m.category === category);
}
