// ============================================================================
// MAXFIY DETEKTIV / POLITSIYA IZQUVARI (NOIR DETECTIVE) — RIGGED SKELETAL RIG
// Sherlok Xolmsdan tubdan farq qiluvchi zamonaviy / neo-noir qahramon:
// Tik yoqali to'q plash (Trench coat), charm to'pponcha kamari (Shoulder Holster),
// Ochiq bo'yinbog'li oq ko'ylak, qora Fedora shlyapasi va maxfiy aloqa quloqchini,
// Oltin Detektiv Nishoni / Guvohnomasi (Gold Shield Badge Wallet),
// Qizil muhrli maxfiy jinoyat ishi papkasi (Classified Case File Dossier).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface NoirDetectivePoseState extends HeroPoseState {
  badge?: number;
  dossier?: number;
}

export const NOIR_DETECTIVE_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Nishonni ko'rsatish ("Politsiya! Joyingizdan qimirlamang!" / Flash Gold Badge)
  badge: {
    hx: 0, hy: 0, torso: -4, head: 2, cape: 0,
    armL: 20, forearmL: -35,
    armR: -80, forearmR: -30, sword: 80,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 5,
  },

  // 2. Xotirjam kuzatish (Observant Stand)
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 0,
    armL: 25, forearmL: -40,
    armR: -25, forearmR: -45, sword: 35,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 2,
  },

  // 3. Jinoyat ishi faylini o'rganish (Reviewing Crime Case Dossier)
  investigate: {
    hx: 0, hy: 0, torso: 14, head: 16, cape: 0,
    armL: -55, forearmL: -85,
    armR: -35, forearmR: -75, sword: 20,
    legL: 12, shinL: 8,
    legR: -10, shinR: 8,
    mouth: 3,
  },

  // 4. Maxfiy quloqchin orqali shtabga xabar berish (Comms Check)
  comms: {
    hx: 0, hy: 0, torso: -2, head: -8, cape: 0,
    armL: -110, forearmL: -90,
    armR: 15, forearmR: -30, sword: 40,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 8,
  },

  // 5. Jinoyat joyiga qat'iy qadam tashlash (Crime Scene Walk)
  walk: {
    hx: 15, hy: 0, torso: 8, head: -3, cape: 0,
    armL: 35, forearmL: 15,
    armR: -45, forearmR: -30, sword: 55,
    legL: -28, shinL: 15,
    legR: 28, shinR: 30,
    mouth: 2,
  },

  // 6. Qattiq so'roq qilish ("Haqiqatni ayting!")
  interrogate: {
    hx: 10, hy: 0, torso: 12, head: -4, cape: 0,
    armL: -60, forearmL: -25,
    armR: -95, forearmR: -15, sword: 90,
    legL: 15, shinL: 10,
    legR: -15, shinR: 10,
    mouth: 14,
  },
};

export const NOIR_DETECTIVE_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 70],
  wristL: [0, 70],
  propL: [0, 15],
  armR: [24, -110],
  forearmR: [0, 70],
  wristR: [0, 70],
  propR: [0, 15],
  legL: [-16, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
  footR: [0, 95],
} as const;

export function getNoirDetectiveMarkup(idPrefix: string = 'noir_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Trench coat to'q ko'k-kulrang gradienti (Noir Coat) -->
        <linearGradient id="${p}trenchGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Oltin detektiv nishoni (Polished Gold Detective Shield Badge) -->
        <linearGradient id="${p}goldBadgeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="40%" stop-color="#f59e0b"/>
          <stop offset="70%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Charm g'ilof va kamar (Leather Shoulder Holster) -->
        <linearGradient id="${p}holsterLeather" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#582910"/>
          <stop offset="50%" stop-color="#3b1907"/>
          <stop offset="100%" stop-color="#240c03"/>
        </linearGradient>

        <!-- Qora charm xamyon (Badge Leather Wallet) -->
        <linearGradient id="${p}walletLeather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="50%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Jinoyat ishi papkasi (Manila Dossier Folder) -->
        <linearGradient id="${p}dossierGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="50%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>

        <!-- Teri rangi (Sog'lom, zamonaviy tergovchi) -->
        <linearGradient id="${p}detectiveSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="50%" stop-color="#fdba74"/>
          <stop offset="100%" stop-color="#fb923c"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Kostyum shimi va sayqallangan charm tufli) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L10,95 L-10,95 Z" fill="#0f172a" stroke="#020617" stroke-width="1.8"/>
        <line x1="0" y1="10" x2="0" y2="90" stroke="#1e293b" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="13" fill="#020617"/>
        
        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="#0f172a" stroke="#020617" stroke-width="1.8"/>
          <line x1="0" y1="10" x2="0" y2="85" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="10" fill="#020617"/>
          
          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Qora sayqallangan tufli (Polished black oxford shoe) -->
            <path d="M-11,-4 L12,-4 L25,12 L22,17 L-12,17 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-12" y="14" width="36" height="4" rx="1.5" fill="#18181b"/>
            <!-- Yaltirash (Specular shine) -->
            <path d="M-4,0 L12,0" stroke="#475569" stroke-width="1" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L10,95 L-10,95 Z" fill="#0f172a" stroke="#020617" stroke-width="1.8"/>
        <line x1="0" y1="10" x2="0" y2="90" stroke="#1e293b" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="13" fill="#020617"/>
        
        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="#0f172a" stroke="#020617" stroke-width="1.8"/>
          <line x1="0" y1="10" x2="0" y2="85" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="10" fill="#020617"/>
          
          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-4 L12,-4 L25,12 L22,17 L-12,17 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-12" y="14" width="36" height="4" rx="1.5" fill="#18181b"/>
            <path d="M-4,0 L12,0" stroke="#475569" stroke-width="1" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: TRENCH COAT, CHARM TO'PPONCHA G'ILOFI VA OQ KO'YLAK -->
      <g id="${p}torso" transform="translate(0, 0)">
        
        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA: Maxfiy Tergov Papkasi) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="12" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.5"/>
          
          <!-- Chap tirsak -->
          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="-9.5" y="50" width="19" height="9" rx="2" fill="#0f172a"/>
            <!-- Qora charm soat -->
            <rect x="-10.5" y="44" width="21" height="5" rx="1" fill="#18181b"/>
            <circle cx="0" cy="46.5" r="3.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.8"/>
            
            <!-- Chap kaft -->
            <g id="${p}wristL" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}detectiveSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}detectiveSkin)"/>
              
              <!-- PROP: JINOYAT ISHI PAPKASI (CLASSIFIED DOSSIER FILE WITH 'SECRET' STAMP) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- Papka orqa qatlami -->
                <rect x="-14" y="-5" width="28" height="38" rx="2" fill="url(#${p}dossierGrad)" stroke="#b45309" stroke-width="1.2"/>
                <!-- Papka ichidagi oq tergov varag'i (Crime report sheets) -->
                <rect x="-12" y="-1" width="24" height="32" rx="1" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
                <line x1="-9" y1="5" x2="6" y2="5" stroke="#64748b" stroke-width="1.2"/>
                <line x1="-9" y1="10" x2="9" y2="10" stroke="#94a3b8" stroke-width="1"/>
                <line x1="-9" y1="14" x2="7" y2="14" stroke="#94a3b8" stroke-width="1"/>
                <line x1="-9" y1="18" x2="8" y2="18" stroke="#94a3b8" stroke-width="1"/>
                <!-- Qizil "TOP SECRET" muhri (Red confidential stamp) -->
                <rect x="-7" y="22" width="16" height="7" rx="1" fill="none" stroke="#dc2626" stroke-width="1.2" transform="rotate(-12 1 25)"/>
                <text x="1" y="27" font-size="4" font-weight="900" fill="#dc2626" text-anchor="middle" transform="rotate(-12 1 25)" font-family="sans-serif">SECRET</text>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA: TRENCH COAT, CHARM HOLSTER VA OQ KO'YLAK -->
        <!-- Plash orqa qismi -->
        <path d="M-28,-124 L28,-124 L32,30 L-32,30 Z" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="2"/>
        
        <!-- Oq kostyumbop ko'ylak (White dress shirt) -->
        <polygon points="-11,-124 11,-124 0,-40" fill="#f8fafc"/>
        <!-- Bo'shatilgan qora galstuk (Loosened black tie) -->
        <polygon points="-3,-120 3,-120 4,-50 0,-42 -4,-50" fill="#0f172a"/>
        <line x1="-2" y1="-118" x2="2" y2="-118" stroke="#38bdf8" stroke-width="1"/>

        <!-- Charm to'pponcha kamari (Leather Shoulder Holster Harness) -->
        <g transform="translate(0, -90)">
          <!-- Ko'krakdan o'tgan charm tasmalar -->
          <line x1="-26" y1="-25" x2="18" y2="35" stroke="url(#${p}holsterLeather)" stroke-width="4"/>
          <line x1="26" y1="-25" x2="-18" y2="35" stroke="url(#${p}holsterLeather)" stroke-width="4"/>
          <!-- Metall xrom qisqichlar -->
          <circle cx="0" cy="5" r="4" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
          <!-- To'pponcha g'ilofi (Holster pouch on ribs) -->
          <g transform="translate(-18, 15) rotate(15)">
            <rect x="-6" y="-4" width="14" height="22" rx="3" fill="url(#${p}holsterLeather)" stroke="#240c03" stroke-width="1.2"/>
            <!-- To'pponchaning qora dasta uchi (Grip visible in holster) -->
            <path d="M-4,-4 L4,-12 L8,-8 L2,-2 Z" fill="#18181b" stroke="#09090b" stroke-width="1"/>
            <circle cx="5" cy="-8" r="1.5" fill="#94a3b8"/>
          </g>
        </g>

        <!-- Plashning tik yoqasi (Popped Trench Coat Collar) -->
        <path d="M-28,-124 L-12,-100 L-26,20 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M28,-124 L12,-100 L26,20 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>

        <!-- Qora plash kamari va metall to'qa (Belt with buckle) -->
        <rect x="-29" y="8" width="58" height="10" rx="1.5" fill="#0f172a"/>
        <rect x="-7" y="6" width="14" height="14" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
        <rect x="-3" y="9" width="6" height="8" rx="1" fill="#0f172a"/>

        <!-- 3c. BOSH, FEDORA SHLYAPASI VA SOQOL SOYASI -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-9" y="-12" width="18" height="15" fill="url(#${p}detectiveSkin)"/>
          
          <!-- Detektiv yuzi (Qat'iy o'tkir jag' chizig'i) -->
          <ellipse cx="0" cy="-35" rx="21" ry="23" fill="url(#${p}detectiveSkin)" stroke="#ea580c" stroke-width="0.8"/>
          
          <!-- Quloqlar va maxfiy aloqa naushnigi (Comms Earpiece) -->
          <ellipse cx="-21" cy="-34" rx="4" ry="6" fill="url(#${p}detectiveSkin)"/>
          <ellipse cx="21" cy="-34" rx="4" ry="6" fill="url(#${p}detectiveSkin)"/>
          <!-- Quloqdagi qora mikro-naushnik va spiral shaffof sim -->
          <circle cx="-21" cy="-34" r="2.5" fill="#0f172a"/>
          <path d="M-21,-32 Q-26,-22 -18,-15" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2 1" opacity="0.8"/>

          <!-- 5 o'clock shadow / Soqol soyasi (Stubble) -->
          <path d="M-14,-26 C-12,-14 0,-12 0,-12 C0,-12 12,-14 14,-26 C12,-18 0,-17 -14,-26 Z" fill="#78350f" opacity="0.25"/>

          <!-- Qat'iy qoshlar va sinchkov ko'zlar (Sharp observant eyes) -->
          <path d="M-15,-40 L-4,-37" stroke="#1c1917" stroke-width="3" stroke-linecap="round"/>
          <path d="M4,-37 L15,-40" stroke="#1c1917" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-9" cy="-35" r="2.4" fill="#0f172a"/><circle cx="-8.2" cy="-35.6" r="0.7" fill="#ffffff"/>
          <circle cx="9" cy="-35" r="2.4" fill="#0f172a"/><circle cx="9.8" cy="-35.6" r="0.7" fill="#ffffff"/>

          <!-- O'tkir burun -->
          <path d="M0,-37 L-2,-27 L3,-27" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Harakatlanuvchi og'iz (Jaw) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <line x1="-6" y1="-17" x2="6" y2="-17" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- QORA FEDORA SHLYAPASI (CLASSIC NOIR DETECTIVE FEDORA HAT) -->
          <g id="${p}hat" transform="translate(0, -46)">
            <!-- Shlyapaning keng egilgan gardishi (Curved Fedora Brim) -->
            <ellipse cx="0" cy="6" rx="34" ry="7" fill="#0f172a" stroke="#020617" stroke-width="1.5"/>
            <!-- Qoramtir shlyapa gumbazi va botiq tepasi (Creased Crown) -->
            <path d="M-20,6 C-22,-22 -12,-32 0,-28 C12,-32 22,-22 20,6 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-12,-20 Q0,-15 12,-20" fill="none" stroke="#0f172a" stroke-width="2"/>
            <!-- Shlyapaning qora atlas lentasi (Black Satin Hatband) -->
            <rect x="-20" y="0" width="40" height="6" fill="#020617"/>
            <line x1="-19" y1="3" x2="19" y2="3" stroke="#334155" stroke-width="0.8"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: Oltin Detektiv Nishonini Ko'rsatgan) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="12" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.5"/>
          
          <!-- O'ng tirsak -->
          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}trenchGrad)" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="-9.5" y="50" width="19" height="9" rx="2" fill="#0f172a"/>
            
            <!-- O'ng kaft -->
            <g id="${p}wristR" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}detectiveSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}detectiveSkin)"/>
              
              <!-- PROP: OLTIN DETEKTIV NISHONI (GOLD POLICE / DETECTIVE SHIELD BADGE IN FLIP WALLET) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Ochilgan charm xamyon (Bi-fold black leather badge case) -->
                <rect x="-14" y="-12" width="28" height="42" rx="3" fill="url(#${p}walletLeather)" stroke="#000000" stroke-width="1.5"/>
                <!-- Xamyon bukilgan o'rta chizig'i -->
                <line x1="-14" y1="9" x2="14" y2="9" stroke="#3f3f46" stroke-width="1.5"/>

                <!-- 1. YUQORI QISM: OLTIN DETEKTIV QALQON NISHONI (Gold Star Shield Badge) -->
                <g transform="translate(0, -1)">
                  <!-- Qalqon shakli -->
                  <path d="M0,-8 L8,-4 L8,3 Q8,8 0,11 Q-8,8 -8,3 L-8,-4 Z" fill="url(#${p}goldBadgeGrad)" stroke="#78350f" stroke-width="1"/>
                  <!-- Nishon markazidagi yulduzcha (7-point star emblem) -->
                  <polygon points="0,-4 1.5,-1 4,-1 2,1 3,4 0,2 -3,4 -2,1 -4,-1 -1.5,-1" fill="#fef08a"/>
                  <circle cx="0" cy="0.5" r="2" fill="#78350f"/>
                  <!-- Moviy lenta "POLICE / DETECTIVE" -->
                  <rect x="-6" y="5" width="12" height="2.5" rx="0.5" fill="#1d4ed8"/>
                </g>

                <!-- 2. PASTKI QISM: FOTOSURATLI GUVOXNOMA (Laminated ID Credential) -->
                <g transform="translate(0, 24)">
                  <!-- Guvohnoma foni -->
                  <rect x="-11" y="-12" width="22" height="18" rx="1.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
                  <!-- Detektiv fotosurati simulyatsiyasi -->
                  <rect x="-9" y="-10" width="7" height="9" fill="#1e293b"/>
                  <circle cx="-5.5" cy="-7" r="2" fill="#fed7aa"/>
                  <path d="M-8,-2 Q-5.5,-4 -3,-2" fill="#0f172a"/>
                  <!-- Matn chiziqlari va muhr -->
                  <line x1="0" y1="-9" x2="8" y2="-9" stroke="#1e3a8a" stroke-width="1.2"/>
                  <line x1="0" y1="-6" x2="7" y2="-6" stroke="#64748b" stroke-width="0.8"/>
                  <line x1="0" y1="-3" x2="8" y2="-3" stroke="#64748b" stroke-width="0.8"/>
                  <!-- Rasmiy gologramma muhri (Holographic seal) -->
                  <circle cx="5" cy="2" r="2.5" fill="#38bdf8" opacity="0.8"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyNoirDetectivePose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'noir_'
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

  const head = find('head');
  if (head) {
    head.setAttribute('transform', `translate(0, -135) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(25, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const armL = find('armL');
  if (armL) armL.setAttribute('transform', `translate(-24, -110) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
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

export function drawNoirDetectiveCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `noir_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getNoirDetectiveMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'noir_detective',
    'class': 'rigged-noir-detective-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'badge';
  const basePose = NOIR_DETECTIVE_PRESET_POSES[poseName] || NOIR_DETECTIVE_PRESET_POSES.badge;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyNoirDetectivePose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
