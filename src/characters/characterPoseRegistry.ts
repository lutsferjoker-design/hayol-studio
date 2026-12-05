// ============================================================================
// CHARACTER POSE REGISTRY & DISPATCHER
// Centralized mapping for skeletal poses, preset poses, and DOM rigging.
// Eliminates repetitive switch statements in main.ts and UI inspectors.
// ============================================================================

import { HERO_PRESET_POSES, applyHeroPose } from './sampleRiggedCharacter';
import { SHERLOCK_PRESET_POSES, applySherlockPose } from './sherlock';
import { ZOMBIE_PRESET_POSES, applyZombiePoseToDom } from './zombie';
import { PIRATE_PRESET_POSES } from './pirate';
import { CHEF_PRESET_POSES, applyChefPose } from './chef';
import { SOLDIER_PRESET_POSES, applySoldierPose } from './soldier';
import { SCIENTIST_PRESET_POSES } from './scientist';
import { TAXI_DRIVER_PRESET_POSES, applyTaxiDriverPose } from './taxiDriver';
import { DAYDI_PRESET_POSES, applyDaydiPose } from './daydi';
import { NOIR_DETECTIVE_PRESET_POSES, applyNoirDetectivePose } from './noirDetective';
import { POLICE_OFFICER_PRESET_POSES, applyPoliceOfficerPose } from './policeOfficer';
import { TRUMP_PRESET_POSES, applyTrumpPose } from './trump';
import { TOXIC_ZOMBIE_PRESET_POSES, applyToxicZombiePoseToDom } from './toxicZombie';
import { FROST_ZOMBIE_PRESET_POSES, applyFrostZombiePoseToDom } from './frostZombie';
import { SCHOOLBOY_PRESET_POSES, applySchoolboyPoseToDom } from './schoolboy';
import { SCHOOLGIRL_PRESET_POSES, applySchoolgirlPoseToDom } from './schoolgirl';
import { KING_PRESET_POSES, applyKingPose } from './king';
import { CIVILIAN_PRESET_POSES, applyCivilianPose } from './civilian';
import { STREET_MUSICIAN_PRESET_POSES, applyStreetMusicianPose } from './streetMusician';
import { SUPERMAN_PRESET_POSES, applySupermanPose } from './superman';
import { BATMAN_PRESET_POSES, applyBatmanPose } from './batman';
import { THOR_PRESET_POSES, applyThorPose } from './thor';
import { GOBLIN_PRESET_POSES, applyGoblinPose } from './goblin';
import { VAMPIRE_PRESET_POSES, applyVampirePose } from './vampire';
import { SKELETON_PRESET_POSES, applySkeletonPose } from './skeletonChar';
import { CYCLOPS_PRESET_POSES, applyCyclopsPose } from './cyclops';
import { CENTAUR_PRESET_POSES, applyCentaurPose } from './centaur';
import { GRIFFIN_PRESET_POSES, applyGriffinPose } from './griffin';
import { WIZARD_PRESET_POSES, applyWizardPose } from './wizard';
import { NINJA_PRESET_POSES, applyNinjaPose } from './ninja';
import { ASTRONAUT_PRESET_POSES, applyAstronautPose } from './astronaut';
import { SAMURAI_PRESET_POSES, applySamuraiPose } from './samurai';
import { VIKING_PRESET_POSES, applyVikingPose } from './viking';
import { CYBORG_PRESET_POSES, applyCyborgPose } from './cyborg';
import { MUMMY_PRESET_POSES, applyMummyPose } from './mummy';
import { JOKER_PRESET_POSES, applyJokerPose } from './joker';
import { COWBOY_PRESET_POSES, applyCowboyPose } from './cowboy';
import { SEA_KING_PRESET_POSES, applySeaKingPose } from './seaKing';
import { MOUNTAINEER_PRESET_POSES, applyMountaineerPose } from './mountaineer';
import { PENNYWISE_PRESET_POSES, applyPennywisePose } from './pennywise';
import { DEAD_ELDER_PRESET_POSES, applyDeadElderPoseToDom } from './deadElder';
import { GRANDPA_PRESET_POSES, applyGrandpaPose } from './grandpa';
import { GRANDMA_PRESET_POSES, applyGrandmaPose } from './grandma';
import { STUDENT_GIRL_PRESET_POSES, applyStudentGirlPoseToDom } from './studentGirl';
import { STUDENT_GIRL_2_PRESET_POSES, applyStudentGirl2PoseToDom } from './studentGirl2';
import { STUDENT_GIRL_3_PRESET_POSES, applyStudentGirl3PoseToDom } from './studentGirl3';
import { STUDENT_GUY_PRESET_POSES, applyStudentGuyPoseToDom } from './studentGuy';
import { ROOMMATES_PRESET_POSES, applyRoommatesPoseToDom } from './roommates';
import { INVESTIGATION_PRESET_POSES, applyInvestigationPoseToDom, resolveInvestigationType } from './investigation';
import { applyUniversalPose } from './universalCharacter';

export type RigCharacterType =
  | 'sherlock'
  | 'warrior'
  | 'king'
  | 'zombie'
  | 'toxic_zombie'
  | 'frost_zombie'
  | 'schoolboy'
  | 'schoolgirl'
  | 'student_girl'
  | 'student_girl_2'
  | 'student_girl_3'
  | 'student_guy'
  | 'roommates'
  | 'pirate'
  | 'chef'
  | 'soldier'
  | 'scientist'
  | 'taxi_driver'
  | 'daydi'
  | 'street_musician'
  | 'civilian'
  | 'noir_detective'
  | 'police_officer'
  | 'trump'
  | 'superman'
  | 'batman'
  | 'thor'
  | 'goblin'
  | 'vampire'
  | 'skeleton'
  | 'cyclops'
  | 'centaur'
  | 'griffin'
  | 'wizard'
  | 'ninja'
  | 'astronaut'
  | 'samurai'
  | 'viking'
  | 'cyborg'
  | 'mummy'
  | 'joker'
  | 'cowboy'
  | 'sea_king'
  | 'mountaineer'
  | 'pennywise'
  | 'dead_elder'
  | 'grandpa'
  | 'grandma'
  | 'investigation_detective'
  | 'police_chief'
  | 'fbi_agent'
  | 'dna_expert'
  | 'investigation_police'
  | 'suspect'
  | 'suspect_court'
  | 'judge'
  | 'roommate_one'
  | 'roommate_two';

/** Har xil tillardagi yoki sinonim asset nomlarini asosiy RigCharacterType ga o'tkazish */
export function resolveCharacterType(asset: string): RigCharacterType {
  const norm = (asset || '').toLowerCase().trim();

  if (/^(police_chief|policechief|politsiya_boshligi|police_boshliq|sheriff|chief)$/.test(norm)) return 'police_chief';
  if (/^(fbi_agent|fbiagent|fbi|federal_agent|fbr|fbr_agenti)$/.test(norm)) return 'fbi_agent';
  if (/^(dna_expert|dnaexpert|dnk_mutaxassisi|genealog|laborant|dnk_ekspert)$/.test(norm)) return 'dna_expert';
  if (/^(suspect_court|suspectcourt|gumondor_sud|sud_kiyimi)$/.test(norm)) return 'suspect_court';
  if (/^(suspect|gumondor|kohberger|bryan|ayblanuvchi)$/.test(norm)) return 'suspect';
  if (/^(judge|sudya|sud_raisi)$/.test(norm)) return 'judge';
  if (/^(roommate_one|roommateone|uy_sherigi_1|dylan|dilan)$/.test(norm)) return 'roommate_one';
  if (/^(roommate_two|roommatetwo|uy_sherigi_2|bethany|betani)$/.test(norm)) return 'roommate_two';
  if (/^(investigation_detective|idaho_detective|tergovchi|bosh_tergovchi)$/.test(norm)) return 'investigation_detective';
  if (/^(investigation_police|idaho_police|tergov_politsiyasi)$/.test(norm)) return 'investigation_police';
  if (/^(bob|detective_bob|bobs_case_files|leonardo|notarbartolo|leonardo_court|leonardocourt|electronics_expert|electronicsexpert|the_genius|genius|locksmith|the_king_of_keys|king_of_keys|lookout|speedy|monster|the_monster|forest_owner|forestowner|august_van_camp|van_camp)$/.test(norm)) return 'investigation_detective';

  if (/^(dead_elder|corpse_grandpa|murda_boboy|murda_bobo|qari_murda|murda|mayyit|olgan_boboy|old_corpse|dead_old_man|corpse|boboy_murda|jonsiz_boboy|chol_murdasi)$/.test(norm)) return 'dead_elder';
  if (/^(grandpa|qari_boboy|boboy|bobo|oqsoqol|otaxon|chol|qariya|dono_boboy|choyxona_boboy|wise_grandfather|elder_grandpa|bobo_dehqon)$/.test(norm)) return 'grandpa';
  if (/^(grandma|qari_kampir|kampir|kamper|buvi|buvijon|momo|momojon|mushtipar_ona|onaxon|qari_kamper|elder_grandma|wise_grandmother|grand_mother)$/.test(norm)) return 'grandma';
  if (/^(police_officer|politsiya_xodimi|palitsa_xodimi|politsiya|palitsa|ment|patrul|cop|officer)$/.test(norm)) return 'police_officer';
  if (/^(noir_detective|maxfiy_detektiv|agent|police_detective)$/.test(norm)) return 'noir_detective';
  if (/^(toxic_zombie|toksik_zombi|mutant_zombie|biohazard_zombie)$/.test(norm)) return 'toxic_zombie';
  if (/^(frost_zombie|muz_zombi|muzlagan_zombi|ice_zombie)$/.test(norm)) return 'frost_zombie';
  if (/^(schoolboy|maktab_uquvchisi|maktab_oquvchisi|oquvchi_bola|ugol_bola|student_boy)$/.test(norm)) return 'schoolboy';
  if (/^(student_girl_2|talaba_qiz_2|talaba_qiz2|studentka_2|qiz2)$/.test(norm)) return 'student_girl_2';
  if (/^(student_girl_3|talaba_qiz_3|talaba_qiz3|studentka_3|qiz3)$/.test(norm)) return 'student_girl_3';
  if (/^(student_guy|talaba_yigit|talaba_bola|yigit_talaba|talaba_erkak|student_boy_univ)$/.test(norm)) return 'student_guy';
  if (/^(roommates|student_roommates|ikki_uy_sherigi|uy_sheriklari|sherik_qizlar|roommate_girls|qorqqan_qizlar|uy_sherigi)$/.test(norm)) return 'roommates';
  if (/^(student_girl|talaba_qiz|talaba|universitet_qizi|studentka|talaba_qiz_1|talaba_qiz1)$/.test(norm)) return 'student_girl';
  if (/^(schoolgirl|maktab_qizi|oquvchi_qiz|qizbola_oquvchi|qizbola)$/.test(norm)) return 'schoolgirl';
  if (/^(daydi|boshpanasiz|darbadar|hobo)$/.test(norm)) return 'daydi';
  if (/^(civilian|oddiy_inson|odiy_inson|inson|odam|fuqaro|yigit|person|human)$/.test(norm)) return 'civilian';
  if (/^(street_musician|kocha_musiqachisi|gitarachi|gitarachi_daydi|busker|musiqachi)$/.test(norm)) return 'street_musician';
  if (/^(taxi_driver|taksi|taxist|haydovchi|driver)$/.test(norm)) return 'taxi_driver';
  if (/^(chef|oshpaz)$/.test(norm)) return 'chef';
  if (/^(soldier|askar)$/.test(norm)) return 'soldier';
  if (/^(scientist|olim)$/.test(norm)) return 'scientist';
  if (/^(pirate|qaroqchi)$/.test(norm)) return 'pirate';
  if (/^(king|shoh|qirol|podshoh|hukmdor)$/.test(norm)) return 'king';
  if (/^(superman|supermen|super_man|klark_kent|clark_kent)$/.test(norm)) return 'superman';
  if (/^(batman|betman|bryus_ueyn|bruce_wayne|dark_knight|qora_ritsar)$/.test(norm)) return 'batman';
  if (/^(thor|tor|momaqaldiroq_xudosi|god_of_thunder)$/.test(norm)) return 'thor';
  if (/^(goblin|pakana_yirtqich|yovuz_maxluq)$/.test(norm)) return 'goblin';
  if (/^(vampire|vamper|vampir|drakula|dracula|qonxor)$/.test(norm)) return 'vampire';
  if (/^(skeleton|skilit|skelet|suyak_odam)$/.test(norm)) return 'skeleton';
  if (/^(cyclops|kilop|siklop|kiklop|bir_kozli_dev)$/.test(norm)) return 'cyclops';
  if (/^(centaur|kentaver|kentavr|ot_odam)$/.test(norm)) return 'centaur';
  if (/^(griffin|grifon|gryphon|burgut_arslon)$/.test(norm)) return 'griffin';
  if (/^(wizard|sehrgar|jodugar|mag|mage|afsungar)$/.test(norm)) return 'wizard';
  if (/^(ninja|ninzya|shinobi|yapon_ninja)$/.test(norm)) return 'ninja';
  if (/^(astronaut|kosmonavt|fazogir|astronavt|spaceman)$/.test(norm)) return 'astronaut';
  if (/^(samurai|samuray|ronin|yapon_samuray)$/.test(norm)) return 'samurai';
  if (/^(viking|vikinglar|shimol_jangchisi|varangian)$/.test(norm)) return 'viking';
  if (/^(cyborg|kiborg|robot|terminator)$/.test(norm)) return 'cyborg';
  if (/^(mummy|mumiya|firavn_mumiyasi|sarqofag)$/.test(norm)) return 'mummy';
  if (/^(joker|jokey|masharaboz|telba_joker|clown|kloun|new_joker|yangi_joker|joker2|joker_phoenix|arthur_fleck|joker_2019|phoenix_joker|joker_edition|arthur_fleck_2019|yangi_joker_2|joker_puppet|arthur_puppet|illustrated_joker|yangi_joker_3|joker_art)$/.test(norm)) return 'joker';
  if (/^(cowboy|kovboy|kovboyi|sherif)$/.test(norm)) return 'cowboy';
  if (/^(sea_king|neptun|poseydon|suv_hukmdori|dengiz_qiroli)$/.test(norm)) return 'sea_king';
  if (/^(mountaineer|alpinist|tog_sayyohi|togchi)$/.test(norm)) return 'mountaineer';
  if (/^(pennywise|pennivays|it|it_clown|dancing_clown|qonli_kloun|vahimali_kloun)$/.test(norm)) return 'pennywise';
  if (/^(zombie|undead)$/.test(norm)) return 'zombie';
  if (/^(sherlock|sherlok|holmes|xolms|serlok|detective|detektiv|sherlock_holmes|sherlok_xolms|investigator|inspector)$/.test(norm)) return 'sherlock';
  if (/^(trump|donald_trump|president_trump|trampt|donilt_trampt|prezident)$/.test(norm)) return 'trump';

  return 'warrior';
}

/** Personaj turiga mos tayyor pozalar to'plamini qaytarish */
export function getCharacterPresetPoses(charType: RigCharacterType): Record<string, Record<string, number>> {
  switch (charType) {
    case 'king': return KING_PRESET_POSES as any;
    case 'civilian': return CIVILIAN_PRESET_POSES as any;
    case 'street_musician': return STREET_MUSICIAN_PRESET_POSES as any;
    case 'superman': return SUPERMAN_PRESET_POSES as any;
    case 'batman': return BATMAN_PRESET_POSES as any;
    case 'thor': return THOR_PRESET_POSES as any;
    case 'goblin': return GOBLIN_PRESET_POSES as any;
    case 'vampire': return VAMPIRE_PRESET_POSES as any;
    case 'skeleton': return SKELETON_PRESET_POSES as any;
    case 'cyclops': return CYCLOPS_PRESET_POSES as any;
    case 'centaur': return CENTAUR_PRESET_POSES as any;
    case 'griffin': return GRIFFIN_PRESET_POSES as any;
    case 'wizard': return WIZARD_PRESET_POSES as any;
    case 'ninja': return NINJA_PRESET_POSES as any;
    case 'astronaut': return ASTRONAUT_PRESET_POSES as any;
    case 'samurai': return SAMURAI_PRESET_POSES as any;
    case 'viking': return VIKING_PRESET_POSES as any;
    case 'cyborg': return CYBORG_PRESET_POSES as any;
    case 'mummy': return MUMMY_PRESET_POSES as any;
    case 'joker': return JOKER_PRESET_POSES as any;
    case 'cowboy': return COWBOY_PRESET_POSES as any;
    case 'sea_king': return SEA_KING_PRESET_POSES as any;
    case 'mountaineer': return MOUNTAINEER_PRESET_POSES as any;
    case 'pennywise': return PENNYWISE_PRESET_POSES as any;
    case 'dead_elder': return DEAD_ELDER_PRESET_POSES as any;
    case 'grandpa': return GRANDPA_PRESET_POSES as any;
    case 'grandma': return GRANDMA_PRESET_POSES as any;
    case 'trump': return TRUMP_PRESET_POSES as any;
    case 'police_officer': return POLICE_OFFICER_PRESET_POSES as any;
    case 'toxic_zombie': return TOXIC_ZOMBIE_PRESET_POSES as any;
    case 'frost_zombie': return FROST_ZOMBIE_PRESET_POSES as any;
    case 'schoolboy': return SCHOOLBOY_PRESET_POSES as any;
    case 'schoolgirl': return SCHOOLGIRL_PRESET_POSES as any;
    case 'student_girl': return STUDENT_GIRL_PRESET_POSES as any;
    case 'student_girl_2': return STUDENT_GIRL_2_PRESET_POSES as any;
    case 'student_girl_3': return STUDENT_GIRL_3_PRESET_POSES as any;
    case 'student_guy': return STUDENT_GUY_PRESET_POSES as any;
    case 'roommates': return ROOMMATES_PRESET_POSES as any;
    case 'investigation_detective':
    case 'police_chief':
    case 'fbi_agent':
    case 'dna_expert':
    case 'investigation_police':
    case 'suspect':
    case 'suspect_court':
    case 'judge':
    case 'roommate_one':
    case 'roommate_two':
      return INVESTIGATION_PRESET_POSES as any;
    case 'noir_detective': return NOIR_DETECTIVE_PRESET_POSES as any;
    case 'daydi': return DAYDI_PRESET_POSES as any;
    case 'taxi_driver': return TAXI_DRIVER_PRESET_POSES as any;
    case 'chef': return CHEF_PRESET_POSES as any;
    case 'soldier': return SOLDIER_PRESET_POSES as any;
    case 'scientist': return SCIENTIST_PRESET_POSES as any;
    case 'pirate': return PIRATE_PRESET_POSES as any;
    case 'zombie': return ZOMBIE_PRESET_POSES as any;
    case 'sherlock': return SHERLOCK_PRESET_POSES as any;
    default: return HERO_PRESET_POSES as any;
  }
}

/** Sahnadagi SVG elementiga skelet bo'g'in burchaklarini qo'llash */
export function applyCharacterPoseToDom(
  charGroup: SVGElement,
  asset: string,
  rawId: string,
  rigPose: Record<string, number>
): void {
  const charType = resolveCharacterType(asset);

  switch (charType) {
    case 'trump':
      applyTrumpPose(charGroup, rigPose as any, `trump_${rawId}_`);
      break;
    case 'police_officer':
      applyPoliceOfficerPose(charGroup, rigPose as any, `police_${rawId}_`);
      break;
    case 'noir_detective':
      applyNoirDetectivePose(charGroup, rigPose as any, `noir_${rawId}_`);
      break;
    case 'daydi':
      applyDaydiPose(charGroup, rigPose as any, `daydi_${rawId}_`);
      break;
    case 'taxi_driver':
      applyTaxiDriverPose(charGroup, rigPose as any, `taxi_${rawId}_`);
      break;
    case 'chef':
      applyChefPose(charGroup, rigPose as any, `chef_${rawId}_`);
      break;
    case 'soldier':
      applySoldierPose(charGroup, rigPose as any, `soldier_${rawId}_`);
      break;
    case 'scientist':
      applyUniversalPose(charGroup, rigPose as any, `sci_${rawId}_`);
      break;
    case 'pirate':
      applyUniversalPose(charGroup, rigPose as any, `pirate_${rawId}_`);
      break;
    case 'toxic_zombie':
      applyToxicZombiePoseToDom(charGroup as SVGGElement, `txzb_${rawId}_`, rigPose as any);
      break;
    case 'frost_zombie':
      applyFrostZombiePoseToDom(charGroup as SVGGElement, `frzb_${rawId}_`, rigPose as any);
      break;
    case 'schoolboy':
      applySchoolboyPoseToDom(charGroup as SVGGElement, `boy_${rawId}_`, rigPose as any);
      break;
    case 'schoolgirl':
      applySchoolgirlPoseToDom(charGroup as SVGGElement, `girl_${rawId}_`, rigPose as any);
      break;
    case 'student_girl':
      applyStudentGirlPoseToDom(charGroup as SVGGElement, `sg_${rawId}_`, rigPose as any);
      break;
    case 'student_girl_2':
      applyStudentGirl2PoseToDom(charGroup as SVGGElement, `sg2_${rawId}_`, rigPose as any);
      break;
    case 'student_girl_3':
      applyStudentGirl3PoseToDom(charGroup as SVGGElement, `sg3_${rawId}_`, rigPose as any);
      break;
    case 'student_guy':
      applyStudentGuyPoseToDom(charGroup as SVGGElement, `sguy_${rawId}_`, rigPose as any);
      break;
    case 'roommates':
      applyRoommatesPoseToDom(charGroup as SVGGElement, `rm_${rawId}_`, rigPose as any);
      break;
    case 'investigation_detective':
    case 'police_chief':
    case 'fbi_agent':
    case 'dna_expert':
    case 'investigation_police':
    case 'suspect':
    case 'suspect_court':
    case 'judge':
    case 'roommate_one':
    case 'roommate_two': {
      const typeKey = resolveInvestigationType(asset) || 'detective';
      applyInvestigationPoseToDom(charGroup as SVGGElement, `${typeKey}_${rawId}_`, rigPose as any);
      break;
    }
    case 'zombie':
      applyZombiePoseToDom(charGroup as SVGGElement, `zb_${rawId}_`, rigPose as any);
      break;
    case 'sherlock':
      applySherlockPose(charGroup, rigPose as any, `sh_${rawId}_`);
      break;
    case 'king':
      applyKingPose(charGroup, rigPose as any, `king_${rawId}_`);
      break;
    case 'civilian':
      applyCivilianPose(charGroup, rigPose as any, `civ_${rawId}_`);
      break;
    case 'street_musician':
      applyStreetMusicianPose(charGroup, rigPose as any, `mus_${rawId}_`);
      break;
    case 'superman':
      applySupermanPose(charGroup, rigPose as any, `sup_${rawId}_`);
      break;
    case 'batman':
      applyBatmanPose(charGroup, rigPose as any, `bat_${rawId}_`);
      break;
    case 'thor':
      applyThorPose(charGroup, rigPose as any, `thor_${rawId}_`);
      break;
    case 'goblin':
      applyGoblinPose(charGroup, rigPose as any, `gob_${rawId}_`);
      break;
    case 'vampire':
      applyVampirePose(charGroup, rigPose as any, `vam_${rawId}_`);
      break;
    case 'skeleton':
      applySkeletonPose(charGroup, rigPose as any, `skl_${rawId}_`);
      break;
    case 'cyclops':
      applyCyclopsPose(charGroup, rigPose as any, `cyc_${rawId}_`);
      break;
    case 'centaur':
      applyCentaurPose(charGroup, rigPose as any, `cen_${rawId}_`);
      break;
    case 'griffin':
      applyGriffinPose(charGroup, rigPose as any, `grf_${rawId}_`);
      break;
    case 'wizard':
      applyWizardPose(charGroup, rigPose as any, `wiz_${rawId}_`);
      break;
    case 'ninja':
      applyNinjaPose(charGroup, rigPose as any, `nin_${rawId}_`);
      break;
    case 'astronaut':
      applyAstronautPose(charGroup, rigPose as any, `astro_${rawId}_`);
      break;
    case 'samurai':
      applySamuraiPose(charGroup, rigPose as any, `sam_${rawId}_`);
      break;
    case 'viking':
      applyVikingPose(charGroup, rigPose as any, `vik_${rawId}_`);
      break;
    case 'cyborg':
      applyCyborgPose(charGroup, rigPose as any, `cyb_${rawId}_`);
      break;
    case 'mummy':
      applyMummyPose(charGroup, rigPose as any, `mum_${rawId}_`);
      break;
    case 'joker':
      applyJokerPose(charGroup, rigPose as any, `jok_${rawId}_`);
      break;
    case 'cowboy':
      applyCowboyPose(charGroup, rigPose as any, `cwb_${rawId}_`);
      break;
    case 'sea_king':
      applySeaKingPose(charGroup, rigPose as any, `sea_${rawId}_`);
      break;
    case 'mountaineer':
      applyMountaineerPose(charGroup, rigPose as any, `mnt_${rawId}_`);
      break;
    case 'pennywise':
      applyPennywisePose(charGroup, rigPose as any, `pen_${rawId}_`);
      break;
    case 'dead_elder':
      applyDeadElderPoseToDom(charGroup as SVGGElement, `delder_${rawId}_`, rigPose as any);
      break;
    case 'grandpa':
      applyGrandpaPose(charGroup as SVGGElement, rigPose as any, `grpa_${rawId}_`);
      break;
    case 'grandma':
      applyGrandmaPose(charGroup as SVGGElement, rigPose as any, `gma_${rawId}_`);
      break;
    default:
      applyHeroPose(charGroup, rigPose as any, `wr_${rawId}_`);
      break;
  }
}
