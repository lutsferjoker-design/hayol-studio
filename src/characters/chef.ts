// ============================================================================
// OSHPAZ (CHEF / MASTER COOK) — RIGGED CHARACTER
// ChatGPT universal arxetip bazasida yaratilgan:
// Baland oq oshpaz qalpoq (Toque Blanche), qizil bo'yinbog' (Neckerchief),
// Ikki qator tugmali oq oshpaz kurtkasi (Double-breasted Chef Coat),
// Qora fartuk (Apron), Qovurish tovasi (Frying Pan) va Kapgir/Cho'mich (Spatula).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface ChefPoseState extends HeroPoseState {
  pan?: number;
  spatula?: number;
}

export const CHEF_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Oshpazning xotirjam turishi (Chef Stand)
  stand: {
    hx: 0, hy: 0, torso: -2, head: 2, cape: 0,
    armL: 30, forearmL: -45,
    armR: -25, forearmR: -40, sword: 45,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 3,
  },

  // 2. Taomni tatib ko'rish (Taste the soup)
  taste: {
    hx: 0, hy: -5, torso: 8, head: -10, cape: 0,
    armL: -75, forearmL: -70,
    armR: 20, forearmR: -35, sword: 20,
    legL: 14, shinL: 10,
    legR: -14, shinR: 10,
    mouth: 6,
  },

  // 3. Qovurish va ovqatni irg'itish (Pan Sizzle & Flip)
  fry: {
    hx: 20, hy: -10, torso: 14, head: -8, cape: 0,
    armL: 20, forearmL: -30,
    armR: -55, forearmR: -25, sword: 85,
    legL: -20, shinL: 15,
    legR: 25, shinR: 20,
    mouth: 8,
  },

  // 4. "Bon Appétit!" — Taomni faxr bilan taqdim etish (Chef Presentation)
  serve: {
    hx: 0, hy: 0, torso: -6, head: 10, cape: 0,
    armL: -95, forearmL: -25,
    armR: -85, forearmR: -20, sword: 60,
    legL: 12, shinL: 8,
    legR: -12, shinR: 8,
    mouth: 10,
  },

  // 5. Oshxonada shoshilib yurish (Kitchen Walk)
  walk: {
    hx: 15, hy: 0, torso: 6, head: -3, cape: 0,
    armL: -35, forearmL: 15,
    armR: 35, forearmR: -30, sword: 45,
    legL: -30, shinL: 16,
    legR: 30, shinR: 28,
    mouth: 4,
  },
};

export const CHEF_OFFSETS = {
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

export function getChefMarkup(idPrefix: string = 'chef_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Oshpaz kiyimi oq gradienti -->
        <linearGradient id="${p}chefWhite" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>

        <!-- Qora fartuk gradienti -->
        <linearGradient id="${p}chefApron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Qizil bo'yinbog' (Neckerchief) -->
        <linearGradient id="${p}chefRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>

        <!-- Tova po'lati (Cast Iron Skillet) -->
        <linearGradient id="${p}chefPanSteel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="40%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Teri rangi -->
        <linearGradient id="${p}chefSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="60%" stop-color="#fdba74"/>
          <stop offset="100%" stop-color="#fb923c"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Qora oshpaz shimi va botinkasi) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L10,95 L-10,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>
        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#0f172a"/>
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-4 L12,-4 L24,12 L22,17 L-11,17 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-11" y="14" width="34" height="4" rx="1.5" fill="#18181b"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L10,95 L-10,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>
        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#0f172a"/>
          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-4 L12,-4 L24,12 L22,17 L-11,17 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-11" y="14" width="34" height="4" rx="1.5" fill="#18181b"/>
          </g>
        </g>
      </g>

      <!-- 3. TANA (GAVDA VA UNING ICHIDA BO'G'LANGAN QO'LLAR) -->
      <g id="${p}torso" transform="translate(0, 0)">
        
        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA: Kapgir/Cho'mich ushlagan) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="12" fill="url(#${p}chefWhite)" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="url(#${p}chefWhite)" stroke="#94a3b8" stroke-width="1.5"/>
          
          <!-- Chap tirsak -->
          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}chefWhite)" stroke="#cbd5e1" stroke-width="1.2"/>
            <!-- Qaytarma oq manjet -->
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}chefWhite)" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="-10" y="52" width="20" height="9" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
            
            <!-- Chap kaft -->
            <g id="${p}wristL" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}chefSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}chefSkin)"/>
              
              <!-- PROP: Oshxona cho'michi / Kapgiri (Kitchen Spatula/Ladle) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- Yog'och dasta -->
                <rect x="-2.5" y="-12" width="5" height="42" rx="2" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
                <!-- Po'lat kapgir qoshiq/qirg'ich qismi -->
                <path d="M-12,30 L12,30 L14,56 C14,64 -14,64 -14,56 Z" fill="url(#${p}chefPanSteel)" stroke="#0f172a" stroke-width="1.2"/>
                <line x1="-6" y1="36" x2="-6" y2="50" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/>
                <line x1="0" y1="36" x2="0" y2="50" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/>
                <line x1="6" y1="36" x2="6" y2="50" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA: OQ OSHPAZ KURTKASI (DOUBLE-BREASTED CHEF JACKET) -->
        <path d="M-28,-124 L28,-124 L26,12 L-26,12 Z" fill="url(#${p}chefWhite)" stroke="#94a3b8" stroke-width="1.8"/>
        
        <!-- Qizil bo'yinbog' (Red Neckerchief) -->
        <path d="M-14,-125 L0,-104 L14,-125 Z" fill="url(#${p}chefRed)" stroke="#7f1d1d" stroke-width="1.2"/>
        <path d="M-4,-105 L4,-105 L6,-88 L0,-82 L-6,-88 Z" fill="url(#${p}chefRed)"/>
        
        <!-- Oshpaz kurtkasi qaytarmasi va ikki qator qora tugmalari -->
        <path d="M-8,-120 L4,-55 L-4,12" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
        <!-- Tugmalar juftligi -->
        <circle cx="-10" cy="-90" r="2.8" fill="#0f172a"/><circle cx="10" cy="-90" r="2.8" fill="#0f172a"/>
        <circle cx="-10" cy="-68" r="2.8" fill="#0f172a"/><circle cx="10" cy="-68" r="2.8" fill="#0f172a"/>
        <circle cx="-10" cy="-46" r="2.8" fill="#0f172a"/><circle cx="10" cy="-46" r="2.8" fill="#0f172a"/>
        <circle cx="-10" cy="-24" r="2.8" fill="#0f172a"/><circle cx="10" cy="-24" r="2.8" fill="#0f172a"/>

        <!-- Qora oshpaz fartugi (Chef Apron) -->
        <path d="M-27,-28 L27,-28 L25,32 Q0,40 -25,32 Z" fill="url(#${p}chefApron)" stroke="#09090b" stroke-width="1.5"/>
        <!-- Fartuk cho'ntagi -->
        <path d="M-14,-12 L14,-12 L12,18 L-12,18 Z" fill="#0f172a" stroke="#475569" stroke-width="1"/>
        <line x1="0" y1="-12" x2="0" y2="18" stroke="#475569" stroke-width="1"/>
        <!-- Fartuk bog'ichi -->
        <rect x="-28" y="-30" width="56" height="5" rx="1.5" fill="#475569"/>

        <!-- 3c. BOSH VA MUKAMMAL OSHPAZ QALPOQ (TOQUE BLANCHE) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-9" y="-12" width="18" height="14" fill="url(#${p}chefSkin)"/>
          
          <!-- Do'mboq samimiy yuz -->
          <ellipse cx="0" cy="-35" rx="23" ry="24" fill="url(#${p}chefSkin)" stroke="#ea580c" stroke-width="0.8"/>
          <!-- Qizil yonoqlar -->
          <circle cx="-12" cy="-28" r="5" fill="#f87171" opacity="0.45"/>
          <circle cx="12" cy="-28" r="5" fill="#f87171" opacity="0.45"/>

          <!-- Quloqlar -->
          <ellipse cx="-23" cy="-34" rx="4.5" ry="6.5" fill="url(#${p}chefSkin)"/>
          <ellipse cx="23" cy="-34" rx="4.5" ry="6.5" fill="url(#${p}chefSkin)"/>

          <!-- Katta oshpazcha qayrilgan mo'ylov (French curled mustache) -->
          <path d="M0,-24 C-4,-24 -11,-30 -18,-24 C-24,-20 -20,-14 -16,-17 C-10,-20 -4,-18 0,-22 C4,-18 10,-20 16,-17 C20,-14 24,-20 18,-24 C11,-30 4,-24 0,-24 Z" fill="#3b2314" stroke="#1f1107" stroke-width="1"/>

          <!-- Shodmon ko'zlar -->
          <path d="M-14,-38 Q-9,-44 -4,-38" fill="none" stroke="#27272a" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M4,-38 Q9,-44 14,-38" fill="none" stroke="#27272a" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="-9" cy="-36" r="2.4" fill="#0f172a"/><circle cx="-8.2" cy="-37" r="0.8" fill="#ffffff"/>
          <circle cx="9" cy="-36" r="2.4" fill="#0f172a"/><circle cx="9.8" cy="-37" r="0.8" fill="#ffffff"/>

          <!-- Burun -->
          <ellipse cx="0" cy="-30" rx="4.2" ry="3.2" fill="#f97316" opacity="0.7"/>

          <!-- Harakatlanuvchi og'iz va tabassum (Jaw & Smile) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-8,-16 Q0,-10 8,-16 Q0,-4 -8,-16 Z" fill="#881337"/>
            <path d="M-6,-15 Q0,-12 6,-15" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- BALAND MUKAMMAL OSHPAZ QALPOQ (TOQUE BLANCHE) -->
          <g id="${p}hat" transform="translate(0, -56)">
            <!-- Qalpoq asosi / gardishi -->
            <path d="M-21,0 L21,0 L20,14 L-20,14 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="-20" y1="8" x2="20" y2="8" stroke="#cbd5e1" stroke-width="1"/>
            
            <!-- Baland bo'rtgan gumbaz va vertikal burmalar -->
            <path d="M-21,0 C-36,-20 -38,-50 -20,-72 C-6,-86 6,-86 20,-72 C38,-50 36,-20 21,0 Z" fill="url(#${p}chefWhite)" stroke="#94a3b8" stroke-width="1.8"/>
            <!-- Qatlamli burmalar -->
            <path d="M-14,-5 C-22,-30 -16,-62 -8,-76" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
            <path d="M-4,-5 C-8,-32 -4,-66 0,-80" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
            <path d="M6,-5 C12,-32 8,-66 4,-80" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
            <path d="M14,-5 C22,-30 16,-62 10,-76" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: Qovurish tovasi ushlagan) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="12" fill="url(#${p}chefWhite)" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="url(#${p}chefWhite)" stroke="#94a3b8" stroke-width="1.5"/>
          
          <!-- O'ng tirsak -->
          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}chefWhite)" stroke="#cbd5e1" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}chefWhite)" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="-10" y="52" width="20" height="9" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
            
            <!-- O'ng kaft -->
            <g id="${p}wristR" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}chefSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}chefSkin)"/>
              
              <!-- PROP: Qovurish tovasi (Cast Iron Frying Pan with fried food) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Qora po'lat dasta -->
                <rect x="-3" y="-14" width="6" height="38" rx="2.5" fill="#1e293b" stroke="#09090b" stroke-width="1"/>
                <circle cx="0" cy="-10" r="2" fill="#f8fafc"/>
                
                <!-- Tova doirasi va hoshiyasi -->
                <g transform="translate(0, 48)">
                  <circle cx="0" cy="0" r="26" fill="url(#${p}chefPanSteel)" stroke="#09090b" stroke-width="3"/>
                  <circle cx="0" cy="0" r="22" fill="#18181b"/>
                  
                  <!-- Qovurilayotgan mazali tuxum / taom -->
                  <ellipse cx="-2" cy="-2" rx="14" ry="11" fill="#f8fafc" opacity="0.95"/>
                  <circle cx="2" cy="-1" r="6" fill="#f59e0b"/>
                  <circle cx="3" cy="-2" r="2" fill="#fef3c7"/>
                  <circle cx="-5" cy="5" r="1.5" fill="#16a34a"/>
                  <circle cx="6" cy="4" r="1.2" fill="#dc2626"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyChefPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'chef_'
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

export function drawChefCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `chef_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getChefMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'chef',
    'class': 'rigged-chef-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = CHEF_PRESET_POSES[poseName] || CHEF_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyChefPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
