// ============================================================================
// SAMURAI (SAMURAY) — PRO RIGGED SKELETAL HERO
// Qadimgi yapon ritsari / Ronin:
// Qizil va oltin laklangan O-Yoroi zirhi, shoxli Kabuto jangovar dubulg'asi,
// Yuzdagi dahshatli temir Menpo jang niqobi (oltin tishlar bilan),
// Yelkada katta Sode himoya qalqonlari va tizzani himoyalovchi Kusazuri yubkasi,
// Egri o'tkir Katana qilichi (ajdaho Tsuba bilan) va epik jangovar pozalar.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const SAMURAI_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 3, head: -3, cape: 5,
    armL: 20, forearmL: -30,
    armR: -22, forearmR: -35, sword: 55,
    legL: 14, shinL: 6,
    legR: -14, shinR: 6,
    mouth: 0,
  },
  iai_slash: {
    hx: 25, hy: 15, torso: 25, head: -15, cape: -35,
    armL: -50, forearmL: -45,
    armR: 45, forearmR: -40, sword: -125,
    legL: -45, shinL: 60,
    legR: 35, shinR: 40,
    mouth: 5,
  },
  two_handed_guard: {
    hx: 0, hy: 0, torso: -10, head: 5, cape: 15,
    armL: -65, forearmL: -75,
    armR: -85, forearmR: -35, sword: -45,
    legL: -25, shinL: 25,
    legR: 25, shinR: 15,
    mouth: 0,
  },
  deflect: {
    hx: -15, hy: 5, torso: -15, head: 10, cape: 30,
    armL: 40, forearmL: -45,
    armR: -110, forearmR: -60, sword: 85,
    legL: 35, shinL: 30,
    legR: -30, shinR: 25,
    mouth: 0,
  },
  crouch_ready: {
    hx: 0, hy: 35, torso: 30, head: -20, cape: 10,
    armL: -35, forearmL: -60,
    armR: 20, forearmR: -50, sword: 40,
    legL: -55, shinL: 75,
    legR: 40, shinR: 65,
    mouth: 0,
  },
  walk: {
    hx: 15, hy: 0, torso: 8, head: -4, cape: 10,
    armL: 25, forearmL: -15,
    armR: -25, forearmR: -25, sword: 45,
    legL: -26, shinL: 18,
    legR: 26, shinR: 22,
    mouth: 0,
  },
};

export function getSamuraiMarkup(idPrefix: string = 'sam_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Qizil laklangan zirh gradienti (Crimson Lacquer O-Yoroi) -->
        <linearGradient id="${p}armorGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="45%" stop-color="#b91c1c"/>
          <stop offset="100%" stop-color="#450a0a"/>
        </linearGradient>

        <!-- Oltin Kuwagata shoxlari va naqshlar gradienti -->
        <linearGradient id="${p}goldGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#854d0e"/>
        </linearGradient>

        <!-- Po'lat Katana tig'i gradienti -->
        <linearGradient id="${p}bladeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#f1f5f9"/>
          <stop offset="70%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>

        <!-- Qora temir Menpo niqobi -->
        <linearGradient id="${p}ironGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
      </defs>

      <!-- 0. ZIRH ORQA MATOSI (HAKAMA / JINBAORI) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-28,45 -38,150 Q-15,160 10,150 Q5,45 0,0 Z" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="1.5"/>
        <line x1="-12" y1="0" x2="-22" y2="145" stroke="#fde047" stroke-width="1.2" opacity="0.6"/>
      </g>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.8"/>
        <!-- Suneate tizza zirh plastinkasi (Lacquered plates) -->
        <rect x="-9" y="35" width="18" height="20" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
        <circle cx="0" cy="0" r="11" fill="#09090b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.8"/>
          <!-- Boldir temir zirhi (Suneate Greaves) -->
          <rect x="-10" y="25" width="20" height="68" rx="3" fill="url(#${p}armorGrad)" stroke="#09090b" stroke-width="1.5"/>
          <line x1="-8" y1="42" x2="8" y2="42" stroke="#fde047" stroke-width="1"/>
          <line x1="-8" y1="60" x2="8" y2="60" stroke="#fde047" stroke-width="1"/>
          <line x1="-8" y1="78" x2="8" y2="78" stroke="#fde047" stroke-width="1"/>
          <circle cx="0" cy="0" r="9" fill="#09090b"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-11,-2 L11,-2 L24,14 L18,18 L-12,18 Z" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
            <!-- Waraji somon shippak bog'ichlari -->
            <line x1="-6" y1="2" x2="14" y2="14" stroke="#ca8a04" stroke-width="1.5"/>
            <line x1="6" y1="2" x2="-4" y2="14" stroke="#ca8a04" stroke-width="1.5"/>
            <rect x="-12" y="14" width="36" height="4" rx="1.5" fill="#ca8a04"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.8"/>
        <rect x="-9" y="35" width="18" height="20" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
        <circle cx="0" cy="0" r="11" fill="#09090b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.8"/>
          <rect x="-10" y="25" width="20" height="68" rx="3" fill="url(#${p}armorGrad)" stroke="#09090b" stroke-width="1.5"/>
          <line x1="-8" y1="42" x2="8" y2="42" stroke="#fde047" stroke-width="1"/>
          <line x1="-8" y1="60" x2="8" y2="60" stroke="#fde047" stroke-width="1"/>
          <line x1="-8" y1="78" x2="8" y2="78" stroke="#fde047" stroke-width="1"/>
          <circle cx="0" cy="0" r="9" fill="#09090b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-2 L11,-2 L24,14 L18,18 L-12,18 Z" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
            <line x1="-6" y1="2" x2="14" y2="14" stroke="#ca8a04" stroke-width="1.5"/>
            <line x1="6" y1="2" x2="-4" y2="14" stroke="#ca8a04" stroke-width="1.5"/>
            <rect x="-12" y="14" width="36" height="4" rx="1.5" fill="#ca8a04"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: O-YOROI ZIRHI, SODE YELKA QALQONI VA KABUTO DUBUG'A -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l va Sode yelka qalqoni -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <!-- Katta Sode yelka himoya qalqoni -->
          <g transform="translate(-16, -10)">
            <rect x="-8" y="0" width="24" height="48" rx="3" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1.5"/>
            <line x1="-6" y1="12" x2="14" y2="12" stroke="#fde047" stroke-width="1"/>
            <line x1="-6" y1="24" x2="14" y2="24" stroke="#fde047" stroke-width="1"/>
            <line x1="-6" y1="36" x2="14" y2="36" stroke="#fde047" stroke-width="1"/>
            <!-- Qizil ipak to'qima bo'g'ichlar -->
            <line x1="0" y1="0" x2="0" y2="48" stroke="#ffffff" stroke-width="1" opacity="0.6"/>
          </g>

          <circle cx="0" cy="0" r="12" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="1.2"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.5"/>
            <!-- Kote bilakuzugi zirhi -->
            <rect x="-8.5" y="15" width="17" height="30" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#09090b" stroke="#ca8a04" stroke-width="1"/>
          </g>
        </g>

        <!-- Torso korpusi (Do lamellar breastplate) -->
        <path d="M-28,-120 L28,-120 L24,10 L-24,10 Z" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="2"/>
        <!-- Gorizontal lamellar qatlam chiziqlari va oltin qoplamalar -->
        <line x1="-26" y1="-95" x2="26" y2="-95" stroke="#fde047" stroke-width="1.5"/>
        <line x1="-25" y1="-70" x2="25" y2="-70" stroke="#fde047" stroke-width="1.5"/>
        <line x1="-24" y1="-45" x2="24" y2="-45" stroke="#fde047" stroke-width="1.5"/>
        <line x1="-23" y1="-20" x2="23" y2="-20" stroke="#fde047" stroke-width="1.5"/>

        <!-- Oltin klanning gerbi (Moni) -->
        <circle cx="0" cy="-60" r="10" fill="url(#${p}goldGrad)" stroke="#713f12" stroke-width="1"/>
        <circle cx="0" cy="-60" r="6" fill="#7f1d1d"/>

        <!-- Kusazuri yubka plastinkalari (Bel qismidagi 4 ta osilgan qalqoncha) -->
        <rect x="-24" y="8" width="10" height="25" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
        <rect x="-12" y="8" width="10" height="25" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
        <rect x="2" y="8" width="10" height="25" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
        <rect x="14" y="8" width="10" height="25" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>

        <!-- 3c. BOSH: KABUTO DUBUG'ASI, OLTIN KUWAGATA SHOHLARI VA MENPO JANG NIQOBI -->
        <g id="${p}head" transform="translate(0, -138)">
          <rect x="-8" y="-12" width="16" height="15" fill="#09090b"/>

          <!-- Kabuto yarimsferik dubulg'a asosi -->
          <ellipse cx="0" cy="-28" rx="24" ry="22" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="2"/>
          <!-- Shikoro bo'yin himoya qatlamlari -->
          <path d="M-24,-20 Q-32,-5 -22,5" stroke="#fde047" stroke-width="3" fill="none"/>
          <path d="M24,-20 Q32,-5 22,5" stroke="#fde047" stroke-width="3" fill="none"/>

          <!-- MAHOBATLI OLTIN KUWAGATA SHOHLARI (GOLD CRESCENT HORNS) -->
          <path d="M0,-42 Q-20,-75 -35,-65 Q-20,-50 -8,-38 Z" fill="url(#${p}goldGrad)" stroke="#713f12" stroke-width="1"/>
          <path d="M0,-42 Q20,-75 35,-65 Q20,-50 8,-38 Z" fill="url(#${p}goldGrad)" stroke="#713f12" stroke-width="1"/>
          <!-- Markazdagi quyosh emblemasi (Maedate) -->
          <circle cx="0" cy="-42" r="5" fill="url(#${p}goldGrad)" stroke="#713f12" stroke-width="1"/>

          <!-- Qora temir Menpo jangovar yuz niqobi -->
          <polygon points="-16,-28 16,-28 12,-4 -12,-4" fill="url(#${p}ironGrad)" stroke="#09090b" stroke-width="1.2"/>
          <!-- Vahimali oltin qoziq tishlar -->
          <polygon points="-6,-10 -4,-4 -2,-10" fill="#fde047"/>
          <polygon points="6,-10 4,-4 2,-10" fill="#fde047"/>
          <!-- Qattiq jangchi ko'zlari -->
          <polygon points="-12,-26 -4,-24 -9,-21" fill="#ffffff"/>
          <polygon points="12,-26 4,-24 9,-21" fill="#ffffff"/>
          <circle cx="-8" cy="-24" r="1.5" fill="#b91c1c"/>
          <circle cx="8" cy="-24" r="1.5" fill="#b91c1c"/>

          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-8,-8 Q0,-4 8,-8" stroke="#ca8a04" stroke-width="1.2" fill="none"/>
          </g>
        </g>

        <!-- O'ng qo'l va Katana qilichi -->
        <g id="${p}armR" transform="translate(22, -112)">
          <g transform="translate(0, -10)">
            <rect x="-8" y="0" width="24" height="48" rx="3" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1.5"/>
            <line x1="-6" y1="12" x2="14" y2="12" stroke="#fde047" stroke-width="1"/>
            <line x1="-6" y1="24" x2="14" y2="24" stroke="#fde047" stroke-width="1"/>
            <line x1="-6" y1="36" x2="14" y2="36" stroke="#fde047" stroke-width="1"/>
          </g>

          <circle cx="0" cy="0" r="12" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}armorGrad)" stroke="#450a0a" stroke-width="1.2"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="#1e1b4b" stroke="#09090b" stroke-width="1.5"/>
            <rect x="-8.5" y="15" width="17" height="30" rx="2" fill="url(#${p}armorGrad)" stroke="#fde047" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#09090b" stroke="#ca8a04" stroke-width="1"/>

            <!-- AFSONAVIY EGRI KATANA QILICHI (SAMURAI KATANA SWORD) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Oq va qora o'ralgan Tsuka dastasi -->
              <rect x="-3" y="0" width="6" height="30" rx="1.5" fill="#f8fafc" stroke="#09090b" stroke-width="1"/>
              <line x1="-3" y1="6" x2="3" y2="10" stroke="#09090b" stroke-width="1.5"/>
              <line x1="-3" y1="14" x2="3" y2="18" stroke="#09090b" stroke-width="1.5"/>
              <line x1="-3" y1="22" x2="3" y2="26" stroke="#09090b" stroke-width="1.5"/>
              <!-- Oltin Tsuba (Ajdaho naqshli garda) -->
              <ellipse cx="0" cy="-3" rx="10" ry="4" fill="url(#${p}goldGrad)" stroke="#713f12" stroke-width="1"/>

              <!-- Egri, uzun po'lat Katana tig'i (Hamon to'lqini bilan) -->
              <path d="M-2.5,-3 Q-4,-60 -18,-130 Q-15,-136 -12,-132 Q-1,-60 2.5,-3 Z" fill="url(#${p}bladeGrad)" stroke="#94a3b8" stroke-width="0.8"/>
              <!-- Hamon o'tkir to'lqin chizig'i -->
              <path d="M-2.5,-3 Q-3,-45 -6,-70 Q-12,-100 -16,-130" stroke="#ffffff" stroke-width="1.2" fill="none" opacity="0.9"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applySamuraiPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'sam_') {
  const find = (id: string) => element.querySelector(`#${idPrefix}${id}`) as SVGElement | null;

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
    cape.setAttribute('transform', `translate(-12, -115) rotate(${pose.cape || 0})`);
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
  if (armL) armL.setAttribute('transform', `translate(-20, -112) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 75) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(22, -112) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 75) rotate(${pose.forearmR || 0})`);

  const sword = find('sword');
  if (sword) {
    const sAngle = pose.sword !== undefined ? pose.sword : 55;
    sword.setAttribute('transform', `translate(0, 68) rotate(${sAngle})`);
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

export function drawSamuraiCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `sam_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getSamuraiMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'samurai',
    'class': 'rigged-samurai-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = SAMURAI_PRESET_POSES[poseName] || SAMURAI_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applySamuraiPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
