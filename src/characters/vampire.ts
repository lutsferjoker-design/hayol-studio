// ============================================================================
// VAMPIRE (VAMPIR / GRAF DRAKULA) — RIGGED SKELETAL GOTHIC VILLAIN
// Tungi qonxo'r aristokrat:
// Oq marmar teri, qora tik yoqali qon-qizil shoyi plash,
// O'tkir oq tishlar (Fangs), qizil nurlanuvchi ko'zlar,
// Viktoriya davri smokingsi, yoqutli broshka va qo'lidagi billur qadah.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const VAMPIRE_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Gipnoz / Qudrat namoyishi (Hypnotic gaze with cape spread)
  hypnotize: {
    hx: 0, hy: -5, torso: -5, head: 5, cape: 35,
    armL: -75, forearmL: -70,
    armR: -75, forearmR: -70, sword: 0,
    legL: 8, shinL: 5,
    legR: -8, shinR: 5,
    mouth: 10,
  },

  // 2. Qon so'rish / Tishlash (Baring fangs to bite)
  bite: {
    hx: 15, hy: 0, torso: 18, head: -15, cape: -20,
    armL: -45, forearmL: -80,
    armR: -90, forearmR: 25, sword: 20,
    legL: -25, shinL: 20,
    legR: 20, shinR: 15,
    mouth: 25,
  },

  // 3. Billur qadahdan ichish (Sipping from crimson goblet)
  sip: {
    hx: 0, hy: 0, torso: 2, head: 6, cape: 5,
    armL: 15, forearmL: -30,
    armR: -85, forearmR: -75, sword: -15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 8,
  },

  // 4. Viqorli aristokrat turishi (Stately aristocratic stance)
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 8,
    armL: 15, forearmL: -35,
    armR: -25, forearmR: -45, sword: 10,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 3,
  },

  // 5. Tungi pistirma / Sirli yurish (Stalking in darkness)
  stalk: {
    hx: 10, hy: 5, torso: 14, head: -6, cape: 25,
    armL: 30, forearmL: -15,
    armR: -40, forearmR: -40, sword: 15,
    legL: -26, shinL: 18,
    legR: 26, shinR: 26,
    mouth: 5,
  },

  // 6. Ko'rshapalakka aylanish (Transformation summon)
  transform: {
    hx: 0, hy: -15, torso: -20, head: 20, cape: 50,
    armL: -120, forearmL: 10,
    armR: -120, forearmR: 10, sword: 0,
    legL: 25, shinL: -5,
    legR: 30, shinR: -5,
    mouth: 15,
  },
};

export function getVampireMarkup(idPrefix: string = 'vamp_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Plashning tashqi qora va ichki qizil gradienti (Gothic Cape) -->
        <linearGradient id="${p}capeOuter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="60%" stop-color="#09090b"/>
          <stop offset="100%" stop-color="#000000"/>
        </linearGradient>

        <linearGradient id="${p}capeInner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="50%" stop-color="#be123c"/>
          <stop offset="100%" stop-color="#4c0519"/>
        </linearGradient>

        <!-- Smokings qora rang -->
        <linearGradient id="${p}suitGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="50%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Marmar rangpar teri (Pale Marble Skin) -->
        <linearGradient id="${p}paleSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#e0e7ff"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>

        <!-- Qadahdagi qizil sharbat -->
        <linearGradient id="${p}wineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="50%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>
      </defs>

      <!-- 0. TIK YOQALI GAFIRLANGAN PLASH (HIGH-COLLARED VAMPIRE CAPE) -->
      <g id="${p}cape" transform="translate(0, -115)">
        <!-- Ichki qizil astar -->
        <path d="M-26,-20 L26,-20 L40,195 L-40,195 Z" fill="url(#${p}capeInner)" stroke="#881337" stroke-width="1.5"/>
        <!-- Tashqi qora qatlam -->
        <path d="M-26,-20 L-10,-20 L-25,195 L-40,195 Z" fill="url(#${p}capeOuter)"/>
        <path d="M26,-20 L10,-20 L25,195 L40,195 Z" fill="url(#${p}capeOuter)"/>

        <!-- Mashhur uchli tik yoqa (High Victorian Dracula Collar) -->
        <polygon points="-26,-20 -35,-55 -14,-35" fill="url(#${p}capeInner)" stroke="#4c0519" stroke-width="1.2"/>
        <polygon points="26,-20 35,-55 14,-35" fill="url(#${p}capeInner)" stroke="#4c0519" stroke-width="1.2"/>
      </g>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#09090b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="9" fill="#09090b"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Yaltiroq loklangan qora aristokrat tufli -->
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
            <path d="M-2,2 L12,10" stroke="#71717a" stroke-width="1.2" opacity="0.6"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#09090b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="9" fill="#09090b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
            <path d="M-2,2 L12,10" stroke="#71717a" stroke-width="1.2" opacity="0.6"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: VIKTORIYA SMOKINGSI VA OQ JABO KO'YLAK -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
            <!-- Oq shoyi manjet -->
            <rect x="-9.5" y="48" width="19" height="8" rx="1.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>

            <g id="${p}wristL" transform="translate(0, 65)">
              <!-- Yupqa oq barmoqlar va o'tkir tirnoqlar -->
              <circle cx="0" cy="0" r="7" fill="url(#${p}paleSkin)"/>
              <path d="M-4,0 L-6,14 L-2,14" fill="url(#${p}paleSkin)"/>
              <path d="M0,0 L0,16 L3,16" fill="url(#${p}paleSkin)"/>
              <polygon points="-6,14 -4,18 -2,14" fill="#000000"/>
              <polygon points="0,16 2,20 4,16" fill="#000000"/>
            </g>
          </g>
        </g>

        <!-- Torso asosi (Smoking) -->
        <path d="M-28,-120 L28,-120 L24,10 L-24,10 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="2"/>
        <!-- Qizil jilet (Crimson waistcoat) -->
        <polygon points="-16,-120 16,-120 10,-10 -10,-10" fill="url(#${p}capeInner)"/>
        <!-- Oq shoyi jabo ko'ylak (White ruffled cravat) -->
        <path d="M-8,-120 L8,-120 L4,-80 L-4,-80 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
        <path d="M-6,-110 Q0,-105 6,-110" stroke="#cbd5e1" stroke-width="1" fill="none"/>
        <path d="M-5,-95 Q0,-90 5,-95" stroke="#cbd5e1" stroke-width="1" fill="none"/>

        <!-- Oltin yoqutli broshka (Gold & Ruby brooch) -->
        <circle cx="0" cy="-115" r="4.5" fill="#facc15" stroke="#a16207" stroke-width="1"/>
        <circle cx="0" cy="-115" r="2.8" fill="#e11d48"/>

        <!-- Smoking etagi -->
        <path d="M-24,10 L-10,35 L0,10 L10,35 L24,10 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.2"/>

        <!-- 3c. BOSH: MARMAR TERI, O'TKIR TISHLAR VA QIZIL KO'ZLAR -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="-12" width="16" height="15" fill="url(#${p}paleSkin)"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-35" rx="20" ry="24" fill="url(#${p}paleSkin)" stroke="#94a3b8" stroke-width="0.8"/>

          <!-- Quloqlar (Biroz uchli aristokratik quloqlar) -->
          <path d="M-20,-34 C-25,-42 -22,-28 -20,-26 Z" fill="url(#${p}paleSkin)"/>
          <path d="M20,-34 C25,-42 22,-28 20,-26 Z" fill="url(#${p}paleSkin)"/>

          <!-- Qora o'tkir qoshlar -->
          <path d="M-15,-44 L-4,-40" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M15,-44 L4,-40" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Qizil nurlanuvchi ko'zlar (Piercing Crimson Vampire Eyes) -->
          <circle cx="-8" cy="-34" r="3" fill="#e11d48" filter="drop-shadow(0 0 2px #e11d48)"/>
          <circle cx="-8" cy="-34" r="1.2" fill="#000000"/>
          <circle cx="-7.5" cy="-35" r="0.8" fill="#ffffff"/>
          <circle cx="8" cy="-34" r="3" fill="#e11d48" filter="drop-shadow(0 0 2px #e11d48)"/>
          <circle cx="8" cy="-34" r="1.2" fill="#000000"/>
          <circle cx="8.5" cy="-35" r="0.8" fill="#ffffff"/>

          <!-- Nozik o'tkir burun -->
          <path d="M0,-35 L-1.5,-26 L2,-26" fill="none" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/>

          <!-- O'TKIR OQ SO'YLOQ TISHLAR VA HARAKATLANUVCHI JAG' (FANGS) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-8,-18 Q0,-12 8,-18 Q0,-24 -8,-18 Z" fill="#4c0519" stroke="#881337" stroke-width="1"/>
            <!-- Yuqori o'tkir so'yloq tishlar (Upper fangs) -->
            <polygon points="-6,-18 -4,-10 -2,-18" fill="#ffffff"/>
            <polygon points="6,-18 4,-10 2,-18" fill="#ffffff"/>
            <!-- Qon tomchisi -->
            <circle cx="4" cy="-8" r="1.2" fill="#e11d48"/>
          </g>

          <!-- Qora orqaga taralgan soch va "Widow's Peak" -->
          <g transform="translate(0, -42)">
            <path d="M-21,6 C-24,-24 24,-24 21,6 C16,-2 8,2 0,8 C-8,2 -16,-2 -21,6 Z" fill="#09090b"/>
            <!-- Moviy tovlanish -->
            <path d="M-15,-10 Q0,-18 15,-10" stroke="#312e81" stroke-width="1.5" fill="none"/>
          </g>
        </g>

        <!-- O'ng qo'l va Billur Qadah -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
            <rect x="-9.5" y="48" width="19" height="8" rx="1.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>

            <g id="${p}wristR" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}paleSkin)"/>

              <!-- PROP: BILLUR QADAH (CRIMSON WINE GOBLET) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Qadah kosasi -->
                <path d="M-8,-16 L8,-16 L6,0 C4,8 -4,8 -6,0 Z" fill="url(#${p}wineGrad)" stroke="#e2e8f0" stroke-width="1"/>
                <ellipse cx="0" cy="-16" rx="8" ry="2.5" fill="#f43f5e" stroke="#e2e8f0" stroke-width="0.8"/>
                <!-- Qadah oyog'i va asosi -->
                <line x1="0" y1="8" x2="0" y2="24" stroke="#e2e8f0" stroke-width="2"/>
                <ellipse cx="0" cy="24" rx="7" ry="2.5" fill="#cbd5e1" stroke="#94a3b8" stroke-width="0.8"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyVampirePose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'vamp_'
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

export function drawVampireCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `vamp_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getVampireMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'vampire',
    'class': 'rigged-vampire-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = VAMPIRE_PRESET_POSES[poseName] || VAMPIRE_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyVampirePose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
