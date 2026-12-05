// ============================================================
// SYNONYM DICTIONARY
// Maps natural language words → canonical asset IDs / concepts.
// This is the core vocabulary for the rule-based prompt parser.
// ============================================================

export interface SynonymEntry {
  canonical: string;   // canonical key (asset id, pose name, expression name)
  type: 'character' | 'environment' | 'prop' | 'background' | 'pose' | 'expression' | 'style' | 'quantity' | 'location' | 'clothing';
  synonyms: string[];
}

export const SYNONYM_DICTIONARY: SynonymEntry[] = [

  // ── CHARACTERS ──────────────────────────────────────────
  { canonical: 'sherlock',  type: 'character',  synonyms: ['sherlock', 'holmes', 'detective', 'detektiv', 'serlok', 'xolms', 'tergovchi', 'izquvar'] },
  { canonical: 'pirate',    type: 'character',  synonyms: ['pirate', 'qaroqchi', 'corsair', 'captain', 'kapitan', 'dengizchi', 'dengiz qaroqchisi'] },
  { canonical: 'chef',      type: 'character',  synonyms: ['chef', 'cook', 'oshpaz', 'povar', 'oshxona'] },
  { canonical: 'soldier',   type: 'character',  synonyms: ['soldier', 'askar', 'askarlar', 'harbiy', 'military', 'trooper', 'snayper'] },
  { canonical: 'taxi_driver', type: 'character', synonyms: ['taxi_driver', 'taxist', 'taksist', 'taksi', 'taxi', 'haydovchi', 'shofyor', 'driver', 'cab', 'cabbie'] },
  { canonical: 'daydi',     type: 'character',  synonyms: ['daydi', 'boshpanasiz', 'darbadar', 'sarson', 'hobo', 'vagrant', 'wanderer', 'beggar', 'tilanchi', 'kocha daydisi', 'daydi odam', 'kucha daydisi'] },
  { canonical: 'street_musician', type: 'character', synonyms: ['street_musician', 'kocha_musiqachisi', 'gitarachi', 'gitarachi_daydi', 'sozanda', 'busker', 'musiqachi', 'gitara chaluvchi', 'kucha musiqachisi'] },
  { canonical: 'civilian',  type: 'character',  synonyms: ['civilian', 'oddiy_inson', 'odiy_inson', 'oddiy inson', 'odiy inson', 'inson', 'odam', 'fuqaro', 'yigit', 'shahar aholisi', 'person', 'human', 'civil', 'citizen', 'oddiy odam', 'odiy odam'] },
  { canonical: 'police_officer', type: 'character', synonyms: ['police_officer', 'politsiya_xodimi', 'palitsa_xodimi', 'politsiya', 'politsiyachi', 'palitsa', 'ment', 'militsiya', 'post_xodimi', 'patrul', 'police', 'cop', 'sheriff', 'ofitser'] },
  { canonical: 'trump',     type: 'character',  synonyms: ['trump', 'donald_trump', 'president_trump', 'trampt', 'donilt_trampt', 'prezident_tramp', 'prezident', 'donald', 'tramp'] },
  { canonical: 'toxic_zombie', type: 'character', synonyms: ['toxic_zombie', 'toksik_zombi', 'toksik', 'mutant_zombi', 'mutant_zombie', 'mutant', 'biohazard_zombie', 'radioactive_zombie'] },
  { canonical: 'frost_zombie', type: 'character', synonyms: ['frost_zombie', 'muz_zombi', 'muzlagan_zombi', 'muz_zombisi', 'ice_zombie', 'arctic_zombie', 'qor_zombisi'] },
  { canonical: 'schoolboy',    type: 'character', synonyms: ['schoolboy', 'maktab_uquvchisi', 'maktab_oquvchisi', 'oquvchi_bola', 'uquvchi_bola', 'ugol_bola', 'ogil_bola', 'uquvchi', 'oquvchi', 'maktab_bolasi', 'student_boy'] },
  { canonical: 'schoolgirl',   type: 'character', synonyms: ['schoolgirl', 'maktab_qizi', 'oquvchi_qiz', 'uquvchi_qiz', 'qizbola_oquvchi', 'qizbola_uquvchi', 'qizbola', 'qiz_oquvchi'] },
  { canonical: 'student_girl_2', type: 'character', synonyms: ['student_girl_2', 'talaba_qiz_2', 'talaba qiz 2', 'talaba qiz2', 'studentka 2', 'studentka_2', 'yashil sviterli talaba', 'yashil sviter'] },
  { canonical: 'student_girl_3', type: 'character', synonyms: ['student_girl_3', 'talaba_qiz_3', 'talaba qiz 3', 'talaba qiz3', 'studentka 3', 'studentka_3', 'kok kurtkali talaba', 'ko\'k kurtka', 'kok kurtka'] },
  { canonical: 'student_guy', type: 'character', synonyms: ['student_guy', 'talaba_yigit', 'talaba yigit', 'talaba bola', 'yigit talaba', 'universitet futbolkasi', 'student yigit', 'talaba_bola'] },
  { canonical: 'student_girl', type: 'character', synonyms: ['student_girl', 'talaba_qiz', 'talaba', 'studentka', 'talaba qiz', 'talaba qiz 1', 'universitet qizi', 'talaba qizi', 'pushti kofta'] },
  { canonical: 'roommates',    type: 'character', synonyms: ['roommates', 'student_roommates', 'ikki uy sherigi', 'ikki_uy_sherigi', 'uy sheriklari', 'sherik qizlar', 'qorqqan qizlar', 'talaba sheriklar', 'pijama kiygan qizlar', 'uy sherigi', 'ikki talaba qiz', 'sherik talabalar', 'roommate girls'] },
  { canonical: 'investigation_detective', type: 'character', synonyms: ['investigation_detective', 'idaho_detective', 'tergovchi detektiv', 'tergovchi', 'detektiv kostyumli', 'idaho tergovchisi'] },
  { canonical: 'police_chief', type: 'character', synonyms: ['police_chief', 'policeChief', 'politsiya boshligi', 'politsiya boshlig‘i', 'police chief', 'boshliq', 'politsiya kapitani'] },
  { canonical: 'fbi_agent', type: 'character', synonyms: ['fbi_agent', 'fbiAgent', 'fbi agenti', 'federal agent', 'fbi', 'fbr agenti', 'fbr'] },
  { canonical: 'dna_expert', type: 'character', synonyms: ['dna_expert', 'dnaExpert', 'dnk mutaxassisi', 'dna expert', 'genealog', 'genetik', 'laborant'] },
  { canonical: 'suspect', type: 'character', synonyms: ['suspect', 'gumondor', 'kohberger', 'bryan', 'brayan', 'brayan koberger', 'gumondor shaxs'] },
  { canonical: 'suspect_court', type: 'character', synonyms: ['suspect_court', 'suspectCourt', 'sud kiyimi', 'gumondor sud', 'mahbus kiyimi', 'zoldagi gumondor', 'qamoq kiyimidagi gumondor'] },
  { canonical: 'judge', type: 'character', synonyms: ['judge', 'sudya', 'sud raisi', 'adolat hakami', 'sud hakami'] },
  { canonical: 'roommate_one', type: 'character', synonyms: ['roommate_one', 'roommateOne', 'uy sherigi 1', 'uy sherigi bir', 'dylan', 'dilan'] },
  { canonical: 'roommate_two', type: 'character', synonyms: ['roommate_two', 'roommateTwo', 'uy sherigi 2', 'uy sherigi ikki', 'bethany', 'betani'] },
  { canonical: 'scientist', type: 'character',  synonyms: ['scientist', 'olim', 'professor', 'tadqiqotchi', 'doktor', 'researcher'] },
  { canonical: 'king',      type: 'character',  synonyms: ['king', 'shoh', 'qirol', 'podshoh', 'podsho', 'shahanshoh', 'hukmdor', 'monarch', 'emperor', 'sulton'] },
  { canonical: 'superman',  type: 'character', synonyms: ['superman', 'supermen', 'super_man', 'super men', 'klark kent', 'clark kent'] },
  { canonical: 'batman',    type: 'character', synonyms: ['batman', 'betman', 'dark knight', 'qora ritsar', 'bruce wayne', 'bryus ueyn'] },
  { canonical: 'thor',      type: 'character', synonyms: ['thor', 'tor', 'momaqaldiroq xudosi', 'god of thunder', 'bolgali qahramon'] },
  { canonical: 'goblin',    type: 'character', synonyms: ['goblin', 'pakana yirtqich', 'yovuz maxluq', 'orq'] },
  { canonical: 'vampire',   type: 'character', synonyms: ['vampire', 'vamper', 'vampir', 'drakula', 'dracula', 'qonxor', 'qonxo‘r'] },
  { canonical: 'skeleton',  type: 'character', synonyms: ['skeleton', 'skilit', 'skelet', 'suyak odam', 'qiltiriq'] },
  { canonical: 'cyclops',   type: 'character', synonyms: ['cyclops', 'kilop', 'siklop', 'kiklop', 'bir kozli dev', 'bir ko‘zli dev'] },
  { canonical: 'centaur',   type: 'character', synonyms: ['centaur', 'kentaver', 'kentavr', 'ot odam', 'ot inson'] },
  { canonical: 'griffin',   type: 'character', synonyms: ['griffin', 'grifon', 'gryphon', 'burgut arslon', 'qanotli arslon'] },
  { canonical: 'wizard',    type: 'character', synonyms: ['wizard', 'sehrgar', 'jodugar', 'mag', 'mage', 'afsungar', 'sorcerer'] },
  { canonical: 'ninja',        type: 'character', synonyms: ['ninja', 'ninzya', 'shinobi', 'yapon ninja', 'soya jangchisi'] },
  { canonical: 'astronaut',    type: 'character', synonyms: ['astronaut', 'kosmonavt', 'fazogir', 'astronavt', 'spaceman', 'koinot sayyohi'] },
  { canonical: 'samurai',      type: 'character', synonyms: ['samurai', 'samuray', 'ronin', 'yapon samuray', 'bushido'] },
  { canonical: 'viking',       type: 'character', synonyms: ['viking', 'vikinglar', 'shimol jangchisi', 'varangian', 'drakkar jangchisi'] },
  { canonical: 'cyborg',       type: 'character', synonyms: ['cyborg', 'kiborg', 'robot', 'terminator', 'android'] },
  { canonical: 'mummy',        type: 'character', synonyms: ['mummy', 'mumiya', 'firavn mumiyasi', 'sarqofag', 'qadimiy firavn'] },
  { canonical: 'joker',        type: 'character', synonyms: ['joker', 'jokey', 'masharaboz', 'telba joker', 'telba', 'djoqer', 'joqer', 'clown', 'kloun', 'xoakin feniks', 'joaquin phoenix', 'arthur fleck', 'joker puppet', 'illustrated joker', 'yangi joker'] },
  { canonical: 'cowboy',       type: 'character', synonyms: ['cowboy', 'kovboy', 'kovboyi', 'sherif', 'garb mergani'] },
  { canonical: 'sea_king',     type: 'character', synonyms: ['sea_king', 'neptun', 'poseydon', 'suv hukmdori', 'dengiz qiroli', 'poseidon'] },
  { canonical: 'mountaineer',  type: 'character', synonyms: ['mountaineer', 'alpinist', 'tog sayyohi', 'togchi', 'choqqi zabtkori'] },
  { canonical: 'pennywise',    type: 'character', synonyms: ['pennywise', 'pennivays', 'it clown', 'dancing clown', 'it', 'vahimali kloun', 'qonli kloun', 'qizil shar'] },
  { canonical: 'dead_elder',   type: 'character', synonyms: ['dead_elder', 'corpse_grandpa', 'murda_boboy', 'murda_bobo', 'qari_murda', 'murda', 'mayyit', 'olgan_boboy', 'o‘lgan boboy', 'olgan chol', 'o‘lgan chol', 'murda boboy', 'murda bobo', 'qari murda', 'chol murdasi', 'murda qariya', 'qariya murdasi', 'dead elder', 'old corpse', 'corpse grandpa', 'dead old man', 'corpse', 'boboy murda'] },
  { canonical: 'grandpa',      type: 'character', synonyms: ['grandpa', 'qari_boboy', 'boboy', 'bobo', 'oqsoqol', 'otaxon', 'chol', 'qariya', 'qari boboy', 'oqsoqol bobo', 'otaxon bobo', 'dono bobo', 'dono boboy', 'choyxona boboy', 'bobo dehqon', 'wise grandpa', 'grandfather', 'elderly man', 'elder grandpa', 'old man'] },
  { canonical: 'grandma',      type: 'character', synonyms: ['grandma', 'qari_kampir', 'kampir', 'kamper', 'qari_kamper', 'buvijon', 'momojon', 'buvi', 'momo', 'onaxon', 'mushtipar ona', 'mushtipar_ona', 'qari kampir', 'qari kamper', 'buvijon momo', 'wise grandma', 'grandmother', 'elderly woman', 'elder grandma', 'old woman', 'onajon', 'kampir buvi'] },
  { canonical: 'warrior',   type: 'character',  synonyms: ['warrior', 'knight', 'fighter', 'champion', 'hero', 'gladiator', 'jangchi', 'jangchilar', 'bahodir', 'qahramon', 'ritsar', 'retsir', 'retsor', 'retser', 'ritsir', 'botir ritsar', 'archer', 'kamondor', 'dehqon', 'personaj', 'stickman', 'figure'] },

  // ── HAYVONLAR VA JONZOTLAR (ANIMALS) ───────────────────
  { canonical: 'dragon',       type: 'character', synonyms: ['dragon', 'ajdar', 'ajdarho', 'ajdaho', 'olovli ajdarho', 'ajdaho nafasli'] },
  { canonical: 'wolf',         type: 'character', synonyms: ['wolf', 'bo‘ri', 'bo\'ri', 'buri', 'yovvoyi bo‘ri', 'qashqir', 'wolves'] },
  { canonical: 'bear',         type: 'character', synonyms: ['bear', 'ayiq', 'qo‘ng‘ir ayiq', 'qongir ayiq', 'tayga ayig‘i'] },
  { canonical: 'lion',         type: 'character', synonyms: ['lion', 'sher', 'arslon', 'shir', 'qirol sher', 'sherlar'] },
  { canonical: 'tiger',        type: 'character', synonyms: ['tiger', 'yo‘lbars', 'yo\'lbars', 'yolbars', 'chiziqli yirtqich'] },
  { canonical: 'fox',          type: 'character', synonyms: ['fox', 'tulki', 'ayyor tulki', 'qizil tulki'] },
  { canonical: 'dog',          type: 'character', synonyms: ['dog', 'it', 'kuchuk', 'vafodor it', 'itvachcha'] },
  { canonical: 'cat',          type: 'character', synonyms: ['cat', 'mushuk', 'pishak', 'mushukcha'] },
  { canonical: 'eagle',        type: 'character', synonyms: ['eagle', 'burgut', 'tog‘ burguti', 'yirtqich qush'] },
  { canonical: 'owl',          type: 'character', synonyms: ['owl', 'boyo‘g‘li', 'boyo\'g\'li', 'boyogli', 'tungi qush'] },
  { canonical: 'snake',        type: 'character', synonyms: ['snake', 'ilon', 'kobra', 'zaharli ilon'] },
  { canonical: 'bull',         type: 'character', synonyms: ['bull', 'buqa', 'hokiz', 'ho‘kiz', 'novvos'] },
  { canonical: 'sheep',        type: 'character', synonyms: ['sheep', 'qo‘y', 'qo\'y', 'qoy', 'qo‘zichoq', 'qozichoq'] },
  { canonical: 'dove',         type: 'character', synonyms: ['dove', 'kabutar', 'kaptar', 'oq kabutar', 'tinchlik qushi'] },
  { canonical: 'shark',        type: 'character', synonyms: ['shark', 'akula', 'yirtqich akula', 'dengiz akulasi'] },

  // ── EXPRESSIONS ─────────────────────────────────────────
  { canonical: 'happy',     type: 'expression', synonyms: ['happy', 'joyful', 'joyous', 'smiling', 'cheerful', 'gleeful', 'elated', 'pleased', 'glad', 'delighted', 'xursand', 'quvnoq', 'baxtli', 'shod'] },
  { canonical: 'celebrate', type: 'expression', synonyms: ['celebrating', 'celebratory', 'victorious', 'triumphant'] },
  { canonical: 'laughing',  type: 'expression', synonyms: ['laughing', 'giggling', 'chuckling', 'amused'] },
  { canonical: 'sad',       type: 'expression', synonyms: ['sad', 'crying', 'weeping', 'unhappy', 'sorrowful', 'depressed', 'mournful', 'xafa', 'g‘amgin', 'gamgin'] },
  { canonical: 'angry',     type: 'expression', synonyms: ['angry', 'furious', 'mad', 'rage', 'fierce', 'wrathful', 'enraged', 'jahldor', 'g‘azablangan', 'gazablangan'] },
  { canonical: 'scared',    type: 'expression', synonyms: ['scared', 'afraid', 'frightened', 'fearful', 'terrified', 'horrified', 'panicked'] },
  { canonical: 'surprised', type: 'expression', synonyms: ['surprised', 'shocked', 'amazed', 'astonished', 'stunned', 'startled'] },
  { canonical: 'confident', type: 'expression', synonyms: ['confident', 'proud', 'bold', 'determined', 'heroic', 'majestic', 'ishonchli', 'mag‘rur', 'magrur'] },
  { canonical: 'neutral',   type: 'expression', synonyms: ['neutral', 'calm', 'normal', 'expressionless', 'stoic', 'xotirjam', 'oddiy'] },

  // ── POSES ──────────────────────────────────────────────
  { canonical: 'stand',       type: 'pose', synonyms: ['stands', 'standing', 'stand', 'upright', 'idle'] },
  { canonical: 'walk',        type: 'pose', synonyms: ['walk', 'walks', 'walking', 'strolling', 'marching', 'march', 'yurmoqda', 'yurib', 'yurib ketayotgan', 'yurib kitayotgan', 'yuryapti', 'ketmoqda', 'piyoda'] },
  { canonical: 'run',         type: 'pose', synonyms: ['run', 'runs', 'running', 'sprint', 'sprinting', 'fleeing', 'chasing', 'qochmoqda', 'yugurmoqda', 'yugurib'] },
  { canonical: 'sit',         type: 'pose', synonyms: ['sit', 'sits', 'sitting', 'seated', 'resting', 'o‘tirgan', 'otirgan', 'o‘tirib'] },
  { canonical: 'wave',        type: 'pose', synonyms: ['wave', 'waves', 'waving', 'greeting', 'qo‘l silkitmoqda', 'salom bermoqda'] },
  { canonical: 'point',       type: 'pose', synonyms: ['point', 'points', 'pointing', 'directing', 'ko‘rsatmoqda', 'korsatmoqda'] },
  { canonical: 'celebrate',   type: 'pose', synonyms: ['celebrate', 'celebrating', 'celebrates', 'cheer', 'cheering', 'cheers', 'victory', 'triumph', 'nishonlamoqda', 'quvonmoqda', 'olqishlamoqda'] },
  { canonical: 'attackSword', type: 'pose', synonyms: ['attack', 'attacks', 'attacking', 'strike', 'striking', 'slash', 'fighting', 'battle', 'hujum qilmoqda', 'hujum qilayabdi', 'hujum qilyapti', 'hujum qilayapti', 'hujum qildi', 'xujum qilayabdi', 'xujum qilyapti', 'axujum qilayabdi', 'tashlanmoqda', 'tashlanyapti', 'qilich bilan hujum'] },
  { canonical: 'holdSpear',   type: 'pose', synonyms: ['holds spear', 'holding spear', 'raise spear', 'lifting spear', 'spear raised', 'with spear', 'brandishing', 'nayza ushlab', 'nayza ushlab turgan', 'nayza ko‘targan', 'nayza kotargan', 'ushlab turgan'] },
  { canonical: 'rideHorse',   type: 'pose', synonyms: ['riding', 'rides', 'ride', 'on horseback', 'mounted', 'charging'] },
  { canonical: 'fly',          type: 'pose', synonyms: ['fly', 'flies', 'flying', 'soaring', 'uchmoqda', 'uchadi', 'uchib', 'uchub', 'uchib yuribdi', 'uchib yurmoqda', 'parvoz qilmoqda'] },

  // ── PROPS ──────────────────────────────────────────────
  { canonical: 'balloon', type: 'prop', synonyms: ['balloon', 'red balloon', 'shar', 'qizil shar', 'havo shari', 'sharcha', 'sharlar', 'shari', 'shar bilan'] },
  { canonical: 'sword',   type: 'prop', synonyms: ['sword', 'blade', 'saber', 'sabre', 'katana', 'longsword', 'rapier', 'qilich', 'qilichni'] },
  { canonical: 'spear',   type: 'prop', synonyms: ['spear', 'lance', 'pike', 'javelin', 'polearm', 'nayza', 'nayzani', 'nayzasi'] },
  { canonical: 'shield',  type: 'prop', synonyms: ['shield', 'buckler', 'protection', 'qalqon', 'qalqonni'] },
  { canonical: 'crown',   type: 'prop', synonyms: ['crown', 'tiara', 'diadem', 'coronet', 'toj', 'tojni'] },
  { canonical: 'flask',   type: 'prop', synonyms: ['flask', 'potion', 'beaker', 'vial', 'chemistry'] },
  { canonical: 'horse',   type: 'prop', synonyms: ['horse', 'ot', 'tulpor', 'jangovar ot', 'stallion', 'steed', 'mare', 'cavalry horse', 'warhorse'] },
  { canonical: 'table',   type: 'prop', synonyms: ['table', 'desk', 'workbench', 'lab table', 'bench'] },
  { canonical: 'book',    type: 'prop', synonyms: ['book', 'tome', 'scroll', 'grimoire', 'manuscript'] },

  // ── ENVIRONMENT OBJECTS ─────────────────────────────────
  { canonical: 'largeRock',  type: 'environment', synonyms: ['large rock', 'big rock', 'boulder', 'pedestal', 'platform', 'large stone', 'huge rock', 'cliff top'] },
  { canonical: 'smallRock',  type: 'environment', synonyms: ['small rock', 'pebble', 'small stone', 'tiny rock'] },
  { canonical: 'mediumRock', type: 'environment', synonyms: ['medium rock', 'medium stone', 'rock', 'stone'] },
  { canonical: 'tree',       type: 'environment', synonyms: ['tree', 'oak', 'pine', 'forest tree', 'plant', 'trunk'] },
  { canonical: 'cloud',      type: 'environment', synonyms: ['cloud', 'clouds', 'fluffy cloud', 'storm cloud'] },
  { canonical: 'castle',     type: 'environment', synonyms: ['castle', 'fortress', 'fort', 'stronghold', 'citadel', 'keep', 'tower', 'palace', 'battlement', 'qala', 'qalani', 'qalasi', 'qal’a', 'qal‘a', 'qal\'a', 'qasr'] },
  { canonical: 'mountain',   type: 'environment', synonyms: ['mountain', 'mountains', 'peak', 'peaks', 'mountain range', 'highland', 'hill', 'hills', 'alps', 'tog', 'toglar', 'tog‘', 'tog‘lar', 'tog\'', 'tog\'lar'] },
  { canonical: 'grass',      type: 'environment', synonyms: ['grass', 'grassland', 'field'] },
  { canonical: 'bush',       type: 'environment', synonyms: ['bush', 'shrub', 'hedge', 'shrubbery'] },

  // ── BACKGROUNDS ─────────────────────────────────────────
  { canonical: 'bgClassroom',    type: 'background', synonyms: ['classroom', 'school', 'class', 'school room', 'sinfxona', 'maktab', 'maktabda', 'sinfda', 'darsxona', 'darsda'] },
  { canonical: 'bgArcticTundra', type: 'background', synonyms: ['arctic', 'tundra', 'glacier', 'blizzard', 'snowy', 'frozen', 'ice', 'qahraton', 'muzlik', 'muzlikda', 'shimoliy qutb', 'qorda'] },
  { canonical: 'bgToxicZone',    type: 'background', synonyms: ['toxic zone', 'biohazard', 'chemical plant', 'wasteland', 'acid', 'zaharli zona', 'kimyoviy zavod', 'toksik hudud', 'radiatsiya'] },
  { canonical: 'bgMetro',        type: 'background', synonyms: ['metro', 'metro bekati', 'subway', 'underground', 'poyezd bekati', 'metropoliten', 'vokzal', 'bekat'] },
  { canonical: 'bgLondonStreet', type: 'background', synonyms: ['london', 'londen', 'londin', 'london street', 'cobblestone', 'gaslight', 'victorian', 'tumanli ko‘cha', 'london ko‘chasi', 'londen kuchalrida', 'london ko‘chalarida', 'londonda', 'tumanli london', 'detektiv ko‘chasi'] },
  { canonical: 'bgCastleHall',   type: 'background', synonyms: ['castle hall', 'throne room', 'palace hall', 'royal hall', 'qasr zali', 'saroy', 'qasr ichida', 'taxt zali'] },
  { canonical: 'bgPoliceCity',   type: 'background', synonyms: ['police station', 'police post', 'city night', 'metropolis', 'politsiya posti', 'shahar ko‘chasi', 'tungi shahar'] },
  { canonical: 'bgNeonHighway',  type: 'background', synonyms: ['neon highway', 'neon city', 'cyberpunk city', 'highway', 'magistral', 'neon shahar', 'taksi yo‘li'] },
  { canonical: 'bgChefKitchen',  type: 'background', synonyms: ['kitchen', 'restaurant', 'restaurant kitchen', 'chef kitchen', 'oshxona', 'restoran oshxonasi', 'oshxonada'] },
  { canonical: 'bgMilitaryCamp', type: 'background', synonyms: ['military camp', 'army base', 'outpost', 'harbiy lager', 'harbiy baza', 'kordon', 'chegara'] },
  { canonical: 'bgQuantumLab',   type: 'background', synonyms: ['quantum lab', 'high tech lab', 'sci-fi lab', 'physics lab', 'kvant laboratoriya', 'kelajak laboratoriyasi', 'ilmiy markaz'] },
  { canonical: 'bgStreetAlley',  type: 'background', synonyms: ['alley', 'back alley', 'street corner', 'panaroq ko‘cha', 'tor ko‘cha', 'ko‘cha burchagi'] },
  { canonical: 'bgOvalOffice',   type: 'background', synonyms: ['oval office', 'white house', 'presidential office', 'oval kabinet', 'oq uy', 'prezident kabineti'] },
  { canonical: 'bgPirateCove',   type: 'background', synonyms: ['pirate cove', 'pirate ship', 'ocean night', 'ship deck', 'qaroqchilar kemasi', 'dengiz', 'kema palubasi'] },
  { canonical: 'bgMountains',    type: 'background', synonyms: ['mountains', 'mountain range', 'mountain landscape', 'highland', 'peaks', 'alps', 'mountain background', 'tog‘lar', 'tog‘lar manzarasi', 'toglar manzarasi'] },
  { canonical: 'bgBattlefield',  type: 'background', synonyms: ['battlefield', 'war zone', 'battleground', 'warfield', 'combat zone'] },
  { canonical: 'bgGrassField',   type: 'background', synonyms: ['grass field', 'meadow', 'plain', 'open field', 'field', 'pasture', 'grasslands', 'dala', 'o‘tloq', 'otloq', 'yaylov'] },
  { canonical: 'bgLaboratory',   type: 'background', synonyms: ['laboratory', 'lab', 'science lab', 'research lab', 'laboratoriya', 'ilmiy xona'] },
  { canonical: 'bgRoom',         type: 'background', synonyms: ['room', 'indoor', 'house interior', 'chamber', 'hall', 'interior', 'xona', 'uy ichida'] },
  { canonical: 'bgWhite',        type: 'background', synonyms: ['white', 'blank', 'clean', 'empty', 'plain', 'oq fon', 'bo‘sh fon', 'bosh fon'] },
  { canonical: 'bgDeepSpace',        type: 'background', synonyms: ['deep space', 'space', 'galaxy', 'universe', 'koinot', 'fazo', 'planetalar', 'yulduzlar', 'chuqur koinot'] },
  { canonical: 'bgWildWest',         type: 'background', synonyms: ['wild west', 'canyon', 'desert', 'western', 'yovvoyi garb', 'kanyon', 'saxro', 'sahro'] },
  { canonical: 'bgPyramidDesert',    type: 'background', synonyms: ['pyramid', 'egypt', 'pyramids', 'desert pyramids', 'misr', 'piramidalar', 'ehromlar', 'sfinks'] },
  { canonical: 'bgDojoTemple',       type: 'background', synonyms: ['dojo', 'sakura', 'japanese temple', 'pagoda', 'yapon ibodatxonasi', 'pagoda', 'sakura bogi'] },
  { canonical: 'bgUnderwaterPalace', type: 'background', synonyms: ['underwater', 'atlantis', 'ocean palace', 'sea kingdom', 'suvosti saroyi', 'atlantida', 'suv osti', 'okean tubi'] },
  { canonical: 'bgVikingFjord',      type: 'background', synonyms: ['fjord', 'viking fjord', 'nordic', 'viking kema', 'fjordlar', 'shimoliy dengiz', 'drakkar'] },
  // Idaho Hikoyasi (6 ta jonli fon)
  { canonical: 'bgTown',             type: 'background', synonyms: ['town', 'moscow night', 'moskva tuni', 'moskva shaharchasi', 'qorli shahar', 'tungi shahar', '1-sahna', 'sahna 1'] },
  { canonical: 'bgHouse',            type: 'background', synonyms: ['rental house', 'ijara uy', 'king road', 'uy tuni', 'ertalabki uy', 'politsiya lentasi', '2-sahna', 'sahna 2'] },
  { canonical: 'bgStation',          type: 'background', synonyms: ['police station idaho', 'tergov doskasi', 'politsiya bolimi', 'kuzatuv xonasi', '3-sahna', 'sahna 3'] },
  { canonical: 'bgLab',              type: 'background', synonyms: ['dna lab', 'dnk laboratoriyasi', 'oila daraxti', 'genetika laboratoriyasi', '4-sahna', 'sahna 4'] },
  { canonical: 'bgHome',             type: 'background', synonyms: ['parents home', 'ota ona uyi', 'pensilvaniya uyi', 'qishki tong', '5-sahna', 'sahna 5'] },
  { canonical: 'bgCourt',            type: 'background', synonyms: ['courtroom', 'sud zali', 'sud binosi', 'adolat zali', 'hukm zali', '6-sahna', 'sahna 6'] },

  // ── CLOTHING ─────────────────────────────────────────
  { canonical: 'kingRobe',  type: 'clothing', synonyms: ['robe', 'king robe', 'royal robe', 'mantle', 'gown', 'royal gown'] },
  { canonical: 'armor',     type: 'clothing', synonyms: ['armor', 'armour', 'plate', 'chainmail', 'breastplate'] },
  { canonical: 'helmet',    type: 'clothing', synonyms: ['helmet', 'helm', 'headguard', 'knight helmet'] },
  { canonical: 'cape',      type: 'clothing', synonyms: ['cape', 'cloak', 'mantle', 'cloak'] },
  { canonical: 'labCoat',   type: 'clothing', synonyms: ['lab coat', 'white coat', 'lab jacket', 'labcoat'] },
  { canonical: 'shirt',     type: 'clothing', synonyms: ['shirt', 'clothes', 'clothing', 'simple clothes', 'tunic'] },

  // ── STYLES ──────────────────────────────────────────────
  { canonical: 'cartoon',  type: 'style', synonyms: ['cartoon', 'animated', 'colorful', 'comic'] },
  { canonical: 'clean',    type: 'style', synonyms: ['clean', 'simple', 'minimal', 'vector'] },
  { canonical: 'ink',      type: 'style', synonyms: ['ink', 'hand drawn', 'sketch', 'inked'] },
  { canonical: 'pencil',   type: 'style', synonyms: ['pencil', 'pencil sketch', 'rough', 'hand drawn pencil'] },

  // ── QUANTITY WORDS ──────────────────────────────────────
  { canonical: '1',  type: 'quantity', synonyms: ['a', 'an', 'one', 'single', 'solo', '1', 'bir', 'bitta'] },
  { canonical: '2',  type: 'quantity', synonyms: ['two', 'a pair', 'couple', '2', 'ikki', 'ikkita'] },
  { canonical: '3',  type: 'quantity', synonyms: ['three', 'trio', '3', 'uch', 'uchta'] },
  { canonical: '4',  type: 'quantity', synonyms: ['four', 'quartet', '4', 'to‘rt', 'tort', 'to‘rtta', 'tortta'] },
  { canonical: '5',  type: 'quantity', synonyms: ['five', '5', 'besh', 'beshta'] },
  { canonical: '6',  type: 'quantity', synonyms: ['six', '6', 'olti', 'oltita'] },
  { canonical: '7',  type: 'quantity', synonyms: ['seven', '7', 'yetti', 'yettita'] },
  { canonical: '8',  type: 'quantity', synonyms: ['eight', '8', 'sakkiz', 'sakkizta'] },
  { canonical: '10', type: 'quantity', synonyms: ['ten', '10', 'o‘n', 'on', 'o‘nta', 'onta'] },
  { canonical: '12', type: 'quantity', synonyms: ['twelve', 'dozen', '12', 'o‘n ikki', 'on ikki', 'o‘n ikkita', 'on ikkita'] },

  // ── LOCATION HINTS ──────────────────────────────────────
  { canonical: 'foreground',        type: 'location', synonyms: ['in front', 'foreground', 'front', 'close', 'near', 'front center', 'oldinda', 'old tomonda', 'oldingi qatorda', 'yaqinda'] },
  { canonical: 'background',        type: 'location', synonyms: ['in background', 'background', 'behind', 'far', 'distant', 'distance', 'in the distance', 'far away', 'far back', 'uzoqda', 'uzoqdagi', 'uzoqlarda', 'orqa fonda', 'olisda'] },
  { canonical: 'midground',         type: 'location', synonyms: ['middle', 'center', 'mid', 'midground', 'orqasida', 'ortida', 'orqa tomonda', 'ketida'] },
  { canonical: 'right',             type: 'location', synonyms: ['right', 'right side', 'on the right', 'to the right', 'ong', 'ongda', 'ong tomonda', 'ong tomonida'] },
  { canonical: 'left',              type: 'location', synonyms: ['left', 'left side', 'on the left', 'to the left', 'chap', 'chapda', 'chap tomonda', 'chap tomonida'] },
  { canonical: 'foreground_center', type: 'location', synonyms: ['center foreground', 'center front', 'middle front'] },
  { canonical: 'background_right',  type: 'location', synonyms: ['right background', 'background right', 'right side background', 'background on right'] },
  { canonical: 'background_left',   type: 'location', synonyms: ['left background', 'background left', 'left side background'] },
  { canonical: 'sky',               type: 'location', synonyms: ['sky', 'in the sky', 'overhead', 'above', 'osmon', 'osmonda', 'osmonga', 'osmondagi', 'osmonning ustida'] },
];

// Build fast-lookup index: word → canonical
const wordToCanonical = new Map<string, SynonymEntry>();

for (const entry of SYNONYM_DICTIONARY) {
  for (const syn of entry.synonyms) {
    wordToCanonical.set(syn.toLowerCase(), entry);
  }
}

export function lookupWord(word: string): SynonymEntry | undefined {
  return wordToCanonical.get(word.toLowerCase());
}

export function lookupPhrase(phrase: string): SynonymEntry | undefined {
  return wordToCanonical.get(phrase.toLowerCase());
}

export function getAllSynonymsForType(type: SynonymEntry['type']): SynonymEntry[] {
  return SYNONYM_DICTIONARY.filter(e => e.type === type);
}
