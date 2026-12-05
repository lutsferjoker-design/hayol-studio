// ============================================================================
// SUPERMAN (SUPERMEN) — RIGGED SKELETAL HERO
// Qahramonlar sarvari:
// Yorqin ko'k kostyum, qizil plash, ko'krakdagi mashhur "S" gerbi,
// Qizil etiklar, sariq kamar, peshonadagi o'ziga xos kokil (S-curl)
// Va lazer ko'zlar / uchish qobiliyati.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const SUPERMAN_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Qahramonona viqor bilan turish (Heroic stance with fists on hips)
  stand: {
    hx: 0, hy: 0, torso: 3, head: -2, cape: 8,
    armL: 35, forearmL: -85,
    armR: -35, forearmR: -85, sword: 0,
    legL: 10, shinL: 4,
    legR: -10, shinR: 4,
    mouth: 2,
  },

  // 2. Parvoz / Uchar holat (Flying forward with fist high)
  fly: {
    hx: 20, hy: -40, torso: -60, head: 55, cape: 45,
    armL: -160, forearmL: 10,
    armR: -160, forearmR: 10, sword: 0,
    legL: 65, shinL: -15,
    legR: 70, shinR: -10,
    mouth: 5,
  },

  // 3. Super Musht / Zarba (Super Punch forward)
  punch: {
    hx: 15, hy: 0, torso: 18, head: -10, cape: -25,
    armL: 45, forearmL: -60,
    armR: -110, forearmR: 15, sword: 20,
    legL: -30, shinL: 25,
    legR: 25, shinR: 15,
    mouth: 14,
  },

  // 4. Lazer Nigoh (Heat Vision blast)
  laser: {
    hx: 0, hy: -10, torso: -8, head: 5, cape: 15,
    armL: 20, forearmL: -45,
    armR: -20, forearmR: -45, sword: 0,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 18,
  },

  // 5. Quvvat namoyishi (Chest out, cape fluttering)
  power: {
    hx: 0, hy: -5, torso: -5, head: -5, cape: 35,
    armL: -80, forearmL: -70,
    armR: -80, forearmR: -70, sword: 0,
    legL: 14, shinL: 8,
    legR: -14, shinR: 8,
    mouth: 8,
  },

  // 6. Yurish (Strolling confidently)
  walk: {
    hx: 10, hy: 0, torso: 6, head: -2, cape: 18,
    armL: 30, forearmL: -20,
    armR: -30, forearmR: -30, sword: 0,
    legL: -25, shinL: 16,
    legR: 25, shinR: 25,
    mouth: 3,
  },
};

export function getSupermanMarkup(idPrefix: string = 'sm_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Supermen ko'k kostyum gradienti (Deep Royal Blue) -->
        <linearGradient id="${p}suitGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2563eb"/>
          <stop offset="50%" stop-color="#1d4ed8"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>

        <!-- Qizil plash va etiklar gradienti (Crimson Red) -->
        <linearGradient id="${p}capeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="60%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>

        <!-- Oltin kamar gradienti -->
        <linearGradient id="${p}goldGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>

        <!-- Lazer ko'z nuri (Laser Eye Glow) -->
        <linearGradient id="${p}laserGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="30%" stop-color="#fca5a5"/>
          <stop offset="70%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#991b1b" stop-opacity="0"/>
        </linearGradient>

        <!-- Teri rangi -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="60%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fba16c"/>
        </linearGradient>
      </defs>

      <!-- 0. QIZIL PLASH (GAVDA ORQASIDA HILPIRAYDI) -->
      <g id="${p}cape" transform="translate(0, -115)">
        <path d="M-22,0 L22,0 L36,190 L-36,190 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.8"/>
        <!-- Plash burmalari va yorug'lik -->
        <path d="M-12,0 L-18,190" stroke="#f87171" stroke-width="1.2" opacity="0.4"/>
        <path d="M0,0 L0,190" stroke="#7f1d1d" stroke-width="1.5"/>
        <path d="M12,0 L18,190" stroke="#f87171" stroke-width="1.2" opacity="0.4"/>
      </g>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#172554"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.8"/>
          <!-- Qizil charm etik qo'nji (Red super boot cuff) -->
          <path d="M-9.5,35 L0,28 L9.5,35 L8.5,95 L-8.5,95 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="#172554"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#7f1d1d"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#172554"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.8"/>
          <path d="M-9.5,35 L0,28 L9.5,35 L8.5,95 L-8.5,95 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="#172554"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#7f1d1d"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: MUSKULDOR KO'K KOSTUYM, S-SHIELD VA OLTIN KAMAR -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.5"/>

            <g id="${p}wristL" transform="translate(0, 65)">
              <!-- Musht (Fist) -->
              <circle cx="0" cy="0" r="8" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="0.8"/>
            </g>
          </g>
        </g>

        <!-- Torso asosi -->
        <path d="M-28,-120 L28,-120 L24,10 L-24,10 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="2"/>
        <!-- Ko'krak mushaklari bo'rtmalari (Pectoral muscle lines) -->
        <path d="M-22,-75 Q-10,-65 0,-75 Q10,-65 22,-75" fill="none" stroke="#172554" stroke-width="1.5"/>
        <line x1="0" y1="-75" x2="0" y2="-10" stroke="#172554" stroke-width="1.5"/>

        <!-- AFSONAVIY S-SHIELD GERBI (SUPERMAN S-LOGO) -->
        <g transform="translate(0, -85) scale(0.95)">
          <!-- Sariq romb-qalqon asosi -->
          <polygon points="0,-24 24,-12 18,18 0,26 -18,18 -24,-12" fill="url(#${p}goldGrad)" stroke="#dc2626" stroke-width="3"/>
          <!-- Qizil "S" belgisi -->
          <path d="M-12,-16 L12,-16 L16,-7 L4,-7 Q0,-12 -8,-10 Q-12,-8 -6,-3 L4,2 Q14,6 10,17 L-14,17 L-17,7 L-5,7 Q-1,11 7,9 Q11,7 6,2 L-4,-3 Q-14,-7 -12,-16 Z" fill="#dc2626"/>
        </g>

        <!-- Sariq kamar va qizil trusik qismi -->
        <path d="M-24,0 L24,0 L18,15 L-18,15 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.5"/>
        <rect x="-24" y="-5" width="48" height="7" rx="1.5" fill="url(#${p}goldGrad)" stroke="#ca8a04" stroke-width="1"/>
        <rect x="-4" y="-6" width="8" height="9" rx="1.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>

        <!-- 3c. BOSH, QAT'IY JAG' VA S-KOKIL (S-CURL HAIR) -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="-12" width="16" height="15" fill="url(#${p}skinGrad)"/>

          <!-- Qahramon yuzi (Kvadrat baquvvat jag') -->
          <path d="M-19,-45 L19,-45 L17,-18 L9,-8 L-9,-8 L-17,-18 Z" fill="url(#${p}skinGrad)" stroke="#ea580c" stroke-width="0.8"/>
          <!-- Jag' chuqurchasi -->
          <circle cx="0" cy="-12" r="1.5" fill="#ea580c" opacity="0.6"/>

          <ellipse cx="-19" cy="-32" rx="3.5" ry="5.5" fill="url(#${p}skinGrad)"/>
          <ellipse cx="19" cy="-32" rx="3.5" ry="5.5" fill="url(#${p}skinGrad)"/>

          <!-- Qat'iy qoshlar -->
          <path d="M-14,-38 L-4,-37" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M4,-37 L14,-38" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Moviy ko'zlar (Yoki lazer nurlanishi) -->
          <circle cx="-8" cy="-33" r="2.8" fill="#0284c7"/><circle cx="-7.5" cy="-34" r="1" fill="#ffffff"/>
          <circle cx="8" cy="-33" r="2.8" fill="#0284c7"/><circle cx="8.5" cy="-34" r="1" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M0,-34 L-1.5,-25 L2,-25" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Harakatlanuvchi og'iz -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-6,-18 Q0,-14 6,-18" fill="none" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- Qora qalin soch va peshonadagi S-shaklidagi kokil -->
          <g transform="translate(0, -42)">
            <path d="M-21,6 C-24,-24 24,-24 21,6 C16,-2 8,-4 0,-4 C-8,-4 -16,-2 -21,6 Z" fill="#0f172a"/>
            <!-- Moviy tovlanishlar -->
            <path d="M-15,-10 Q0,-18 15,-10" stroke="#3b82f6" stroke-width="1.5" fill="none"/>
            <!-- Mashhur S-kokil (Iconic forehead spitcurl) -->
            <path d="M-2,6 Q4,12 1,18 Q-3,22 2,24" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
          </g>
        </g>

        <!-- O'ng qo'l -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}suitGrad)" stroke="#172554" stroke-width="1.5"/>

            <g id="${p}wristR" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="8" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="0.8"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applySupermanPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'sm_'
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
    cape.setAttribute('transform', `translate(0, -115) rotate(${pose.cape || 0})`);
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
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 65) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 65) rotate(${pose.forearmR || 0})`);

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-15, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(15, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

export function drawSupermanCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `sm_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getSupermanMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'superman',
    'class': 'rigged-superman-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = SUPERMAN_PRESET_POSES[poseName] || SUPERMAN_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applySupermanPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
