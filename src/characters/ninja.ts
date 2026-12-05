// ============================================================================
// NINJA (SHINOBI) — PRO RIGGED SKELETAL HERO
// Qora soya jangchisi:
// Mat qora shinobi kiyimi, yelkadagi xochsimon zanjirli zirh (Kusari armor),
// Orqada ikkita kesishgan katana g'ilofi, yuzdagi qora niqob va chaqnoq ko'zlar,
// Qizil ipak peshonaband (Hitai-ate) va hilpiraydigan qizil lenta,
// O'tkir po'lat Ninjato qilichi va qo'ldagi zaharli Shuriken yulduzchasi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const NINJA_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 8,
    armL: 20, forearmL: -30,
    armR: -20, forearmR: -35, sword: 45,
    legL: 12, shinL: 6,
    legR: -12, shinR: 6,
    mouth: 0,
  },
  stealth: {
    hx: 10, hy: 25, torso: 28, head: -18, cape: 25,
    armL: -45, forearmL: -60,
    armR: 25, forearmR: -55, sword: 70,
    legL: -45, shinL: 65,
    legR: 35, shinR: 45,
    mouth: 0,
  },
  slash: {
    hx: 30, hy: -10, torso: -22, head: 15, cape: -45,
    armL: -110, forearmL: -25,
    armR: 55, forearmR: -30, sword: -115,
    legL: -35, shinL: 45,
    legR: 45, shinR: 20,
    mouth: 5,
  },
  shuriken_throw: {
    hx: 0, hy: 0, torso: -15, head: 10, cape: 35,
    armL: 45, forearmL: -40,
    armR: -135, forearmR: -15, sword: 85,
    legL: 35, shinL: 25,
    legR: -35, shinR: 45,
    mouth: 0,
  },
  wall_crouch: {
    hx: 0, hy: 45, torso: 35, head: -25, cape: 15,
    armL: -80, forearmL: -70,
    armR: -60, forearmR: -80, sword: 15,
    legL: -65, shinL: 90,
    legR: -45, shinR: 95,
    mouth: 0,
  },
  walk: {
    hx: 15, hy: 0, torso: 10, head: -5, cape: 15,
    armL: 30, forearmL: -20,
    armR: -30, forearmR: -30, sword: 35,
    legL: -28, shinL: 20,
    legR: 28, shinR: 22,
    mouth: 0,
  },
};

export function getNinjaMarkup(idPrefix: string = 'nin_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Shinobi qora kiyimi gradienti (Deep Shadow Black) -->
        <linearGradient id="${p}suitGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#374151"/>
          <stop offset="40%" stop-color="#1f2937"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Qizil kamar va hilpiragan lenta gradienti -->
        <linearGradient id="${p}sashGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="40%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>

        <!-- Po'lat tig' va shuriken yaltirashi -->
        <linearGradient id="${p}bladeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#e2e8f0"/>
          <stop offset="70%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Teri rangi -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="70%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fba16c"/>
        </linearGradient>
      </defs>

      <!-- 0. HILPIRAYDIGAN QIZIL IPAR LENTA (SASH RIBBON) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-35,30 -55,85 Q-65,135 -40,165 Q-25,140 -35,95 Q-20,40 0,0 Z" fill="url(#${p}sashGrad)" stroke="#7f1d1d" stroke-width="1.2"/>
        <path d="M-5,0 Q-20,45 -30,110 Q-35,145 -20,160 Q-15,135 -15,90 Q-10,40 -5,0 Z" fill="url(#${p}sashGrad)" opacity="0.8"/>
      </g>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
        <!-- Oyoq bog'ichlari (Shinobi wraps) -->
        <line x1="-10" y1="25" x2="10" y2="30" stroke="#111827" stroke-width="2"/>
        <line x1="10" y1="45" x2="-10" y2="50" stroke="#111827" stroke-width="2"/>
        <line x1="-9" y1="65" x2="9" y2="70" stroke="#111827" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#09090b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
          <!-- Qora Tabi botinkasi -->
          <rect x="-9.5" y="45" width="19" height="50" rx="2" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
          <line x1="-9" y1="55" x2="9" y2="60" stroke="#dc2626" stroke-width="1.5"/>
          <line x1="9" y1="70" x2="-9" y2="75" stroke="#dc2626" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="#09090b"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
            <!-- Tabi ajratilgan bosh barmoq tirqishi -->
            <line x1="14" y1="12" x2="20" y2="18" stroke="#1f2937" stroke-width="1.5"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#000000"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
        <line x1="-10" y1="25" x2="10" y2="30" stroke="#111827" stroke-width="2"/>
        <line x1="10" y1="45" x2="-10" y2="50" stroke="#111827" stroke-width="2"/>
        <line x1="-9" y1="65" x2="9" y2="70" stroke="#111827" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#09090b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.8"/>
          <rect x="-9.5" y="45" width="19" height="50" rx="2" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
          <line x1="-9" y1="55" x2="9" y2="60" stroke="#dc2626" stroke-width="1.5"/>
          <line x1="9" y1="70" x2="-9" y2="75" stroke="#dc2626" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="#09090b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
            <line x1="14" y1="12" x2="20" y2="18" stroke="#1f2937" stroke-width="1.5"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#000000"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: SHINOBI KOSTUMI, ZANJIR ZIRH VA ORQADAGI KATANALAR -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Orqadagi kesishgan katanalar g'ilofi -->
        <g opacity="0.95">
          <line x1="-24" y1="-140" x2="26" y2="-30" stroke="#09090b" stroke-width="7" stroke-linecap="round"/>
          <line x1="-22" y1="-145" x2="-30" y2="-165" stroke="#dc2626" stroke-width="5" stroke-linecap="square"/>
          <rect x="-24" y="-148" width="8" height="4" rx="1" fill="#eab308" transform="rotate(-30 -24 -148)"/>

          <line x1="24" y1="-140" x2="-26" y2="-30" stroke="#09090b" stroke-width="7" stroke-linecap="round"/>
          <line x1="22" y1="-145" x2="30" y2="-165" stroke="#dc2626" stroke-width="5" stroke-linecap="square"/>
          <rect x="20" y="-148" width="8" height="4" rx="1" fill="#eab308" transform="rotate(30 20 -148)"/>
        </g>

        <!-- Chap qo'l (Shuriken / Kunai) -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
          <line x1="-9" y1="30" x2="9" y2="35" stroke="#111827" stroke-width="1.8"/>
          <line x1="9" y1="50" x2="-9" y2="55" stroke="#111827" stroke-width="1.8"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.2"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="#111827" stroke="#000000" stroke-width="1.5"/>
            <!-- Qora qo'lqop va po'lat Tekko bilakuzugi -->
            <rect x="-8.5" y="15" width="17" height="25" rx="2" fill="#1f2937" stroke="#94a3b8" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#111827" stroke="#000000" stroke-width="1"/>

            <!-- Qo'ldagi 4 qirrali po'lat Shuriken -->
            <g transform="translate(0, 58) scale(1.1)">
              <polygon points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4" fill="url(#${p}bladeGrad)" stroke="#334155" stroke-width="0.8"/>
              <circle cx="0" cy="0" r="3.5" fill="#09090b"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Shinobi Shozoku) -->
        <path d="M-26,-120 L26,-120 L22,10 L-22,10 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="2"/>
        <!-- Zanjirli to'r ko'krak qismi (Chainmail Kusari) -->
        <path d="M-18,-115 L18,-55 M18,-115 L-18,-55" stroke="rgba(255,255,255,0.18)" stroke-width="1.8"/>
        <path d="M-18,-85 L18,-25 M18,-85 L-18,-25" stroke="rgba(255,255,255,0.18)" stroke-width="1.8"/>
        <!-- Qora kimono qatlami -->
        <path d="M-22,-120 L0,-65 L22,-120" fill="none" stroke="#09090b" stroke-width="2.5"/>

        <!-- Qizil belbog' (Obi Sash) -->
        <rect x="-24" y="-8" width="48" height="12" rx="2" fill="url(#${p}sashGrad)" stroke="#7f1d1d" stroke-width="1"/>
        <rect x="-5" y="-10" width="10" height="16" rx="1.5" fill="#eab308" stroke="#713f12" stroke-width="0.8"/>

        <!-- 3c. BOSH: SHINOBI NIQOBI, KO'ZLAR VA HITAI-ATE BOSH PLASTINASI -->
        <g id="${p}head" transform="translate(0, -138)">
          <rect x="-8" y="-12" width="16" height="15" fill="#1f2937"/>
          <!-- Qora niqobli bosh -->
          <ellipse cx="0" cy="-28" rx="20" ry="24" fill="#09090b" stroke="#000000" stroke-width="1.5"/>

          <!-- Ko'z uchun ochiq yuz qismi -->
          <polygon points="-12,-33 12,-33 10,-21 -10,-21" fill="url(#${p}skinGrad)" stroke="#09090b" stroke-width="0.5"/>

          <!-- O'tkir diqqatli ko'zlar -->
          <polygon points="-10,-28 -3,-26 -8,-24" fill="#09090b"/>
          <polygon points="10,-28 3,-26 8,-24" fill="#09090b"/>
          <circle cx="-6" cy="-26.5" r="1.5" fill="#38bdf8"/>
          <circle cx="6" cy="-26.5" r="1.5" fill="#38bdf8"/>

          <!-- Qizil bosh tasmasi va metall Hitai-ate -->
          <rect x="-19" y="-40" width="38" height="8" rx="2" fill="url(#${p}sashGrad)"/>
          <rect x="-9" y="-39" width="18" height="6" rx="1.5" fill="url(#${p}bladeGrad)" stroke="#475569" stroke-width="0.6"/>
          <!-- Ieroglif / Konoha belgisi -->
          <circle cx="0" cy="-36" r="1.5" fill="#09090b"/>

          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Niqob burmasi -->
            <path d="M-8,-16 Q0,-12 8,-16" stroke="#1f2937" stroke-width="1.5" fill="none"/>
          </g>
        </g>

        <!-- O'ng qo'l va Ninjato qilichi -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.5"/>
          <line x1="-9" y1="30" x2="9" y2="35" stroke="#111827" stroke-width="1.8"/>
          <line x1="9" y1="50" x2="-9" y2="55" stroke="#111827" stroke-width="1.8"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#09090b" stroke-width="1.2"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="#111827" stroke="#000000" stroke-width="1.5"/>
            <rect x="-8.5" y="15" width="17" height="25" rx="2" fill="#1f2937" stroke="#94a3b8" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#111827" stroke="#000000" stroke-width="1"/>

            <!-- To'g'ri Ninjato Qilichi (Straight Ninja Sword) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Qizil va qora o'ralgan dasta (Tsuka) -->
              <rect x="-3" y="0" width="6" height="28" rx="1.5" fill="#09090b" stroke="#dc2626" stroke-width="1"/>
              <!-- Oltin to'rtburchak Tsuba -->
              <rect x="-8" y="-3" width="16" height="4" rx="1" fill="#eab308" stroke="#713f12" stroke-width="0.8"/>
              <!-- To'g'ri po'lat tig' va qon o'yiqi (Hi groove) -->
              <polygon points="-2.5,-3 2.5,-3 2,-110 0,-118 -2.5,-110" fill="url(#${p}bladeGrad)" stroke="#94a3b8" stroke-width="0.8"/>
              <line x1="0" y1="-3" x2="0" y2="-105" stroke="#475569" stroke-width="0.8"/>
              <!-- Yorug'lik nuri (Chaqnash) -->
              <line x1="1.5" y1="-10" x2="1" y2="-112" stroke="#ffffff" stroke-width="0.8" opacity="0.7"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyNinjaPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'nin_') {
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
    const sAngle = pose.sword !== undefined ? pose.sword : 45;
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

export function drawNinjaCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `nin_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getNinjaMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'ninja',
    'class': 'rigged-ninja-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = NINJA_PRESET_POSES[poseName] || NINJA_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyNinjaPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
