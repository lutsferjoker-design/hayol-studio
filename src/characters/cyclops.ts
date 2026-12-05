// ============================================================================
// CYCLOPS (KIKLOP / SIKLOP / KILOP / BIR KO'ZLI DEV) — RIGGED SKELETAL GIANT
// Qadimiy afsonalarning bir ko'zli bahaybat devi:
// Peshonasidagi bahaybat bitta chaqnoq ko'z, bahaybat muskullar,
// Yovvoyi ayiq terisidan kamzul, bahaybat tikanli yog'och to'qmoq (Club)
// Va chap qo'lidagi ulkan tosh parchasi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const CYCLOPS_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. To'qmoq bilan maydalash (Smash / Crushing club strike)
  smash: {
    hx: 15, hy: 10, torso: 25, head: -10, cape: 0,
    armL: 45, forearmL: -45,
    armR: -120, forearmR: 35, sword: 45,
    legL: -35, shinL: 30,
    legR: 25, shinR: 20,
    mouth: 20,
  },

  // 2. Bahaybat bo'kirish (Terrifying giant roar)
  roar: {
    hx: 0, hy: -5, torso: -8, head: -15, cape: 0,
    armL: -75, forearmL: -70,
    armR: -80, forearmR: -70, sword: 10,
    legL: 14, shinL: 8,
    legR: -14, shinR: 8,
    mouth: 30,
  },

  // 3. Tosh uloqtirish (Throwing heavy boulder)
  throw_rock: {
    hx: 0, hy: 0, torso: -15, head: 10, cape: 0,
    armL: -120, forearmL: 35,
    armR: 20, forearmR: -45, sword: 20,
    legL: -25, shinL: 15,
    legR: 20, shinR: 20,
    mouth: 15,
  },

  // 4. Qahru g'azab bilan tik turish (Towering giant stance)
  stand: {
    hx: 0, hy: 0, torso: 4, head: -2, cape: 0,
    armL: 20, forearmL: -35,
    armR: -30, forearmR: -45, sword: 15,
    legL: 10, shinL: 4,
    legR: -10, shinR: 4,
    mouth: 5,
  },

  // 5. Yer larzaga kelishi (Ground stomp)
  stomp: {
    hx: 0, hy: -10, torso: 10, head: 0, cape: 0,
    armL: 15, forearmL: -45,
    armR: -45, forearmR: -60, sword: 30,
    legL: -55, shinL: 45,
    legR: 15, shinR: 10,
    mouth: 18,
  },

  // 6. Og'ir qadam tashlash (Heavy thunderous march)
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 0,
    armL: 35, forearmL: -15,
    armR: -40, forearmR: -35, sword: 25,
    legL: -28, shinL: 20,
    legR: 28, shinR: 28,
    mouth: 6,
  },
};

export function getCyclopsMarkup(idPrefix: string = 'cyc_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Dev terisi (Bronze tanned giant skin) -->
        <linearGradient id="${p}cyclopsSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fdba74"/>
          <stop offset="50%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>

        <!-- Yagona ulkan ko'z gardishi (Giant Glowing Eye) -->
        <radialGradient id="${p}eyeGlow" cx="0.45" cy="0.45" r="0.55">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="30%" stop-color="#fef08a"/>
          <stop offset="70%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>

        <!-- Hayvon terisi yaktak (Fur Pelt) -->
        <linearGradient id="${p}peltGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="50%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#1c0b02"/>
        </linearGradient>

        <!-- Tikanli bahaybat to'qmoq (Spiked wooden tree club) -->
        <linearGradient id="${p}clubGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a16207"/>
          <stop offset="50%" stop-color="#713f12"/>
          <stop offset="100%" stop-color="#3f2305"/>
        </linearGradient>

        <!-- Tosh parchasi (Heavy rock boulder) -->
        <radialGradient id="${p}rockGrad" cx="0.4" cy="0.4" r="0.6">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="50%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#334155"/>
        </radialGradient>
      </defs>

      <!-- 1. CHAP OYOQ (BAHAYBAT MUSKULDOR OYOQ) -->
      <g id="${p}legL" transform="translate(-18, 0)">
        <path d="M-14,0 L14,0 L12,95 L-12,95 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="2"/>
        <circle cx="0" cy="0" r="14" fill="#7c2d12"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-12,0 L12,0 L11,95 L-11,95 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="2"/>
          <!-- Qo'pol charm tasmali sandal bog'ichi -->
          <line x1="-10" y1="35" x2="10" y2="55" stroke="#451a03" stroke-width="2.5"/>
          <line x1="10" y1="35" x2="-10" y2="55" stroke="#451a03" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="12" fill="#7c2d12"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-13,-2 L13,-2 L28,16 L22,20 L-13,20 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.5"/>
            <rect x="-13" y="16" width="41" height="5" rx="2" fill="#1c0b02"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(18, 0)">
        <path d="M-14,0 L14,0 L12,95 L-12,95 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="2"/>
        <circle cx="0" cy="0" r="14" fill="#7c2d12"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-12,0 L12,0 L11,95 L-11,95 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="2"/>
          <line x1="-10" y1="35" x2="10" y2="55" stroke="#451a03" stroke-width="2.5"/>
          <line x1="10" y1="35" x2="-10" y2="55" stroke="#451a03" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="12" fill="#7c2d12"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-13,-2 L13,-2 L28,16 L22,20 L-13,20 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.5"/>
            <rect x="-13" y="16" width="41" height="5" rx="2" fill="#1c0b02"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: BAHAYBAT MUSKULDOR KELBAT VA HAYVON TERISI -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l va Tosh -->
        <g id="${p}armL" transform="translate(-28, -110)">
          <circle cx="0" cy="0" r="16" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.8"/>
          <path d="M-13,0 L13,0 L11,70 L-11,70 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.8"/>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="11" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.5"/>
            <path d="M-11,0 L11,0 L10,60 L-10,60 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.8"/>
            <!-- Qalin charm bilakboz -->
            <rect x="-11.5" y="45" width="23" height="15" rx="2" fill="#451a03" stroke="#1c0b02" stroke-width="1"/>

            <g id="${p}wristL" transform="translate(0, 60)">
              <circle cx="0" cy="0" r="10" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1"/>

              <!-- PROP: ULKAN TOSH BOULDER -->
              <g id="${p}propL" transform="translate(0, 15)">
                <ellipse cx="0" cy="0" rx="18" ry="16" fill="url(#${p}rockGrad)" stroke="#1e293b" stroke-width="1.5"/>
                <path d="M-8,-6 L-2,8 L8,4" stroke="#1e293b" stroke-width="1.5" fill="none"/>
              </g>
            </g>
          </g>
        </g>

        <!-- Torso asosi (Keng muskuldor ko'krak) -->
        <path d="M-34,-125 L34,-125 L30,15 L-30,15 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="2.5"/>
        
        <!-- Yirtiq hayvon terisi (Diagonal fur pelt over shoulder) -->
        <path d="M-34,-125 L10,-125 L30,15 L-20,15 Z" fill="url(#${p}peltGrad)" stroke="#1c0b02" stroke-width="1.5"/>
        <path d="M-20,15 L-10,24 L0,15 L10,24 L20,15 L30,15" stroke="#1c0b02" stroke-width="1.5" fill="url(#${p}peltGrad)"/>

        <!-- Mushaklar bo'rtmasi -->
        <path d="M-20,-75 Q0,-65 20,-75" fill="none" stroke="#7c2d12" stroke-width="2"/>
        <line x1="0" y1="-75" x2="0" y2="0" stroke="#7c2d12" stroke-width="2"/>

        <!-- 3c. BOSH: ULKAN YAGONA KO'Z VA VAHSHIY CHEHRA -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin -->
          <rect x="-12" y="-12" width="24" height="15" fill="url(#${p}cyclopsSkin)"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-35" rx="24" ry="26" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.5"/>

          <!-- Qalin vajohatli qosh (Monobrow) -->
          <path d="M-18,-48 Q0,-54 18,-48" stroke="#1c0b02" stroke-width="4.5" stroke-linecap="round" fill="none"/>

          <!-- ULKAN BIR KO'Z (THE SINGLE CENTRAL CYCLOPS EYE) -->
          <ellipse cx="0" cy="-38" rx="13" ry="11" fill="#ffffff" stroke="#7c2d12" stroke-width="1.8"/>
          <!-- Sariq-olovrang iris va qora qorachiq -->
          <circle cx="0" cy="-38" r="7.5" fill="url(#${p}eyeGlow)" stroke="#9a3412" stroke-width="1"/>
          <circle cx="0" cy="-38" r="3.5" fill="#000000"/>
          <circle cx="2" cy="-40" r="1.5" fill="#ffffff"/>

          <!-- Qalin bahaybat burun -->
          <path d="M-4,-28 L0,-24 L4,-28" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>

          <!-- BAHAYBAT TISHLI OCHILUVCHI JAG' -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-12,-16 Q0,-8 12,-16 Q0,-22 -12,-16 Z" fill="#450a0a" stroke="#7c2d12" stroke-width="1.5"/>
            <!-- Qator sariq tishlar -->
            <polygon points="-8,-14 -6,-20 -4,-14" fill="#fef08a"/>
            <polygon points="-2,-14 0,-21 2,-14" fill="#fef08a"/>
            <polygon points="4,-14 6,-20 8,-14" fill="#fef08a"/>
          </g>

          <!-- Quloqlar -->
          <ellipse cx="-24" cy="-32" rx="4.5" ry="7" fill="url(#${p}cyclopsSkin)"/>
          <ellipse cx="24" cy="-32" rx="4.5" ry="7" fill="url(#${p}cyclopsSkin)"/>
        </g>

        <!-- O'ng qo'l va Bahaybat Tikanli To'qmoq (Massive Spiked Club) -->
        <g id="${p}armR" transform="translate(28, -110)">
          <circle cx="0" cy="0" r="16" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.8"/>
          <path d="M-13,0 L13,0 L11,70 L-11,70 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.8"/>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="11" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.5"/>
            <path d="M-11,0 L11,0 L10,60 L-10,60 Z" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1.8"/>
            <rect x="-11.5" y="45" width="23" height="15" rx="2" fill="#451a03" stroke="#1c0b02" stroke-width="1"/>

            <g id="${p}wristR" transform="translate(0, 60)">
              <circle cx="0" cy="0" r="10" fill="url(#${p}cyclopsSkin)" stroke="#7c2d12" stroke-width="1"/>

              <!-- PROP: BAHAYBAT TIKANLI TO'QMOQ (SPICED GIANT CLUB) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- To'qmoq tanasi (Tree trunk shape) -->
                <polygon points="-6,-10 6,-10 16,-90 -16,-90" fill="url(#${p}clubGrad)" stroke="#1c0b02" stroke-width="2"/>
                <ellipse cx="0" cy="-90" rx="16" ry="7" fill="#854d0e" stroke="#1c0b02" stroke-width="1.5"/>
                <!-- Tikanli po'lat qoziqlar (Iron Spikes) -->
                <polygon points="-16,-75 -28,-75 -16,-70" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
                <polygon points="16,-75 28,-75 16,-70" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
                <polygon points="-14,-50 -26,-50 -14,-45" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
                <polygon points="14,-50 26,-50 14,-45" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyCyclopsPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'cyc_'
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
    head.setAttribute('transform', `translate(0, -138) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(30, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const armL = find('armL');
  if (armL) armL.setAttribute('transform', `translate(-28, -110) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(28, -110) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-18, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(18, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

export function drawCyclopsCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `cyc_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1.15; // Naturally larger giant scale
  const flip = config.flipX ? -1 : 1;

  const markup = getCyclopsMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'cyclops',
    'class': 'rigged-cyclops-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = CYCLOPS_PRESET_POSES[poseName] || CYCLOPS_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyCyclopsPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
