import { CharacterConfig, DrawContext } from '../core/types';
import {
  drawWolf,
  drawBear,
  drawLion,
  drawTiger,
  drawFox,
  drawDog,
  drawCat,
  drawEagle,
  drawOwl,
  drawSnake,
  drawBull,
  drawSheep,
  drawDove,
  drawShark,
} from '../props/animalAssets';
import { drawHorse } from '../props/horse';
import { drawCharacterBase } from './basic';
import { drawKingCharacter } from './king';
import { drawWarriorCharacter } from './warrior';
import { drawScientistCharacter } from './scientist';
import { drawDragonCharacter } from './dragon';
import { drawSherlockCharacter } from './sherlock';
import { drawZombieCharacter } from './zombie';
import { drawPirateCharacter } from './pirate';
import { drawDoctorCharacter } from './doctor';
import { drawChefCharacter } from './chef';
import { drawSoldierCharacter } from './soldier';
import { drawTaxiDriverCharacter } from './taxiDriver';
import { drawDaydiCharacter } from './daydi';
import { drawNoirDetectiveCharacter } from './noirDetective';
import { drawPoliceOfficerCharacter } from './policeOfficer';
import { drawTrumpCharacter } from './trump';
import { drawToxicZombieCharacter } from './toxicZombie';
import { drawFrostZombieCharacter } from './frostZombie';
import { drawSchoolboyCharacter } from './schoolboy';
import { drawSchoolgirlCharacter } from './schoolgirl';
import { drawCivilianCharacter } from './civilian';
import { drawStreetMusicianCharacter } from './streetMusician';
import { drawSupermanCharacter } from './superman';
import { drawBatmanCharacter } from './batman';
import { drawThorCharacter } from './thor';
import { drawGoblinCharacter } from './goblin';
import { drawVampireCharacter } from './vampire';
import { drawSkeletonCharacter } from './skeletonChar';
import { drawCyclopsCharacter } from './cyclops';
import { drawCentaurCharacter } from './centaur';
import { drawGriffinCharacter } from './griffin';
import { drawWizardCharacter } from './wizard';
import { drawNinjaCharacter } from './ninja';
import { drawAstronautCharacter } from './astronaut';
import { drawSamuraiCharacter } from './samurai';
import { drawVikingCharacter } from './viking';
import { drawCyborgCharacter } from './cyborg';
import { drawMummyCharacter } from './mummy';
import { drawJokerCharacter } from './joker';
import { drawCowboyCharacter } from './cowboy';
import { drawSeaKingCharacter } from './seaKing';
import { drawMountaineerCharacter } from './mountaineer';
import { drawPennywiseCharacter } from './pennywise';
import { drawDeadElderCharacter } from './deadElder';
import { drawGrandpaCharacter } from './grandpa';
import { drawGrandmaCharacter } from './grandma';
import { drawOrcWarriorCharacter, drawCentaurGuardianCharacter } from '../backgrounds/hayol';
import { drawStudentGirlCharacter } from './studentGirl';
import { drawStudentGirl2Character } from './studentGirl2';
import { drawStudentGirl3Character } from './studentGirl3';
import { drawStudentGuyCharacter } from './studentGuy';
import { drawRoommatesCharacter } from './roommates';
import {
  drawInvestigationDetective,
  drawInvestigationPoliceChief,
  drawInvestigationFbiAgent,
  drawInvestigationDnaExpert,
  drawInvestigationPoliceOfficer,
  drawInvestigationSuspect,
  drawInvestigationSuspectCourt,
  drawInvestigationJudge,
  drawInvestigationRoommateOne,
  drawInvestigationRoommateTwo,
  drawInvestigationBob,
  drawInvestigationLeonardo,
  drawInvestigationLeonardoCourt,
  drawInvestigationElectronicsExpert,
  drawInvestigationLocksmith,
  drawInvestigationLookout,
  drawInvestigationMonster,
  drawInvestigationForestOwner,
} from './investigation';

export type CharacterRenderer = (ctx: DrawContext, config: CharacterConfig) => any;

export const CHARACTER_REGISTRY: Record<string, CharacterRenderer> = {
  basic: (ctx, config) => drawCharacterBase(ctx, config),
  king: (ctx, config) => drawKingCharacter(ctx, config),
  shoh: (ctx, config) => drawKingCharacter(ctx, config),
  qirol: (ctx, config) => drawKingCharacter(ctx, config),
  podshoh: (ctx, config) => drawKingCharacter(ctx, config),
  podsho: (ctx, config) => drawKingCharacter(ctx, config),
  shahanshoh: (ctx, config) => drawKingCharacter(ctx, config),
  hukmdor: (ctx, config) => drawKingCharacter(ctx, config),
  warrior: (ctx, config) => drawWarriorCharacter(ctx, config),
  scientist: (ctx, config) => drawScientistCharacter(ctx, config),
  olim: (ctx, config) => drawScientistCharacter(ctx, config),
  dragon: (ctx, config) => drawDragonCharacter(ctx, config),
  ajdar: (ctx, config) => drawDragonCharacter(ctx, config),
  ajdarho: (ctx, config) => drawDragonCharacter(ctx, config),
  horse: (ctx, config) => drawHorse(ctx, config.x, config.y, config.scale),
  ot: (ctx, config) => drawHorse(ctx, config.x, config.y, config.scale),
  tulpor: (ctx, config) => drawHorse(ctx, config.x, config.y, config.scale),
  wolf: (ctx, config) => drawWolf(ctx, config.x, config.y, config.scale),
  buri: (ctx, config) => drawWolf(ctx, config.x, config.y, config.scale),
  "bo‘ri": (ctx, config) => drawWolf(ctx, config.x, config.y, config.scale),
  bear: (ctx, config) => drawBear(ctx, config.x, config.y, config.scale),
  ayiq: (ctx, config) => drawBear(ctx, config.x, config.y, config.scale),
  lion: (ctx, config) => drawLion(ctx, config.x, config.y, config.scale),
  sher: (ctx, config) => drawLion(ctx, config.x, config.y, config.scale),
  arslon: (ctx, config) => drawLion(ctx, config.x, config.y, config.scale),
  tiger: (ctx, config) => drawTiger(ctx, config.x, config.y, config.scale),
  yolbars: (ctx, config) => drawTiger(ctx, config.x, config.y, config.scale),
  "yo‘lbars": (ctx, config) => drawTiger(ctx, config.x, config.y, config.scale),
  fox: (ctx, config) => drawFox(ctx, config.x, config.y, config.scale),
  tulki: (ctx, config) => drawFox(ctx, config.x, config.y, config.scale),
  dog: (ctx, config) => drawDog(ctx, config.x, config.y, config.scale),
  it: (ctx, config) => drawDog(ctx, config.x, config.y, config.scale),
  kuchuk: (ctx, config) => drawDog(ctx, config.x, config.y, config.scale),
  cat: (ctx, config) => drawCat(ctx, config.x, config.y, config.scale),
  mushuk: (ctx, config) => drawCat(ctx, config.x, config.y, config.scale),
  eagle: (ctx, config) => drawEagle(ctx, config.x, config.y, config.scale),
  burgut: (ctx, config) => drawEagle(ctx, config.x, config.y, config.scale),
  owl: (ctx, config) => drawOwl(ctx, config.x, config.y, config.scale),
  boyogli: (ctx, config) => drawOwl(ctx, config.x, config.y, config.scale),
  "boyo‘g‘li": (ctx, config) => drawOwl(ctx, config.x, config.y, config.scale),
  snake: (ctx, config) => drawSnake(ctx, config.x, config.y, config.scale),
  ilon: (ctx, config) => drawSnake(ctx, config.x, config.y, config.scale),
  kobra: (ctx, config) => drawSnake(ctx, config.x, config.y, config.scale),
  bull: (ctx, config) => drawBull(ctx, config.x, config.y, config.scale),
  buqa: (ctx, config) => drawBull(ctx, config.x, config.y, config.scale),
  sheep: (ctx, config) => drawSheep(ctx, config.x, config.y, config.scale),
  qoy: (ctx, config) => drawSheep(ctx, config.x, config.y, config.scale),
  "qo‘y": (ctx, config) => drawSheep(ctx, config.x, config.y, config.scale),
  qozichoq: (ctx, config) => drawSheep(ctx, config.x, config.y, config.scale),
  dove: (ctx, config) => drawDove(ctx, config.x, config.y, config.scale),
  kabutar: (ctx, config) => drawDove(ctx, config.x, config.y, config.scale),
  shark: (ctx, config) => drawShark(ctx, config.x, config.y, config.scale),
  akula: (ctx, config) => drawShark(ctx, config.x, config.y, config.scale),
  sherlock: (ctx, config) => drawSherlockCharacter(ctx, config),
  sherlok: (ctx, config) => drawSherlockCharacter(ctx, config),
  sherlock_holmes: (ctx, config) => drawSherlockCharacter(ctx, config),
  sherlok_xolms: (ctx, config) => drawSherlockCharacter(ctx, config),
  holmes: (ctx, config) => drawSherlockCharacter(ctx, config),
  xolms: (ctx, config) => drawSherlockCharacter(ctx, config),
  serlok: (ctx, config) => drawSherlockCharacter(ctx, config),
  detective: (ctx, config) => drawSherlockCharacter(ctx, config),
  detektiv: (ctx, config) => drawSherlockCharacter(ctx, config),
  zombie: (ctx, config) => drawZombieCharacter(ctx, config),
  undead: (ctx, config) => drawZombieCharacter(ctx, config),
  toxic_zombie: (ctx, config) => drawToxicZombieCharacter(ctx, config),
  toksik_zombi: (ctx, config) => drawToxicZombieCharacter(ctx, config),
  mutant_zombie: (ctx, config) => drawToxicZombieCharacter(ctx, config),
  biohazard_zombie: (ctx, config) => drawToxicZombieCharacter(ctx, config),
  radioactive_zombie: (ctx, config) => drawToxicZombieCharacter(ctx, config),
  frost_zombie: (ctx, config) => drawFrostZombieCharacter(ctx, config),
  muz_zombi: (ctx, config) => drawFrostZombieCharacter(ctx, config),
  muzlagan_zombi: (ctx, config) => drawFrostZombieCharacter(ctx, config),
  ice_zombie: (ctx, config) => drawFrostZombieCharacter(ctx, config),
  arctic_zombie: (ctx, config) => drawFrostZombieCharacter(ctx, config),
  schoolboy: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  maktab_uquvchisi: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  maktab_oquvchisi: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  oquvchi_bola: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  uquvchi_bola: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  ugol_bola: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  ogil_bola: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  student_boy: (ctx, config) => drawSchoolboyCharacter(ctx, config),
  schoolgirl: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  maktab_qizi: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  oquvchi_qiz: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  uquvchi_qiz: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  qizbola_oquvchi: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  qizbola_uquvchi: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  qizbola: (ctx, config) => drawSchoolgirlCharacter(ctx, config),
  pirate: (ctx, config) => drawPirateCharacter(ctx, config),
  qaroqchi: (ctx, config) => drawPirateCharacter(ctx, config),
  doctor: (ctx, config) => drawDoctorCharacter(ctx, config),
  shifokor: (ctx, config) => drawDoctorCharacter(ctx, config),
  chef: (ctx, config) => drawChefCharacter(ctx, config),
  oshpaz: (ctx, config) => drawChefCharacter(ctx, config),
  soldier: (ctx, config) => drawSoldierCharacter(ctx, config),
  askar: (ctx, config) => drawSoldierCharacter(ctx, config),
  taxi_driver: (ctx, config) => drawTaxiDriverCharacter(ctx, config),
  taxi: (ctx, config) => drawTaxiDriverCharacter(ctx, config),
  taxist: (ctx, config) => drawTaxiDriverCharacter(ctx, config),
  taksist: (ctx, config) => drawTaxiDriverCharacter(ctx, config),
  driver: (ctx, config) => drawTaxiDriverCharacter(ctx, config),
  haydovchi: (ctx, config) => drawTaxiDriverCharacter(ctx, config),
  daydi: (ctx, config) => drawDaydiCharacter(ctx, config),
  boshpanasiz: (ctx, config) => drawDaydiCharacter(ctx, config),
  darbadar: (ctx, config) => drawDaydiCharacter(ctx, config),
  hobo: (ctx, config) => drawDaydiCharacter(ctx, config),
  vagrant: (ctx, config) => drawDaydiCharacter(ctx, config),
  wanderer: (ctx, config) => drawDaydiCharacter(ctx, config),
  noir_detective: (ctx, config) => drawNoirDetectiveCharacter(ctx, config),
  maxfiy_detektiv: (ctx, config) => drawNoirDetectiveCharacter(ctx, config),
  agent: (ctx, config) => drawNoirDetectiveCharacter(ctx, config),
  police_detective: (ctx, config) => drawNoirDetectiveCharacter(ctx, config),
  police_officer: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  politsiya_xodimi: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  palitsa_xodimi: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  politsiya: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  politsiyachi: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  palitsa: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  ment: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  militsiya: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  post_xodimi: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  patrul: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  cop: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  officer: (ctx, config) => drawPoliceOfficerCharacter(ctx, config),
  trump: (ctx, config) => drawTrumpCharacter(ctx, config),
  donald_trump: (ctx, config) => drawTrumpCharacter(ctx, config),
  president_trump: (ctx, config) => drawTrumpCharacter(ctx, config),
  trampt: (ctx, config) => drawTrumpCharacter(ctx, config),
  donilt_trampt: (ctx, config) => drawTrumpCharacter(ctx, config),
  prezident: (ctx, config) => drawTrumpCharacter(ctx, config),

  // Oddiy Inson (Civilian / Casual Person)
  civilian: (ctx, config) => drawCivilianCharacter(ctx, config),
  oddiy_inson: (ctx, config) => drawCivilianCharacter(ctx, config),
  odiy_inson: (ctx, config) => drawCivilianCharacter(ctx, config),
  inson: (ctx, config) => drawCivilianCharacter(ctx, config),
  odam: (ctx, config) => drawCivilianCharacter(ctx, config),
  fuqaro: (ctx, config) => drawCivilianCharacter(ctx, config),
  yigit: (ctx, config) => drawCivilianCharacter(ctx, config),
  person: (ctx, config) => drawCivilianCharacter(ctx, config),
  human: (ctx, config) => drawCivilianCharacter(ctx, config),

  // Ko'cha Musiqachisi / Gitarachi Daydi (Street Musician / Busker)
  street_musician: (ctx, config) => drawStreetMusicianCharacter(ctx, config),
  kocha_musiqachisi: (ctx, config) => drawStreetMusicianCharacter(ctx, config),
  gitarachi: (ctx, config) => drawStreetMusicianCharacter(ctx, config),
  gitarachi_daydi: (ctx, config) => drawStreetMusicianCharacter(ctx, config),
  busker: (ctx, config) => drawStreetMusicianCharacter(ctx, config),
  musiqachi: (ctx, config) => drawStreetMusicianCharacter(ctx, config),

  // 1. Superman
  superman: (ctx, config) => drawSupermanCharacter(ctx, config),
  supermen: (ctx, config) => drawSupermanCharacter(ctx, config),
  super_man: (ctx, config) => drawSupermanCharacter(ctx, config),
  klark_kent: (ctx, config) => drawSupermanCharacter(ctx, config),
  clark_kent: (ctx, config) => drawSupermanCharacter(ctx, config),

  // 2. Batman
  batman: (ctx, config) => drawBatmanCharacter(ctx, config),
  betman: (ctx, config) => drawBatmanCharacter(ctx, config),
  bryus_ueyn: (ctx, config) => drawBatmanCharacter(ctx, config),
  bruce_wayne: (ctx, config) => drawBatmanCharacter(ctx, config),
  dark_knight: (ctx, config) => drawBatmanCharacter(ctx, config),
  qora_ritsar: (ctx, config) => drawBatmanCharacter(ctx, config),

  // 3. Thor
  thor: (ctx, config) => drawThorCharacter(ctx, config),
  tor: (ctx, config) => drawThorCharacter(ctx, config),
  momaqaldiroq_xudosi: (ctx, config) => drawThorCharacter(ctx, config),
  god_of_thunder: (ctx, config) => drawThorCharacter(ctx, config),

  // 4. Goblin
  goblin: (ctx, config) => drawGoblinCharacter(ctx, config),
  pakana_yirtqich: (ctx, config) => drawGoblinCharacter(ctx, config),
  yovuz_maxluq: (ctx, config) => drawGoblinCharacter(ctx, config),

  // 5. Vampire (Vamper)
  vampire: (ctx, config) => drawVampireCharacter(ctx, config),
  vamper: (ctx, config) => drawVampireCharacter(ctx, config),
  vampir: (ctx, config) => drawVampireCharacter(ctx, config),
  drakula: (ctx, config) => drawVampireCharacter(ctx, config),
  dracula: (ctx, config) => drawVampireCharacter(ctx, config),
  qonxor: (ctx, config) => drawVampireCharacter(ctx, config),

  // 6. Skeleton (Skilit)
  skeleton: (ctx, config) => drawSkeletonCharacter(ctx, config),
  skilit: (ctx, config) => drawSkeletonCharacter(ctx, config),
  skelet: (ctx, config) => drawSkeletonCharacter(ctx, config),
  suyak_odam: (ctx, config) => drawSkeletonCharacter(ctx, config),

  // 7. Cyclops (Kilop)
  cyclops: (ctx, config) => drawCyclopsCharacter(ctx, config),
  kilop: (ctx, config) => drawCyclopsCharacter(ctx, config),
  siklop: (ctx, config) => drawCyclopsCharacter(ctx, config),
  kiklop: (ctx, config) => drawCyclopsCharacter(ctx, config),
  bir_kozli_dev: (ctx, config) => drawCyclopsCharacter(ctx, config),

  // 8. Centaur (Kentaver)
  centaur: (ctx, config) => drawCentaurCharacter(ctx, config),
  kentaver: (ctx, config) => drawCentaurCharacter(ctx, config),
  kentavr: (ctx, config) => drawCentaurCharacter(ctx, config),
  ot_odam: (ctx, config) => drawCentaurCharacter(ctx, config),
  centaur_guardian: (ctx, config) => drawCentaurGuardianCharacter(ctx, config),
  kentavr_qoriqchi: (ctx, config) => drawCentaurGuardianCharacter(ctx, config),

  // Ork (Orc Warrior)
  orc: (ctx, config) => drawOrcWarriorCharacter(ctx, config),
  orc_warrior: (ctx, config) => drawOrcWarriorCharacter(ctx, config),
  ork: (ctx, config) => drawOrcWarriorCharacter(ctx, config),
  ork_jangchi: (ctx, config) => drawOrcWarriorCharacter(ctx, config),

  // 9. Griffin (Grifon)
  griffin: (ctx, config) => drawGriffinCharacter(ctx, config),
  grifon: (ctx, config) => drawGriffinCharacter(ctx, config),
  gryphon: (ctx, config) => drawGriffinCharacter(ctx, config),
  burgut_arslon: (ctx, config) => drawGriffinCharacter(ctx, config),

  // 10. Wizard (Sehrgar)
  wizard: (ctx, config) => drawWizardCharacter(ctx, config),
  sehrgar: (ctx, config) => drawWizardCharacter(ctx, config),
  jodugar: (ctx, config) => drawWizardCharacter(ctx, config),
  mag: (ctx, config) => drawWizardCharacter(ctx, config),
  mage: (ctx, config) => drawWizardCharacter(ctx, config),
  afsungar: (ctx, config) => drawWizardCharacter(ctx, config),

  // 11. Ninja (Shinobi)
  ninja: (ctx, config) => drawNinjaCharacter(ctx, config),
  shinobi: (ctx, config) => drawNinjaCharacter(ctx, config),
  yapon_ninja: (ctx, config) => drawNinjaCharacter(ctx, config),
  jangari_ninja: (ctx, config) => drawNinjaCharacter(ctx, config),

  // 12. Astronaut (Kosmonavt / Fazogir)
  astronaut: (ctx, config) => drawAstronautCharacter(ctx, config),
  kosmonavt: (ctx, config) => drawAstronautCharacter(ctx, config),
  fazogir: (ctx, config) => drawAstronautCharacter(ctx, config),
  astronavt: (ctx, config) => drawAstronautCharacter(ctx, config),
  fazo_uchuvchisi: (ctx, config) => drawAstronautCharacter(ctx, config),

  // 13. Samurai (Samuray / Ronin)
  samurai: (ctx, config) => drawSamuraiCharacter(ctx, config),
  samuray: (ctx, config) => drawSamuraiCharacter(ctx, config),
  ronin: (ctx, config) => drawSamuraiCharacter(ctx, config),
  yapon_samuray: (ctx, config) => drawSamuraiCharacter(ctx, config),

  // 14. Viking (Viking / Shimol Jangchisi)
  viking: (ctx, config) => drawVikingCharacter(ctx, config),
  vikinglar: (ctx, config) => drawVikingCharacter(ctx, config),
  shimol_jangchisi: (ctx, config) => drawVikingCharacter(ctx, config),
  viking_jangchi: (ctx, config) => drawVikingCharacter(ctx, config),

  // 15. Cyborg (Kiborg / Robot)
  cyborg: (ctx, config) => drawCyborgCharacter(ctx, config),
  kiborg: (ctx, config) => drawCyborgCharacter(ctx, config),
  robot: (ctx, config) => drawCyborgCharacter(ctx, config),
  android: (ctx, config) => drawCyborgCharacter(ctx, config),
  kiber_jangchi: (ctx, config) => drawCyborgCharacter(ctx, config),

  // 16. Mummy (Mumiya)
  mummy: (ctx, config) => drawMummyCharacter(ctx, config),
  mumiya: (ctx, config) => drawMummyCharacter(ctx, config),
  firavn_murdasi: (ctx, config) => drawMummyCharacter(ctx, config),
  qadimgi_mumiya: (ctx, config) => drawMummyCharacter(ctx, config),

  // 17. Joker (Arthur Fleck — Illustrated FK Masterpiece)
  joker: (ctx, config) => drawJokerCharacter(ctx, config),
  jokey: (ctx, config) => drawJokerCharacter(ctx, config),
  telba_joker: (ctx, config) => drawJokerCharacter(ctx, config),
  masharaboz: (ctx, config) => drawJokerCharacter(ctx, config),
  joker_puppet: (ctx, config) => drawJokerCharacter(ctx, config),
  arthur_puppet: (ctx, config) => drawJokerCharacter(ctx, config),
  illustrated_joker: (ctx, config) => drawJokerCharacter(ctx, config),
  arthur_fleck: (ctx, config) => drawJokerCharacter(ctx, config),

  // 18. Cowboy (Kovboy)
  cowboy: (ctx, config) => drawCowboyCharacter(ctx, config),
  kovboy: (ctx, config) => drawCowboyCharacter(ctx, config),
  kovboy_sherif: (ctx, config) => drawCowboyCharacter(ctx, config),
  garb_qahramoni: (ctx, config) => drawCowboyCharacter(ctx, config),

  // 19. Sea King / Neptune (Suv Hukmdori Neptun)
  sea_king: (ctx, config) => drawSeaKingCharacter(ctx, config),
  seaking: (ctx, config) => drawSeaKingCharacter(ctx, config),
  neptun: (ctx, config) => drawSeaKingCharacter(ctx, config),
  neptune: (ctx, config) => drawSeaKingCharacter(ctx, config),
  poseidon: (ctx, config) => drawSeaKingCharacter(ctx, config),
  suv_hukmdori: (ctx, config) => drawSeaKingCharacter(ctx, config),

  // 20. Mountaineer (Alpinist)
  mountaineer: (ctx, config) => drawMountaineerCharacter(ctx, config),
  alpinist: (ctx, config) => drawMountaineerCharacter(ctx, config),
  tog_alpinisti: (ctx, config) => drawMountaineerCharacter(ctx, config),
  qoyatosh_sayyohi: (ctx, config) => drawMountaineerCharacter(ctx, config),

  // 21. Pennywise (IT / Raqqos Kloun)
  pennywise: (ctx, config) => drawPennywiseCharacter(ctx, config),
  pennivays: (ctx, config) => drawPennywiseCharacter(ctx, config),
  pennywise_it: (ctx, config) => drawPennywiseCharacter(ctx, config),
  it_clown: (ctx, config) => drawPennywiseCharacter(ctx, config),
  dancing_clown: (ctx, config) => drawPennywiseCharacter(ctx, config),
  qonli_kloun: (ctx, config) => drawPennywiseCharacter(ctx, config),
  vahimali_kloun: (ctx, config) => drawPennywiseCharacter(ctx, config),

  // 22. Murda Qari Boboy (Dead Elder / Corpse Grandpa)
  dead_elder: (ctx, config) => drawDeadElderCharacter(ctx, config),
  corpse_grandpa: (ctx, config) => drawDeadElderCharacter(ctx, config),
  murda_boboy: (ctx, config) => drawDeadElderCharacter(ctx, config),
  murda_bobo: (ctx, config) => drawDeadElderCharacter(ctx, config),
  qari_murda: (ctx, config) => drawDeadElderCharacter(ctx, config),
  murda: (ctx, config) => drawDeadElderCharacter(ctx, config),
  mayyit: (ctx, config) => drawDeadElderCharacter(ctx, config),
  olgan_boboy: (ctx, config) => drawDeadElderCharacter(ctx, config),
  old_corpse: (ctx, config) => drawDeadElderCharacter(ctx, config),
  dead_old_man: (ctx, config) => drawDeadElderCharacter(ctx, config),
  corpse: (ctx, config) => drawDeadElderCharacter(ctx, config),
  boboy_murda: (ctx, config) => drawDeadElderCharacter(ctx, config),
  jonsiz_boboy: (ctx, config) => drawDeadElderCharacter(ctx, config),
  chol_murdasi: (ctx, config) => drawDeadElderCharacter(ctx, config),

  // 23. Qari Boboy (Wise Grandfather / Oqsoqol Bobo)
  grandpa: (ctx, config) => drawGrandpaCharacter(ctx, config),
  qari_boboy: (ctx, config) => drawGrandpaCharacter(ctx, config),
  boboy: (ctx, config) => drawGrandpaCharacter(ctx, config),
  bobo: (ctx, config) => drawGrandpaCharacter(ctx, config),
  oqsoqol: (ctx, config) => drawGrandpaCharacter(ctx, config),
  otaxon: (ctx, config) => drawGrandpaCharacter(ctx, config),
  chol: (ctx, config) => drawGrandpaCharacter(ctx, config),
  qariya: (ctx, config) => drawGrandpaCharacter(ctx, config),
  dono_boboy: (ctx, config) => drawGrandpaCharacter(ctx, config),
  choyxona_boboy: (ctx, config) => drawGrandpaCharacter(ctx, config),
  wise_grandfather: (ctx, config) => drawGrandpaCharacter(ctx, config),
  elder_grandpa: (ctx, config) => drawGrandpaCharacter(ctx, config),
  bobo_dehqon: (ctx, config) => drawGrandpaCharacter(ctx, config),

  // 24. Qari Kampir (Beloved Grandmother / Buvijon / Momojon)
  grandma: (ctx, config) => drawGrandmaCharacter(ctx, config),
  qari_kampir: (ctx, config) => drawGrandmaCharacter(ctx, config),
  kampir: (ctx, config) => drawGrandmaCharacter(ctx, config),
  kamper: (ctx, config) => drawGrandmaCharacter(ctx, config),
  qari_kamper: (ctx, config) => drawGrandmaCharacter(ctx, config),
  buvi: (ctx, config) => drawGrandmaCharacter(ctx, config),
  buvijon: (ctx, config) => drawGrandmaCharacter(ctx, config),
  momo: (ctx, config) => drawGrandmaCharacter(ctx, config),
  momojon: (ctx, config) => drawGrandmaCharacter(ctx, config),
  onaxon: (ctx, config) => drawGrandmaCharacter(ctx, config),
  mushtipar_ona: (ctx, config) => drawGrandmaCharacter(ctx, config),
  elder_grandma: (ctx, config) => drawGrandmaCharacter(ctx, config),
  wise_grandmother: (ctx, config) => drawGrandmaCharacter(ctx, config),
  grand_mother: (ctx, config) => drawGrandmaCharacter(ctx, config),

  // 25. Talaba Qiz (University Student Girl — Uzun och soch, pushti kofta)
  student_girl: (ctx, config) => drawStudentGirlCharacter(ctx, config),
  talaba_qiz: (ctx, config) => drawStudentGirlCharacter(ctx, config),
  talaba: (ctx, config) => drawStudentGirlCharacter(ctx, config),
  studentka: (ctx, config) => drawStudentGirlCharacter(ctx, config),
  talaba_qiz_1: (ctx, config) => drawStudentGirlCharacter(ctx, config),
  talaba_qiz1: (ctx, config) => drawStudentGirlCharacter(ctx, config),

  // 26. Talaba Qiz 2 (University Student Girl 2 — Uzun to'q soch, yashil sviter)
  student_girl_2: (ctx, config) => drawStudentGirl2Character(ctx, config),
  talaba_qiz_2: (ctx, config) => drawStudentGirl2Character(ctx, config),
  talaba_qiz2: (ctx, config) => drawStudentGirl2Character(ctx, config),
  studentka_2: (ctx, config) => drawStudentGirl2Character(ctx, config),

  // 27. Talaba Qiz 3 (University Student Girl 3 — O'rta jigarrang soch, ko'k kurtka)
  student_girl_3: (ctx, config) => drawStudentGirl3Character(ctx, config),
  talaba_qiz_3: (ctx, config) => drawStudentGirl3Character(ctx, config),
  talaba_qiz3: (ctx, config) => drawStudentGirl3Character(ctx, config),
  studentka_3: (ctx, config) => drawStudentGirl3Character(ctx, config),

  // 28. Talaba Yigit (University Student Guy — Qisqa jigarrang soch, universitet futbolkasi)
  student_guy: (ctx, config) => drawStudentGuyCharacter(ctx, config),
  talaba_yigit: (ctx, config) => drawStudentGuyCharacter(ctx, config),
  talaba_bola: (ctx, config) => drawStudentGuyCharacter(ctx, config),
  yigit_talaba: (ctx, config) => drawStudentGuyCharacter(ctx, config),

  // 29. Ikki Uy Sherigi (Two Female Roommates — Oddiy uy kiyimi, qo‘rqqan yuz ifodasi)
  roommates: (ctx, config) => drawRoommatesCharacter(ctx, config),
  student_roommates: (ctx, config) => drawRoommatesCharacter(ctx, config),
  ikki_uy_sherigi: (ctx, config) => drawRoommatesCharacter(ctx, config),
  uy_sheriklari: (ctx, config) => drawRoommatesCharacter(ctx, config),
  sherik_qizlar: (ctx, config) => drawRoommatesCharacter(ctx, config),
  roommate_girls: (ctx, config) => drawRoommatesCharacter(ctx, config),
  qorqqan_qizlar: (ctx, config) => drawRoommatesCharacter(ctx, config),
  uy_sherigi: (ctx, config) => drawRoommatesCharacter(ctx, config),

  // 30. Investigation Cast (Tergov va Sud personajlari)
  investigation_detective: (ctx, config) => drawInvestigationDetective(ctx, config),
  idaho_detective: (ctx, config) => drawInvestigationDetective(ctx, config),
  tergovchi: (ctx, config) => drawInvestigationDetective(ctx, config),

  police_chief: (ctx, config) => drawInvestigationPoliceChief(ctx, config),
  policeChief: (ctx, config) => drawInvestigationPoliceChief(ctx, config),
  politsiya_boshligi: (ctx, config) => drawInvestigationPoliceChief(ctx, config),
  police_boshliq: (ctx, config) => drawInvestigationPoliceChief(ctx, config),

  fbi_agent: (ctx, config) => drawInvestigationFbiAgent(ctx, config),
  fbiAgent: (ctx, config) => drawInvestigationFbiAgent(ctx, config),
  fbi: (ctx, config) => drawInvestigationFbiAgent(ctx, config),
  federal_agent: (ctx, config) => drawInvestigationFbiAgent(ctx, config),

  dna_expert: (ctx, config) => drawInvestigationDnaExpert(ctx, config),
  dnaExpert: (ctx, config) => drawInvestigationDnaExpert(ctx, config),
  dnk_mutaxassisi: (ctx, config) => drawInvestigationDnaExpert(ctx, config),
  genealog: (ctx, config) => drawInvestigationDnaExpert(ctx, config),
  laborant: (ctx, config) => drawInvestigationDnaExpert(ctx, config),

  investigation_police: (ctx, config) => drawInvestigationPoliceOfficer(ctx, config),
  policeOfficer: (ctx, config) => drawInvestigationPoliceOfficer(ctx, config),
  idaho_police: (ctx, config) => drawInvestigationPoliceOfficer(ctx, config),

  suspect: (ctx, config) => drawInvestigationSuspect(ctx, config),
  gumondor: (ctx, config) => drawInvestigationSuspect(ctx, config),
  kohberger: (ctx, config) => drawInvestigationSuspect(ctx, config),
  bryan: (ctx, config) => drawInvestigationSuspect(ctx, config),

  suspect_court: (ctx, config) => drawInvestigationSuspectCourt(ctx, config),
  suspectCourt: (ctx, config) => drawInvestigationSuspectCourt(ctx, config),
  gumondor_sud: (ctx, config) => drawInvestigationSuspectCourt(ctx, config),
  sud_kiyimi: (ctx, config) => drawInvestigationSuspectCourt(ctx, config),

  judge: (ctx, config) => drawInvestigationJudge(ctx, config),
  sudya: (ctx, config) => drawInvestigationJudge(ctx, config),
  sud_raisi: (ctx, config) => drawInvestigationJudge(ctx, config),

  roommate_one: (ctx, config) => drawInvestigationRoommateOne(ctx, config),
  roommateOne: (ctx, config) => drawInvestigationRoommateOne(ctx, config),
  uy_sherigi_1: (ctx, config) => drawInvestigationRoommateOne(ctx, config),
  dylan: (ctx, config) => drawInvestigationRoommateOne(ctx, config),

  roommate_two: (ctx, config) => drawInvestigationRoommateTwo(ctx, config),
  roommateTwo: (ctx, config) => drawInvestigationRoommateTwo(ctx, config),
  uy_sherigi_2: (ctx, config) => drawInvestigationRoommateTwo(ctx, config),
  bethany: (ctx, config) => drawInvestigationRoommateTwo(ctx, config),

  // 31. Antwerp Heist Cast (Bob's Case Files)
  bob: (ctx, config) => drawInvestigationBob(ctx, config),
  detective_bob: (ctx, config) => drawInvestigationBob(ctx, config),
  bobs_case_files: (ctx, config) => drawInvestigationBob(ctx, config),

  leonardo: (ctx, config) => drawInvestigationLeonardo(ctx, config),
  notarbartolo: (ctx, config) => drawInvestigationLeonardo(ctx, config),
  leonardo_notarbartolo: (ctx, config) => drawInvestigationLeonardo(ctx, config),

  leonardo_court: (ctx, config) => drawInvestigationLeonardoCourt(ctx, config),
  leonardoCourt: (ctx, config) => drawInvestigationLeonardoCourt(ctx, config),

  electronics_expert: (ctx, config) => drawInvestigationElectronicsExpert(ctx, config),
  electronicsExpert: (ctx, config) => drawInvestigationElectronicsExpert(ctx, config),
  the_genius: (ctx, config) => drawInvestigationElectronicsExpert(ctx, config),
  genius: (ctx, config) => drawInvestigationElectronicsExpert(ctx, config),

  locksmith: (ctx, config) => drawInvestigationLocksmith(ctx, config),
  the_king_of_keys: (ctx, config) => drawInvestigationLocksmith(ctx, config),
  king_of_keys: (ctx, config) => drawInvestigationLocksmith(ctx, config),

  lookout: (ctx, config) => drawInvestigationLookout(ctx, config),
  speedy: (ctx, config) => drawInvestigationLookout(ctx, config),

  monster: (ctx, config) => drawInvestigationMonster(ctx, config),
  the_monster: (ctx, config) => drawInvestigationMonster(ctx, config),

  forest_owner: (ctx, config) => drawInvestigationForestOwner(ctx, config),
  forestOwner: (ctx, config) => drawInvestigationForestOwner(ctx, config),
  august_van_camp: (ctx, config) => drawInvestigationForestOwner(ctx, config),
  van_camp: (ctx, config) => drawInvestigationForestOwner(ctx, config),
};

export function getCharacterRenderer(type: string): CharacterRenderer {
  return CHARACTER_REGISTRY[type] || CHARACTER_REGISTRY.basic;
}
