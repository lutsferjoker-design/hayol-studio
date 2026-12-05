// ============================================================================
// GOBLIN (GOBLIN / MITTI YOVUZ MAHLUQ) — RIGGED SKELETAL FANTASY MONSTER
// O'rmon va g'orlarning makkor jonzoti:
// Och yashil teri, katta uchli quloqlar, egri burun va so'yloq tishlar,
// Yamoqli charm nimcha, suyakli marjon, zaharli egri xanjar va o'g'irlangan tillo xalta.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const GOBLIN_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Yashirinib poylash (Sneaking crouch with dagger ready)
  sneak: {
    hx: 0, hy: 25, torso: 20, head: -10, cape: 0,
    armL: 25, forearmL: -45,
    armR: -65, forearmR: 35, sword: 25,
    legL: -45, shinL: 55,
    legR: -30, shinR: 60,
    mouth: 6,
  },

  // 2. Qabih qahqaha (Wicked cackling laugh)
  cackle: {
    hx: 0, hy: 10, torso: -10, head: 22, cape: 0,
    armL: -75, forearmL: -60,
    armR: -75, forearmR: -60, sword: -15,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 25,
  },

  // 3. Xanjar zarbasi (Dagger stab / lunging attack)
  stab: {
    hx: 20, hy: 15, torso: 25, head: -12, cape: 0,
    armL: 35, forearmL: -30,
    armR: -105, forearmR: 10, sword: 40,
    legL: -35, shinL: 35,
    legR: 30, shinR: 20,
    mouth: 18,
  },

  // 4. O'g'irlangan oltin xalta bilan qochish (Stealing treasure sack)
  steal: {
    hx: 15, hy: 10, torso: 18, head: -6, cape: 0,
    armL: -55, forearmL: -75,
    armR: 15, forearmR: -35, sword: 15,
    legL: -30, shinL: 20,
    legR: 30, shinR: 30,
    mouth: 10,
  },

  // 5. Makkorona turish (Mischievous idle stance)
  stand: {
    hx: 0, hy: 10, torso: 6, head: -4, cape: 0,
    armL: 20, forearmL: -35,
    armR: -35, forearmR: -45, sword: 20,
    legL: 6, shinL: 8,
    legR: -6, shinR: 8,
    mouth: 4,
  },

  // 6. Qochish / Yugurish (Scampering away)
  walk: {
    hx: 15, hy: 12, torso: 15, head: -8, cape: 0,
    armL: 35, forearmL: -10,
    armR: -45, forearmR: -45, sword: 30,
    legL: -30, shinL: 25,
    legR: 30, shinR: 35,
    mouth: 6,
  },
};

export function getGoblinMarkup(idPrefix: string = 'gob_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Yashil goblin terisi gradienti (Olive Green Skin) -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#84cc16"/>
          <stop offset="50%" stop-color="#65a30d"/>
          <stop offset="100%" stop-color="#3f6212"/>
        </linearGradient>

        <!-- Yirtiq charm nimcha (Ragged Leather Vest) -->
        <linearGradient id="${p}vestGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="50%" stop-color="#542306"/>
          <stop offset="100%" stop-color="#2d1303"/>
        </linearGradient>

        <!-- Zaharli xanjar tig'i (Poisoned Dagger) -->
        <linearGradient id="${p}daggerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="40%" stop-color="#4ade80"/>
          <stop offset="80%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>

        <!-- Tillo xalta (Gold Coin Sack) -->
        <radialGradient id="${p}sackGrad" cx="0.4" cy="0.4" r="0.6">
          <stop offset="0%" stop-color="#d97706"/>
          <stop offset="60%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#451a03"/>
        </radialGradient>
      </defs>

      <!-- 1. CHAP OYOQ -->
      <g id="${p}legL" transform="translate(-13, 0)">
        <path d="M-9,0 L9,0 L8,80 L-8,80 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.8"/>
        <!-- Shimidagi yamoq -->
        <rect x="-6" y="25" width="12" height="15" rx="1.5" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
        <circle cx="0" cy="0" r="9" fill="#1a2e05"/>

        <g id="${p}shinL" transform="translate(0, 80)">
          <path d="M-8,0 L8,0 L7,75 L-7,75 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="8" fill="#1a2e05"/>

          <g id="${p}footL" transform="translate(0, 75)">
            <!-- Uchli yirtiq etik / panja -->
            <path d="M-9,-2 L9,-2 L22,12 L16,16 L-10,16 Z" fill="#451a03" stroke="#271003" stroke-width="1.2"/>
            <polygon points="18,12 26,10 20,16" fill="#facc15"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(13, 0)">
        <path d="M-9,0 L9,0 L8,80 L-8,80 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="9" fill="#1a2e05"/>

        <g id="${p}shinR" transform="translate(0, 80)">
          <path d="M-8,0 L8,0 L7,75 L-7,75 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="8" fill="#1a2e05"/>

          <g id="${p}footR" transform="translate(0, 75)">
            <path d="M-9,-2 L9,-2 L22,12 L16,16 L-10,16 Z" fill="#451a03" stroke="#271003" stroke-width="1.2"/>
            <polygon points="18,12 26,10 20,16" fill="#facc15"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: YIRTIC CHARM NIMCHA VA SUYAKLI MARJON -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l va Tillo Xalta -->
        <g id="${p}armL" transform="translate(-20, -95)">
          <circle cx="0" cy="0" r="11" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>
          <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 55)">
            <circle cx="0" cy="0" r="8" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.2"/>
            <path d="M-8,0 L8,0 L7,45 L-7,45 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>
            <!-- Qora tikanli bilaguzuk -->
            <rect x="-8.5" y="35" width="17" height="8" rx="1.5" fill="#1c1917" stroke="#000000" stroke-width="0.8"/>

            <g id="${p}wristL" transform="translate(0, 55)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="0.8"/>

              <!-- PROP: O'G'IRLANGAN TILLO XALTA (GOLD SACK) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <ellipse cx="2" cy="14" rx="14" ry="16" fill="url(#${p}sackGrad)" stroke="#271003" stroke-width="1.5"/>
                <!-- Xalta boylami -->
                <rect x="-5" y="0" width="14" height="4" rx="1" fill="#ca8a04"/>
                <path d="M2,-4 L0,2 L6,2 Z" fill="#d97706"/>
                <!-- Tillo tanga ramzi -->
                <circle cx="2" cy="14" r="5" fill="#facc15" stroke="#a16207" stroke-width="1"/>
                <line x1="2" y1="11" x2="2" y2="17" stroke="#713f12" stroke-width="1"/>
              </g>
            </g>
          </g>
        </g>

        <!-- Torso asosi (Biroz bukur goblin gavdasi) -->
        <path d="M-22,-105 L22,-105 L20,8 L-20,8 Z" fill="url(#${p}vestGrad)" stroke="#271003" stroke-width="2"/>
        <!-- Yirtiq chetlar va xoch choklar -->
        <path d="M-6,-90 L-2,-80 L-6,-70" stroke="#fde047" stroke-width="1" fill="none"/>
        <path d="M6,-90 L2,-80 L6,-70" stroke="#fde047" stroke-width="1" fill="none"/>
        <line x1="-20" y1="5" x2="20" y2="5" stroke="#1c1917" stroke-width="3"/>

        <!-- Suyakli marjon (Bone necklace) -->
        <path d="M-14,-100 Q0,-80 14,-100" fill="none" stroke="#292524" stroke-width="1.5"/>
        <polygon points="-7,-85 -5,-75 -9,-75" fill="#f1f5f9"/>
        <polygon points="0,-82 2,-72 -2,-72" fill="#f1f5f9"/>
        <polygon points="7,-85 9,-75 5,-75" fill="#f1f5f9"/>

        <!-- 3c. BOSH: KATTA UCHLI QULOQLAR, EGRI BURUN VA SO'YLOQ TISHLAR -->
        <g id="${p}head" transform="translate(0, -115)">
          <rect x="-7" y="-10" width="14" height="12" fill="url(#${p}skinGrad)"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-30" rx="19" ry="21" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1"/>

          <!-- Katta uchli quloqlar (Giant Pointed Goblin Ears) -->
          <!-- Chap quloq -->
          <path d="M-17,-34 C-35,-45 -48,-20 -18,-18 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>
          <path d="M-18,-30 Q-32,-35 -20,-22" fill="#f87171" opacity="0.4"/>
          <!-- Oltin sirg'a -->
          <circle cx="-32" cy="-28" r="3" fill="none" stroke="#facc15" stroke-width="1.5"/>

          <!-- O'ng quloq -->
          <path d="M17,-34 C35,-45 48,-20 18,-18 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>
          <path d="M18,-30 Q32,-35 20,-22" fill="#f87171" opacity="0.4"/>

          <!-- Sariq ayyor ko'zlar (Sly yellow eyes with slit pupils) -->
          <ellipse cx="-8" cy="-32" rx="4" ry="4.5" fill="#fde047" stroke="#854d0e" stroke-width="0.8"/>
          <ellipse cx="-8" cy="-32" rx="1.2" ry="3.5" fill="#000000"/>
          <ellipse cx="8" cy="-32" rx="4" ry="4.5" fill="#fde047" stroke="#854d0e" stroke-width="0.8"/>
          <ellipse cx="8" cy="-32" rx="1.2" ry="3.5" fill="#000000"/>

          <!-- Uzun egri burun va so'gal (Long Hooked Nose with Wart) -->
          <path d="M0,-34 L-4,-18 L2,-18" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="-4" cy="-22" r="1.5" fill="#3f6212"/>

          <!-- Makkor so'yloq tishli og'iz (Fanged Grin) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-9,-12 Q0,-6 9,-12 Q0,-18 -9,-12 Z" fill="#1c1917" stroke="#1a2e05" stroke-width="1"/>
            <!-- Pastki ikkita o'tkir so'yloq tish -->
            <polygon points="-6,-9 -4,-18 -2,-9" fill="#fef08a"/>
            <polygon points="6,-9 4,-18 2,-9" fill="#fef08a"/>
          </g>

          <!-- Boshidagi siyrak qora tuklar -->
          <path d="M-8,-48 L-6,-56 L-4,-49" stroke="#000000" stroke-width="1.5"/>
          <path d="M0,-50 L2,-60 L4,-50" stroke="#000000" stroke-width="1.5"/>
          <path d="M6,-49 L9,-57 L8,-48" stroke="#000000" stroke-width="1.5"/>
        </g>

        <!-- O'ng qo'l va Zaharli Egri Xanjar -->
        <g id="${p}armR" transform="translate(20, -95)">
          <circle cx="0" cy="0" r="11" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>
          <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 55)">
            <circle cx="0" cy="0" r="8" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.2"/>
            <path d="M-8,0 L8,0 L7,45 L-7,45 Z" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="1.5"/>
            <rect x="-8.5" y="35" width="17" height="8" rx="1.5" fill="#1c1917" stroke="#000000" stroke-width="0.8"/>

            <g id="${p}wristR" transform="translate(0, 55)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}skinGrad)" stroke="#1a2e05" stroke-width="0.8"/>

              <!-- PROP: ZAHARLI EGRI XANJAR (POISONED JAGGED DAGGER) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Charm dastak -->
                <rect x="-3" y="-8" width="6" height="20" rx="1" fill="#451a03" stroke="#271003" stroke-width="0.8"/>
                <polygon points="-8,-8 8,-8 6,-5 -6,-5" fill="#ca8a04"/>
                <circle cx="0" cy="13" r="3" fill="#ca8a04"/>

                <!-- Egri zaharli tig' (Curved blade dripping poison) -->
                <path d="M-5,-8 L-8,-38 L0,-46 L6,-32 L3,-8 Z" fill="url(#${p}daggerGrad)" stroke="#14532d" stroke-width="1.2"/>
                <circle cx="-1" cy="-44" r="1.5" fill="#4ade80" filter="drop-shadow(0 0 2px #4ade80)"/>
                <!-- Zahar tomchisi -->
                <path d="M-3,-25 Q-6,-20 -3,-18 Q0,-20 -3,-25 Z" fill="#22c55e"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyGoblinPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'gob_'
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
    head.setAttribute('transform', `translate(0, -115) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(25, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const armL = find('armL');
  if (armL) armL.setAttribute('transform', `translate(-20, -95) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 55) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(20, -95) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 55) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-13, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 80) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(13, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 80) rotate(${pose.shinR || 0})`);
}

export function drawGoblinCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `gob_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getGoblinMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'goblin',
    'class': 'rigged-goblin-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = GOBLIN_PRESET_POSES[poseName] || GOBLIN_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyGoblinPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
