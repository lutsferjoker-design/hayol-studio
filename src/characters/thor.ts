// ============================================================================
// THOR (TOR / MOMAQALDIROQ XUDOSI) — RIGGED SKELETAL HERO
// Asgardlik momaqaldiroq xudosi:
// Qanotli po'lat dubulg'a (Winged Helmet), oq-sariq soch va soqol,
// 6 ta nurlanuvchi aylanali Asgard po'lat zirhi, yorqin qizil plash,
// Va afsonaviy chaqmoq chaqnovchi Mjolnir bolg'asi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const THOR_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Mjolnirni osmonga ko'tarish / Momaqaldiroq chaqirish (Hammer High / Thunder Call)
  hammer_high: {
    hx: 0, hy: -10, torso: -6, head: -12, cape: 30,
    armL: 35, forearmL: -75,
    armR: -170, forearmR: 15, sword: -20,
    legL: 12, shinL: 8,
    legR: -12, shinR: 8,
    mouth: 18,
  },

  // 2. Qudratli bolg'a zarbasi (Hammer Smash / Ground Strike)
  strike: {
    hx: 15, hy: 10, torso: 24, head: -8, cape: -25,
    armL: 45, forearmL: -45,
    armR: -95, forearmR: 35, sword: 45,
    legL: -35, shinL: 30,
    legR: 25, shinR: 20,
    mouth: 15,
  },

  // 3. Viqor bilan turish (Standing with Mjolnir resting in hand)
  stand: {
    hx: 0, hy: 0, torso: 3, head: -2, cape: 10,
    armL: 20, forearmL: -35,
    armR: -30, forearmR: -45, sword: 15,
    legL: 8, shinL: 4,
    legR: -8, shinR: 4,
    mouth: 3,
  },

  // 4. Parvoz (Flying with spinning Mjolnir)
  fly: {
    hx: 15, hy: -35, torso: -50, head: 45, cape: 55,
    armL: 40, forearmL: -30,
    armR: -160, forearmR: 10, sword: 0,
    legL: 55, shinL: -10,
    legR: 60, shinR: -5,
    mouth: 6,
  },

  // 5. Asgard quvvati (Warrior battle roar)
  roar: {
    hx: 0, hy: 0, torso: 10, head: -16, cape: 35,
    armL: -75, forearmL: -80,
    armR: -80, forearmR: -80, sword: 15,
    legL: 14, shinL: 10,
    legR: -14, shinR: 10,
    mouth: 25,
  },

  // 6. Qadam tashlash (Walking stride)
  walk: {
    hx: 10, hy: 0, torso: 6, head: -2, cape: 20,
    armL: 30, forearmL: -15,
    armR: -35, forearmR: -40, sword: 20,
    legL: -25, shinL: 18,
    legR: 25, shinR: 28,
    mouth: 4,
  },
};

export function getThorMarkup(idPrefix: string = 'thor_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Asgard po'lat zirhi (Silver/Steel Plate) -->
        <linearGradient id="${p}steelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="45%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>

        <!-- Nurlanuvchi aylanalar (Glowing Blue Medallions) -->
        <radialGradient id="${p}runeGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </radialGradient>

        <!-- Qizil plash -->
        <linearGradient id="${p}capeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="60%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>

        <!-- Mjolnir tosh/po'lat gradienti -->
        <linearGradient id="${p}hammerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="50%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Soch sariq oltin -->
        <linearGradient id="${p}blondGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
      </defs>

      <!-- 0. QIZIL PLASH -->
      <g id="${p}cape" transform="translate(0, -115)">
        <path d="M-22,0 L22,0 L38,190 L-38,190 Z" fill="url(#${p}capeGrad)" stroke="#7f1d1d" stroke-width="1.8"/>
        <!-- Plash mahkamlash doiralari -->
        <circle cx="-16" cy="5" r="5" fill="#facc15" stroke="#713f12" stroke-width="1"/>
        <circle cx="16" cy="5" r="5" fill="#facc15" stroke="#713f12" stroke-width="1"/>
      </g>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#0f172a"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Zirhli oltin/po'lat tizzalik -->
          <rect x="-8.5" y="45" width="17" height="48" rx="2" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="9" fill="#0f172a"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#0f172a"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#0f172a"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="-8.5" y="45" width="17" height="48" rx="2" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="9" fill="#0f172a"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#0f172a"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: ASGARD PO'LAT ZIRHI VA DOIRALAR -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="#334155" stroke="#1e293b" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}steelGrad)" stroke="#1e293b" stroke-width="1.5"/>

            <g id="${p}wristL" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="8" fill="#fed7aa" stroke="#c2410c" stroke-width="0.8"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Asgard Steel Plate) -->
        <path d="M-28,-120 L28,-120 L24,10 L-24,10 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        
        <!-- 6 ta nurlanuvchi doira (Thor's 6 round medallions) -->
        <circle cx="-13" cy="-90" r="8" fill="url(#${p}runeGlow)" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <circle cx="13" cy="-90" r="8" fill="url(#${p}runeGlow)" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <circle cx="-13" cy="-65" r="8" fill="url(#${p}runeGlow)" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <circle cx="13" cy="-65" r="8" fill="url(#${p}runeGlow)" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <circle cx="-12" cy="-40" r="7" fill="url(#${p}runeGlow)" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <circle cx="12" cy="-40" r="7" fill="url(#${p}runeGlow)" stroke="url(#${p}steelGrad)" stroke-width="2"/>

        <!-- Oltin kamar -->
        <rect x="-24" y="-5" width="48" height="8" rx="2" fill="#eab308" stroke="#854d0e" stroke-width="1"/>

        <!-- 3c. BOSH: QANOTLI DUBULG'A (WINGED HELMET) VA SARIQ SOCH -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="-12" width="16" height="15" fill="#fed7aa"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-35" rx="20" ry="23" fill="#fed7aa" stroke="#ea580c" stroke-width="0.8"/>

          <!-- Moviy ko'zlar -->
          <circle cx="-8" cy="-34" r="2.5" fill="#0284c7"/><circle cx="-7.5" cy="-35" r="0.8" fill="#ffffff"/>
          <circle cx="8" cy="-34" r="2.5" fill="#0284c7"/><circle cx="8.5" cy="-35" r="0.8" fill="#ffffff"/>

          <!-- Qalin sariq soqol va mo'ylov -->
          <path d="M-18,-27 C-18,-8 -12,14 0,16 C12,14 18,-8 18,-27 C14,-20 8,-22 0,-22 C-8,-22 -14,-20 -18,-27 Z" fill="url(#${p}blondGrad)" stroke="#a16207" stroke-width="1"/>
          <path d="M0,-22 C-5,-22 -11,-24 -14,-19 C-12,-15 -5,-16 0,-19 C5,-16 12,-15 14,-19 C11,-24 5,-22 0,-22 Z" fill="#eab308"/>

          <!-- Harakatlanuvchi jag' -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-6,-16 Q0,-10 6,-16" fill="none" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- Qanotli po'lat dubulg'a (Winged Helmet) -->
          <g transform="translate(0, -42)">
            <!-- Dubulg'a asosi -->
            <path d="M-20,4 C-22,-22 22,-22 20,4 L16,8 L-16,8 Z" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="1.8"/>
            <polygon points="-5,8 0,14 5,8" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="1"/>

            <!-- Chap qanot (Left wing) -->
            <path d="M-19,-4 C-35,-24 -40,-5 -20,2 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
            <line x1="-20" y1="-2" x2="-32" y2="-18" stroke="#cbd5e1" stroke-width="1"/>

            <!-- O'ng qanot (Right wing) -->
            <path d="M19,-4 C35,-24 40,-5 20,2 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
            <line x1="20" y1="-2" x2="32" y2="-18" stroke="#cbd5e1" stroke-width="1"/>
          </g>
        </g>

        <!-- O'ng qo'l va Mjolnir bolg'asi -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="#334155" stroke="#1e293b" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}steelGrad)" stroke="#1e293b" stroke-width="1.5"/>

            <g id="${p}wristR" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="8" fill="#fed7aa" stroke="#c2410c" stroke-width="0.8"/>

              <!-- PROP: AFSONAVIY MJOLNIR BOLG'ASI (HAMMER OF THOR) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Charm tutqich (Leather wrapped handle) -->
                <rect x="-3" y="-12" width="6" height="42" rx="1.5" fill="#78350f" stroke="#451a03" stroke-width="1"/>
                <line x1="-3" y1="-4" x2="3" y2="-4" stroke="#ca8a04" stroke-width="1"/>
                <line x1="-3" y1="6" x2="3" y2="6" stroke="#ca8a04" stroke-width="1"/>
                <line x1="-3" y1="16" x2="3" y2="16" stroke="#ca8a04" stroke-width="1"/>
                <!-- Charm tasma (Wrist loop) -->
                <path d="M0,30 Q-5,42 0,46 Q5,42 0,30" fill="none" stroke="#78350f" stroke-width="2"/>

                <!-- Bolg'a bosh qismi (Blocky Uru Metal Hammerhead) -->
                <polygon points="-24,-34 24,-34 28,-12 -28,-12" fill="url(#${p}hammerGrad)" stroke="#1e293b" stroke-width="1.5"/>
                <rect x="-24" y="-34" width="48" height="22" fill="none" stroke="#e2e8f0" stroke-width="0.8"/>
                <!-- Triquetra runik belgisi -->
                <circle cx="0" cy="-23" r="5" fill="none" stroke="#0284c7" stroke-width="1.2"/>

                <!-- Chaqmoq uchqunlari (Lightning arcs) -->
                <path d="M-28,-23 L-38,-30 L-34,-22 L-44,-26" fill="none" stroke="#38bdf8" stroke-width="1.8" filter="drop-shadow(0 0 3px #38bdf8)"/>
                <path d="M28,-23 L38,-30 L34,-22 L44,-26" fill="none" stroke="#38bdf8" stroke-width="1.8" filter="drop-shadow(0 0 3px #38bdf8)"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyThorPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'thor_'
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

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-15, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(15, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

export function drawThorCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `thor_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getThorMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'thor',
    'class': 'rigged-thor-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = THOR_PRESET_POSES[poseName] || THOR_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyThorPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
