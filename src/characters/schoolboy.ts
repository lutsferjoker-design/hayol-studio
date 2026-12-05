// ============================================================================
// MAKTAB O'QUVCHISI (SCHOOLBOY / O'G'IL BOLA O'QUVCHI) — RIGGED SKELETAL RIG
// O'zbek va xalqaro maktab formasi kiygan odobli, tirishqoq o'quvchi:
//  • To'q ko'k rangli rasmiy maktab kostyumi/nimchasi (Navy School Uniform)
//  • Oq yoqali ko'ylak va qizil-oltin chiziqli chiroyli galstuk (School Tie)
//  • Zamonaviy tartibli soch turmagi, chaqnoq ziyoli ko'zlar va tabassum
//  • Yelkada: Ko'p bo'lmali zamonaviy maktab portfeli (School Backpack)
//  • Chap qo'lda: Katak daftari yoki o'quv qo'llanmasi (School Notebook/Daftar)
//  • O'ng qo'lda: Sariq rangli darslik qalami (Yellow School Pencil)
//  • Darsda javob berish, she'r o'qish uchun harakatlanuvchi og'iz/jag' (Jaw)
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface SchoolboyPoseState extends HeroPoseState {
  pencil?: number;
  notebook?: number;
}

export const SCHOOLBOY_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Odobli tik turish (Polite Attention Stance)
  stand: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 0,
    armL: 18, forearmL: -25,
    armR: -18, forearmR: -25, sword: 20,
    legL: 4, shinL: 2,
    legR: -4, shinR: 2,
    mouth: 0,
  },

  // 2. Darsda qo'l ko'tarish ("Ustoz, men aytay! / Maylimi?")
  raise_hand: {
    hx: 0, hy: 0, torso: -2, head: 3, cape: 0,
    armL: 15, forearmL: -30,
    armR: -155, forearmR: -15, sword: 0, // O'ng qo'l baland ko'tarilgan
    legL: 3, shinL: 2,
    legR: -3, shinR: 2,
    mouth: 8,
  },

  // 3. Daftarni o'qish (Studying / Reading Notebook)
  read: {
    hx: 0, hy: 0, torso: 10, head: 16, cape: 0,
    armL: -75, forearmL: -60,
    armR: -65, forearmR: -65, sword: 40,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 5,
  },

  // 4. Konspekt yozish (Writing Down Lesson Notes)
  write: {
    hx: 0, hy: 0, torso: 8, head: 12, cape: 0,
    armL: -60, forearmL: -45,
    armR: -50, forearmR: -75, sword: 85,
    legL: 5, shinL: 3,
    legR: -5, shinR: 3,
    mouth: 2,
  },

  // 5. Maktabga shoshib borish (Walking to School with Backpack)
  walk: {
    hx: 10, hy: 0, torso: 4, head: -2, cape: 0,
    armL: 22, forearmL: 10,
    armR: -26, forearmR: -15, sword: 25,
    legL: -20, shinL: 12,
    legR: 20, shinR: 22,
    mouth: 2,
  },

  // 6. "A'lo baho!" — Xursandchilik bilan quvonish (Cheering Success)
  cheer: {
    hx: 0, hy: -10, torso: -6, head: -4, cape: 0,
    armL: -140, forearmL: -25,
    armR: -140, forearmR: -25, sword: 10,
    legL: -10, shinL: 8,
    legR: 10, shinR: 8,
    mouth: 14,
  },
};

export const SCHOOLBOY_OFFSETS = {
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

export function getSchoolboyMarkup(idPrefix: string = 'boy_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Maktab formasi to'q ko'k nimcha/kostyum (Navy School Blazer) -->
        <linearGradient id="${p}schoolNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="50%" stop-color="#172554"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Qizil va oltin chiziqli galstuk (School Tie) -->
        <linearGradient id="${p}tieGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="35%" stop-color="#dc2626"/>
          <stop offset="70%" stop-color="#b91c1c"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>

        <!-- Maktab portfeli yorqin to'q sariq va ko'k rangi (Backpack) -->
        <linearGradient id="${p}packOrange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="50%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>

        <!-- Qora/jigarrang tartibli soch (Neat Hair) -->
        <linearGradient id="${p}hairBrown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#451a03"/>
          <stop offset="50%" stop-color="#291102"/>
          <stop offset="100%" stop-color="#170901"/>
        </linearGradient>

        <!-- Bola terisi rangi (Warm Healthy Complexion) -->
        <linearGradient id="${p}boySkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="50%" stop-color="#fdba74"/>
          <stop offset="100%" stop-color="#fb923c"/>
        </linearGradient>

        <!-- Maktab daftari muqovasi (Cyan Notebook) -->
        <linearGradient id="${p}notebookBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="60%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
      </defs>

      <!-- 1. ORQADAGI MAKTAB PORTFELI (School Backpack behind torso) -->
      <g id="${p}backpack" transform="translate(14, -100)">
        <!-- Portfel tanasi -->
        <rect x="-12" y="-30" width="26" height="55" rx="8" fill="url(#${p}packOrange)" stroke="#c2410c" stroke-width="2"/>
        <!-- Yon cho'ntak va suv idishi -->
        <rect x="10" y="-10" width="8" height="28" rx="4" fill="#0284c7" stroke="#075985" stroke-width="1.2"/>
        <rect x="11" y="-18" width="6" height="10" rx="2" fill="#bae6fd"/>
        <!-- Nur qaytaruvchi yorqin chiziq (Safety Reflector Strip) -->
        <line x1="-12" y1="4" x2="14" y2="4" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <line x1="-12" y1="12" x2="14" y2="12" stroke="#facc15" stroke-width="2"/>
        <!-- Yelkama tasma -->
        <path d="M-8,-30 Q-15,-40 -12,-20 L-10,15" stroke="#ea580c" stroke-width="4" fill="none"/>
      </g>

      <!-- 2. CHAP OYOQ (Dazmollangan to'q ko'k maktab shimi va qora tufli) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="0" y1="8" x2="0" y2="90" stroke="#334155" stroke-width="1.2"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="0" y1="8" x2="0" y2="85" stroke="#334155" stroke-width="1.2"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Toza maktab tuflisi -->
            <path d="M-11,-5 L10,-5 L24,9 L21,16 L-12,16 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="-12" y="13" width="35" height="3.5" rx="1" fill="#18181b"/>
          </g>
        </g>
      </g>

      <!-- 3. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="0" y1="8" x2="0" y2="90" stroke="#334155" stroke-width="1.2"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="0" y1="8" x2="0" y2="85" stroke="#334155" stroke-width="1.2"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-5 L10,-5 L24,9 L21,16 L-12,16 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
            <rect x="-12" y="13" width="35" height="3.5" rx="1" fill="#18181b"/>
          </g>
        </g>
      </g>

      <!-- 4. TORSO (Oq ko'ylak, to'q ko'k maktab nimchasi va qizil galstuk) -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Oq ko'ylak asosi -->
        <path d="M-24,-115 L24,-115 L20,8 L-20,8 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>

        <!-- To'q ko'k maktab nimchasi / kostyumi (School Vest) -->
        <path d="M-24,-115 L-7,-115 L-2,-50 L-18,6 L-20,8 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M24,-115 L7,-115 L2,-50 L18,6 L20,8 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.5"/>

        <!-- Maktab ko'kragi nishoni / gerbi (School Emblem Pin) -->
        <circle cx="-13" cy="-80" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
        <polygon points="-13,-83 -11,-78 -15,-78" fill="#ffffff"/>

        <!-- Qizil va oltin chiziqli galstuk (School Tie) -->
        <polygon points="-5,-112 5,-112 7,-55 0,-42 -7,-55" fill="url(#${p}tieGrad)" stroke="#7f1d1d" stroke-width="1.2"/>
        <line x1="-3" y1="-95" x2="3" y2="-90" stroke="#fef08a" stroke-width="1.5"/>
        <line x1="-4" y1="-78" x2="4" y2="-73" stroke="#fef08a" stroke-width="1.5"/>
        <line x1="-5" y1="-60" x2="5" y2="-55" stroke="#fef08a" stroke-width="1.5"/>

        <!-- Oq ko'ylak yoqasi (Crisp White Shirt Collar) -->
        <polygon points="-10,-115 0,-98 -6,-115" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
        <polygon points="10,-115 0,-98 6,-115" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>

        <!-- Kamar -->
        <rect x="-21" y="-5" width="42" height="12" fill="#0f172a" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="-5" y="-7" width="10" height="16" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>
        <rect x="-2" y="-4" width="4" height="10" fill="#0f172a"/>

        <!-- 5. BOSH VA SOCH (HEAD & NEAT SCHOOL HAIRCUT) -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="0" width="16" height="22" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.2"/>

          <!-- Yuz asosi (Dumaloq yosh, quvnoq yuz) -->
          <ellipse cx="0" cy="-32" rx="24" ry="28" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.8"/>

          <!-- Quloqlar -->
          <ellipse cx="-24" cy="-30" rx="4.5" ry="7" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.2"/>
          <ellipse cx="24" cy="-30" rx="4.5" ry="7" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.2"/>

          <!-- Zamonaviy tartibli toza soch turmagi (Neat School Hair) -->
          <path d="M-25,-36 C-27,-60 -15,-66 0,-66 C15,-66 27,-60 25,-36 C22,-44 14,-50 0,-48 C-14,-50 -22,-44 -25,-36 Z"
                fill="url(#${p}hairBrown)" stroke="#170901" stroke-width="1.8"/>
          <!-- Peshonaga tushgan bir oz sochdir (Smart Bangs) -->
          <path d="M-18,-46 Q-6,-36 0,-44 Q8,-38 18,-46" stroke="#451a03" stroke-width="3" fill="none" stroke-linecap="round"/>

          <!-- Qoshlar -->
          <path d="M-16,-40 Q-9,-44 -3,-40" stroke="#291102" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <path d="M3,-40 Q9,-44 16,-40" stroke="#291102" stroke-width="2.2" stroke-linecap="round" fill="none"/>

          <!-- Chiroyli chaqnoq ko'zlar (Bright Curious Eyes) -->
          <ellipse cx="-10" cy="-32" rx="6" ry="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="-9.5" cy="-32" r="3.8" fill="#1e293b"/>
          <circle cx="-11" cy="-34" r="1.5" fill="#ffffff"/> <!-- Nur -->

          <ellipse cx="10" cy="-32" rx="6" ry="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="10.5" cy="-32" r="3.8" fill="#1e293b"/>
          <circle cx="9" cy="-34" r="1.5" fill="#ffffff"/> <!-- Nur -->

          <!-- Burun -->
          <path d="M0,-29 Q2,-24 0,-22" stroke="#ea580c" stroke-width="1.5" fill="none" stroke-linecap="round"/>

          <!-- 6. HARAKATLANUVCHI OG'IZ (TABASSUM / JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-12,-16 Q0,-10 12,-16 L9,-4 Q0,6 -9,-4 Z" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.5"/>
            <!-- Samimiy tabassum / ochiq og'iz -->
            <path d="M-8,-14 Q0,-6 8,-14 Q0,-2 -8,-14 Z" fill="#991b1b"/>
            <!-- Oq tishlar -->
            <path d="M-6,-14 Q0,-10 6,-14 Q0,-12 -6,-14 Z" fill="#ffffff"/>
          </g>
        </g>

        <!-- 7. CHAP QO'L (KATAK DAFTAR / SCHOOL NOTEBOOK) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <path d="M-11,0 L11,0 L12,70 L-12,70 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="11" fill="#1e3a8a"/>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <!-- Oq ko'ylak yengi va bilak -->
            <path d="M-11,0 L11,0 L10,70 L-10,70 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
            <rect x="-10" y="62" width="20" height="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>

            <g id="${p}wristL" transform="translate(0, 70)">
              <!-- Qo'l panjasi -->
              <ellipse cx="0" cy="8" rx="8" ry="9" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.2"/>

              <!-- Katak maktab daftari (School Notebook Prop) -->
              <g id="${p}propL" transform="translate(0, 15)">
                <!-- Daftar muqovasi -->
                <rect x="-16" y="-12" width="32" height="42" rx="3" fill="url(#${p}notebookBlue)" stroke="#0369a1" stroke-width="1.5"/>
                <!-- Oq etiketka / yorliq (Label: 'DAFTAR') -->
                <rect x="-10" y="-4" width="20" height="12" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
                <line x1="-7" y1="0" x2="7" y2="0" stroke="#0284c7" stroke-width="1.2"/>
                <line x1="-7" y1="4" x2="3" y2="4" stroke="#0284c7" stroke-width="1"/>
                <!-- Daftar varaqlari qalinligi -->
                <line x1="-16" y1="30" x2="16" y2="30" stroke="#ffffff" stroke-width="2"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 8. O'NG QO'L (SARIQ DARSLIK QALAMI / PENCIL) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <path d="M-11,0 L11,0 L12,70 L-12,70 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="11" fill="#1e3a8a"/>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <path d="M-11,0 L11,0 L10,70 L-10,70 Z" fill="url(#${p}schoolNavy)" stroke="#0f172a" stroke-width="1.8"/>
            <rect x="-10" y="62" width="20" height="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>

            <g id="${p}wristR" transform="translate(0, 70)">
              <ellipse cx="0" cy="8" rx="8" ry="9" fill="url(#${p}boySkin)" stroke="#ea580c" stroke-width="1.2"/>

              <!-- Sariq maktab qalami (Yellow School Pencil Prop) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <!-- Qalam tanasi -->
                <polygon points="-3,-22 3,-22 3,25 -3,25" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
                <!-- O'chirg'ich (Eraser pink) -->
                <rect x="-3" y="-28" width="6" height="6" rx="1.5" fill="#f472b6" stroke="#db2777" stroke-width="0.8"/>
                <rect x="-3.5" y="-24" width="7" height="3" fill="#cbd5e1"/>
                <!-- Qalam uchi va grafit (Sharpened wooden tip & graphite) -->
                <polygon points="-3,25 3,25 0,34" fill="#fed7aa"/>
                <polygon points="-1,31 1,31 0,34" fill="#1e293b"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function drawSchoolboyCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const rawId = config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7);
  const idPrefix = config.idPrefix || `boy_${rawId}_`;
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const markup = getSchoolboyMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'schoolboy',
    'class': 'rigged-schoolboy-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && SCHOOLBOY_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = SCHOOLBOY_PRESET_POSES[poseName] || SCHOOLBOY_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applySchoolboyPoseToDom(containerGroup.node as unknown as SVGGElement, idPrefix, livePose);

  return containerGroup;
}

export function applySchoolboyPoseToDom(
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
    const [ox, oy] = SCHOOLBOY_OFFSETS.torso;
    setTransform('torso', `translate(${ox}, ${oy}) rotate(${pose.torso})`);
  }

  if (pose.head !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.head;
    setTransform('head', `translate(${ox}, ${oy}) rotate(${pose.head})`);
  }

  if (pose.mouth !== undefined) {
    const jawY = Math.min(pose.mouth, 20);
    setTransform('jaw', `translate(0, ${jawY})`);
  }

  if (pose.armL !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.armL;
    setTransform('armL', `translate(${ox}, ${oy}) rotate(${pose.armL})`);
  }
  if (pose.forearmL !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.forearmL;
    setTransform('forearmL', `translate(${ox}, ${oy}) rotate(${pose.forearmL})`);
  }
  if ((pose as any).wristL !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.wristL;
    setTransform('wristL', `translate(${ox}, ${oy}) rotate(${(pose as any).wristL})`);
  }
  if ((pose as any).notebook !== undefined || (pose as any).shield !== undefined || (pose as any).book !== undefined) {
    const rot = (pose as any).notebook !== undefined ? (pose as any).notebook : ((pose as any).book !== undefined ? (pose as any).book : (pose as any).shield);
    setTransform('propL', `translate(0, 15) rotate(${rot})`);
  }

  if (pose.armR !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.armR;
    setTransform('armR', `translate(${ox}, ${oy}) rotate(${pose.armR})`);
  }
  if (pose.forearmR !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.forearmR;
    setTransform('forearmR', `translate(${ox}, ${oy}) rotate(${pose.forearmR})`);
  }
  if ((pose as any).wristR !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.wristR;
    setTransform('wristR', `translate(${ox}, ${oy}) rotate(${(pose as any).wristR})`);
  }

  if (pose.sword !== undefined || (pose as any).pencil !== undefined) {
    const rot = (pose as any).pencil !== undefined ? (pose as any).pencil : pose.sword;
    setTransform('propR', `translate(0, 15) rotate(${rot})`);
  }

  if (pose.legL !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.legL;
    setTransform('legL', `translate(${ox}, ${oy}) rotate(${pose.legL})`);
  }
  if (pose.shinL !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.shinL;
    setTransform('shinL', `translate(${ox}, ${oy}) rotate(${pose.shinL})`);
  }

  if (pose.legR !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.legR;
    setTransform('legR', `translate(${ox}, ${oy}) rotate(${pose.legR})`);
  }
  if (pose.shinR !== undefined) {
    const [ox, oy] = SCHOOLBOY_OFFSETS.shinR;
    setTransform('shinR', `translate(${ox}, ${oy}) rotate(${pose.shinR})`);
  }
}
