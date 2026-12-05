// ============================================================================
// ASTRONAUT (ASTRONAVT) — PRO RIGGED SKELETAL HERO
// Kosmik fazogir:
// Oq pressurizatsiyalangan EVA skafandri, oltin oynali sferik vizor (kosmos aks etadi),
// Ko'krakdagi hayotni ta'minlash telemetriya qutisi (LEDlar, kislorod indikatori),
// Yelkadagi kosmik missiya nishoni va orqadagi reaktiv jetpack (RCS dvigatellari),
// Magnitli og'ir oy botinkalari va qo'ldagi lazer skaner / kosmik geologiya asbobi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const ASTRONAUT_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 0,
    armL: 20, forearmL: -25,
    armR: -20, forearmR: -30, sword: 35,
    legL: 10, shinL: 8,
    legR: -10, shinR: 8,
    mouth: 0,
  },
  zero_g: {
    hx: 0, hy: -25, torso: -20, head: 15, cape: -20,
    armL: -75, forearmL: -30,
    armR: -80, forearmR: -25, sword: 15,
    legL: 25, shinL: 35,
    legR: -30, shinR: 45,
    mouth: 0,
  },
  moonwalk: {
    hx: 15, hy: -10, torso: 12, head: -6, cape: 10,
    armL: -40, forearmL: -10,
    armR: 40, forearmR: -40, sword: 45,
    legL: -35, shinL: 20,
    legR: 35, shinR: 35,
    mouth: 0,
  },
  plant_flag: {
    hx: 0, hy: 0, torso: 18, head: -12, cape: 5,
    armL: 35, forearmL: -45,
    armR: -130, forearmR: -20, sword: 90,
    legL: -25, shinL: 35,
    legR: 25, shinR: 20,
    mouth: 0,
  },
  spacewalk: {
    hx: 20, hy: -15, torso: -10, head: 12, cape: -15,
    armL: -105, forearmL: -45,
    armR: 25, forearmR: -70, sword: -30,
    legL: -20, shinL: 40,
    legR: 40, shinR: 25,
    mouth: 0,
  },
  salute: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 0,
    armL: 15, forearmL: -15,
    armR: -130, forearmR: -85, sword: -15,
    legL: 5, shinL: 5,
    legR: -5, shinR: 5,
    mouth: 0,
  },
};

export function getAstronautMarkup(idPrefix: string = 'astro_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Skafandr oq/kumush matosi gradienti (NASA White EVA) -->
        <linearGradient id="${p}suitGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>

        <!-- Oltin vizor gradienti (Gold Coated Solar Visor) -->
        <linearGradient id="${p}visorGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#eab308"/>
          <stop offset="70%" stop-color="#ca8a04"/>
          <stop offset="100%" stop-color="#713f12"/>
        </linearGradient>

        <!-- Orqa jetpack va metall armaturalar -->
        <linearGradient id="${p}metalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Lazer skaner nuri -->
        <linearGradient id="${p}laserGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="60%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
      </defs>

      <!-- 0. REAKTIV JETPACK VA KISLOROD BALLONLARI (ORQADA) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <rect x="-18" y="-15" width="40" height="75" rx="8" fill="url(#${p}metalGrad)" stroke="#1e293b" stroke-width="2"/>
        <!-- Egizak kislorod ballonlari -->
        <rect x="-14" y="-10" width="14" height="65" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
        <rect x="4" y="-10" width="14" height="65" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
        <!-- RCS mikrodvigatel soplolari -->
        <polygon points="-16,55 -22,68 -10,68" fill="#334155"/>
        <polygon points="18,55 12,68 24,68" fill="#334155"/>
        <!-- Moviy ion olovi chaqnashi -->
        <ellipse cx="-16" cy="70" rx="3" ry="5" fill="#38bdf8" opacity="0.6"/>
        <ellipse cx="18" cy="70" rx="3" ry="5" fill="#38bdf8" opacity="0.6"/>
      </g>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.8"/>
        <!-- Bosimli tizza qatlamlari (Pressurized accordion joints) -->
        <rect x="-11" y="42" width="22" height="18" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
        <line x1="-10" y1="48" x2="10" y2="48" stroke="#475569" stroke-width="1.5"/>
        <line x1="-10" y1="54" x2="10" y2="54" stroke="#475569" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="11" fill="#64748b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.8"/>
          <!-- Qalin lunar botinka (Moon boot) -->
          <rect x="-11" y="45" width="22" height="50" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="#64748b"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-12,-2 L12,-2 L26,16 L18,22 L-13,22 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Qalin tikanli protektor protektori -->
            <rect x="-13" y="16" width="39" height="6" rx="2" fill="#09090b"/>
            <line x1="-8" y1="22" x2="-8" y2="25" stroke="#38bdf8" stroke-width="2"/>
            <line x1="6" y1="22" x2="6" y2="25" stroke="#38bdf8" stroke-width="2"/>
            <line x1="18" y1="22" x2="18" y2="25" stroke="#38bdf8" stroke-width="2"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.8"/>
        <rect x="-11" y="42" width="22" height="18" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
        <line x1="-10" y1="48" x2="10" y2="48" stroke="#475569" stroke-width="1.5"/>
        <line x1="-10" y1="54" x2="10" y2="54" stroke="#475569" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="11" fill="#64748b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.8"/>
          <rect x="-11" y="45" width="22" height="50" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="#64748b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-12,-2 L12,-2 L26,16 L18,22 L-13,22 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="-13" y="16" width="39" height="6" rx="2" fill="#09090b"/>
            <line x1="-8" y1="22" x2="-8" y2="25" stroke="#38bdf8" stroke-width="2"/>
            <line x1="6" y1="22" x2="6" y2="25" stroke="#38bdf8" stroke-width="2"/>
            <line x1="18" y1="22" x2="18" y2="25" stroke="#38bdf8" stroke-width="2"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: SKAFANDR KORPUSI, TELEMETRIYA QUTISI VA MISSIYA NISHONI -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,75 L-9,75 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.5"/>
          <!-- Qizil/ko'k missiya tasmasi -->
          <rect x="-11" y="15" width="22" height="6" fill="#ef4444"/>
          <!-- Bosimli tirsak qatlamlari -->
          <rect x="-10" y="45" width="20" height="15" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.5"/>
            <!-- Qalin germetik EVA qo'lqopi -->
            <rect x="-9.5" y="30" width="19" height="30" rx="3" fill="#334155" stroke="#1e293b" stroke-width="1.2"/>
            <circle cx="0" cy="55" r="9" fill="#334155"/>
          </g>
        </g>

        <!-- Torso korpusi (EVA Torso Shell) -->
        <path d="M-28,-120 L28,-120 L24,10 L-24,10 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="2"/>
        <!-- Bo'yin germetik xalqasi (Helmet Neck Ring) -->
        <ellipse cx="0" cy="-122" rx="22" ry="7" fill="#64748b" stroke="#334155" stroke-width="1.5"/>

        <!-- KO'KRAKDAGI TELEMETRIYA & KISLOROD NAZORAT QUTISI -->
        <g transform="translate(0, -75)">
          <rect x="-18" y="-22" width="36" height="42" rx="4" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>
          <!-- Raqamli kislorod displeyi -->
          <rect x="-13" y="-17" width="26" height="12" rx="2" fill="#0f172a"/>
          <text x="0" y="-8" fill="#38bdf8" font-size="7" font-family="monospace" text-anchor="middle" font-weight="bold">O2 99%</text>
          <!-- Miltillovchi holat LEDlari -->
          <circle cx="-10" cy="3" r="2" fill="#22c55e"/>
          <circle cx="-3" cy="3" r="2" fill="#eab308"/>
          <circle cx="4" cy="3" r="2" fill="#38bdf8"/>
          <circle cx="11" cy="3" r="2" fill="#ef4444"/>
          <!-- Bosim klapanlari -->
          <circle cx="-7" cy="12" r="3" fill="#64748b"/>
          <circle cx="7" cy="12" r="3" fill="#64748b"/>
        </g>

        <!-- KOSMIK MISSIYA NISHONI (MISSION LOGO) -->
        <circle cx="16" cy="-100" r="5" fill="#1d4ed8" stroke="#ffffff" stroke-width="0.8"/>
        <path d="M13,-98 L19,-102 M13,-102 L19,-98" stroke="#ef4444" stroke-width="1"/>

        <!-- 3c. BOSH: KOSMIK SHLEM VA OLTIN QUYOSH VIZORI -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Sferik qalin shlem -->
          <circle cx="0" cy="-28" r="26" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="2"/>
          <ellipse cx="0" cy="-28" rx="24" ry="24" fill="#1e293b"/>

          <!-- OLTIN OYNALI SFERIK VIZOR (KO'ZGUSIMON AKS ETISH) -->
          <ellipse cx="0" cy="-28" rx="21" ry="19" fill="url(#${p}visorGrad)" stroke="#ca8a04" stroke-width="1"/>
          <!-- Kosmik yulduzlar va tumanlik aks etishi -->
          <ellipse cx="-7" cy="-34" rx="8" ry="4" fill="#ffffff" opacity="0.6" transform="rotate(-20 -7 -34)"/>
          <circle cx="8" cy="-23" r="1.5" fill="#ffffff" opacity="0.8"/>
          <circle cx="13" cy="-30" r="1" fill="#38bdf8" opacity="0.8"/>

          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Shlem mikrofon burchagi -->
            <circle cx="-14" cy="-18" r="2.5" fill="#64748b"/>
          </g>
        </g>

        <!-- O'ng qo'l va Geologiya Lazer Skaneri -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,75 L-9,75 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.5"/>
          <rect x="-11" y="15" width="22" height="6" fill="#1d4ed8"/>
          <rect x="-10" y="45" width="20" height="15" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}suitGrad)" stroke="#475569" stroke-width="1.5"/>
            <rect x="-9.5" y="30" width="19" height="30" rx="3" fill="#334155" stroke="#1e293b" stroke-width="1.2"/>
            <circle cx="0" cy="55" r="9" fill="#334155"/>

            <!-- Qo'ldagi Kosmik Skaner / Lazer asbobi -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Asbob korpusi -->
              <rect x="-5" y="-5" width="10" height="30" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
              <!-- Yuqori qabul qiluvchi antenna va sensor linzasi -->
              <polygon points="-7,-5 7,-5 5,-28 -5,-28" fill="url(#${p}metalGrad)" stroke="#64748b" stroke-width="0.8"/>
              <circle cx="0" cy="-28" r="4" fill="#38bdf8"/>
              <circle cx="0" cy="-28" r="2" fill="#ffffff"/>
              <!-- Ko'k skaner lazer nuri -->
              <line x1="0" y1="-32" x2="0" y2="-85" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
              <ellipse cx="0" cy="-85" rx="6" ry="2" fill="#38bdf8" opacity="0.5"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyAstronautPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'astro_') {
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
    const sAngle = pose.sword !== undefined ? pose.sword : 35;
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

export function drawAstronautCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `astro_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getAstronautMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'astronaut',
    'class': 'rigged-astronaut-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = ASTRONAUT_PRESET_POSES[poseName] || ASTRONAUT_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyAstronautPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
