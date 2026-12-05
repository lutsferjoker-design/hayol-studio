// ============================================================================
// MUZ ZOMBI (FROSTBITE ARCTIC ZOMBIE / FROZEN UNDEAD) — RIGGED SKELETAL RIG
// Asrlar davomida shimoliy muzliklarda qotib qolgan vahimali muz zombisi:
//  • Yaltiroq muzlagan moviy-feruza teri (Glacial Cyan & Frostbite Skin)
//  • Bosh suyagidan bo'rtib chiqqan muz nayzalari (Crown of Glacial Ice Spikes)
//  • Qahraton blizzard ko'zlar — ko'zni qamashtiruvchi oq-moviy nurlar
//  • Muzlagan qadimiy shimoliy po'stin va qirov qoplagan mo'yna yoqa
//  • Ko'krakda ochilib qolgan muzlagan yurak (Glowing Cryo Ice Core)
//  • Chap qo'lda: O'tkir muz qotgan o'tkir tirnoqlar (Icicle Razor Claws)
//  • O'ng qo'lda: Yirik muz nayzasi / toshdek qotgan muz tayoq (Glacial Ice Club)
//  • Muz parchalari bilan qoplangan artikulyatsiyalangan jag'
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface FrostZombiePoseState extends HeroPoseState {
  iceClub?: number;
  frostClaw?: number;
}

export const FROST_ZOMBIE_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Muzlagan sovuq turish (Chilling Frozen Stance)
  stand: {
    hx: 0, hy: 0, torso: 6, head: -4, cape: 0,
    armL: -45, forearmL: -25,
    armR: -35, forearmR: -35, sword: 35,
    legL: 8, shinL: 10,
    legR: -8, shinR: 12,
    mouth: 6,
  },

  // 2. Muz nayzasi bilan zarba (Glacial Strike Attack)
  strike: {
    hx: 15, hy: 5, torso: 22, head: -15, cape: 0,
    armL: -60, forearmL: -60,
    armR: -130, forearmR: -45, sword: 80,
    legL: 35, shinL: 15,
    legR: -30, shinR: 45,
    mouth: 24,
  },

  // 3. Muz qotgan changallash (Frostbite Claw Swipe)
  claw_swipe: {
    hx: 10, hy: 0, torso: 15, head: -10, cape: 0,
    armL: -115, forearmL: -10,
    armR: -25, forearmR: -60, sword: 20,
    legL: 20, shinL: 10,
    legR: -18, shinR: 25,
    mouth: 18,
  },

  // 4. Qor bo'roni faryodi (Blizzard Howl)
  howl: {
    hx: 0, hy: -8, torso: -20, head: 28, cape: 0,
    armL: -135, forearmL: -50,
    armR: -130, forearmR: -45, sword: -20,
    legL: -10, shinL: 8,
    legR: 12, shinR: 8,
    mouth: 34,
  },

  // 5. Qirov bosgan og'ir qadam (Creaking Arctic Stride)
  walk: {
    hx: 10, hy: 5, torso: 12, head: -8, cape: 0,
    armL: 25, forearmL: 10,
    armR: -40, forearmR: -30, sword: 40,
    legL: -24, shinL: 14,
    legR: 24, shinR: 26,
    mouth: 8,
  },
};

export const FROST_ZOMBIE_OFFSETS = {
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

export function getFrostZombieMarkup(idPrefix: string = 'frzb_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Muzlagan feruza teri gradienti (Glacial Ice Skin) -->
        <linearGradient id="${p}frostSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="35%" stop-color="#7dd3fc"/>
          <stop offset="75%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>

        <!-- Qadimiy muzlagan kiyim (Frozen Tunic) -->
        <linearGradient id="${p}frostCloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Shaffof muz kristallari (Crystal Ice) -->
        <linearGradient id="${p}crystalIce" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#bae6fd"/>
          <stop offset="80%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>

        <!-- Blizzard ko'zlari nuri (Piercing White Ice Eyes) -->
        <radialGradient id="${p}frostEyeGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#67e8f9"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </radialGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Muz qatlamlari bilan qoplangan oyoq) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}frostCloth)" stroke="#0f172a" stroke-width="2"/>
        <!-- Qirov va muz kristali -->
        <polygon points="-8,40 2,25 4,55" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L10,95 L-10,95 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2"/>
          <line x1="-1" y1="10" x2="-1" y2="80" stroke="#bae6fd" stroke-width="1.8"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Muz qotgan qadimiy etik -->
            <path d="M-12,-6 L11,-6 L26,10 L22,18 L-13,18 Z" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>
            <polygon points="12,18 20,4 25,18" fill="url(#${p}crystalIce)"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L12,95 L-11,95 Z" fill="url(#${p}frostCloth)" stroke="#0f172a" stroke-width="2"/>
        <polygon points="6,30 14,48 4,52" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-10,95 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2"/>
          <line x1="2" y1="8" x2="2" y2="85" stroke="#bae6fd" stroke-width="1.8"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-12,-6 L11,-6 L26,10 L22,18 L-13,18 Z" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>
            <polygon points="10,18 18,2 24,18" fill="url(#${p}crystalIce)"/>
          </g>
        </g>
      </g>

      <!-- 3. TORSO (Muzlagan po'stin, qirov bosgan yoqa va muz yurak) -->
      <g id="${p}torso" transform="translate(0, 0)">
        <path d="M-27,-115 L27,-115 L22,10 L-22,10 Z" fill="url(#${p}frostCloth)" stroke="#0f172a" stroke-width="2.2"/>

        <!-- Qirov bosgan mo'yna yoqa (Frost Fur Collar) -->
        <path d="M-30,-115 Q0,-88 30,-115 Q18,-130 0,-125 Q-18,-130 -30,-115 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.8"/>

        <!-- Yirtilgan ko'krak va muzlagan yurak (Glowing Cryo Heart) -->
        <path d="M-10,-85 Q0,-60 -6,-35 Q-18,-45 -20,-75 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="1.5"/>
        <circle cx="-10" cy="-60" r="10" fill="url(#${p}frostEyeGlow)"/>
        <polygon points="-10,-72 -3,-60 -10,-48 -17,-60" fill="#ffffff" opacity="0.85"/>

        <!-- Muzlagan qovurg'a nayzalari -->
        <path d="M-15,-70 L-2,-68" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M-14,-55 L-1,-53" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M-12,-40 L0,-38" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Qalin kamar -->
        <rect x="-24" y="-6" width="48" height="15" fill="#0f172a" stroke="#0284c7" stroke-width="1.5"/>
        <polygon points="-6,-6 6,-6 0,8" fill="url(#${p}crystalIce)"/>

        <!-- 4. BOSH VA MUZ TOJ (HEAD & CROWN OF ICE SPIKES) -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-9" y="0" width="18" height="24" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="1.5"/>

          <!-- Bosh asosi -->
          <ellipse cx="0" cy="-35" rx="26" ry="33" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2.2"/>

          <!-- Boshdan o'sib chiqqan shaffof muz nayzalari (Glacial Horn Spikes) -->
          <polygon points="-18,-55 -32,-92 -10,-65" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1.5"/>
          <polygon points="-8,-65 -8,-102 4,-65" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1.5"/>
          <polygon points="6,-65 24,-96 16,-55" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1.5"/>

          <!-- Yuzdagi muz yoriqlari (Ice Fissures) -->
          <path d="M-14,-48 L-4,-40 L-10,-30" stroke="#ffffff" stroke-width="1.2" fill="none"/>
          <path d="M12,-48 L6,-42 L14,-32" stroke="#ffffff" stroke-width="1.2" fill="none"/>

          <!-- Chaqnovchi qor bo'roni ko'zlari (Piercing White-Cyan Eyes) -->
          <ellipse cx="-11" cy="-36" rx="8" ry="7" fill="#0369a1"/>
          <ellipse cx="-11" cy="-36" rx="6" ry="5" fill="url(#${p}frostEyeGlow)"/>
          <circle cx="-11" cy="-36" r="2.5" fill="#ffffff"/>

          <ellipse cx="11" cy="-36" rx="8" ry="7" fill="#0369a1"/>
          <ellipse cx="11" cy="-36" rx="6" ry="5" fill="url(#${p}frostEyeGlow)"/>
          <circle cx="11" cy="-36" r="2.5" fill="#ffffff"/>

          <!-- Qosh o'rnidagi muz parchalari -->
          <path d="M-18,-45 L-4,-41" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M18,-45 L4,-41" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>

          <!-- 5. HARAKATLANUVCHI JAG' (MOVABLE ICICLE JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-17,-18 Q0,-7 17,-18 L13,-3 Q0,8 -13,-3 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2"/>
            <!-- Og'iz ichi qorong'ulik -->
            <path d="M-13,-16 Q0,-9 13,-16 Q0,1 -13,-16 Z" fill="#082f49"/>
            <!-- Qotgan muz tishlar (Icicle Fangs) -->
            <polygon points="-11,-16 -9,-8 -7,-16" fill="#e0f2fe"/>
            <polygon points="-5,-15 -3,-6 -1,-15" fill="#e0f2fe"/>
            <polygon points="1,-15 3,-6 5,-15" fill="#e0f2fe"/>
            <polygon points="7,-16 9,-8 11,-16" fill="#e0f2fe"/>
            <!-- Jag'dan osilib turgan qirov stalaktitlari -->
            <polygon points="-8,-2 -6,14 -4,-2" fill="url(#${p}crystalIce)"/>
            <polygon points="4,-2 6,18 8,-2" fill="url(#${p}crystalIce)"/>
          </g>
        </g>

        <!-- 6. CHAP QO'L (O'TKIR MUZ TIRNOQLAR / ICICLE CLAW) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <path d="M-12,0 L12,0 L14,70 L-13,70 Z" fill="url(#${p}frostCloth)" stroke="#0f172a" stroke-width="2"/>
          <circle cx="0" cy="0" r="13" fill="#1e293b"/>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <path d="M-13,0 L13,0 L16,70 L-15,70 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2.2"/>
            <!-- Tirsakdan o'sib chiqqan muz kristali -->
            <polygon points="-13,30 -28,45 -15,50" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1.2"/>

            <g id="${p}wristL" transform="translate(0, 70)">
              <path d="M-13,-4 L13,-4 L16,20 L-15,20 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2"/>
              <!-- O'tkir shaffof muz tirnoqlar -->
              <polygon points="-14,18 -20,44 -9,20" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>
              <polygon points="-7,20 -7,48 -1,20" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>
              <polygon points="1,20 5,49 7,20" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>
              <polygon points="9,18 18,42 15,18" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>
            </g>
          </g>
        </g>

        <!-- 7. O'NG QO'L (YIRIK MUZ NAYZASI / GLACIAL ICE CLUB) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <path d="M-12,0 L12,0 L13,70 L-14,70 Z" fill="url(#${p}frostCloth)" stroke="#0f172a" stroke-width="2"/>
          <circle cx="0" cy="0" r="13" fill="#1e293b"/>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <path d="M-13,0 L13,0 L14,70 L-14,70 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="2"/>

            <g id="${p}wristR" transform="translate(0, 70)">
              <path d="M-11,-4 L11,-4 L13,18 L-12,18 Z" fill="url(#${p}frostSkin)" stroke="#0369a1" stroke-width="1.8"/>

              <!-- Yirik muz tayoq / Muz nayzasi (Glacial Ice Club Prop) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <!-- Muz nayzasi dasta qismi -->
                <polygon points="-5,-45 5,-45 7,65 -7,65" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1.8"/>
                <!-- Nayza uchi (Shard point) -->
                <polygon points="0,-78 8,-42 -8,-42" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
                <!-- Muz bo'rtmalari -->
                <polygon points="5,-20 18,-15 6,0" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>
                <polygon points="-5,10 -16,16 -6,28" fill="url(#${p}crystalIce)" stroke="#0284c7" stroke-width="1"/>
                <!-- Qor qirov uchqunlari -->
                <circle cx="0" cy="-60" r="3" fill="#ffffff"/>
                <circle cx="12" cy="-10" r="2" fill="#bae6fd"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function drawFrostZombieCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const rawId = config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7);
  const idPrefix = config.idPrefix || `frzb_${rawId}_`;
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const markup = getFrostZombieMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'frost_zombie',
    'class': 'rigged-frost-zombie-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && FROST_ZOMBIE_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = FROST_ZOMBIE_PRESET_POSES[poseName] || FROST_ZOMBIE_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applyFrostZombiePoseToDom(containerGroup.node as unknown as SVGGElement, idPrefix, livePose);

  return containerGroup;
}

export function applyFrostZombiePoseToDom(
  root: SVGGElement,
  p: string,
  pose: HeroPoseState
): void {
  const setTransform = (id: string, transform: string) => {
    const el = root.querySelector(`#${p}${id}`) as SVGGraphicsElement | null;
    if (el) el.setAttribute('transform', transform);
  };

  const hx = pose.hx ?? 0;
  const hy = pose.hy ?? 0;
  setTransform('root', `translate(${hx}, ${hy})`);

  if (pose.torso !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.torso;
    setTransform('torso', `translate(${ox}, ${oy}) rotate(${pose.torso})`);
  }

  if (pose.head !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.head;
    setTransform('head', `translate(${ox}, ${oy}) rotate(${pose.head})`);
  }

  if (pose.mouth !== undefined) {
    const jawY = Math.min(pose.mouth, 36);
    setTransform('jaw', `translate(0, ${jawY})`);
  }

  if (pose.armL !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.armL;
    setTransform('armL', `translate(${ox}, ${oy}) rotate(${pose.armL})`);
  }
  if (pose.forearmL !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.forearmL;
    setTransform('forearmL', `translate(${ox}, ${oy}) rotate(${pose.forearmL})`);
  }
  if ((pose as any).wristL !== undefined || (pose as any).frostClaw !== undefined) {
    const rot = (pose as any).wristL !== undefined ? (pose as any).wristL : (pose as any).frostClaw;
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.wristL;
    setTransform('wristL', `translate(${ox}, ${oy}) rotate(${rot})`);
  }

  if (pose.armR !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.armR;
    setTransform('armR', `translate(${ox}, ${oy}) rotate(${pose.armR})`);
  }
  if (pose.forearmR !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.forearmR;
    setTransform('forearmR', `translate(${ox}, ${oy}) rotate(${pose.forearmR})`);
  }
  if ((pose as any).wristR !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.wristR;
    setTransform('wristR', `translate(${ox}, ${oy}) rotate(${(pose as any).wristR})`);
  }

  if (pose.sword !== undefined || (pose as any).iceClub !== undefined) {
    const rot = (pose as any).iceClub !== undefined ? (pose as any).iceClub : pose.sword;
    setTransform('propR', `translate(0, 15) rotate(${rot})`);
  }

  if (pose.legL !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.legL;
    setTransform('legL', `translate(${ox}, ${oy}) rotate(${pose.legL})`);
  }
  if (pose.shinL !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.shinL;
    setTransform('shinL', `translate(${ox}, ${oy}) rotate(${pose.shinL})`);
  }

  if (pose.legR !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.legR;
    setTransform('legR', `translate(${ox}, ${oy}) rotate(${pose.legR})`);
  }
  if (pose.shinR !== undefined) {
    const [ox, oy] = FROST_ZOMBIE_OFFSETS.shinR;
    setTransform('shinR', `translate(${ox}, ${oy}) rotate(${pose.shinR})`);
  }
}
