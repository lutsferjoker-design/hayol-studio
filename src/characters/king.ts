// ============================================================================
// QIROL (SHOH / PODSHOH) — MAJESTIC IMPERIAL SKELETAL RIG CHARACTER
// Shohona Oltin Toj (Imperial Jeweled Crown), Oq qamisholma mo'ynali
// qizil baxmal plash (Royal Ermine Velvet Mantle), Oltin Asos (Imperial Scepter),
// Oltin Davlat Shari (Globus Cruciger), Oltin zanjirli orden va oq soqol.
// Barcha tana a'zolari to'liq boshqariluvchi ierarxik suyak tizimi (Rig).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface KingOffsets {
  [joint: string]: [number, number];
}

export const KING_OFFSETS: KingOffsets = {
  torso: [0, 0],
  head: [0, -138],
  cape: [-14, -118],
  armL: [-24, -112],
  forearmL: [0, 75],
  armR: [24, -112],
  forearmR: [0, 75],
  scepter: [0, 68],
  legL: [-16, 0],
  shinL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
};

/**
 * Qirol (Shoh) uchun maxsus shohona pozalar
 */
export const KING_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Viqorli turish (Royal Stand — Saltanat ramzi)
  stand: {
    hx: 0, hy: 0, torso: -2, head: 2, cape: 4,
    armL: 20, forearmL: -35,
    armR: -25, forearmR: -50, sword: 65,
    legL: 8, shinL: 4,
    legR: -8, shinR: 4,
    mouth: 1,
  },

  // 2. Buyruq berish (Royal Decree / "Mening irodam qonundir!")
  command: {
    hx: 20, hy: -5, torso: 12, head: -6, cape: -15,
    armL: 35, forearmL: -30,
    armR: -90, forearmR: -15, sword: 110,
    legL: 24, shinL: 12,
    legR: -24, shinR: 16,
    mouth: 8,
  },

  // 3. Shohona Asosni yuqoriga ko'tarish (Scepter of Majesty / G'alaba shukuhi)
  scepter_high: {
    hx: 10, hy: -10, torso: -6, head: 10, cape: 18,
    armL: -25, forearmL: -45,
    armR: -140, forearmR: -25, sword: 35,
    legL: 14, shinL: 6,
    legR: -14, shinR: 8,
    mouth: 4,
  },

  // 4. Taxtda o'tirish (Throne Seated State)
  sit: {
    hx: 0, hy: 28, torso: -4, head: 2, cape: 6,
    armL: 35, forearmL: -55,
    armR: 35, forearmR: -55, sword: 45,
    legL: -75, shinL: 85,
    legR: -75, shinR: 85,
    mouth: 2,
  },

  // 5. Tantanali shohona qadam (Royal Majestic Walk)
  walk: {
    hx: 25, hy: 0, torso: 6, head: -2, cape: 22,
    armL: -30, forearmL: -20,
    armR: 35, forearmR: -45, sword: 55,
    legL: -28, shinL: 16,
    legR: 28, shinR: 28,
    mouth: 2,
  },

  // 6. Donishmandlik bilan fikrlash (Wise Contemplation)
  think: {
    hx: 0, hy: 0, torso: -8, head: 12, cape: 8,
    armL: -45, forearmL: -85,
    armR: 20, forearmR: -40, sword: 50,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 2,
  },
};

/**
 * Shoh / Qirolning to'liq boyitilgan SVG qatlamlari
 */
export function getKingMarkup(idPrefix: string = 'king_'): string {
  const p = idPrefix;

  // Qirollik ranglar palitrasi
  const velvetRed = '#991b1b';
  const velvetDark = '#450a0a';
  const velvetLight = '#dc2626';
  const goldLight = '#fef08a';
  const goldMid = '#eab308';
  const goldDark = '#854d0e';
  const ermineWhite = '#f8fafc';
  const ermineDark = '#cbd5e1';
  const skin = '#fed7aa';
  const skinShadow = '#ea580c';
  const silverHair = '#f1f5f9';
  const silverHairDark = '#94a3b8';
  const gemRuby = '#ef4444';
  const gemSapphire = '#2563eb';
  const gemEmerald = '#10b981';

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Oltin gradientlar (Imperial Gold Gradient) -->
        <linearGradient id="${p}goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${goldLight}"/>
          <stop offset="45%" stop-color="${goldMid}"/>
          <stop offset="100%" stop-color="${goldDark}"/>
        </linearGradient>

        <!-- Shohona qizil baxmal gradienti (Royal Crimson Velvet) -->
        <linearGradient id="${p}velvetGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${velvetLight}"/>
          <stop offset="50%" stop-color="${velvetRed}"/>
          <stop offset="100%" stop-color="${velvetDark}"/>
        </linearGradient>

        <!-- Oq Ermine mo'ynasi gradienti -->
        <linearGradient id="${p}ermineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="${ermineDark}"/>
        </linearGradient>

        <!-- Donishmand shoh yuzi teri gradienti -->
        <linearGradient id="${p}kingSkinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${skin}"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>

        <!-- Asos yorug'lik nuri (Scepter Glow) -->
        <radialGradient id="${p}scepterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="40%" stop-color="#eab308" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="#ca8a04" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. ORQA SHOHONA PLASH (ROYAL ERMINE MANTLE — Hilpiraydi) -->
      <g id="${p}cape" transform="translate(-14, -118)">
        <!-- Katta qizil baxmal plash matosi -->
        <path d="M-22,0 C-65,90 -85,200 -70,250 C-10,265 60,255 75,235 C70,180 50,80 20,0 Z"
              fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2.5"/>
        
        <!-- Plashning oltin hoshiyasi va qatlamlari -->
        <path d="M-68,245 C-10,260 55,250 72,232" fill="none" stroke="url(#${p}goldGrad)" stroke-width="4"/>
        <path d="M-15,30 C-30,120 -40,210 -45,245" fill="none" stroke="${velvetDark}" stroke-width="2" opacity="0.6"/>
        <path d="M10,25 C15,110 20,190 25,235" fill="none" stroke="${velvetDark}" stroke-width="2" opacity="0.6"/>

        <!-- Oq ermine mo'yna etagi (Black tail ermine spots) -->
        <path d="M-70,235 C-10,252 58,242 73,222 L75,235 C60,255 -10,265 -70,250 Z"
              fill="url(#${p}ermineGrad)"/>
        <!-- Ermine qora dog'chalari -->
        <path d="M-50,240 l3,-6 l3,6 l-3,-2 Z M-20,246 l3,-6 l3,6 l-3,-2 Z M15,244 l3,-6 l3,6 l-3,-2 Z M45,234 l3,-6 l3,6 l-3,-2 Z"
              fill="#0f172a"/>
      </g>

      <!-- 2. CHAP OYOQ (Shohona baxmal shim va oltin to'qali etik) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>
        <circle cx="0" cy="0" r="13" fill="${velvetDark}"/>
        
        <!-- Oltin vertikal shohona kashta -->
        <line x1="0" y1="5" x2="0" y2="90" stroke="url(#${p}goldGrad)" stroke-width="2"/>

        <!-- Chap boldir / tizza -->
        <g id="${p}shinL" transform="translate(0, 95)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.8"/>
          <!-- Zumrad toshli tizza rishtasi -->
          <circle cx="0" cy="0" r="4.5" fill="${gemEmerald}" stroke="#064e3b" stroke-width="1"/>

          <path d="M-11,10 L11,10 L9,95 L-9,95 Z" fill="${velvetDark}" stroke="#1e1b4b" stroke-width="2"/>

          <!-- Shohona etik (Royal High Boot with Gold Trim) -->
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-11,-4 L12,-4 L28,14 L24,20 L-12,20 Z" fill="#450a0a" stroke="${goldDark}" stroke-width="2"/>
            <rect x="-12" y="17" width="40" height="4.5" rx="1.5" fill="#1c1917"/>
            <rect x="-11" y="-5" width="23" height="7" rx="2" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
            <!-- Oltin to'qa -->
            <rect x="5" y="2" width="10" height="8" rx="2" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
          </g>
        </g>
      </g>

      <!-- 3. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>
        <circle cx="0" cy="0" r="13" fill="${velvetDark}"/>
        <line x1="0" y1="5" x2="0" y2="90" stroke="url(#${p}goldGrad)" stroke-width="2"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="4.5" fill="${gemRuby}" stroke="#7f1d1d" stroke-width="1"/>

          <path d="M-11,10 L11,10 L9,95 L-9,95 Z" fill="${velvetDark}" stroke="#1e1b4b" stroke-width="2"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-4 L12,-4 L28,14 L24,20 L-12,20 Z" fill="#450a0a" stroke="${goldDark}" stroke-width="2"/>
            <rect x="-12" y="17" width="40" height="4.5" rx="1.5" fill="#1c1917"/>
            <rect x="-11" y="-5" width="23" height="7" rx="2" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
            <rect x="5" y="2" width="10" height="8" rx="2" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
          </g>
        </g>
      </g>

      <!-- 4. GAVDA VA SHOHONA BAXMAL KAMZUL (TORSO) -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Keng shohona kamzul (Royal Doublet) -->
        <path d="M-30,-125 L30,-125 L34,-80 L24,0 L-24,0 L-34,-80 Z"
              fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2.5"/>

        <!-- Oltin bilan to'qilgan ko'krak nishoni va geraldik qubba -->
        <path d="M-14,-120 L14,-120 L18,-70 L0,-40 L-18,-70 Z"
              fill="#7f1d1d" stroke="url(#${p}goldGrad)" stroke-width="2.5"/>
        
        <!-- Oltin Qirollik Burguti / Quyosh Gerbi -->
        <circle cx="0" cy="-80" r="9" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
        <path d="M-6,-80 L6,-80 M0,-86 L0,-74" stroke="#78350f" stroke-width="1.8"/>

        <!-- Shohona orden zanjiri (Royal Golden Collar Chain with Medallions) -->
        <path d="M-26,-115 Q0,-80 26,-115 Q0,-95 -26,-115 Z" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.5"/>
        <circle cx="-16" cy="-100" r="3.5" fill="${gemRuby}"/>
        <circle cx="0" cy="-90" r="4.5" fill="${gemSapphire}" stroke="url(#${p}goldGrad)" stroke-width="1"/>
        <circle cx="16" cy="-100" r="3.5" fill="${gemRuby}"/>

        <!-- Qalin Oltin Kamar (Royal Gold Gem-encrusted Belt) -->
        <rect x="-26" y="-8" width="52" height="15" rx="3" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="2"/>
        <!-- Kamar markaziy to'qasi va yoqut tosh -->
        <rect x="-10" y="-12" width="20" height="23" rx="4" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="2"/>
        <circle cx="0" cy="-0.5" r="5" fill="${gemRuby}" stroke="${goldDark}" stroke-width="1"/>
        <circle cx="-18" cy="-0.5" r="2.5" fill="${gemSapphire}"/>
        <circle cx="18" cy="-0.5" r="2.5" fill="${gemSapphire}"/>

        <!-- Oq Ermine mo'yna yoqasi (Fluffy Ermine Mantle Collar) -->
        <path d="M-36,-128 C-30,-95 30,-95 36,-128 C42,-140 -42,-140 -36,-128 Z"
              fill="url(#${p}ermineGrad)" stroke="${ermineDark}" stroke-width="2"/>
        <circle cx="-16" cy="-116" r="2" fill="#0f172a"/>
        <circle cx="0" cy="-112" r="2" fill="#0f172a"/>
        <circle cx="16" cy="-116" r="2" fill="#0f172a"/>
      </g>

      <!-- 5. BOSH, YUZ VA SHOHONA OLTIN TOJ (HEAD) -->
      <g id="${p}head" transform="translate(0, -138)">
        <!-- To'lqinlanuvchi kumush/oq sochlar (Back Hair Layer) -->
        <path d="M-26,-20 C-36,5 -38,30 -22,46 C-32,32 -30,0 -20,-15 Z" fill="${silverHair}" stroke="${silverHairDark}" stroke-width="1.5"/>
        <path d="M26,-20 C36,5 38,30 22,46 C32,32 30,0 20,-15 Z" fill="${silverHair}" stroke="${silverHairDark}" stroke-width="1.5"/>

        <!-- Shohning viqorli bosh shakli (Noble Head) -->
        <circle cx="0" cy="-10" r="23" fill="url(#${p}kingSkinGrad)" stroke="#c2410c" stroke-width="1.8"/>

        <!-- Quloqlar va shohona oltin uzukli sirg'a -->
        <circle cx="-23" cy="-10" r="4.5" fill="${skin}" stroke="#c2410c" stroke-width="1"/>
        <circle cx="23" cy="-10" r="4.5" fill="${skin}" stroke="#c2410c" stroke-width="1"/>
        <circle cx="-24" cy="-6" r="3" fill="none" stroke="url(#${p}goldGrad)" stroke-width="1.5"/>

        <!-- Donishmand shoh ko'zlari (Wise Noble Eyes) -->
        <ellipse cx="-8" cy="-13" rx="4" ry="3" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
        <circle cx="-8" cy="-13" r="2" fill="#1e3a8a"/>
        <circle cx="-9" cy="-14" r="0.8" fill="#ffffff"/>

        <ellipse cx="8" cy="-13" rx="4" ry="3" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
        <circle cx="8" cy="-13" r="1.9" fill="#1e3a8a"/>
        <circle cx="7" cy="-14" r="0.8" fill="#ffffff"/>

        <!-- Viqorli qoshlar (Majestic Silver Eyebrows) -->
        <path d="M-14,-19 Q-8,-23 -3,-18" fill="none" stroke="${silverHair}" stroke-width="3" stroke-linecap="round"/>
        <path d="M14,-19 Q8,-23 3,-18" fill="none" stroke="${silverHair}" stroke-width="3" stroke-linecap="round"/>

        <!-- Qirra burun -->
        <path d="M0,-14 L2,-6 L-2,-5" fill="none" stroke="#b45309" stroke-width="1.5" stroke-linecap="round"/>

        <!-- Shohona Qalin Mo'ylov (Regal Silver Mustache) -->
        <path d="M-18,-3 Q0,6 0,-2 Q0,6 18,-3 Q0,-10 -18,-3 Z"
              fill="${silverHair}" stroke="${silverHairDark}" stroke-width="1.5"/>

        <!-- GAPIRUVCHI JAG' VA UZUN OQ SOQOL (ARTICULATED JAW & FLOWING BEARD) -->
        <g id="${p}jaw" transform="translate(0, 0)">
          <!-- Shohona ulkan to'lqinli oq soqol -->
          <path d="M-15,-2 C-24,18 -20,48 0,62 C20,48 24,18 15,-2 C6,4 -6,4 -15,-2 Z"
                fill="${silverHair}" stroke="${silverHairDark}" stroke-width="1.8"/>
          <!-- Soqoldagi shohona oltin zangola / uzuk (Beard Ring) -->
          <rect x="-6" y="38" width="12" height="6" rx="2" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
          <circle cx="0" cy="41" r="1.5" fill="${gemRuby}"/>
          <!-- Soqol to'lqinlari teksturasi -->
          <path d="M-8,12 Q-10,26 0,34 Q10,26 8,12" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M0,5 L0,28" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>
        </g>

        <!-- OLTIN IMPERIAL SHOHONA TOJ (IMPERIAL JEWELED CROWN) -->
        <g id="${p}crown" transform="translate(0, -22)">
          <!-- Toj ichki baxmal qizil astari (Velvet Cap of Maintenance) -->
          <path d="M-22,-4 C-25,-26 25,-26 22,-4 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="1.5"/>
          <!-- Toj tepasidagi oltin shar va xoch (Orb and Cross Finial) -->
          <circle cx="0" cy="-28" r="4" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1"/>
          <path d="M-3,-36 L3,-36 M0,-39 L0,-32" stroke="url(#${p}goldGrad)" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Asosiy 5 cho'qqili oltin toj ramkasi -->
          <path d="M-24,-4 L-24,-16 L-14,-10 L0,-24 L14,-10 L24,-16 L24,-4 Z"
                fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="2"/>

          <!-- Cho'qqilardagi yirik marvaridlar (Pearls on Crown Peaks) -->
          <circle cx="-24" cy="-16" r="3.2" fill="#ffffff" stroke="${goldDark}" stroke-width="1"/>
          <circle cx="-14" cy="-10" r="2.8" fill="#ffffff" stroke="${goldDark}" stroke-width="1"/>
          <circle cx="0" cy="-24" r="4.2" fill="#ffffff" stroke="${goldDark}" stroke-width="1"/>
          <circle cx="14" cy="-10" r="2.8" fill="#ffffff" stroke="${goldDark}" stroke-width="1"/>
          <circle cx="24" cy="-16" r="3.2" fill="#ffffff" stroke="${goldDark}" stroke-width="1"/>

          <!-- Toj qubbasidagi qimmatbaho toshlar (Emerald, Ruby, Sapphire) -->
          <circle cx="0" cy="-12" r="4.5" fill="${gemRuby}" stroke="${goldDark}" stroke-width="1"/>
          <polygon points="0,-15 3.5,-12 0,-9 -3.5,-12" fill="#ffffff" opacity="0.6"/>

          <circle cx="-12" cy="-9" r="3.2" fill="${gemSapphire}" stroke="${goldDark}" stroke-width="0.8"/>
          <circle cx="12" cy="-9" r="3.2" fill="${gemEmerald}" stroke="${goldDark}" stroke-width="0.8"/>

          <!-- Toj poydevori oltin tasma va marvaridlar qatori -->
          <rect x="-24" y="-5" width="48" height="8" rx="2" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.5"/>
          <circle cx="-18" cy="-1" r="1.8" fill="#ffffff"/>
          <circle cx="-9" cy="-1" r="2" fill="${gemRuby}"/>
          <circle cx="0" cy="-1" r="2.2" fill="#ffffff"/>
          <circle cx="9" cy="-1" r="2" fill="${gemSapphire}"/>
          <circle cx="18" cy="-1" r="1.8" fill="#ffffff"/>
        </g>
      </g>

      <!-- 6. CHAP QO'L VA OLTIN DAVLAT SHARI (ARM LEFT & IMPERIAL ORB) -->
      <g id="${p}armL" transform="translate(-24, -112)">
        <!-- Keng mo'ynali shohona yelka (Puffed Velvet Sleeve) -->
        <circle cx="0" cy="0" r="15" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>
        <path d="M-12,0 L12,0 L10,75 L-10,75 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>
        <line x1="0" y1="5" x2="0" y2="70" stroke="url(#${p}goldGrad)" stroke-width="2"/>

        <!-- Chap tirsak va bilak -->
        <g id="${p}forearmL" transform="translate(0, 75)">
          <circle cx="0" cy="0" r="11" fill="${velvetDark}" stroke="${goldDark}" stroke-width="1.5"/>
          <path d="M-9,0 L9,0 L7,70 L-7,70 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>

          <!-- Oq ermine mo'ynali manjet (Lace & Fur Cuff) -->
          <rect x="-11" y="55" width="22" height="12" rx="3" fill="url(#${p}ermineGrad)" stroke="${ermineDark}" stroke-width="1.5"/>

          <!-- Chap kaft va Oltin Davlat Shari (Globus Cruciger / Imperial Orb) -->
          <g id="${p}handL" transform="translate(0, 70)">
            <!-- Qo'l kafti -->
            <circle cx="0" cy="4" r="8.5" fill="${skin}" stroke="#c2410c" stroke-width="1.5"/>
            <!-- Oltin uzuk -->
            <circle cx="-4" cy="5" r="2.5" fill="url(#${p}goldGrad)"/>

            <!-- Oltin Davlat Shari (Imperial Orb) -->
            <g id="${p}propL" transform="translate(0, 16)">
              <!-- Oltin shar radiusi -->
              <circle cx="0" cy="0" r="14" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="2"/>
              <!-- Meridiya va ekvator oltin tasmalar -->
              <path d="M-14,0 C-14,8 14,8 14,0 C14,-8 -14,-8 -14,0 Z" fill="none" stroke="${goldDark}" stroke-width="2.5"/>
              <line x1="0" y1="-14" x2="0" y2="14" stroke="${goldDark}" stroke-width="2.5"/>
              <!-- Shar markazidagi yoqut tosh -->
              <circle cx="0" cy="0" r="3.5" fill="${gemRuby}" stroke="${goldDark}" stroke-width="0.8"/>
              <!-- Shar ustidagi oltin xoch (Gem-encrusted Cross) -->
              <path d="M-5,-19 L5,-19 M0,-24 L0,-14" stroke="url(#${p}goldGrad)" stroke-width="3" stroke-linecap="round"/>
              <circle cx="0" cy="-19" r="1.5" fill="#ffffff"/>
            </g>
          </g>
        </g>
      </g>

      <!-- 7. O'NG QO'L VA OLTIN QIROLLIK ASOSI (ARM RIGHT & ROYAL SCEPTER) -->
      <g id="${p}armR" transform="translate(24, -112)">
        <circle cx="0" cy="0" r="15" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>
        <path d="M-12,0 L12,0 L10,75 L-10,75 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>
        <line x1="0" y1="5" x2="0" y2="70" stroke="url(#${p}goldGrad)" stroke-width="2"/>

        <g id="${p}forearmR" transform="translate(0, 75)">
          <circle cx="0" cy="0" r="11" fill="${velvetDark}" stroke="${goldDark}" stroke-width="1.5"/>
          <path d="M-9,0 L9,0 L7,70 L-7,70 Z" fill="url(#${p}velvetGrad)" stroke="${velvetDark}" stroke-width="2"/>

          <!-- Mo'ynali manjet -->
          <rect x="-11" y="55" width="22" height="12" rx="3" fill="url(#${p}ermineGrad)" stroke="${ermineDark}" stroke-width="1.5"/>

          <!-- O'ng kaft va Oltin Shohona Asos (Royal Scepter) -->
          <g id="${p}handR" transform="translate(0, 70)">
            <circle cx="0" cy="4" r="8.5" fill="${skin}" stroke="#c2410c" stroke-width="1.5"/>
            <!-- Oltin uzuk -->
            <circle cx="4" cy="5" r="2.5" fill="url(#${p}goldGrad)"/>

            <!-- QIROLLIK OLTIN ASOSI (ROYAL SCEPTER — Harakatlanadi) -->
            <g id="${p}propR" transform="translate(0, 8)">
              <!-- Asos uzun oltin tanasi (Gold Shaft, 130px) -->
              <line x1="0" y1="-85" x2="0" y2="55" stroke="url(#${p}goldGrad)" stroke-width="5" stroke-linecap="round"/>
              <line x1="0" y1="-85" x2="0" y2="55" stroke="${goldDark}" stroke-width="1.5"/>
              
              <!-- Asosning spiral oltin naqshlari -->
              <path d="M-2,-60 L2,-50 M-2,-30 L2,-20 M-2,0 L2,10 M-2,30 L2,40"
                    stroke="${goldLight}" stroke-width="2"/>

              <!-- Asosning pastki oltin cho'qqisi (Bottom Finial) -->
              <circle cx="0" cy="55" r="5" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.5"/>
              <circle cx="0" cy="55" r="2" fill="${gemRuby}"/>

              <!-- Asosning yuqori shohona qubbasi (Top Crown & Radiant Jewel) -->
              <circle cx="0" cy="-85" r="8" fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.8"/>

              <!-- Porlab turuvchi sehrli kristall shar (Radiant Crystal Orb with Glow) -->
              <circle cx="0" cy="-98" r="16" fill="url(#${p}scepterGlow)" pointer-events="none"/>
              <circle cx="0" cy="-98" r="9" fill="${gemRuby}" stroke="url(#${p}goldGrad)" stroke-width="2"/>
              <polygon points="0,-104 5,-98 0,-92 -5,-98" fill="#ffffff" opacity="0.75"/>

              <!-- Asos tepasidagi oltin qirollik toji va xoch (Top Mini Crown & Cross) -->
              <path d="M-8,-106 L-8,-114 L-4,-110 L0,-118 L4,-110 L8,-114 L8,-106 Z"
                    fill="url(#${p}goldGrad)" stroke="${goldDark}" stroke-width="1.5"/>
              <path d="M-3,-122 L3,-122 M0,-125 L0,-119" stroke="url(#${p}goldGrad)" stroke-width="2.2" stroke-linecap="round"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

/**
 * Qirol personajiga pozani qo'llash (DOM elementlarini transform qilish)
 */
export function applyKingPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'king_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${idPrefix}${id}`);

  const root = find('root');
  if (root && (pose.hx !== undefined || pose.hy !== undefined)) {
    root.setAttribute('transform', `translate(${pose.hx || 0}, ${pose.hy || 0})`);
  }

  const torso = find('torso');
  if (torso) {
    torso.setAttribute('transform', `translate(0, 0) rotate(${pose.torso || 0})`);
  }

  const cape = find('cape');
  if (cape) {
    cape.setAttribute('transform', `translate(-14, -118) rotate(${pose.cape || 0})`);
  }

  const head = find('head');
  if (head) {
    head.setAttribute('transform', `translate(0, -138) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(25, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const armL = find('armL');
  if (armL) armL.setAttribute('transform', `translate(-24, -112) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 75) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(24, -112) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 75) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 8) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-16, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(16, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

/**
 * Qirol (Shoh) personajini sahnada to'liq chizish
 */
export function drawKingCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `king_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getKingMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'king',
    'class': 'rigged-king-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = KING_PRESET_POSES[poseName] || KING_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyKingPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
