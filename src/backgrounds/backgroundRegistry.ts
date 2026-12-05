import {
  drawWhiteBg,
  drawMetroStationBg,
  drawGrassFieldBg,
  drawMountainsBg,
  drawBattlefieldBg,
  drawLaboratoryBg,
  drawRoomBg,
  drawClassroomBg,
  drawArcticTundraBg,
  drawToxicZoneBg,
  drawLondonStreetBg,
  drawCastleHallBg,
  drawPoliceCityBg,
  drawNeonHighwayBg,
  drawChefKitchenBg,
  drawMilitaryCampBg,
  drawQuantumLabBg,
  drawStreetAlleyBg,
  drawOvalOfficeBg,
  drawPirateCoveBg,
  drawDeepSpaceBg,
  drawWildWestBg,
  drawPyramidDesertBg,
  drawDojoTempleBg,
  drawUnderwaterPalaceBg,
  drawVikingFjordBg,
} from './backgrounds';
import {
  drawMoscowNightBg,
  drawRentalHouseBg,
  drawPoliceStationBg,
  drawDnaLabBg,
  drawParentsHomeBg,
  drawCourtroomBg,
} from './idaho';
import { ANTWERP_BACKGROUNDS, drawAntwerpBackground } from './antwerp';
import { drawHayolBackground, HAYOL_SCENE_RENDERERS } from './hayol';
import { HAYOL_BARCHA_SCENE_LIST, HAYOL_BARCHA_SCENE_RENDERERS } from './sahnalar';
import { DrawContext } from '../core/types';
import { ASSET_METADATA } from '../assets/metadata';

export interface BackgroundItem {
  id: string;
  name: string;
  description?: string;
  render: (ctx: DrawContext, width: number, height: number) => void;
}

export const CHARACTER_DEFAULT_BACKGROUNDS: Record<string, string> = {
  // Maktab o'quvchilari (Schoolgirl & Schoolboy)
  schoolgirl: 'classroom',
  maktab_qizi: 'classroom',
  oquvchi_qiz: 'classroom',
  uquvchi_qiz: 'classroom',
  qizbola_oquvchi: 'classroom',
  qizbola: 'classroom',
  student_girl: 'classroom',
  schoolboy: 'classroom',
  maktab_uquvchisi: 'classroom',
  maktab_oquvchisi: 'classroom',
  oquvchi_bola: 'classroom',
  uquvchi_bola: 'classroom',
  ugol_bola: 'classroom',
  ogil_bola: 'classroom',
  student_boy: 'classroom',

  // Qahraton Muz Zombi (Frost Zombie)
  frost_zombie: 'arcticTundra',
  muz_zombi: 'arcticTundra',
  muzlagan_zombi: 'arcticTundra',
  ice_zombie: 'arcticTundra',
  arctic_zombie: 'arcticTundra',

  // Toksik Zombi & Klassik Zombi (Toxic & Classic Zombie)
  toxic_zombie: 'toxicZone',
  toksik_zombi: 'toxicZone',
  mutant_zombie: 'toxicZone',
  biohazard_zombie: 'toxicZone',
  radioactive_zombie: 'toxicZone',
  zombie: 'toxicZone',
  undead: 'toxicZone',

  // Sherlok Xolms & Maxfiy Detektiv (Sherlock & Noir Detective)
  sherlock: 'londonStreet',
  detective: 'londonStreet',
  noir_detective: 'londonStreet',
  maxfiy_detektiv: 'londonStreet',
  agent: 'londonStreet',
  police_detective: 'londonStreet',

  // Ritsar & Qirol (Warrior & King)
  warrior: 'castleHall',
  knight: 'castleHall',
  king: 'castleHall',
  shoh: 'castleHall',
  qirol: 'castleHall',
  podshoh: 'castleHall',
  podsho: 'castleHall',
  hukmdor: 'castleHall',

  // Politsiya Xodimi (Police Officer)
  police_officer: 'policeCity',
  politsiya_xodimi: 'policeCity',
  palitsa_xodimi: 'policeCity',
  politsiya: 'policeCity',
  palitsa: 'policeCity',
  ment: 'policeCity',
  militsiya: 'policeCity',
  cop: 'policeCity',
  officer: 'policeCity',
  patrul: 'policeCity',

  // Taksi Haydovchisi (Taxi Driver)
  taxi_driver: 'neonHighway',
  taxi: 'neonHighway',
  taksi: 'neonHighway',
  taxist: 'neonHighway',
  taksist: 'neonHighway',
  driver: 'neonHighway',
  haydovchi: 'neonHighway',

  // Usta Oshpaz (Chef)
  chef: 'chefKitchen',
  oshpaz: 'chefKitchen',

  // Harbiy Askar (Soldier)
  soldier: 'militaryCamp',
  askar: 'militaryCamp',

  // Olim (Scientist)
  scientist: 'quantumLab',
  olim: 'quantumLab',

  // Daydi (Street Wanderer / Hobo)
  daydi: 'streetAlley',
  boshpanasiz: 'streetAlley',
  darbadar: 'streetAlley',
  hobo: 'streetAlley',
  vagrant: 'streetAlley',

  // Ko'cha Musiqachisi / Gitarachi Daydi (Street Musician)
  street_musician: 'streetAlley',
  kocha_musiqachisi: 'streetAlley',
  gitarachi: 'streetAlley',
  gitarachi_daydi: 'streetAlley',
  busker: 'streetAlley',

  // Oddiy Inson (Civilian / Casual Person)
  civilian: 'londonStreet',
  oddiy_inson: 'londonStreet',
  odiy_inson: 'londonStreet',
  inson: 'londonStreet',
  odam: 'londonStreet',
  fuqaro: 'londonStreet',
  yigit: 'londonStreet',

  // Prezident Donald Trump
  trump: 'ovalOffice',
  donald_trump: 'ovalOffice',
  president_trump: 'ovalOffice',

  // Qaroqchi (Pirate)
  pirate: 'pirateCove',
  qaroqchi: 'pirateCove',

  // 10 ta yangi personajlar (Superqahramonlar & Afsonaviy mavjudotlar)
  superman: 'policeCity',
  supermen: 'policeCity',
  super_man: 'policeCity',
  klark_kent: 'policeCity',

  batman: 'policeCity',
  betman: 'policeCity',
  bryus_ueyn: 'policeCity',
  bruce_wayne: 'policeCity',
  dark_knight: 'policeCity',

  thor: 'mountains',
  tor: 'mountains',
  god_of_thunder: 'mountains',

  goblin: 'streetAlley',
  pakana_yirtqich: 'streetAlley',

  vampire: 'castleHall',
  vamper: 'castleHall',
  vampir: 'castleHall',
  drakula: 'castleHall',

  skeleton: 'battlefield',
  skilit: 'battlefield',
  skelet: 'battlefield',
  suyak_odam: 'battlefield',

  cyclops: 'mountains',
  kilop: 'mountains',
  siklop: 'mountains',
  kiklop: 'mountains',

  centaur: 'mountains',
  kentaver: 'mountains',
  kentavr: 'mountains',

  griffin: 'mountains',
  grifon: 'mountains',
  gryphon: 'mountains',

  wizard: 'quantumLab',
  sehrgar: 'quantumLab',
  jodugar: 'quantumLab',
  mag: 'quantumLab',

  // 10 ta yangi personajlar (2-to'plam)
  ninja: 'dojoTemple',
  shinobi: 'dojoTemple',
  yapon_ninja: 'dojoTemple',

  astronaut: 'deepSpace',
  kosmonavt: 'deepSpace',
  fazogir: 'deepSpace',
  space: 'deepSpace',

  samurai: 'dojoTemple',
  samuray: 'dojoTemple',
  ronin: 'dojoTemple',

  viking: 'vikingFjord',
  vikinglar: 'vikingFjord',
  shimol_jangchisi: 'vikingFjord',

  cyborg: 'deepSpace',
  kiborg: 'deepSpace',
  robot: 'deepSpace',
  android: 'deepSpace',

  mummy: 'pyramidDesert',
  mumiya: 'pyramidDesert',
  firavn: 'pyramidDesert',

  joker: 'streetAlley',
  jokey: 'streetAlley',
  telba: 'streetAlley',
  masharaboz: 'streetAlley',

  cowboy: 'wildWest',
  kovboy: 'wildWest',
  sherif: 'wildWest',

  sea_king: 'underwaterPalace',
  seaking: 'underwaterPalace',
  neptun: 'underwaterPalace',
  poseidon: 'underwaterPalace',
  suv_hukmdori: 'underwaterPalace',

  mountaineer: 'mountains',
  alpinist: 'mountains',
  sayyoh: 'mountains',
};

export const BACKGROUND_REGISTRY: Record<string, BackgroundItem> = {
  metro: {
    id: 'metro',
    name: '🚇 Metro Bekati (Subway Platform)',
    description: 'Yerosti zamonaviy metro bekati, marmar platforma, relslar va chiroqlar',
    render: (ctx, w, h) => drawMetroStationBg(ctx, w, h),
  },
  subway: {
    id: 'subway',
    name: '🚇 Metro Bekati',
    description: 'Yerosti zamonaviy metro bekati',
    render: (ctx, w, h) => drawMetroStationBg(ctx, w, h),
  },
  bgMetro: {
    id: 'bgMetro',
    name: '🚇 Metro Bekati',
    description: 'Yerosti zamonaviy metro bekati',
    render: (ctx, w, h) => drawMetroStationBg(ctx, w, h),
  },

  // ── ✨ HAYOL: 22 TA JONLI HARAKATLI SAHNA (YANGI SAHNALAR TO‘PLAMI) ──
  city_bus_stop: {
    id: 'city_bus_stop',
    name: '🚏 Quyoshli shahar bekati',
    description: 'Shisha soyabonli shahar bekati, 24-yo‘nalishdagi kelib to‘xtaydigan avtobus, tebranuvchi daraxtlar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.city_bus_stop, ctx, w, h, 'city_bus_stop'),
  },
  rainy_bus_stop: {
    id: 'rainy_bus_stop',
    name: '🌧️ Yomg‘irli tungi bekat',
    description: 'Yomg‘ir yog‘ayotgan tungi shahar, nam asfalt, 56-yo‘nalishdagi ko‘k avtobus va faralar nuri',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.rainy_bus_stop, ctx, w, h, 'rainy_bus_stop'),
  },
  village_bus_stop: {
    id: 'village_bus_stop',
    name: '🍂 Kuzgi qishloq bekati',
    description: 'Tepaliklar yonidagi sokin qishloq bekati, 17-yo‘nalish to‘q sariq avtobus va uchuvchi barglar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.village_bus_stop, ctx, w, h, 'village_bus_stop'),
  },
  body_under_oak: {
    id: 'body_under_oak',
    name: '🌳 Keksa daraxt tagidagi murda',
    description: 'Katta daraxt ildizi yonidagi murda, dalil belgilari, telefon va shamolda tebranuvchi shoxlar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.body_under_oak, ctx, w, h, 'body_under_oak'),
  },
  body_under_pine: {
    id: 'body_under_pine',
    name: '🌲 Archa tagidagi murda',
    description: 'Oy nuridagi o‘rmon, katta archa tagidagi murda, tergov projektori va suzuvchi tuman',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.body_under_pine, ctx, w, h, 'body_under_pine'),
  },
  zombie_city: {
    id: 'zombie_city',
    name: '🧟 Shaharda zombi hujumi',
    description: 'Qochayotgan odamlar, yaqinlashayotgan zombilar, yonayotgan mashina va olovli ekshin sahnasi',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.zombie_city, ctx, w, h, 'zombie_city'),
  },
  zombie_warehouse: {
    id: 'zombie_warehouse',
    name: '🏚️ Ombordagi to‘qnashuv (Zombi)',
    description: 'Tashlandiq 07-ombordan chiquvchi zombilar, qochayotgan odamlar, yonayotgan bochka va signal chirog‘i',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.zombie_warehouse, ctx, w, h, 'zombie_warehouse'),
  },
  crime_alley: {
    id: 'crime_alley',
    name: '🚨 Tor ko‘chadagi jinoyat',
    description: 'Politsiya lentasi bilan o‘ralgan tor ko‘cha, tergovchilar, dalillar va suratga olayotgan olomon',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.crime_alley, ctx, w, h, 'crime_alley'),
  },
  crime_courtyard: {
    id: 'crime_courtyard',
    name: '🏢 Hovlidagi jinoyat joyi',
    description: 'Ko‘p qavatli uy hovlisi, raqamlangan dalillar, politsiya mashinasi va lenta ortidagi qo‘shnilar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.crime_courtyard, ctx, w, h, 'crime_courtyard'),
  },
  crime_forest_road: {
    id: 'crime_forest_road',
    name: '🛣️ O‘rmon yo‘lidagi hodisa',
    description: 'Politsiya to‘sgan tumanli o‘rmon yo‘li, tergov projektori va suratga olayotgan odamlar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.crime_forest_road, ctx, w, h, 'crime_forest_road'),
  },
  sunlit_forest: {
    id: 'sunlit_forest',
    name: '🌲 Quyoshli yashil o‘rmon',
    description: 'Barglar orasidan tushayotgan mayin quyosh nuri, tebranuvchi daraxtlar, uchuvchi kapalak va yo‘lak',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.sunlit_forest, ctx, w, h, 'sunlit_forest'),
  },
  moonlit_forest: {
    id: 'moonlit_forest',
    name: '🌙 Tumanli tungi o‘rmon',
    description: 'Oy nuridagi baland archalar, daryo ustidagi yog‘och ko‘prik, suzuvchi tuman va yonarqo‘ng‘izlar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.moonlit_forest, ctx, w, h, 'moonlit_forest'),
  },
  desert_railway: {
    id: 'desert_railway',
    name: '🚂 Sahrodagi temiryo‘l',
    description: 'Qum tepaliklari, aylanuvchi shamol tegirmoni, harakatdagi poyezd va sahro osmonidagi tutun',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.desert_railway, ctx, w, h, 'desert_railway'),
  },
  rainy_old_street: {
    id: 'rainy_old_street',
    name: '🌧️ Yomg‘irli eski ko‘cha',
    description: 'Eski uylar orasidagi ko‘cha, yog‘ayotgan yomg‘ir tomchilari, ko‘lmakdagi halqalar va iliq chiroqlar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.rainy_old_street, ctx, w, h, 'rainy_old_street'),
  },
  autumn_lake: {
    id: 'autumn_lake',
    name: '🍁 Kuzgi ko‘l',
    description: 'Tog‘lar bag‘ridagi ko‘l, kuzgi uchuvchi barglar, tebranuvchi qayiq va tutun chiqayotgan yog‘och uy',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.autumn_lake, ctx, w, h, 'autumn_lake'),
  },
  space_observatory: {
    id: 'space_observatory',
    name: '🔭 Kosmik observatoriya',
    description: 'Yulduzli osmon ostidagi tog‘ observatoriyasi, aylanuvchi antenna, miltillovchi yulduzlar va meteor',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.space_observatory, ctx, w, h, 'space_observatory'),
  },
  uzbek_bazaar_day: {
    id: 'uzbek_bazaar_day',
    name: '🍉 Kunduzgi o‘zbek bozori',
    description: 'Rang-barang sharqona rastalar, meva-chevalar, tebranayotgan soyabonlar, issiq taom bug‘i va gumbazlar',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.uzbek_bazaar_day, ctx, w, h, 'uzbek_bazaar_day'),
  },
  uzbek_bazaar_evening: {
    id: 'uzbek_bazaar_evening',
    name: '🏮 Kechki o‘zbek bozori',
    description: 'Oqshom osmoni ostida iliq fonarlar yongan sehrli bozor, mayin shamol va ziravor rastalari',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.uzbek_bazaar_evening, ctx, w, h, 'uzbek_bazaar_evening'),
  },
  spring_garden: {
    id: 'spring_garden',
    name: '🌸 Bahorgi bog‘',
    description: 'Gullagan daraxtlar, ko‘prik, mayin oqayotgan daryo va havoda aylanayotgan gul barglari',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.spring_garden, ctx, w, h, 'spring_garden'),
  },
  moon_harbor: {
    id: 'moon_harbor',
    name: '⛵ Tungi port',
    description: 'Oy nuri tushgan dengiz, asta tebranayotgan yelkanli kema va tun bag‘rini yoritayotgan mayoq',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.moon_harbor, ctx, w, h, 'moon_harbor'),
  },
  old_library: {
    id: 'old_library',
    name: '📚 Qadimiy kutubxona',
    description: 'Kitoblar bilan to‘la javonlar, yomg‘irli deraza, kaminning iliq nuri va aylanuvchi devor soati',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.old_library, ctx, w, h, 'old_library'),
  },
  crystal_cave: {
    id: 'crystal_cave',
    name: '💎 Billur g‘or',
    description: 'Yorqin kristallar, yerosti sharsharasi va qorong‘ilik ichida suzib yurgan mayda nur zarralari',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.crystal_cave, ctx, w, h, 'crystal_cave'),
  },

  // Qulay sinonim va taxalluslar (Aliases)
  bus_stop: {
    id: 'bus_stop',
    name: '🚏 Shahar bekati',
    description: 'Quyoshli shahar bekati',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.city_bus_stop, ctx, w, h, 'city_bus_stop'),
  },
  bazaar: {
    id: 'bazaar',
    name: '🍉 O‘zbek bozori',
    description: 'Sharqona bozor',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.uzbek_bazaar_day, ctx, w, h, 'uzbek_bazaar_day'),
  },
  bozor: {
    id: 'bozor',
    name: '🍉 O‘zbek bozori',
    description: 'Sharqona bozor',
    render: (ctx, w, h) => drawHayolBackground(HAYOL_SCENE_RENDERERS.uzbek_bazaar_day, ctx, w, h, 'uzbek_bazaar_day'),
  },

  // ── ✨ HAYOL BARCHA: 13 TA TAYYOR DETEKTIV SAHNASI ──
  ...Object.fromEntries(
    HAYOL_BARCHA_SCENE_LIST.map((scene) => [
      scene.id,
      {
        id: scene.id,
        name: scene.name,
        description: scene.description,
        render: (ctx: DrawContext, w: number, h: number) =>
          drawHayolBackground(HAYOL_BARCHA_SCENE_RENDERERS[scene.id], ctx, w, h, scene.id),
      },
    ])
  ),
  // ── Antwerp Olmos O'g'irligi (13 ta Jonli Fon / Antwerp Diamond Heist Scenes) ──
  detective_office: {
    id: 'detective_office',
    name: "🕵️ Bob's Detective Office",
    description: "Venetian blinds, city skyline, mahogany desk, and ambient floating dust motes",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.detective_office, ctx, w, h),
  },
  antwerp_street: {
    id: 'antwerp_street',
    name: "💎 Antwerp Diamond District",
    description: "Antwerp Diamond Centre glass tower, glowing jewelry shops, streetlamps",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.antwerp_street, ctx, w, h),
  },
  leonardo_office: {
    id: 'leonardo_office',
    name: "💼 Leonardo's Diamond Centre Office",
    description: "Prestigious gem merchant office, sunbeams, mahogany wood interior",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.leonardo_office, ctx, w, h),
  },
  vault_corridor: {
    id: 'vault_corridor',
    name: "🔒 Underground Vault Corridor",
    description: "Underground corridor, fluorescent tube hum, blinking security sensor LED",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.vault_corridor, ctx, w, h),
  },
  vault_door: {
    id: 'vault_door',
    name: "🛡️ Massive Steel Vault Door",
    description: "Multi-ton round vault door, locking bolts, overhead spotlight beam",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.vault_door, ctx, w, h),
  },
  vault_inside_night: {
    id: 'vault_inside_night',
    name: "🔦 Inside Vault (Night Heist)",
    description: "189 safe deposit boxes, sweeping organic flashlight beam, gem sparkle glints",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.vault_inside_night, ctx, w, h),
  },
  gang_hideout: {
    id: 'gang_hideout',
    name: "🏚️ Turin Gang Hideout",
    description: "Apartment lair, hanging bare bulb pendulum sway, PC monitor blue glow",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.gang_hideout, ctx, w, h),
  },
  forest_road: {
    id: 'forest_road',
    name: "🌲 E19 Motorway Woods (Dump Site)",
    description: "Autumn woodland, morning sunrays, rolling horizontal morning mist",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.forest_road, ctx, w, h),
  },
  police_lab: {
    id: 'police_lab',
    name: "🔬 Police Forensics & DNA Lab",
    description: "Forensic laboratory, DNA sequencing screens with data scan pulses",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.police_lab, ctx, w, h),
  },
  vault_monday_empty: {
    id: 'vault_monday_empty',
    name: "🚨 Vault Monday Morning (Crime Scene)",
    description: "Ransacked boxes, scattered papers, vibrating yellow police line tape",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.vault_monday_empty, ctx, w, h),
  },
  courtroom: {
    id: 'courtroom',
    name: "⚖️ Belgian Appeals Courtroom",
    description: "Oak courtroom, judge's dais, cathedral arched windows with majestic sunbeams",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.courtroom, ctx, w, h),
  },
  night_road: {
    id: 'night_road',
    name: "🛣️ Highway Night Road (Getaway)",
    description: "E19 motorway at night, amber streetlights ambient pulse, distant city glow",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.night_road, ctx, w, h),
  },
  plain_dark: {
    id: 'plain_dark',
    name: "🌌 Plain Dark Vignette (Prop Close-up)",
    description: "Deep navy #0e1726, radial vignette, floating ambient particles",
    render: (ctx, w, h) => drawAntwerpBackground(ANTWERP_BACKGROUNDS.plain_dark, ctx, w, h),
  },

  // ── Idaho Hikoyasi (6 ta Jonli Fon / Masterpiece Animated Scenes) ──
  // 1-sahna: Moskva shaharchasi (tun)
  town: {
    id: 'town',
    name: '🌃 Moskva Shaharchasi (1-sahna)',
    description: 'Yulduzlar, harakatlanuvchi bulutlar, derazalar, chiroq, soat, yog‘ayotgan qor va 4 ta sham',
    render: (ctx, w, h) => drawMoscowNightBg(ctx, w, h),
  },
  'moscow-night': {
    id: 'town',
    name: '🌃 Moskva Shaharchasi (1-sahna)',
    render: (ctx, w, h) => drawMoscowNightBg(ctx, w, h),
  },
  moscowNight: {
    id: 'town',
    name: '🌃 Moskva Shaharchasi (1-sahna)',
    render: (ctx, w, h) => drawMoscowNightBg(ctx, w, h),
  },
  bgTown: {
    id: 'town',
    name: '🌃 Moskva Shaharchasi (1-sahna)',
    render: (ctx, w, h) => drawMoscowNightBg(ctx, w, h),
  },

  // 2-sahna: Ijara uy (tun / tong)
  house: {
    id: 'house',
    name: '🏡 Ijara Uy (2-sahna)',
    description: 'Oy va bulutlar, shamolda tebranuvchi daraxtlar, tungi tuman, deraza va ayvon nuri, ertalabki politsiya lentasi',
    render: (ctx, w, h) => drawRentalHouseBg(ctx, w, h),
  },
  rentalHouse: {
    id: 'house',
    name: '🏡 Ijara Uy (2-sahna)',
    render: (ctx, w, h) => drawRentalHouseBg(ctx, w, h),
  },
  bgHouse: {
    id: 'house',
    name: '🏡 Ijara Uy (2-sahna)',
    render: (ctx, w, h) => drawRentalHouseBg(ctx, w, h),
  },

  // 3-sahna: Politsiya bo'limi (tergov doskasi)
  station: {
    id: 'station',
    name: '🚨 Politsiya Bo‘limi (3-sahna)',
    description: 'Tergov doskasi kartalari, xarita nuqtalari va harakatdagi mashina, devor soati, kuzatuv kameralari monitori, bug‘',
    render: (ctx, w, h) => drawPoliceStationBg(ctx, w, h),
  },
  policeStation: {
    id: 'station',
    name: '🚨 Politsiya Bo‘limi (3-sahna)',
    render: (ctx, w, h) => drawPoliceStationBg(ctx, w, h),
  },
  bgStation: {
    id: 'station',
    name: '🚨 Politsiya Bo‘limi (3-sahna)',
    render: (ctx, w, h) => drawPoliceStationBg(ctx, w, h),
  },

  // 4-sahna: DNK laboratoriyasi (oila daraxti)
  lab: {
    id: 'lab',
    name: '🧬 DNK Laboratoriyasi (4-sahna)',
    description: 'Aylanuvchi 3D DNK spirali, shoxlanib o‘suvchi oila daraxti, sentrifuga, kolbadagi pufakchalar, server LEDlari',
    render: (ctx, w, h) => drawDnaLabBg(ctx, w, h),
  },
  dnaLab: {
    id: 'lab',
    name: '🧬 DNK Laboratoriyasi (4-sahna)',
    render: (ctx, w, h) => drawDnaLabBg(ctx, w, h),
  },
  bgLab: {
    id: 'lab',
    name: '🧬 DNK Laboratoriyasi (4-sahna)',
    render: (ctx, w, h) => drawDnaLabBg(ctx, w, h),
  },

  // 5-sahna: Ota-ona uyi (Pensilvaniya, tong)
  home: {
    id: 'home',
    name: '🏠 Ota-ona Uyi (5-sahna)',
    description: 'Qishki sokin tong quyoshi, mo‘ri tutuni, mayin qor, tebranuvchi daraxtlar, politsiya chiroqlari (sirena)',
    render: (ctx, w, h) => drawParentsHomeBg(ctx, w, h),
  },
  parentsHome: {
    id: 'home',
    name: '🏠 Ota-ona Uyi (5-sahna)',
    render: (ctx, w, h) => drawParentsHomeBg(ctx, w, h),
  },
  bgHome: {
    id: 'home',
    name: '🏠 Ota-ona Uyi (5-sahna)',
    render: (ctx, w, h) => drawParentsHomeBg(ctx, w, h),
  },

  // 6-sahna: Sud zali (yakun)
  court: {
    id: 'court',
    name: '⚖️ Sud Zali (6-sahna)',
    description: 'Hilpirovchi bayroqlar, devor shamdonlari nuri, adolat tarozisi, derazadan tushuvchi changli yorug‘lik nurlari, soat',
    render: (ctx, w, h) => drawCourtroomBg(ctx, w, h),
  },
  idaho_courtroom: {
    id: 'court',
    name: '⚖️ Sud Zali (6-sahna)',
    render: (ctx, w, h) => drawCourtroomBg(ctx, w, h),
  },
  bgCourt: {
    id: 'court',
    name: '⚖️ Sud Zali (6-sahna)',
    render: (ctx, w, h) => drawCourtroomBg(ctx, w, h),
  },

  // 1. Yangi animatsiyali xarakter sahnalari
  classroom: {
    id: 'classroom',
    name: '🏫 Maktab Sinfxonasi',
    description: 'Quyosh nurlari, aylanuvchi soat va darsliklar (Maktab o‘quvchilari uchun)',
    render: (ctx, w, h) => drawClassroomBg(ctx, w, h),
  },
  bgClassroom: {
    id: 'classroom',
    name: '🏫 Maktab Sinfxonasi',
    render: (ctx, w, h) => drawClassroomBg(ctx, w, h),
  },

  arcticTundra: {
    id: 'arcticTundra',
    name: '❄️ Qahraton Shimoliy Muzlik',
    description: 'Shimoliy qutb yog‘dusi, yog‘ayotgan qor va muz cho‘qqilari (Muz zombi uchun)',
    render: (ctx, w, h) => drawArcticTundraBg(ctx, w, h),
  },
  bgArcticTundra: {
    id: 'arcticTundra',
    name: '❄️ Qahraton Shimoliy Muzlik',
    render: (ctx, w, h) => drawArcticTundraBg(ctx, w, h),
  },

  toxicZone: {
    id: 'toxicZone',
    name: '☣️ Zaharli Kimyoviy Zona',
    description: 'Qaynayotgan kislota pufakchalari va neon bug‘lar (Toksik zombi uchun)',
    render: (ctx, w, h) => drawToxicZoneBg(ctx, w, h),
  },
  bgToxicZone: {
    id: 'toxicZone',
    name: '☣️ Zaharli Kimyoviy Zona',
    render: (ctx, w, h) => drawToxicZoneBg(ctx, w, h),
  },

  londonStreet: {
    id: 'londonStreet',
    name: '🕵️ Tumanli London Ko‘chasi',
    description: 'Miltillovchi gaz chirog‘i, yer tumani va Big Ben (Detektiv uchun)',
    render: (ctx, w, h) => drawLondonStreetBg(ctx, w, h),
  },
  bgLondonStreet: {
    id: 'londonStreet',
    name: '🕵️ Tumanli London Ko‘chasi',
    render: (ctx, w, h) => drawLondonStreetBg(ctx, w, h),
  },

  castleHall: {
    id: 'castleHall',
    name: '🏰 Qirollik Qasri Zali',
    description: 'Olovli mash‘allar, baxmal gilam va hilpiragan bayroqlar (Ritsar & Qirol uchun)',
    render: (ctx, w, h) => drawCastleHallBg(ctx, w, h),
  },
  bgCastleHall: {
    id: 'castleHall',
    name: '🏰 Qirollik Qasri Zali',
    render: (ctx, w, h) => drawCastleHallBg(ctx, w, h),
  },

  policeCity: {
    id: 'policeCity',
    name: '🚓 Tungi Politsiya Posti',
    description: 'Miltillovchi qizil-ko‘k siren chiroqlari va osmono‘par binolar (Politsiya uchun)',
    render: (ctx, w, h) => drawPoliceCityBg(ctx, w, h),
  },
  bgPoliceCity: {
    id: 'policeCity',
    name: '🚓 Tungi Politsiya Posti',
    render: (ctx, w, h) => drawPoliceCityBg(ctx, w, h),
  },

  neonHighway: {
    id: 'neonHighway',
    name: '🚕 Tungi Neon Magistral',
    description: 'Tezkor mashina chiroqlari izi va neon peshlavhalar (Taksi uchun)',
    render: (ctx, w, h) => drawNeonHighwayBg(ctx, w, h),
  },
  bgNeonHighway: {
    id: 'neonHighway',
    name: '🚕 Tungi Neon Magistral',
    render: (ctx, w, h) => drawNeonHighwayBg(ctx, w, h),
  },

  chefKitchen: {
    id: 'chefKitchen',
    name: '👨‍🍳 Restoran Oshxonasi',
    description: 'Qozondan ko‘tariluvchi nozik oq bug‘ va oshpaz stoli (Oshpaz uchun)',
    render: (ctx, w, h) => drawChefKitchenBg(ctx, w, h),
  },
  bgChefKitchen: {
    id: 'chefKitchen',
    name: '👨‍🍳 Restoran Oshxonasi',
    render: (ctx, w, h) => drawChefKitchenBg(ctx, w, h),
  },

  militaryCamp: {
    id: 'militaryCamp',
    name: '🪖 Taktik Harbiy Lager',
    description: 'Aylanuvchi kuzatuv projektor nuri va kordon (Askar uchun)',
    render: (ctx, w, h) => drawMilitaryCampBg(ctx, w, h),
  },
  bgMilitaryCamp: {
    id: 'militaryCamp',
    name: '🪖 Taktik Harbiy Lager',
    render: (ctx, w, h) => drawMilitaryCampBg(ctx, w, h),
  },

  quantumLab: {
    id: 'quantumLab',
    name: '🔬 Kvant Laboratoriyasi',
    description: 'Pulsatsiyalanuvchi plazma shari va server diodlari (Olim uchun)',
    render: (ctx, w, h) => drawQuantumLabBg(ctx, w, h),
  },
  bgQuantumLab: {
    id: 'quantumLab',
    name: '🔬 Kvant Laboratoriyasi',
    render: (ctx, w, h) => drawQuantumLabBg(ctx, w, h),
  },

  streetAlley: {
    id: 'streetAlley',
    name: '🚶 Tungi Panaroq Ko‘cha',
    description: 'Bochkadagi gulxan olovi, uchqunlar va g‘isht devor (Daydi uchun)',
    render: (ctx, w, h) => drawStreetAlleyBg(ctx, w, h),
  },
  bgStreetAlley: {
    id: 'streetAlley',
    name: '🚶 Tungi Panaroq Ko‘cha',
    render: (ctx, w, h) => drawStreetAlleyBg(ctx, w, h),
  },

  ovalOffice: {
    id: 'ovalOffice',
    name: '🏛️ Prezident Oval Kabineti',
    description: 'Hilpiragan bayroq, Vashington monumenti va Oq uy (Trump uchun)',
    render: (ctx, w, h) => drawOvalOfficeBg(ctx, w, h),
  },
  bgOvalOffice: {
    id: 'ovalOffice',
    name: '🏛️ Prezident Oval Kabineti',
    render: (ctx, w, h) => drawOvalOfficeBg(ctx, w, h),
  },

  pirateCove: {
    id: 'pirateCove',
    name: '🏴‍☠️ Qaroqchilar Kemasi va Tungi Dengiz',
    description: 'To‘lqinlanayotgan tungi dengiz, to‘lin oy va yulduzlar (Qaroqchi uchun)',
    render: (ctx, w, h) => drawPirateCoveBg(ctx, w, h),
  },
  bgPirateCove: {
    id: 'pirateCove',
    name: '🏴‍☠️ Qaroqchilar Kemasi va Tungi Dengiz',
    render: (ctx, w, h) => drawPirateCoveBg(ctx, w, h),
  },

  // 2. Standart va yangilangan harakatli fonlar
  white: {
    id: 'white',
    name: '⚪ Toza Oq Studiya',
    render: (ctx, w, h) => drawWhiteBg(ctx, w, h),
  },
  bgWhite: {
    id: 'white',
    name: '⚪ Toza Oq Studiya',
    render: (ctx, w, h) => drawWhiteBg(ctx, w, h),
  },

  grassField: {
    id: 'grassField',
    name: '🌿 Yashil O‘tloq',
    description: 'Suzuvchi oq bulutlar va quyoshli yaylov',
    render: (ctx, w, h) => drawGrassFieldBg(ctx, w, h),
  },
  bgGrassField: {
    id: 'grassField',
    name: '🌿 Yashil O‘tloq',
    render: (ctx, w, h) => drawGrassFieldBg(ctx, w, h),
  },

  mountains: {
    id: 'mountains',
    name: '🏔️ Quyosh botishi va Tog‘lar',
    description: 'Kechki shafaq, chaqnoq yulduzlar va qorli tog‘lar',
    render: (ctx, w, h) => drawMountainsBg(ctx, w, h),
  },
  bgMountains: {
    id: 'mountains',
    name: '🏔️ Quyosh botishi va Tog‘lar',
    render: (ctx, w, h) => drawMountainsBg(ctx, w, h),
  },

  battlefield: {
    id: 'battlefield',
    name: '⚔️ Epik Jang Maydoni',
    description: 'Ko‘tariluvchi jang tutunlari va alangali osmon',
    render: (ctx, w, h) => drawBattlefieldBg(ctx, w, h),
  },
  bgBattlefield: {
    id: 'battlefield',
    name: '⚔️ Epik Jang Maydoni',
    render: (ctx, w, h) => drawBattlefieldBg(ctx, w, h),
  },

  laboratory: {
    id: 'laboratory',
    name: '🔬 Ilmiy Laboratoriya',
    description: 'Tajriba xonasi, plazma va serverlar',
    render: (ctx, w, h) => drawLaboratoryBg(ctx, w, h),
  },
  bgLaboratory: {
    id: 'laboratory',
    name: '🔬 Ilmiy Laboratoriya',
    render: (ctx, w, h) => drawLaboratoryBg(ctx, w, h),
  },

  room: {
    id: 'room',
    name: '🛋️ Shinam Xona',
    description: 'Quyoshli deraza va shinam xona',
    render: (ctx, w, h) => drawRoomBg(ctx, w, h),
  },
  bgRoom: {
    id: 'room',
    name: '🛋️ Shinam Xona',
    render: (ctx, w, h) => drawRoomBg(ctx, w, h),
  },

  // 3. Yangi 6 ta Epik Fonlar
  deepSpace: {
    id: 'deepSpace',
    name: '🌌 Chuqur Fazo va Yer',
    description: 'Kosmik tumanlik, aylanuvchi moviy Yer sayyorasi va yulduzlar',
    render: (ctx, w, h) => drawDeepSpaceBg(ctx, w, h),
  },
  bgDeepSpace: {
    id: 'deepSpace',
    name: '🌌 Chuqur Fazo va Yer',
    render: (ctx, w, h) => drawDeepSpaceBg(ctx, w, h),
  },

  wildWest: {
    id: 'wildWest',
    name: '🌵 Yovvoyi G‘arb Kanyoni',
    description: 'Qizil kanyon qoyalari, bahaybat kaktuslar va aylanuvchi dasht g‘umbagi',
    render: (ctx, w, h) => drawWildWestBg(ctx, w, h),
  },
  bgWildWest: {
    id: 'wildWest',
    name: '🌵 Yovvoyi G‘arb Kanyoni',
    render: (ctx, w, h) => drawWildWestBg(ctx, w, h),
  },

  pyramidDesert: {
    id: 'pyramidDesert',
    name: '🏺 Misr Piramidalari',
    description: 'Oltin ehromlar, sfenks, tungi sahro osmoni va porloq yulduzlar',
    render: (ctx, w, h) => drawPyramidDesertBg(ctx, w, h),
  },
  bgPyramidDesert: {
    id: 'pyramidDesert',
    name: '🏺 Misr Piramidalari',
    render: (ctx, w, h) => drawPyramidDesertBg(ctx, w, h),
  },

  dojoTemple: {
    id: 'dojoTemple',
    name: '⛩️ Yapon Dojo Ibodatxonasi',
    description: 'Qizil Torii darvozasi, Fudzi tog‘i va havoda uchuvchi sakura barglari',
    render: (ctx, w, h) => drawDojoTempleBg(ctx, w, h),
  },
  bgDojoTemple: {
    id: 'dojoTemple',
    name: '⛩️ Yapon Dojo Ibodatxonasi',
    render: (ctx, w, h) => drawDojoTempleBg(ctx, w, h),
  },

  underwaterPalace: {
    id: 'underwaterPalace',
    name: '🧜‍♂️ Suvosti Marjon Saroyi',
    description: 'Atlantida xarobalari, suzuvchi pufakchalar va rangdor marjonlar',
    render: (ctx, w, h) => drawUnderwaterPalaceBg(ctx, w, h),
  },
  bgUnderwaterPalace: {
    id: 'underwaterPalace',
    name: '🧜‍♂️ Suvosti Marjon Saroyi',
    render: (ctx, w, h) => drawUnderwaterPalaceBg(ctx, w, h),
  },

  vikingFjord: {
    id: 'vikingFjord',
    name: '⚔️ Skandinaviya Fyordi',
    description: 'Qorli qoyalar, Drakkar jang kemasi va to‘lqinlanayotgan dengiz',
    render: (ctx, w, h) => drawVikingFjordBg(ctx, w, h),
  },
  bgVikingFjord: {
    id: 'vikingFjord',
    name: '⚔️ Skandinaviya Fyordi',
    render: (ctx, w, h) => drawVikingFjordBg(ctx, w, h),
  },
};

export function getBackground(id?: string): BackgroundItem {
  if (!id) return BACKGROUND_REGISTRY.white;
  const normalizedId = id.startsWith('bg') && id.length > 2
    ? id.charAt(2).toLowerCase() + id.slice(3)
    : id;

  const background = BACKGROUND_REGISTRY[id] ??
    BACKGROUND_REGISTRY[normalizedId] ??
    BACKGROUND_REGISTRY[ASSET_METADATA[id]?.rendererId ?? ''] ??
    BACKGROUND_REGISTRY[CHARACTER_DEFAULT_BACKGROUNDS[id] ?? ''];

  return background ?? BACKGROUND_REGISTRY.white;
}

export function getBackgroundForCharacter(charType: string): string {
  return CHARACTER_DEFAULT_BACKGROUNDS[charType] || 'classroom';
}

export function getRandomBackgroundId(): string {
  const bgKeys = [
    'deepSpace',
    'wildWest',
    'pyramidDesert',
    'dojoTemple',
    'underwaterPalace',
    'vikingFjord',
    'classroom',
    'arcticTundra',
    'toxicZone',
    'londonStreet',
    'castleHall',
    'policeCity',
    'neonHighway',
    'chefKitchen',
    'militaryCamp',
    'quantumLab',
    'streetAlley',
    'ovalOffice',
    'pirateCove',
    'mountains',
    'battlefield',
    'grassField',
  ];
  const idx = Math.floor(Math.random() * bgKeys.length);
  return bgKeys[idx];
}

