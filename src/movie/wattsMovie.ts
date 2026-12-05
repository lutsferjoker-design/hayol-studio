// ============================================================================
// WATTS FAMILY INVESTIGATION — 10-MINUTE COMPLETE TRUE CRIME DOCUMENTARY
// Case: The Deception in Frederick / Watts Family Murders (2018)
// Duration: Exactly 10:00 (600s across 8 High-Impact Cinematic Scenes)
// ============================================================================

import {
  saratogaStreet,
  wattsHouseInterior,
  neighborLivingRoom,
  porchInterview,
  polygraphRoom,
  cervi319Plains,
  weldCourtroom
} from '../backgrounds/watts/wattsBackgrounds.ts';

import {
  getBodycamOverlay,
  getNeighborCctvHud,
  getWhiteWorkTruck,
  getPolygraphMachine,
  getCerviOilTanks,
  getEvidencePhoneAndRing,
  getMediaMicrophones,
  getMemorialTribute
} from '../props/wattsProps.ts';

import {
  getChrisWattsMarkup,
  getOfficerCoonrodMarkup,
  getNeighborNateMarkup,
  getAgentTammyLeeMarkup,
  getJudgeKopcowMarkup
} from '../characters/watts/wattsCharacters.ts';

export interface SceneDefinition {
  id: number;
  title: string;
  duration: number; // in seconds
  bgDef: any;
  audioEn: string;
  audioUz?: string;
  subEn: string;
  subUz: string;
  setup: (svg: SVGSVGElement | any, t: number) => void;
}

export const WATTS_SCENES: SceneDefinition[] = [
  // --------------------------------------------------------------------------
  // SCENE 1 (0:00 - 1:15, 75s): Saratoga Trail — Sirli Yo'qolish
  // --------------------------------------------------------------------------
  {
    id: 0,
    title: "1-Sahna: Saratoga Trail — Sirli Yo'qolish",
    duration: 75.0,
    bgDef: saratogaStreet,
    audioEn: "story-video/audio/watts/watts_scene1.mp3",
    subEn: "August 13, 2018. Frederick, Colorado. Saratoga Trail is a quiet, sunny suburban street. Shanann Watts, fifteen weeks pregnant, missed a morning ultrasound. Her close friend Nickole drove to the house, saw Shanann's car parked inside, and found all doors deadbolted from the inside. At one-forty PM, she called police.",
    subUz: "2018-yil 13-avgust. Kolorado shtati, Frederik shaharchasi. Homilador Shenenn Vatts ertalabki shifokor ko'rigiga kelmadi. Do'sti Nikol uyga bordi, mashinasi garajda, lekin eshiklar ichkaridan zanjirlangan edi. Soat 13:40 da u politsiyaga xabar berdi.",
    setup: (svg, t) => {
      let content = '';

      // Sunny Street Scene Elements
      // Police Cruiser arrives at t > 8s
      const carOffset = Math.min(0, -320 + t * 40);
      content += `
        <g transform="translate(${280 + carOffset}, 510) scale(0.9)">
          <!-- Police Cruiser -->
          <rect x="0" y="40" width="220" height="70" rx="8" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
          <path d="M 60,40 L 90,5 L 170,5 L 195,40 Z" fill="#1e293b"/>
          <rect x="85" y="10" width="75" height="28" fill="#38bdf8" opacity="0.3"/>
          <!-- Police Decal -->
          <text x="130" y="75" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#f8fafc">POLICE</text>
          <text x="130" y="90" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" fill="#fbbf24">FREDERICK PD #140</text>
          <!-- Flashing Lightbar -->
          <rect x="110" y="-3" width="40" height="10" rx="2" fill="#ef4444">
            <animate attributeName="fill" values="#ef4444;#3b82f6;#ef4444" dur="0.6s" repeatCount="indefinite"/>
          </rect>
          <!-- Wheels -->
          <circle cx="50" cy="110" r="20" fill="#020617" stroke="#475569" stroke-width="3"/>
          <circle cx="175" cy="110" r="20" fill="#020617" stroke="#475569" stroke-width="3"/>
        </g>
      `;

      // Officer Scott Coonrod standing in front of the house
      const speakingCoonrod = t >= 10 && t <= 25;
      const mouthVal = (Math.sin(t * 12) + 1) / 2;
      content += getOfficerCoonrodMarkup(620, 480, 1.25, 'stand', speakingCoonrod, mouthVal);

      // Friend Nickole Atkinson worried on sidewalk
      content += `
        <g transform="translate(480, 490) scale(1.15)">
          <!-- Worried friend with phone -->
          <ellipse cx="0" cy="115" rx="24" ry="6" fill="rgba(0,0,0,0.3)"/>
          <path d="M -9,52 L -9,110" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/>
          <path d="M 9,52 L 9,110" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/>
          <path d="M -18,12 L 18,12 L 14,54 L -14,54 Z" fill="#db2777"/>
          <path d="M -18,14 L 0,-5" stroke="#db2777" stroke-width="9" stroke-linecap="round"/>
          <circle cx="0" cy="-22" r="16" fill="#fed7aa"/>
          <path d="M -16,-24 C -16,-38 16,-38 16,-24 C 16,-8 -16,-8 -16,-24 Z" fill="#92400e"/>
          <!-- Cellphone to ear -->
          <rect x="-3" y="-12" width="7" height="14" rx="2" fill="#0f172a"/>
        </g>
      `;

      // Documentary Timeline Card Overlay
      content += `
        <g transform="translate(60, 60)">
          <rect x="0" y="0" width="340" height="58" rx="8" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="20" y="24" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="800" fill="#38bdf8">CASE FILE: 2018-08-13</text>
          <text x="20" y="44" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#f8fafc">2825 Saratoga Trail · 1:40 PM</text>
        </g>
      `;

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 2 (1:15 - 2:30, 75s): Bodi-kamera va Qulflangan Uy
  // --------------------------------------------------------------------------
  {
    id: 1,
    title: "2-Sahna: Bodi-kamera va Qulflangan Uy",
    duration: 75.0,
    bgDef: wattsHouseInterior,
    audioEn: "story-video/audio/watts/watts_scene2.mp3",
    subEn: "Officer Scott Coonrod arrived for a welfare check. Chris Watts pulled in with his work truck, casually chatting while unlocking the door. Inside, investigators found Shanann's purse, cell phone, and wedding ring left behind. If a pregnant mother left voluntarily, why leave everything behind?",
    subUz: "Zobit Skott Kunrod tekshiruvga keldi. Kris Vatts ish mashinasida yetib kelib, eshikni ochdi. Ichkarida Shenennning sumkasi, telefoni va hatto nikoh uzugi qolgan edi. Agar u o'z xohishi bilan ketgan bo'lsa, nega barcha buyumlarini tashlab ketadi?",
    setup: (svg, t) => {
      let content = '';

      // Axon Body 2 Real Police HUD Overlay
      const seconds = Math.floor(t % 60).toString().padStart(2, '0');
      content += getBodycamOverlay(`2018-08-13 13:58:${seconds} MDT`);

      // Chris Watts inside house looking around nervously
      const chrisSpeaking = t >= 12 && t <= 32;
      const mouthVal = (Math.sin(t * 14) + 1) / 2;
      content += getChrisWattsMarkup(540, 430, 1.35, 'nervous', 'work', chrisSpeaking, mouthVal);

      // Officer Scott Coonrod investigating with bodycam
      content += getOfficerCoonrodMarkup(380, 430, 1.4, 'investigate', !chrisSpeaking && t < 45, mouthVal);

      // Evidence on Kitchen Counter: Phone, Purse & Wedding Ring
      content += getEvidencePhoneAndRing(820, 240, 1.1);

      // Clue Callout
      if (t >= 25) {
        content += `
          <g transform="translate(860, 460)">
            <rect x="0" y="0" width="300" height="60" rx="8" fill="rgba(239,68,68,0.9)" stroke="#fff" stroke-width="2"/>
            <text x="20" y="25" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="900" fill="#fff">RED FLAG EVIDENCE</text>
            <text x="20" y="45" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#fee2e2">Wedding ring & purse left behind</text>
          </g>
        `;
      }

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 3 (2:30 - 3:45, 75s): Qo'shni Neytning Kuzatuv Kamerasi
  // --------------------------------------------------------------------------
  {
    id: 2,
    title: "3-Sahna: Qo'shni Neytning Kuzatuv Kamerasi",
    duration: 75.0,
    bgDef: neighborLivingRoom,
    audioEn: "story-video/audio/watts/watts_scene3.mp3",
    subEn: "Across the street, neighbor Nathaniel Trinastich had surveillance footage. At 5:18 AM, Chris had backed his truck into the garage, loading unknown items for twenty minutes. As the footage played, Chris rocked nervously, hands clutching the back of his head. Nate whispered: 'He's not acting right.'",
    subUz: "Qo'shni Neytning kuzatuv kamerasida tonggi soat 05:18 da Krisning mashinasini garajga teskari qo'yib, nimalarnidir yuklagani ko'rinadi. Videoni ko'rib, Kris boshini ushlab titray boshladi. Neyt esa pichirladi: 'U o'zini g'alati tutmoqda'.",
    setup: (svg, t) => {
      let content = '';

      // Giant Wall-Mounted TV with the infamous surveillance footage
      content += getNeighborCctvHud(290, 80, 1.0);

      // Chris Watts in extreme anxiety clutching back of his head
      content += getChrisWattsMarkup(880, 450, 1.35, 'handsOnHead', 'work');

      // Neighbor Nate pointing and whispering to Officer Coonrod
      const nateSpeaking = t >= 30;
      const mouthVal = (Math.sin(t * 12) + 1) / 2;
      content += getNeighborNateMarkup(420, 460, 1.35, nateSpeaking ? 'whisper' : 'watch', nateSpeaking, mouthVal);

      // Officer Scott Coonrod listening intently
      content += getOfficerCoonrodMarkup(220, 450, 1.35, 'stand');

      // Speech bubble whisper from Nate
      if (t >= 32 && t <= 55) {
        content += `
          <g transform="translate(320, 310)">
            <rect x="0" y="0" width="220" height="50" rx="8" fill="rgba(15,23,42,0.95)" stroke="#38bdf8" stroke-width="1.5"/>
            <polygon points="110,50 120,65 130,50" fill="rgba(15,23,42,0.95)"/>
            <text x="110" y="24" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#f8fafc">"He doesn't act like that."</text>
            <text x="110" y="40" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#38bdf8">"He's not acting right at all."</text>
          </g>
        `;
      }

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 4 (3:45 - 5:00, 75s): Mashhur Televizion Intervyu
  // --------------------------------------------------------------------------
  {
    id: 3,
    title: "4-Sahna: Mashhur Televizion Intervyu",
    duration: 75.0,
    bgDef: porchInterview,
    audioEn: "story-video/audio/watts/watts_scene4.mp3",
    subEn: "National news crews surrounded the house. Chris stood on his porch in a North Carolina t-shirt, giving a chilling live interview. Smiling inappropriately with no tears, he pleaded: 'If you're out there, just come home.' The public immediately noticed the terrifying lack of emotion.",
    subUz: "Ertasiga telekanallar yetib keldi. Kris ayvonga chiqib, Shimoliy Karolina futbolkasida intervyu berdi. Biror tomchi ko'z yoshsiz, noo'rin kulimsirab 'Ular shunchaki qaytishsa bo'ldi' dedi. Millionlab insonlar uning ko'zidagi sovuqlikni payqadi.",
    setup: (svg, t) => {
      let content = '';

      // News Broadcast Lower Third Banner
      content += `
        <g transform="translate(0, 610)">
          <rect x="0" y="0" width="1280" height="90" fill="rgba(15,23,42,0.92)" stroke="#ef4444" stroke-width="2"/>
          <rect x="0" y="0" width="160" height="90" fill="#dc2626"/>
          <text x="80" y="42" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#fff">BREAKING</text>
          <text x="80" y="65" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#fff">NEWS</text>

          <text x="190" y="38" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="900" fill="#f8fafc">COLORADO MOTHER & TWO YOUNG DAUGHTERS MISSING</text>
          <text x="190" y="66" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="700" fill="#fca5a5">Husband Chris Watts pleads on national television: "I just want them back"</text>
          
          <rect x="1140" y="25" width="110" height="38" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1"/>
          <circle cx="1160" cy="44" r="5" fill="#ef4444">
            <animate attributeName="opacity" values="1;0.2;1" dur="0.8s" repeatCount="indefinite"/>
          </circle>
          <text x="1175" y="48" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#fff">LIVE</text>
        </g>
      `;

      // Chris Watts on Porch in 'nc_tee' with awkward smile and crossed arms
      const chrisSpeaking = t >= 10 && t <= 45;
      const mouthVal = (Math.sin(t * 14) + 1) / 2;
      content += getChrisWattsMarkup(640, 420, 1.45, 'shrug', 'nc_tee', chrisSpeaking, mouthVal);

      // Broadcast TV Microphones pointed toward him
      content += getMediaMicrophones(580, 460, 1.25);
      content += getMediaMicrophones(680, 470, -1.25);

      // Psychological Behavioral Analysis Callout
      if (t >= 25 && t <= 60) {
        content += `
          <g transform="translate(140, 180)">
            <rect x="0" y="0" width="320" height="90" rx="8" fill="rgba(15,23,42,0.9)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="20" y="28" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="900" fill="#fbbf24">BEHAVIORAL ANALYSIS (FBI)</text>
            <text x="20" y="50" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">⚠️ Inappropriate smiling & micro-expressions</text>
            <text x="20" y="70" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">⚠️ Lack of emotional distress or tears</text>
          </g>
        `;
      }

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 5 (5:00 - 6:15, 75s): Poligraf va Tergovchi Temmi Li
  // --------------------------------------------------------------------------
  {
    id: 4,
    title: "5-Sahna: Poligraf va Tergovchi Temmi Li",
    duration: 75.0,
    bgDef: polygraphRoom,
    audioEn: "story-video/audio/watts/watts_scene5.mp3",
    subEn: "August 15th. Chris agreed to a polygraph exam administered by CBI Special Agent Tammy Lee. 'If you had anything to do with this, the polygraph will know.' The threshold for truth was plus 4. Chris Watts scored a devastating minus 18: extreme deception indicated.",
    subUz: "15-avgust. Kris yolg'on detektori (poligraf) sinovidan o'tishga rozi bo'ldi. Maxsus agent Temmi Li bilan suhbat. Natija esa dahshatli bo'ldi: MINUS 18 BALL. Bu mutlaq aldov va fosh bo'lishni anglatardi.",
    setup: (svg, t) => {
      let content = '';

      // Polygraph Machine Display on the table
      content += getPolygraphMachine(470, 240, 1.0, -18);

      // Special Agent Tammy Lee seated on Left
      const tammySpeaking = t >= 10 && t <= 35;
      const mouthVal = (Math.sin(t * 12) + 1) / 2;
      content += getAgentTammyLeeMarkup(380, 420, 1.35, t > 40 ? 'leanIn' : 'sit', tammySpeaking, mouthVal);

      // Chris Watts seated across in 'polo' shirt
      content += getChrisWattsMarkup(880, 420, 1.35, 'nervous', 'polo');

      // Polygraph Sensor Cables attached to Chris
      content += `
        <path d="M 640,380 C 720,440 760,420 860,430" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="4 2"/>
        <path d="M 640,390 C 720,460 760,440 860,450" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="4 2"/>
      `;

      // Dramatic quote from Agent Tammy Lee
      if (t >= 45) {
        content += `
          <g transform="translate(420, 100)">
            <rect x="0" y="0" width="440" height="54" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
            <text x="220" y="32" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#fca5a5">
              "There's not a doubt in my mind that you're not telling me the truth."
            </text>
          </g>
        `;
      }

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 6 (6:15 - 7:35, 80s): Ruhiy Sinish va Tan Olish
  // --------------------------------------------------------------------------
  {
    id: 5,
    title: "6-Sahna: Ruhiy Sinish va Tan Olish",
    duration: 80.0,
    bgDef: polygraphRoom,
    audioEn: "story-video/audio/watts/watts_scene6.mp3",
    subEn: "Faced with the minus 18 score, Chris's composure broke. Investigators offered a face-saving scenario. Chris asked to speak privately with his father Ronnie. Leaning his head into his hands, he whispered the confession and gave the location: Cervi 319, sixty miles away.",
    subUz: "Minus 18 balldan so'ng Kris ruhiy sindi. U otasi Ronni bilan yolg'iz qolishni so'radi. Boshini stolga qo'yib, past ovozda dastlabki haqiqatni aytdi va jasadlar qayerda ekanligini fosh qildi: Cervi 319 neft hududi.",
    setup: (svg, t) => {
      let content = '';

      // Dimmed Room Overhead Lamp Light
      content += `
        <defs>
          <radialGradient id="lampCone" cx="50%" cy="0%" r="90%">
            <stop offset="0%" stop-color="rgba(254,240,138,0.3)"/>
            <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
          </radialGradient>
        </defs>
        <polygon points="560,0 720,0 950,560 330,560" fill="url(#lampCone)"/>
      `;

      // Chris Watts with head down on the table (breakdown)
      content += getChrisWattsMarkup(640, 410, 1.4, 'headDown', 'polo');

      // Ronnie Watts (father) seated beside him consoling
      content += `
        <g transform="translate(480, 420) scale(1.35)">
          <ellipse cx="0" cy="115" rx="26" ry="6" fill="rgba(0,0,0,0.3)"/>
          <path d="M -10,55 L -10,112" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
          <path d="M 10,55 L 10,112" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
          <path d="M -20,12 L 20,12 L 16,56 L -16,56 Z" fill="#334155"/>
          <!-- Hand on Chris's back -->
          <path d="M 20,16 L 45,30" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
          <circle cx="48" cy="30" r="5" fill="#fed7aa"/>
          <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
          <path d="M -18,-24 C -18,-40 18,-40 18,-24 Z" fill="#cbd5e1"/>
        </g>
      `;

      // GPS Coordinates & Location Banner at t > 35
      if (t >= 35) {
        content += `
          <g transform="translate(360, 120)">
            <rect x="0" y="0" width="560" height="70" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
            <text x="280" y="30" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="900" fill="#ef4444">CONFESSION GPS LOCATION DISCLOSED</text>
            <text x="280" y="52" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#f8fafc">Anadarko Petroleum · Cervi 319 Battery Site · Roggen, Colorado</text>
          </g>
        `;
      }

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 7 (7:35 - 8:50, 75s): Ikki Xil Hayot va Cervi 319
  // --------------------------------------------------------------------------
  {
    id: 6,
    title: "7-Sahna: Ikki Xil Hayot va Cervi 319",
    duration: 75.0,
    bgDef: cervi319Plains,
    audioEn: "story-video/audio/watts/watts_scene7.mp3",
    subEn: "Forensics raced to Roggen, Colorado. At Cervi 319, Shanann was found in a shallow grave. Inside two twenty-foot steel oil batteries, submerged through eight-inch hatches, were Bella and Celeste. Forensics revealed the motive: massive debt and an intense affair with Nichol Kessinger.",
    subUz: "Tergovchilar Roggen dashtidagi Cervi 319 neft maydoniga yetib kelishdi. Shannanning jasadi qazilgan chuqurlikdan, 4 yoshli Bella va 3 yoshli Selestening jasadlari esa ulkan neft baklari ichidan topildi. Qotillik sababi: katta qarzlar va ma'shuqasi bilan yangi hayot boshlash edi.",
    setup: (svg, t) => {
      let content = '';

      // The Massive Cervi 319 Oil Battery Tanks
      content += getCerviOilTanks(340, 220, 1.25);

      // Crime Scene Tape flutter
      content += `
        <polygon points="0,520 1280,480 1280,505 0,545" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>
        <text x="640" y="525" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="900" fill="#0f172a" letter-spacing="4">
          CRIME SCENE DO NOT CROSS · CBI FORENSIC UNIT · CERVI 319
        </text>
      `;

      // Forensic Evidence Analysis Card (Left)
      content += `
        <g transform="translate(60, 80)">
          <rect x="0" y="0" width="320" height="150" rx="8" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="20" y="28" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="900" fill="#38bdf8">DIGITAL MOTIVE UNCOVERED</text>
          <line x1="20" y1="36" x2="300" y2="36" stroke="#334155" stroke-width="1"/>
          <text x="20" y="58" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#f8fafc">📱 Secret affair with co-worker Nichol K.</text>
          <text x="20" y="82" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#f8fafc">💳 \$70,000+ debt & pending foreclosure</text>
          <text x="20" y="106" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#f8fafc">🔍 Premeditated internet searches</text>
          <text x="20" y="130" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#ef4444">⚠️ Intent: Erase family for a fresh start</text>
        </g>
      `;

      svg.innerHTML += content;
    }
  },

  // --------------------------------------------------------------------------
  // SCENE 8 (8:50 - 10:00, 70s): Sud Hukmi va Begunoh Qurbonlar Xotirasi
  // --------------------------------------------------------------------------
  {
    id: 7,
    title: "8-Sahna: Sud Hukmi va Begunoh Qurbonlar Xotirasi",
    duration: 70.0,
    bgDef: weldCourtroom,
    audioEn: "story-video/audio/watts/watts_scene8.mp3",
    subEn: "In Weld County District Court, Judge Marcelo Kopcow pronounced justice: five consecutive life sentences without parole, plus 84 years. This case remains a harrowing psychological study of deceit. We honor the memory of Shanann, Bella, Celeste, and unborn Nico.",
    subUz: "Veld okrugi sudi. Sudya Marselo Kopkou 5 ta umrbod qamoq jazosini e'lon qildi. Bu fojia inson qiyofasidagi soxtalikning mudhish namunasidir. Biz begunoh qurbonlar: Shenenn, Bella, Seleste va tug'ilmagan Niko xotirasini hurmat bilan yodga olamiz.",
    setup: (svg, t) => {
      let content = '';

      // Judge Marcelo Kopcow on high judicial bench
      const judgeSpeaking = t >= 5 && t <= 25;
      const mouthVal = (Math.sin(t * 12) + 1) / 2;
      content += getJudgeKopcowMarkup(640, 220, 1.25, judgeSpeaking, mouthVal);

      // Sentenced Chris Watts in handcuffs & Orange DOC prison jumpsuit
      content += getChrisWattsMarkup(880, 460, 1.35, 'cuffed', 'prison');

      // Four Memorial Picture Frames and candles at center
      content += getMemorialTribute(220, 380, 1.15);

      // Final Sentence Badge at t > 20
      if (t >= 20) {
        content += `
          <g transform="translate(680, 80)">
            <rect x="0" y="0" width="460" height="85" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
            <text x="230" y="32" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#ef4444">
              FINAL COURT VERDICT
            </text>
            <text x="230" y="56" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#f8fafc">
              5 CONSECUTIVE LIFE SENTENCES WITHOUT PAROLE
            </text>
            <text x="230" y="74" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#94a3b8">
              Weld County District Court · Judge Marcelo Kopcow
            </text>
          </g>
        `;
      }

      svg.innerHTML += content;
    }
  }
];

if (typeof window !== 'undefined') {
  (window as any).WATTS_SCENES = WATTS_SCENES;
}

// ============================================================================
// MOVIE PLAYER & RUNTIME CONTROLLER
// ============================================================================

export function initWattsMoviePlayer() {
  let currentSceneIdx = 0;
  let isPlaying = false;
  let isUzbek = false;
  let showSubtitles = true;
  let animFrame: any = null;

  const audioPlayer = document.getElementById('audio-player') as HTMLAudioElement;
  const stageSvg = document.getElementById('stage-svg') as unknown as SVGSVGElement;
  const subtitleBar = document.getElementById('subtitle-bar') as HTMLElement;
  const fadeOverlay = document.getElementById('fade-overlay') as HTMLElement;
  const playPauseBtn = document.getElementById('play-pause-btn') as HTMLElement;
  const currentTimeEl = document.getElementById('current-time') as HTMLElement;
  const totalTimeEl = document.getElementById('total-time') as HTMLElement;
  const timelineFill = document.getElementById('timeline-fill') as HTMLElement;
  const timelineTrack = document.getElementById('timeline-track') as HTMLElement;
  const sceneIndicator = document.getElementById('scene-indicator') as HTMLElement;
  const chapterTabs = document.querySelectorAll('.chapter-tab');

  function formatTime(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function getCumulativeTime(sceneIdx: number): number {
    let t = 0;
    for (let i = 0; i < sceneIdx; i++) {
      t += WATTS_SCENES[i].duration;
    }
    return t;
  }

  function renderFrame(sceneTime: number) {
    if (!stageSvg) return;
    const sc = WATTS_SCENES[currentSceneIdx];
    if (!sc) return;

    // Render Background
    let html = sc.bgDef ? sc.bgDef.render(sceneTime) : '';
    stageSvg.innerHTML = html;

    // Render Scene Actors & Props
    sc.setup(stageSvg, sceneTime);

    // Timeline update
    const cumTime = getCumulativeTime(currentSceneIdx) + sceneTime;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(cumTime);
    if (timelineFill) {
      const pct = Math.min(100, (cumTime / 600.0) * 100);
      timelineFill.style.width = `${pct}%`;
    }
  }

  function loadScene(idx: number, autoPlay = false) {
    if (idx < 0 || idx >= WATTS_SCENES.length) return;
    currentSceneIdx = idx;
    const sc = WATTS_SCENES[idx];

    chapterTabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === idx);
    });

    if (sceneIndicator) sceneIndicator.textContent = sc.title;

    if (audioPlayer) {
      audioPlayer.src = sc.audioEn;
      audioPlayer.currentTime = 0;
    }

    if (subtitleBar) {
      subtitleBar.textContent = isUzbek ? sc.subUz : sc.subEn;
      subtitleBar.style.display = showSubtitles ? 'block' : 'none';
    }

    renderFrame(0);

    if (autoPlay && audioPlayer) {
      audioPlayer.play().then(() => {
        isPlaying = true;
        if (playPauseBtn) playPauseBtn.textContent = '⏸';
      }).catch(() => {
        isPlaying = false;
        if (playPauseBtn) playPauseBtn.textContent = '▶';
      });
    } else {
      isPlaying = false;
      if (playPauseBtn) playPauseBtn.textContent = '▶';
    }
  }

  function tick() {
    if (isPlaying && audioPlayer && !audioPlayer.paused) {
      renderFrame(audioPlayer.currentTime);
    }
    animFrame = requestAnimationFrame(tick);
  }

  if (audioPlayer) {
    audioPlayer.onended = () => {
      if (fadeOverlay) fadeOverlay.classList.add('blackout');
      setTimeout(() => {
        if (fadeOverlay) fadeOverlay.classList.remove('blackout');
        if (currentSceneIdx < WATTS_SCENES.length - 1) {
          loadScene(currentSceneIdx + 1, true);
        } else {
          isPlaying = false;
          if (playPauseBtn) playPauseBtn.textContent = '▶';
        }
      }, 400);
    };
  }

  // Play/Pause
  playPauseBtn?.addEventListener('click', () => {
    if (!audioPlayer) return;
    if (audioPlayer.paused) {
      audioPlayer.play().then(() => {
        isPlaying = true;
        playPauseBtn.textContent = '⏸';
      }).catch(err => {
        console.warn('Audio play error:', err);
        isPlaying = true;
        playPauseBtn.textContent = '⏸';
      });
    } else {
      audioPlayer.pause();
      isPlaying = false;
      playPauseBtn.textContent = '▶';
    }
  });

  // Next / Prev / Restart
  document.getElementById('prev-scene-btn')?.addEventListener('click', () => {
    loadScene(currentSceneIdx - 1, isPlaying);
  });
  document.getElementById('next-scene-btn')?.addEventListener('click', () => {
    loadScene(currentSceneIdx + 1, isPlaying);
  });
  document.getElementById('restart-scene-btn')?.addEventListener('click', () => {
    loadScene(currentSceneIdx, isPlaying);
  });

  // Chapter Tabs Clicking
  chapterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const s = parseInt(tab.getAttribute('data-scene') || '0', 10);
      loadScene(s, isPlaying);
    });
  });

  // Language Toggle
  document.getElementById('btn-lang-en')?.addEventListener('click', (e) => {
    isUzbek = false;
    (e.target as HTMLElement).classList.add('active');
    document.getElementById('btn-lang-uz')?.classList.remove('active');
    const sc = WATTS_SCENES[currentSceneIdx];
    if (subtitleBar && sc) subtitleBar.textContent = sc.subEn;
  });
  document.getElementById('btn-lang-uz')?.addEventListener('click', (e) => {
    isUzbek = true;
    (e.target as HTMLElement).classList.add('active');
    document.getElementById('btn-lang-en')?.classList.remove('active');
    const sc = WATTS_SCENES[currentSceneIdx];
    if (subtitleBar && sc) subtitleBar.textContent = sc.subUz;
  });

  // Subtitle Toggle
  document.getElementById('btn-toggle-sub')?.addEventListener('click', () => {
    showSubtitles = !showSubtitles;
    if (subtitleBar) subtitleBar.style.display = showSubtitles ? 'block' : 'none';
  });

  // Timeline Click / Scrubbing
  timelineTrack?.addEventListener('click', (e) => {
    if (!audioPlayer) return;
    const rect = timelineTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const sc = WATTS_SCENES[currentSceneIdx];
    audioPlayer.currentTime = ratio * sc.duration;
    renderFrame(audioPlayer.currentTime);
  });

  // Fullscreen
  document.getElementById('fullscreen-btn')?.addEventListener('click', () => {
    const vp = document.getElementById('viewport');
    if (vp) {
      if (!document.fullscreenElement) {
        vp.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  });

  // Start
  loadScene(0, false);
  animFrame = requestAnimationFrame(tick);

  // --------------------------------------------------------------------------
  // AUTOMATIC MP4 VIDEO EXPORT CONTROLLER
  // --------------------------------------------------------------------------
  const exportModal = document.getElementById('export-modal');
  const exportModalTitle = document.getElementById('export-modal-title');
  const exportModalDesc = document.getElementById('export-modal-desc');
  const exportProgressBox = document.getElementById('export-progress-box');
  const exportProgressFill = document.getElementById('export-progress-fill');
  const exportProgressText = document.getElementById('export-progress-text');
  const exportActionBtn = document.getElementById('export-action-btn') as HTMLButtonElement | null;
  const exportCloseBtn = document.getElementById('export-close-btn');

  let exportPollTimer: any = null;

  async function checkExportStatus() {
    try {
      const res = await fetch('/api/ai/watts/status');
      if (!res.ok) throw new Error('API unavailable');
      return await res.json();
    } catch {
      return null;
    }
  }

  async function openExportModal() {
    if (!exportModal) return;
    exportModal.style.display = 'flex';
    if (exportProgressBox) exportProgressBox.style.display = 'none';

    const status = await checkExportStatus();
    if (!status) {
      if (exportModalTitle) exportModalTitle.textContent = "🎬 Videoga aylantirish";
      if (exportModalDesc) {
        exportModalDesc.innerHTML = "Video fayl kompyuteringizda tayyorlanmoqda:<br><strong style='color:#38bdf8'>watts_investigation_10min.mp4</strong>";
      }
      return;
    }

    if (status.isRendering) {
      showRenderingProgress();
      return;
    }

    if (status.exists) {
      if (exportModalTitle) exportModalTitle.textContent = "🎉 10 Daqiqalik Video Tayyor!";
      if (exportModalDesc) {
        exportModalDesc.innerHTML = `Film to'liq 10 daqiqalik YouTube HD (1280x720) formatda Brian ovozida yaratildi.<br><strong>Hajmi:</strong> ${status.sizeMb} MB | <strong>Davomiyligi:</strong> 10:00 daqiqa.`;
      }
      if (exportActionBtn) {
        exportActionBtn.textContent = "⬇️ Videoni yuklab olish (MP4)";
        exportActionBtn.style.background = '#10b981';
        exportActionBtn.onclick = () => {
          window.location.href = '/api/ai/watts/download';
        };
      }
    } else {
      if (exportModalTitle) exportModalTitle.textContent = "🎬 10 Daqiqalik Videoga aylantirish (MP4)";
      if (exportModalDesc) {
        exportModalDesc.textContent = "Tugmani bossangiz, dastur butun 10 daqiqalik filmni avtomatik ravishda YouTube HD formatidagi MP4 videoga aylantiradi.";
      }
      if (exportActionBtn) {
        exportActionBtn.textContent = "🚀 Videoga aylantirishni boshlash";
        exportActionBtn.style.background = '#ef4444';
        exportActionBtn.onclick = startExport;
      }
    }
  }

  function showRenderingProgress() {
    if (exportProgressBox) exportProgressBox.style.display = 'block';
    if (exportProgressText) exportProgressText.textContent = "10 daqiqalik video render qilinmoqda... Iltimos kuting...";
    if (exportActionBtn) {
      exportActionBtn.disabled = true;
      exportActionBtn.style.opacity = '0.5';
      exportActionBtn.textContent = "⏳ Jarayon davom etmoqda...";
    }

    if (exportPollTimer) clearInterval(exportPollTimer);
    exportPollTimer = setInterval(async () => {
      const s = await checkExportStatus();
      if (s && !s.isRendering && s.exists) {
        clearInterval(exportPollTimer);
        if (exportProgressFill) exportProgressFill.style.width = '100%';
        if (exportProgressText) exportProgressText.textContent = "✅ Video to'liq tayyor!";
        if (exportActionBtn) {
          exportActionBtn.disabled = false;
          exportActionBtn.style.opacity = '1';
        }
        openExportModal();
      }
    }, 4000);
  }

  async function startExport() {
    try {
      if (exportActionBtn) exportActionBtn.disabled = true;
      await fetch('/api/ai/watts/export', { method: 'POST' });
      showRenderingProgress();
    } catch (err: any) {
      alert("Eksport qilishda xatolik: " + (err.message || err));
      if (exportActionBtn) exportActionBtn.disabled = false;
    }
  }

  document.getElementById('btn-export-mp4')?.addEventListener('click', openExportModal);
  document.getElementById('btn-export-quick')?.addEventListener('click', openExportModal);
  exportCloseBtn?.addEventListener('click', () => {
    if (exportModal) exportModal.style.display = 'none';
    if (exportPollTimer) clearInterval(exportPollTimer);
  });
}

// Auto-run when DOM ready or elements already available
if (typeof document !== 'undefined') {
  if (document.getElementById('stage-svg')) {
    initWattsMoviePlayer();
  } else {
    document.addEventListener('DOMContentLoaded', initWattsMoviePlayer);
  }
}
