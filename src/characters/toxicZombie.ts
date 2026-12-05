// ============================================================================
// TOKSIK ZOMBI (MUTANT TOXIC ZOMBIE / BIOHAZARD UNDEAD) — RIGGED SKELETAL RIG
// Radiaktiv mutatsiyaga uchragan xavfli zombi:
//  • Zaharli neon yashil teri va binafsha/yashil tomirlar (Toxic Lime Slime Skin)
//  • Yirtilgan sariq radiatsiya kombinezoni (Biohazard Hazard-Striped Hazmat Suit)
//  • Orqada: Zaharli yashil gaz chiqaruvchi kimyoviy kanistr (Toxic Waste Cylinder)
//  • Boshda: Yirtilgan gaz niqobi, 3 ta asimmetrik chaqnovchi zaharli ko'z
//  • Chap qo'lda: Shilimshiq oquvchi ulkan mutatsiya changali (Oozing Mutant Claw)
//  • O'ng qo'lda: Singan kimyoviy kolba / shprits (Broken Leaking Bio-Vial)
//  • Artikulyatsiyalangan yirtqich jag' (Predator Jaw with acid dripping fangs)
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface ToxicZombiePoseState extends HeroPoseState {
  vial?: number;
  claw?: number;
}

export const TOXIC_ZOMBIE_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Zaharli bukchayib turish (Hunched Menacing Stance)
  stand: {
    hx: 0, hy: 0, torso: 14, head: -10, cape: 0,
    armL: -55, forearmL: -30,
    armR: -45, forearmR: -40, sword: 20,
    legL: 12, shinL: 16,
    legR: -10, shinR: 18,
    mouth: 8,
  },

  // 2. Mutatsiya changallari bilan hujum (Mutant Claw Strike)
  attack: {
    hx: 20, hy: 10, torso: 25, head: -22, cape: 0,
    armL: -110, forearmL: -15,
    armR: -105, forearmR: -20, sword: 55,
    legL: 40, shinL: 18,
    legR: -35, shinR: 50,
    mouth: 26,
  },

  // 3. Zaharli o'rmalash (Toxic Creeping Crawl)
  crawl: {
    hx: 25, hy: 35, torso: 40, head: -35, cape: 0,
    armL: -80, forearmL: 30,
    armR: -70, forearmR: 25, sword: 15,
    legL: -50, shinL: 65,
    legR: 45, shinR: 40,
    mouth: 14,
  },

  // 4. Radiaktiv nola / Bo'kirish (Radioactive Roar)
  roar: {
    hx: 0, hy: -5, torso: -18, head: 25, cape: 0,
    armL: -125, forearmL: -45,
    armR: -120, forearmR: -40, sword: -15,
    legL: -8, shinL: 12,
    legR: 10, shinR: 10,
    mouth: 32,
  },

  // 5. Zombi chayqalib yurishi (Lurching Shuffle Walk)
  walk: {
    hx: 12, hy: 8, torso: 18, head: -14, cape: 0,
    armL: -75, forearmL: -20,
    armR: -25, forearmR: -55, sword: 30,
    legL: 32, shinL: 10,
    legR: -28, shinR: 45,
    mouth: 10,
  },
};

export const TOXIC_ZOMBIE_OFFSETS = {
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

export function getToxicZombieMarkup(idPrefix: string = 'txzb_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Zaharli neon yashil teri (Toxic Slime Skin) -->
        <linearGradient id="${p}toxicSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="45%" stop-color="#22c55e"/>
          <stop offset="85%" stop-color="#15803d"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>

        <!-- Yirtilgan radiatsion kombinezon (Hazmat Yellow) -->
        <linearGradient id="${p}hazmatYellow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>

        <!-- Radiatsion qoraygan po'lat (Cyber Hazard Canister) -->
        <linearGradient id="${p}hazSteel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Chaqnovchi radiaktiv zahar suyuqligi (Glowing Radioactivity) -->
        <linearGradient id="${p}acidGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bef264"/>
          <stop offset="40%" stop-color="#84cc16"/>
          <stop offset="80%" stop-color="#4d7c0f"/>
          <stop offset="100%" stop-color="#1a2e05"/>
        </linearGradient>

        <!-- Zombi ko'zlari nuri (Biohazard Glowing Eyes) -->
        <radialGradient id="${p}toxicEye" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="60%" stop-color="#84cc16"/>
          <stop offset="100%" stop-color="#15803d"/>
        </radialGradient>
      </defs>

      <!-- 1. ORQA TOKSIK KANISTR (Torsodan orqada joylashgan) -->
      <g id="${p}backCanister" transform="translate(18, -120)">
        <!-- Kanistr korpusi -->
        <rect x="-14" y="-30" width="28" height="60" rx="8" fill="url(#${p}hazSteel)" stroke="#0f172a" stroke-width="2"/>
        <!-- Shisha indikator oynasi va zaharli suyuqlik -->
        <rect x="-9" y="-20" width="18" height="40" rx="4" fill="#0f172a"/>
        <rect x="-8" y="-14" width="16" height="32" rx="3" fill="url(#${p}acidGlow)"/>
        <!-- Gaz chiqaruvchi naycha -->
        <path d="M-6,-30 L-6,-42 Q-6,-48 0,-48 Q6,-48 6,-42 L6,-30" fill="none" stroke="#64748b" stroke-width="3"/>
        <circle cx="0" cy="-52" r="5" fill="#84cc16" opacity="0.8"/>
        <circle cx="4" cy="-62" r="3.5" fill="#bef264" opacity="0.6"/>
      </g>

      <!-- 2. CHAP OYOQ (Yirtilgan kombinezon va chirigan qo'pol botinka) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L12,95 L-11,95 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
        <!-- Yirtiq teshik va zaharli teri ko'rinishi -->
        <path d="M-5,40 Q-9,55 -3,68 Q6,60 5,45 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="1.2"/>
        <line x1="-3" y1="52" x2="3" y2="56" stroke="#581c87" stroke-width="1.5"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L10,95 L-10,95 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
          <line x1="-11" y1="40" x2="11" y2="52" stroke="#1e293b" stroke-width="3" stroke-dasharray="6,4"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Qo'pol loyli ishchi etik -->
            <path d="M-13,-6 L12,-6 L28,12 L24,20 L-14,20 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
            <path d="M12,14 Q18,8 24,14" fill="#84cc16" opacity="0.85"/>
          </g>
        </g>
      </g>

      <!-- 3. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-12,95 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
        <!-- Hazard qora yo'llar -->
        <line x1="-13" y1="25" x2="13" y2="38" stroke="#1e293b" stroke-width="3.5" stroke-dasharray="6,4"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-10,95 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
          <path d="M-4,35 Q-8,50 -2,62 Q7,55 5,38 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="1.2"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-13,-6 L12,-6 L28,12 L24,20 L-14,20 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
            <path d="M14,14 Q20,8 26,14" fill="#84cc16" opacity="0.85"/>
          </g>
        </g>
      </g>

      <!-- 4. TORSO (Qorin, qovurg'alar, yirtilgan hazmat kostyum va biohazard ramzi) -->
      <g id="${p}torso" transform="translate(0, 0)">
        <path d="M-28,-115 L28,-115 L23,10 L-23,10 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2.2"/>
        
        <!-- Yirtilgan ko'krak va ochilib qolgan zaharli mutatsiya to'qimalari -->
        <path d="M-12,-90 Q0,-65 -8,-35 Q-20,-50 -22,-80 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="1.5"/>
        <!-- Bo'rtib chiqqan yashil qovurg'a suyaklari -->
        <path d="M-18,-75 Q-10,-72 -4,-76" stroke="#fef08a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M-16,-60 Q-8,-58 -2,-62" stroke="#fef08a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M-14,-45 Q-7,-43 -1,-47" stroke="#fef08a" stroke-width="2.5" fill="none" stroke-linecap="round"/>

        <!-- Biohazard nishoni (Torn Biohazard Decal) -->
        <g transform="translate(10, -70) scale(0.65)">
          <circle cx="0" cy="0" r="16" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <path d="M-8,-8 Q0,-18 8,-8" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <path d="M-12,4 Q0,-6 12,4" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="3.5" fill="#1e293b"/>
        </g>

        <!-- Og'ir qora kamar va to'qa -->
        <rect x="-25" y="-5" width="50" height="15" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="-7" y="-7" width="14" height="19" fill="#ca8a04" stroke="#713f12" stroke-width="1.5"/>
        <rect x="-3" y="-3" width="6" height="11" fill="#1e293b"/>

        <!-- 5. BOSH VA BO'YIN (HEAD & MUTATED GAS MASK) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-10" y="0" width="20" height="24" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="1.5"/>
          <!-- Tomir -->
          <path d="M-6,4 Q0,12 -3,20" stroke="#7e22ce" stroke-width="1.8" fill="none"/>

          <!-- Bosh suyagi asosi -->
          <ellipse cx="0" cy="-35" rx="27" ry="34" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="2.2"/>

          <!-- Ochilib qolgan miya qismi (Glowing Exposed Toxic Brain) -->
          <path d="M-16,-62 Q-10,-74 2,-72 Q15,-70 20,-58 Q22,-48 16,-42 Q8,-48 -2,-52 Q-12,-50 -16,-62 Z"
                fill="#84cc16" stroke="#4d7c0f" stroke-width="2"/>
          <path d="M-8,-66 Q-2,-62 6,-66" stroke="#fef08a" stroke-width="1.5" fill="none"/>
          <path d="M0,-60 Q8,-56 14,-60" stroke="#fef08a" stroke-width="1.5" fill="none"/>

          <!-- Zaharli shilimshiq tomchilari (Dripping acid slime) -->
          <circle cx="-14" cy="-40" r="2.5" fill="#bef264"/>
          <circle cx="18" cy="-32" r="3" fill="#bef264"/>

          <!-- Ko'zlar (3 ta asimmetrik chaqnovchi mutatsiyaviy ko'z) -->
          <!-- Chap ko'z: Ulkan chaqnovchi ko'z -->
          <circle cx="-11" cy="-36" r="9" fill="#0f172a" stroke="#15803d" stroke-width="1.5"/>
          <circle cx="-11" cy="-36" r="7" fill="url(#${p}toxicEye)"/>
          <circle cx="-11" cy="-36" r="2.5" fill="#fef08a"/>
          <!-- O'ng ko'z: Qontalash qisilgan ko'z -->
          <circle cx="11" cy="-34" r="6" fill="#0f172a" stroke="#15803d" stroke-width="1.5"/>
          <circle cx="11" cy="-34" r="4.5" fill="url(#${p}toxicEye)"/>
          <circle cx="11" cy="-34" r="1.5" fill="#fef08a"/>
          <!-- Uchinchi peshona ko'zi: Kichik mutatsiya ko'zi -->
          <circle cx="1" cy="-50" r="5" fill="#0f172a"/>
          <circle cx="1" cy="-50" r="3.5" fill="url(#${p}toxicEye)"/>

          <!-- Yirtilgan gaz niqobi / respirator filtri qoldig'i -->
          <g transform="translate(14, -20) rotate(15)">
            <ellipse cx="0" cy="0" rx="9" ry="12" fill="#1e293b" stroke="#475569" stroke-width="1.8"/>
            <circle cx="0" cy="0" r="5" fill="#0f172a"/>
            <line x1="-5" y1="0" x2="5" y2="0" stroke="#64748b" stroke-width="1.2"/>
            <line x1="0" y1="-5" x2="0" y2="5" stroke="#64748b" stroke-width="1.2"/>
          </g>

          <!-- 6. HARAKATLANUVCHI JAG' VA TISHLAR (MOVABLE PREDATOR JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-18,-18 Q0,-6 18,-18 L14,-4 Q0,10 -14,-4 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="2"/>
            <!-- Qora og'iz bo'shlig'i -->
            <path d="M-14,-16 Q0,-8 14,-16 Q0,2 -14,-16 Z" fill="#022c22"/>
            <!-- O'tkir sariq zaharli tishlar -->
            <polygon points="-12,-16 -10,-9 -8,-16" fill="#fef08a"/>
            <polygon points="-6,-15 -4,-8 -2,-15" fill="#fef08a"/>
            <polygon points="2,-15 4,-8 6,-15" fill="#fef08a"/>
            <polygon points="8,-16 10,-9 12,-16" fill="#fef08a"/>
            <!-- Pastki tishlar -->
            <polygon points="-10,-3 -8,-8 -6,-3" fill="#fef08a"/>
            <polygon points="6,-3 8,-8 10,-3" fill="#fef08a"/>
            <!-- Og'izdan oqayotgan shilimshiq -->
            <path d="M-2,-4 Q-1,6 -3,14 Q-4,18 -3,20" stroke="#84cc16" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          </g>
        </g>

        <!-- 7. CHAP QO'L (MUTATSIYAVIY ULKAN CHANGAL / MUTANT CLAW) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <path d="M-12,0 L12,0 L15,70 L-13,70 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
          <circle cx="0" cy="0" r="13" fill="#1e293b"/>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <!-- Yirtilgan yeng va bo'rtib chiqqan ulkan mushakli yashil bilak -->
            <path d="M-14,0 L14,0 L18,70 L-16,70 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="2.2"/>
            <!-- Tomirlar -->
            <path d="M-6,10 Q-12,35 -4,55" stroke="#7e22ce" stroke-width="2" fill="none"/>

            <g id="${p}wristL" transform="translate(0, 70)">
              <!-- Zaharli yirik panja va o'tkir tirnoqlar -->
              <path d="M-14,-5 L14,-5 L18,22 L-16,22 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="2"/>
              <!-- 4 ta o'tkir qora-yashil tirnoq -->
              <polygon points="-14,20 -18,42 -10,22" fill="#14532d" stroke="#fef08a" stroke-width="1"/>
              <polygon points="-8,22 -8,46 -2,22" fill="#14532d" stroke="#fef08a" stroke-width="1"/>
              <polygon points="0,22 4,47 6,22" fill="#14532d" stroke="#fef08a" stroke-width="1"/>
              <polygon points="8,20 16,40 14,20" fill="#14532d" stroke="#fef08a" stroke-width="1"/>
              <!-- Tirnoq uchidagi zahar tomchilari -->
              <circle cx="-8" cy="50" r="2.5" fill="#bef264"/>
              <circle cx="4" cy="52" r="2" fill="#bef264"/>
            </g>
          </g>
        </g>

        <!-- 8. O'NG QO'L (SINGAN KIMYOVIY KOLBA / LEAKING BIO-VIAL) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <path d="M-12,0 L12,0 L13,70 L-15,70 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
          <circle cx="0" cy="0" r="13" fill="#1e293b"/>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <path d="M-13,0 L13,0 L15,70 L-15,70 Z" fill="url(#${p}hazmatYellow)" stroke="#713f12" stroke-width="2"/>
            <line x1="-13" y1="35" x2="13" y2="45" stroke="#1e293b" stroke-width="3" stroke-dasharray="5,4"/>

            <g id="${p}wristR" transform="translate(0, 70)">
              <!-- Kaft -->
              <path d="M-12,-4 L12,-4 L14,18 L-13,18 Z" fill="url(#${p}toxicSkin)" stroke="#14532d" stroke-width="1.8"/>

              <!-- Singan oqayotgan kimyoviy kolba (Leaking Glass Vial Prop) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <!-- Kolba bo'g'zi va sinig'i -->
                <rect x="-7" y="-8" width="14" height="24" rx="4" fill="rgba(147, 197, 253, 0.4)" stroke="#93c5fd" stroke-width="1.5"/>
                <!-- Kolba ichidagi neon yashil zahar -->
                <rect x="-5" y="0" width="10" height="14" fill="url(#${p}acidGlow)"/>
                <!-- Singan shisha qirralari -->
                <polygon points="-7,16 -2,22 4,17 7,20 6,14 -7,14" fill="rgba(147, 197, 253, 0.7)" stroke="#60a5fa" stroke-width="1"/>
                <!-- Oqayotgan tomchilar -->
                <circle cx="0" cy="28" r="3" fill="#bef264"/>
                <circle cx="2" cy="38" r="2" fill="#84cc16"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function drawToxicZombieCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const rawId = config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7);
  const idPrefix = config.idPrefix || `txzb_${rawId}_`;
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const markup = getToxicZombieMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'toxic_zombie',
    'class': 'rigged-toxic-zombie-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && TOXIC_ZOMBIE_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = TOXIC_ZOMBIE_PRESET_POSES[poseName] || TOXIC_ZOMBIE_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applyToxicZombiePoseToDom(containerGroup.node as unknown as SVGGElement, idPrefix, livePose);

  return containerGroup;
}

export function applyToxicZombiePoseToDom(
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
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.torso;
    setTransform('torso', `translate(${ox}, ${oy}) rotate(${pose.torso})`);
  }

  if (pose.head !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.head;
    setTransform('head', `translate(${ox}, ${oy}) rotate(${pose.head})`);
  }

  if (pose.mouth !== undefined) {
    const jawY = Math.min(pose.mouth, 36);
    setTransform('jaw', `translate(0, ${jawY})`);
  }

  if (pose.armL !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.armL;
    setTransform('armL', `translate(${ox}, ${oy}) rotate(${pose.armL})`);
  }
  if (pose.forearmL !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.forearmL;
    setTransform('forearmL', `translate(${ox}, ${oy}) rotate(${pose.forearmL})`);
  }
  if ((pose as any).wristL !== undefined || (pose as any).claw !== undefined) {
    const rot = (pose as any).wristL !== undefined ? (pose as any).wristL : (pose as any).claw;
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.wristL;
    setTransform('wristL', `translate(${ox}, ${oy}) rotate(${rot})`);
  }

  if (pose.armR !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.armR;
    setTransform('armR', `translate(${ox}, ${oy}) rotate(${pose.armR})`);
  }
  if (pose.forearmR !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.forearmR;
    setTransform('forearmR', `translate(${ox}, ${oy}) rotate(${pose.forearmR})`);
  }
  if ((pose as any).wristR !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.wristR;
    setTransform('wristR', `translate(${ox}, ${oy}) rotate(${(pose as any).wristR})`);
  }

  if (pose.sword !== undefined || (pose as any).vial !== undefined) {
    const rot = (pose as any).vial !== undefined ? (pose as any).vial : pose.sword;
    setTransform('propR', `translate(0, 15) rotate(${rot})`);
  }

  if (pose.legL !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.legL;
    setTransform('legL', `translate(${ox}, ${oy}) rotate(${pose.legL})`);
  }
  if (pose.shinL !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.shinL;
    setTransform('shinL', `translate(${ox}, ${oy}) rotate(${pose.shinL})`);
  }

  if (pose.legR !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.legR;
    setTransform('legR', `translate(${ox}, ${oy}) rotate(${pose.legR})`);
  }
  if (pose.shinR !== undefined) {
    const [ox, oy] = TOXIC_ZOMBIE_OFFSETS.shinR;
    setTransform('shinR', `translate(${ox}, ${oy}) rotate(${pose.shinR})`);
  }
}
