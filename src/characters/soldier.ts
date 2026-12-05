// ============================================================================
// ASKAR (SOLDIER / MODERN TACTICAL WARRIOR) — RIGGED CHARACTER
// Gemini universal arxetip bazasida yaratilgan:
// Protsedural adjustColor soya tizimi, Taktik harbiy kaska (Kevlar Helmet),
// Zirhli nimcha (Tactical Plate Carrier Vest) va patron cho'ntaklari,
// Taktik tizzabandlar, Miltiq / Avtomat (Assault Rifle M4) va Ratsiya (Radio).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

function adjustColor(hex: string, amount: number): string {
  const cleanHex = hex.replace('#', '');
  if (!/^[0-9A-Fa-f]{6}$/.test(cleanHex)) return hex;
  const num = parseInt(cleanHex, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export const SOLDIER_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Harbiylarcha tik turish ("Tik tur!" / Attention)
  stand: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 0,
    armL: 15, forearmL: -20,
    armR: -25, forearmR: -45, sword: 65,
    legL: 8, shinL: 4,
    legR: -8, shinR: 4,
    mouth: 1,
  },

  // 2. Nishonga olish (Aim with Assault Rifle)
  aim: {
    hx: 25, hy: 5, torso: 12, head: -8, cape: 0,
    armL: -55, forearmL: -60,
    armR: -75, forearmR: -40, sword: 95,
    legL: -25, shinL: 18,
    legR: 28, shinR: 24,
    mouth: 2,
  },

  // 3. Ehtiyotkorlik bilan razvedka / patrul (Tactical Patrol)
  patrol: {
    hx: 15, hy: 0, torso: 8, head: 4, cape: 0,
    armL: -30, forearmL: 10,
    armR: -10, forearmR: -35, sword: 50,
    legL: -32, shinL: 20,
    legR: 32, shinR: 30,
    mouth: 2,
  },

  // 4. Harbiycha salom berish (Military Salute)
  salute: {
    hx: 0, hy: 0, torso: -2, head: 2, cape: 0,
    armL: 10, forearmL: -10,
    armR: -125, forearmR: -85, sword: 15,
    legL: 5, shinL: 4,
    legR: -5, shinR: 4,
    mouth: 1,
  },

  // 5. Hujumga chorlash / Olg'a! (Charge / Cover Me)
  charge: {
    hx: 35, hy: -10, torso: 20, head: -10, cape: 0,
    armL: -85, forearmL: -30,
    armR: -45, forearmR: 15, sword: 120,
    legL: 45, shinL: 25,
    legR: -45, shinR: 45,
    mouth: 6,
  },
};

export function getSoldierMarkup(idPrefix: string = 'soldier_'): string {
  const p = idPrefix;

  // Protsedural ranglar (Tactical Olive Camo Palette)
  const camoGreen = '#3f4f34';
  const camoDark = '#232f1e';
  const camoLight = '#556b46';
  const vestColor = '#2b3824';
  const skin = '#c8956e';
  const skinShadow = adjustColor(skin, -35);
  const steel = '#334155';
  const steelDark = '#0f172a';

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Taktik kaska va zirh nimchasi gradienti -->
        <linearGradient id="${p}camoVestGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${camoLight}"/>
          <stop offset="50%" stop-color="${camoGreen}"/>
          <stop offset="100%" stop-color="${camoDark}"/>
        </linearGradient>

        <linearGradient id="${p}steelGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${steel}"/>
          <stop offset="100%" stop-color="${steelDark}"/>
        </linearGradient>

        <!-- Yuz terisi gradienti -->
        <linearGradient id="${p}soldierSkinGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${skin}"/>
          <stop offset="100%" stop-color="${skinShadow}"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Kamuflyaj shim, taktik tizzaband va harbiy etik) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
        <circle cx="0" cy="0" r="13" fill="${camoDark}"/>
        
        <!-- Taktik cho'ntak -->
        <rect x="-13" y="32" width="6" height="24" rx="2" fill="${vestColor}" stroke="${camoDark}" stroke-width="1"/>

        <!-- Chap boldir / tizza -->
        <g id="${p}shinL" transform="translate(0, 95)">
          <!-- Tizza qismi va Taktik tizzaband (Knee Pad) -->
          <circle cx="0" cy="0" r="11" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.5"/>
          <rect x="-9" y="-6" width="18" height="15" rx="4" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>
          <line x1="-8" y1="1" x2="8" y2="1" stroke="#3f3f46" stroke-width="1.5"/>

          <path d="M-10,10 L10,10 L8,95 L-8,95 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
          
          <!-- Harbiy og'ir etik (Combat Boots) -->
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-4 L12,-4 L25,12 L22,18 L-11,18 Z" fill="#1c1917" stroke="#09090b" stroke-width="1.8"/>
            <rect x="-11" y="15" width="35" height="4.5" rx="1.5" fill="#0c0a09"/>
            <!-- Bog'ichlar -->
            <line x1="3" y1="2" x2="10" y2="2" stroke="#44403c" stroke-width="1.5"/>
            <line x1="5" y1="6" x2="13" y2="6" stroke="#44403c" stroke-width="1.5"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
        <circle cx="0" cy="0" r="13" fill="${camoDark}"/>
        <rect x="7" y="32" width="6" height="24" rx="2" fill="${vestColor}" stroke="${camoDark}" stroke-width="1"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <circle cx="0" cy="0" r="11" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.5"/>
          <rect x="-9" y="-6" width="18" height="15" rx="4" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>
          <line x1="-8" y1="1" x2="8" y2="1" stroke="#3f3f46" stroke-width="1.5"/>

          <path d="M-10,10 L10,10 L8,95 L-8,95 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
          
          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-4 L12,-4 L25,12 L22,18 L-11,18 Z" fill="#1c1917" stroke="#09090b" stroke-width="1.8"/>
            <rect x="-11" y="15" width="35" height="4.5" rx="1.5" fill="#0c0a09"/>
            <line x1="3" y1="2" x2="10" y2="2" stroke="#44403c" stroke-width="1.5"/>
            <line x1="5" y1="6" x2="13" y2="6" stroke="#44403c" stroke-width="1.5"/>
          </g>
        </g>
      </g>

      <!-- 3. TANA (GAVDA VA UNING ICHIDA BO'G'LANGAN QO'LLAR) -->
      <g id="${p}torso" transform="translate(0, 0)">
        
        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA: Taktik qo'lqop va ratsiya/ushlagich) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.8"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
          
          <!-- Chap tirsak -->
          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.5"/>
            <!-- Tirsakband (Elbow pad) -->
            <rect x="-7" y="-5" width="14" height="12" rx="3" fill="#18181b"/>
            <path d="M-9,8 L9,8 L8,65 L-8,65 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.8"/>
            
            <!-- Chap taktik qo'lqop (Tactical Glove) -->
            <g id="${p}wristL" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="#27272a"/>
              <rect x="-5" y="-2" width="10" height="16" rx="4" fill="#27272a" stroke="#09090b" stroke-width="1"/>
              <!-- PROP: Harbiy Taktik Ratsiya (Walkie-Talkie Radio) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <rect x="-4" y="0" width="8" height="20" rx="2" fill="#09090b"/>
                <line x1="-2" y1="0" x2="-2" y2="-16" stroke="#18181b" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="1" cy="6" r="2" fill="#22c55e"/>
                <line x1="-3" y1="12" x2="3" y2="12" stroke="#3f3f46" stroke-width="1"/>
                <line x1="-3" y1="15" x2="3" y2="15" stroke="#3f3f46" stroke-width="1"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA: ZIRHLI HARBIY NIMCHA (TACTICAL BODY ARMOR & POUCHES) -->
        <path d="M-28,-124 L28,-124 L25,12 L-25,12 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
        
        <!-- Zirhli nimcha (MOLLE Tactical Plate Carrier) -->
        <path d="M-26,-115 L26,-115 L23,-15 L-23,-15 Z" fill="url(#${p}camoVestGrad)" stroke="${camoDark}" stroke-width="2.5"/>
        
        <!-- Yelkaga tushgan mustahkam tasmalar -->
        <rect x="-24" y="-124" width="8" height="26" fill="#1c1917" stroke="#09090b" stroke-width="1"/>
        <rect x="16" y="-124" width="8" height="26" fill="#1c1917" stroke="#09090b" stroke-width="1"/>
        
        <!-- MOLLE patron cho'ntaklari (Ammo Pouches) -->
        <rect x="-20" y="-80" width="11" height="22" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>
        <rect x="-6" y="-80" width="12" height="22" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>
        <rect x="9" y="-80" width="11" height="22" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>
        <!-- Cho'ntak tugmalari / Velcro -->
        <line x1="-18" y1="-74" x2="-11" y2="-74" stroke="#52525b" stroke-width="1.2"/>
        <line x1="-4" y1="-74" x2="4" y2="-74" stroke="#52525b" stroke-width="1.2"/>
        <line x1="11" y1="-74" x2="18" y2="-74" stroke="#52525b" stroke-width="1.2"/>

        <!-- Taktik kamar (Duty Belt with buckle) -->
        <rect x="-27" y="-16" width="54" height="14" rx="2" fill="#1c1917" stroke="#09090b" stroke-width="1.8"/>
        <rect x="-5" y="-16" width="10" height="14" fill="#3f3f46" stroke="#09090b" stroke-width="1.2"/>
        <circle cx="14" cy="-9" r="4" fill="#18181b"/>

        <!-- 3c. BOSH VA TAKTIK HARBIY KASKA (KEVLAR HELMET & GOGGLES) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin va himoya yoqasi -->
          <rect x="-9" y="-12" width="18" height="14" fill="url(#${p}soldierSkinGrad)"/>
          
          <!-- Qat'iy askar yuzi -->
          <ellipse cx="0" cy="-35" rx="21" ry="23" fill="url(#${p}soldierSkinGrad)" stroke="#9a3412" stroke-width="0.8"/>
          
          <!-- Yuzdagi yashil kamuflyaj chiziqlari (Camo Face Paint) -->
          <path d="M-15,-32 Q-8,-36 -2,-30" fill="none" stroke="${camoDark}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
          <path d="M4,-28 Q11,-34 16,-30" fill="none" stroke="${camoDark}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>

          <!-- Quloqlar va ratsiya naushnigi (Comms Headset) -->
          <ellipse cx="-21" cy="-34" rx="4" ry="6" fill="url(#${p}soldierSkinGrad)"/>
          <ellipse cx="21" cy="-34" rx="4" ry="6" fill="url(#${p}soldierSkinGrad)"/>
          <!-- Taktik naushnik -->
          <rect x="-25" y="-39" width="6" height="11" rx="2" fill="#09090b"/>
          <rect x="19" y="-39" width="6" height="11" rx="2" fill="#09090b"/>
          <path d="M-21,-40 Q0,-55 21,-40" fill="none" stroke="#09090b" stroke-width="2"/>

          <!-- Jiddiy askar qoshlari va ko'zlari -->
          <path d="M-15,-40 L-4,-37" stroke="#18181b" stroke-width="3" stroke-linecap="round"/>
          <path d="M4,-37 L15,-40" stroke="#18181b" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-9" cy="-35" r="2.2" fill="#0f172a"/><circle cx="-8.2" cy="-35.6" r="0.6" fill="#ffffff"/>
          <circle cx="9" cy="-35" r="2.2" fill="#0f172a"/><circle cx="9.8" cy="-35.6" r="0.6" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M-1,-37 L-2,-27 L3,-27" fill="none" stroke="#7c2d12" stroke-width="1.2" stroke-linecap="round"/>

          <!-- Jag' va qat'iy og'iz chizig'i -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <line x1="-6" y1="-17" x2="6" y2="-17" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
            <!-- Kaska jag' osti kamari (Chin strap) -->
            <path d="M-20,-34 Q-12,-10 0,-10 Q12,-10 20,-34" fill="none" stroke="#18181b" stroke-width="1.8"/>
            <rect x="-4" y="-12" width="8" height="4" rx="1" fill="#27272a"/>
          </g>

          <!-- TAKTIK HARBIY KASKA (KEVLAR HELMET WITH NVG MOUNT & GOGGLES) -->
          <g id="${p}hat" transform="translate(0, -42)">
            <!-- Kaska gumbazi -->
            <path d="M-25,-12 C-26,-42 26,-42 25,-12 L22,0 L-22,0 Z" fill="url(#${p}camoVestGrad)" stroke="${camoDark}" stroke-width="2.2"/>
            <path d="M-24,0 L24,0" stroke="${camoDark}" stroke-width="3"/>

            <!-- Peshonadagi Tungi ko'rish moslamasi o'rni (NVG Shroud) -->
            <rect x="-5" y="-24" width="10" height="9" rx="1.5" fill="#18181b" stroke="#3f3f46" stroke-width="1"/>
            <circle cx="0" cy="-20" r="2" fill="#09090b"/>

            <!-- Kaska ustidagi taktik ko'zoynak (Tactical Ballistic Goggles) -->
            <g transform="translate(0, -12)">
              <!-- Elastik tasmalar -->
              <path d="M-25,0 L-18,0 M18,0 L25,0" stroke="#09090b" stroke-width="3"/>
              <!-- Ko'zoynak linzalari (Dark reflective tint) -->
              <path d="M-18,-4 L18,-4 L16,5 Q0,7 -16,5 Z" fill="#0f172a" stroke="#27272a" stroke-width="1.5"/>
              <path d="M-14,-2 L-4,-2 L-6,3 L-13,3 Z" fill="#38bdf8" opacity="0.65"/>
              <path d="M4,-2 L14,-2 L13,3 L6,3 Z" fill="#38bdf8" opacity="0.65"/>
            </g>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: Miltiq / Avtomat ushlagan) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.8"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="2"/>
          
          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.5"/>
            <rect x="-7" y="-5" width="14" height="12" rx="3" fill="#18181b"/>
            <path d="M-9,8 L9,8 L8,65 L-8,65 Z" fill="${camoGreen}" stroke="${camoDark}" stroke-width="1.8"/>
            
            <g id="${p}wristR" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="#27272a"/>
              <rect x="-5" y="-2" width="10" height="16" rx="4" fill="#27272a" stroke="#09090b" stroke-width="1"/>
              
              <!-- PROP: Taktik Harbiy Avtomat Miltiq (Tactical Assault Rifle M4) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Qurol korpusi -->
                <rect x="-4" y="-12" width="8" height="22" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1"/>
                <!-- Uzun stvol va alangani so'ndirgich (Barrel & Muzzle) -->
                <rect x="-2.5" y="10" width="5" height="65" rx="1.5" fill="url(#${p}steelGrad)" stroke="#09090b" stroke-width="1"/>
                <rect x="-4" y="70" width="8" height="8" rx="1" fill="#09090b"/>
                <!-- Nishongoh (Front & Rear sights) -->
                <rect x="-1" y="65" width="2" height="6" fill="#38bdf8"/>
                <rect x="-3" y="16" width="6" height="5" fill="#18181b"/>
                <!-- O'qdon (Curved Banana Magazine) -->
                <path d="M-2,14 C-10,24 -8,36 -2,42 L2,40 C-3,34 -4,24 2,14 Z" fill="#27272a" stroke="#09090b" stroke-width="1"/>
                <!-- Qo'ndoq (Tactical Crane Stock) -->
                <rect x="-3.5" y="-30" width="7" height="18" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1"/>
                <rect x="-5" y="-32" width="10" height="6" rx="1" fill="#27272a"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applySoldierPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'soldier_'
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

export function drawSoldierCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `soldier_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getSoldierMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'soldier',
    'class': 'rigged-soldier-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = SOLDIER_PRESET_POSES[poseName] || SOLDIER_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applySoldierPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
