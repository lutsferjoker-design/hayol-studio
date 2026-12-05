// ============================================================================
// KO'CHA MUSIQACHISI / GITARACHI DAYDI (STREET MUSICIAN / BUSKER) — RIGGED SKELETAL CHARACTER
// Ko'cha san'atkori / darbadar sozanda:
// Eskirgan jigarbarang velvet nimcha/kurtka, jun sharf, kasketka (Flat Cap),
// Ochiq barmoqli qo'lqoplar, klassik yog'och akustik gitara,
// Yerdagi baxmal qoplamali ochiq gitara g'ilofi va tangalar.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface StreetMusicianPoseState extends HeroPoseState {
  guitar?: number;
}

export const STREET_MUSICIAN_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Gitara chalish (Strumming guitar while standing)
  play_guitar: {
    hx: 0, hy: 0, torso: 5, head: -6, cape: 0,
    armL: -55, forearmL: -75,
    armR: -45, forearmR: -55, sword: 20,
    legL: 8, shinL: 5,
    legR: -8, shinR: 5,
    mouth: 8,
  },

  // 2. Jonli kuylash (Singing passionately with head back)
  sing: {
    hx: 0, hy: 0, torso: 8, head: -14, cape: 0,
    armL: -60, forearmL: -70,
    armR: -40, forearmR: -65, sword: 25,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 22,
  },

  // 3. Tinch turish (Standing holding guitar)
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 0,
    armL: 20, forearmL: -30,
    armR: -30, forearmR: -45, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 3,
  },

  // 4. Qutiga o'tirib chalish (Sitting on crate playing)
  sit: {
    hx: 0, hy: 50, torso: 14, head: -8, cape: 0,
    armL: -55, forearmL: -75,
    armR: -45, forearmR: -55, sword: 25,
    legL: -60, shinL: 70,
    legR: -40, shinR: 80,
    mouth: 10,
  },

  // 5. Ta'zim qilish / Rahmat aytish (Bowing in gratitude)
  bow: {
    hx: 0, hy: 15, torso: 28, head: 15, cape: 0,
    armL: -25, forearmL: -45,
    armR: -35, forearmR: -35, sword: 40,
    legL: 6, shinL: 6,
    legR: -6, shinR: 6,
    mouth: 14,
  },

  // 6. Gitara bilan ko'chada yurish (Walking down the street)
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 0,
    armL: 30, forearmL: -15,
    armR: -40, forearmR: -40, sword: 30,
    legL: -26, shinL: 18,
    legR: 26, shinR: 28,
    mouth: 4,
  },
};

export const STREET_MUSICIAN_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 68],
  wristL: [0, 68],
  armR: [24, -110],
  forearmR: [0, 68],
  wristR: [0, 68],
  guitar: [0, 10],
  legL: [-15, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [15, 0],
  shinR: [0, 95],
  footR: [0, 95],
} as const;

export function getStreetMusicianMarkup(idPrefix: string = 'mus_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Velvet kurtka (Worn Corduroy Jacket Gradient) -->
        <linearGradient id="${p}jacketGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#854d0e"/>
          <stop offset="50%" stop-color="#713f12"/>
          <stop offset="100%" stop-color="#3f2305"/>
        </linearGradient>

        <!-- Akustik Gitara yog'och gradienti (Amber Spruce Sunburst Guitar) -->
        <radialGradient id="${p}guitarBody" cx="0.45" cy="0.45" r="0.6">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="40%" stop-color="#f59e0b"/>
          <stop offset="75%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#451a03"/>
        </radialGradient>

        <!-- Gitara dasta yog'ochi (Rosewood Fretboard) -->
        <linearGradient id="${p}fretboardGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#57534e"/>
          <stop offset="50%" stop-color="#292524"/>
          <stop offset="100%" stop-color="#1c1917"/>
        </linearGradient>

        <!-- Moviy yamoqli shim (Faded Patched Trousers) -->
        <linearGradient id="${p}pantsGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Teri rangi (Quyoshda toblangan samimiy chehra) -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="60%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>

        <!-- Zangori jun sharf (Knitted Teal Scarf) -->
        <linearGradient id="${p}scarfGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0f766e"/>
          <stop offset="50%" stop-color="#115e59"/>
          <stop offset="100%" stop-color="#134e4a"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Yamoqli shim va eskirgan charm etik) -->
      <g id="${p}legL" transform="translate(-15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}pantsGrad)" stroke="#1e293b" stroke-width="1.8"/>
        <!-- Tizzadagi charm yamoq -->
        <rect x="-7" y="35" width="14" height="16" rx="2" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
        <line x1="-5" y1="33" x2="-5" y2="37" stroke="#e2e8f0" stroke-width="0.8"/>
        <line x1="5" y1="33" x2="5" y2="37" stroke="#e2e8f0" stroke-width="0.8"/>
        <circle cx="0" cy="0" r="11" fill="#1e293b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}pantsGrad)" stroke="#1e293b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="9" fill="#1e293b"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#1c0b02"/>
            <line x1="2" y1="2" x2="8" y2="2" stroke="#ca8a04" stroke-width="1"/>
            <line x1="4" y1="6" x2="10" y2="6" stroke="#ca8a04" stroke-width="1"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}pantsGrad)" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#1e293b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}pantsGrad)" stroke="#1e293b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="9" fill="#1e293b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#1c0b02"/>
            <line x1="2" y1="2" x2="8" y2="2" stroke="#ca8a04" stroke-width="1"/>
            <line x1="4" y1="6" x2="10" y2="6" stroke="#ca8a04" stroke-width="1"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: VELVET KURTKA, SHARF VA GITARA -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (GAVDA ORQASIDA / GITARA GRIFINI USHLAGAN) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,68 L-9,68 Z" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.5"/>
          <!-- Tirsak yamoq -->
          <ellipse cx="0" cy="45" rx="6" ry="10" fill="#451a03" stroke="#1c0b02" stroke-width="0.8"/>

          <g id="${p}forearmL" transform="translate(0, 68)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.5"/>
            <!-- Barmoqsiz jun qo'lqop -->
            <rect x="-9.5" y="47" width="19" height="12" rx="2" fill="#1c1917" stroke="#44403c" stroke-width="1"/>

            <!-- Chap kaft (Fretboarddagi akkord barmoqlari) -->
            <g id="${p}wristL" transform="translate(0, 68)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}skinGrad)"/>
              <rect x="-5" y="-2" width="10" height="14" rx="4" fill="url(#${p}skinGrad)"/>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA ASOSI: KURTKA VA SHARF -->
        <!-- Kurtka korpusi -->
        <path d="M-28,-120 L28,-120 L26,10 L-26,10 Z" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="2"/>
        <!-- Kurtka tugmalari -->
        <circle cx="0" cy="-70" r="3" fill="#ca8a04" stroke="#713f12" stroke-width="0.8"/>
        <circle cx="0" cy="-45" r="3" fill="#ca8a04" stroke="#713f12" stroke-width="0.8"/>
        <circle cx="0" cy="-20" r="3" fill="#ca8a04" stroke="#713f12" stroke-width="0.8"/>

        <!-- Qalin jun sharf (Warm Knitted Scarf) -->
        <g transform="translate(0, -122)">
          <ellipse cx="0" cy="2" rx="21" ry="10" fill="url(#${p}scarfGrad)" stroke="#134e4a" stroke-width="1.5"/>
          <path d="M-6,5 L-4,35 L4,35 L6,5 Z" fill="url(#${p}scarfGrad)" stroke="#134e4a" stroke-width="1.2"/>
          <line x1="-3" y1="35" x2="-3" y2="42" stroke="#0f766e" stroke-width="1.5"/>
          <line x1="0" y1="35" x2="0" y2="42" stroke="#0f766e" stroke-width="1.5"/>
          <line x1="3" y1="35" x2="3" y2="42" stroke="#0f766e" stroke-width="1.5"/>
        </g>

        <!-- Gitara tasmasi (Guitar shoulder strap across chest) -->
        <line x1="-24" y1="-110" x2="20" y2="-10" stroke="#1c1917" stroke-width="5" stroke-linecap="round"/>
        <line x1="-24" y1="-110" x2="20" y2="-10" stroke="#ca8a04" stroke-width="1" stroke-dasharray="4 2"/>

        <!-- 3c. BOSH, SOQOL VA KASKETKA (FLAT CAP) -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="-12" width="16" height="15" fill="url(#${p}skinGrad)"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-35" rx="21" ry="24" fill="url(#${p}skinGrad)" stroke="#ea580c" stroke-width="0.8"/>

          <!-- Quloqlar -->
          <ellipse cx="-21" cy="-34" rx="4" ry="6" fill="url(#${p}skinGrad)"/>
          <ellipse cx="21" cy="-34" rx="4" ry="6" fill="url(#${p}skinGrad)"/>

          <!-- Qoshlar -->
          <path d="M-15,-45 Q-10,-48 -4,-45" stroke="#44403c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M4,-45 Q10,-48 15,-45" stroke="#44403c" stroke-width="2.5" stroke-linecap="round" fill="none"/>

          <!-- Mungli, samimiy musiqachi ko'zlari -->
          <ellipse cx="-9" cy="-37" rx="3" ry="3.5" fill="#1e293b"/>
          <circle cx="-8" cy="-38.5" r="1.2" fill="#ffffff"/>
          <ellipse cx="9" cy="-37" rx="3" ry="3.5" fill="#1e293b"/>
          <circle cx="10" cy="-38.5" r="1.2" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M0,-38 L-1.5,-28 L2,-28" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- QALIN KULRANG SOQOL VA MO'YLOV -->
          <path d="M-18,-27 C-20,-12 -16,14 0,15 C16,14 20,-12 18,-27 C14,-20 8,-23 0,-23 C-8,-23 -14,-20 -18,-27 Z" fill="#94a3b8" stroke="#475569" stroke-width="1"/>
          <!-- Mo'ylov -->
          <path d="M0,-23 C-5,-23 -12,-25 -15,-20 C-13,-16 -5,-17 0,-20 C5,-17 13,-16 15,-20 C12,-25 5,-23 0,-23 Z" fill="#64748b"/>

          <!-- HARAKATLANUVCHI JAG' (KUYLASH UCHUN OG'IZ) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-7,-19 Q0,-12 7,-19" fill="#1e293b" stroke="#7f1d1d" stroke-width="1.5"/>
            <path d="M-5,-19 Q0,-15 5,-19" fill="#ffffff"/>
          </g>

          <!-- KASKETKA (RUSTIC FLAT CAP) -->
          <g transform="translate(0, -48)">
            <!-- Soch jingalaklari -->
            <path d="M-22,3 L-26,12 L-20,10 Z" fill="#64748b"/>
            <path d="M22,3 L26,12 L20,10 Z" fill="#64748b"/>

            <!-- Kasketka korpusi -->
            <path d="M-24,3 C-26,-20 26,-20 24,3 L18,8 L-18,8 Z" fill="#3f2305" stroke="#1c0b02" stroke-width="1.8"/>
            <!-- Kasketka soyaboni (Visor) -->
            <path d="M-22,5 Q0,10 26,3 Q16,1 10,-2 L-18,2 Z" fill="#291402" stroke="#1c0b02" stroke-width="1.2"/>
            <circle cx="0" cy="-14" r="2.5" fill="#78350f"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L VA AKUSTIK GITARA (GUITAR & RIGHT ARM) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,68 L-9,68 Z" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 68)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}jacketGrad)" stroke="#292524" stroke-width="1.5"/>
            <rect x="-9.5" y="47" width="19" height="12" rx="2" fill="#1c1917" stroke="#44403c" stroke-width="1"/>

            <!-- O'ng kaft (Torlarni chertuvchi barmoqlar) -->
            <g id="${p}wristR" transform="translate(0, 68)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}skinGrad)"/>
              <rect x="-5" y="-2" width="10" height="14" rx="4" fill="url(#${p}skinGrad)"/>

              <!-- PROP: AKUSTIK GITARA (AMBER SUNBURST ACOUSTIC GUITAR) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Gitara korpusi (Lower & Upper bout figure-8 body) -->
                <!-- Pastki katta qism -->
                <ellipse cx="-15" cy="18" rx="28" ry="24" fill="url(#${p}guitarBody)" stroke="#271504" stroke-width="2"/>
                <!-- Yuqori kichikroq qism -->
                <ellipse cx="-42" cy="12" rx="22" ry="19" fill="url(#${p}guitarBody)" stroke="#271504" stroke-width="2"/>
                <!-- Birlashtiruvchi bel qismi -->
                <ellipse cx="-28" cy="15" rx="18" ry="16" fill="url(#${p}guitarBody)"/>

                <!-- Rezonator teshigi (Soundhole & Rosette) -->
                <circle cx="-30" cy="15" r="9.5" fill="#1c0b02" stroke="#fef08a" stroke-width="1.5"/>
                <circle cx="-30" cy="15" r="11" fill="none" stroke="#78350f" stroke-width="0.8"/>

                <!-- Plastinka (Tortoiseshell pickguard) -->
                <path d="M-22,12 C-20,18 -18,22 -24,24 C-26,20 -25,14 -22,12 Z" fill="#7f1d1d" opacity="0.9"/>

                <!-- Gitara dastasi (Fretboard Neck) -->
                <rect x="-90" y="11" width="55" height="8" rx="1.5" fill="url(#${p}fretboardGrad)" stroke="#1c1917" stroke-width="1"/>
                <!-- Pardalar (Frets) -->
                <line x1="-80" y1="11" x2="-80" y2="19" stroke="#94a3b8" stroke-width="0.8"/>
                <line x1="-70" y1="11" x2="-70" y2="19" stroke="#94a3b8" stroke-width="0.8"/>
                <line x1="-60" y1="11" x2="-60" y2="19" stroke="#94a3b8" stroke-width="0.8"/>
                <line x1="-50" y1="11" x2="-50" y2="19" stroke="#94a3b8" stroke-width="0.8"/>
                <line x1="-40" y1="11" x2="-40" y2="19" stroke="#94a3b8" stroke-width="0.8"/>

                <!-- Gitara kallagi va quloqlari (Headstock & Tuning Pegs) -->
                <path d="M-90,10 L-106,8 L-106,22 L-90,20 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.2"/>
                <circle cx="-102" cy="6" r="2" fill="#e2e8f0"/>
                <circle cx="-96" cy="6" r="2" fill="#e2e8f0"/>
                <circle cx="-102" cy="24" r="2" fill="#e2e8f0"/>
                <circle cx="-96" cy="24" r="2" fill="#e2e8f0"/>

                <!-- Simlar (Steel strings) -->
                <line x1="-104" y1="13" x2="-6" y2="16" stroke="#ffffff" stroke-width="0.7" opacity="0.85"/>
                <line x1="-104" y1="15" x2="-6" y2="18" stroke="#ffffff" stroke-width="0.7" opacity="0.85"/>
                <line x1="-104" y1="17" x2="-6" y2="20" stroke="#ffffff" stroke-width="0.7" opacity="0.85"/>

                <!-- Ko'prikcha (Rosewood Bridge) -->
                <rect x="-8" y="14" width="6" height="12" rx="1.5" fill="#292524" stroke="#000000" stroke-width="0.8"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyStreetMusicianPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'mus_'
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
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 68) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 68) rotate(${pose.forearmR || 0})`);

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

export function drawStreetMusicianCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `mus_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getStreetMusicianMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'street_musician',
    'class': 'rigged-musician-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'play_guitar';
  const basePose = STREET_MUSICIAN_PRESET_POSES[poseName] || STREET_MUSICIAN_PRESET_POSES.play_guitar;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyStreetMusicianPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
