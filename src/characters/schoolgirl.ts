// ============================================================================
// MAKTAB O'QUVCHISI (SCHOOLGIRL / QIZ BOLA O'QUVCHI) — RIGGED SKELETAL RIG
// O'zbek va xalqaro maktab formasi kiygan a'lochi, odobli o'quvchi qiz:
//  • Oq yoqali nafis ko'ylak va qizil ipak lentalik bo'yinbog' (Red Ribbon Bow)
//  • Katakli yoki to'q ko'k rangli burmali maktab yubkasi (Pleated Navy Skirt)
//  • Oq paypoqlar (Knee-high White Socks) va qora sayqallangan maktab tuflisi
//  • Qizil lentalar bilan o'rilgan ikkita chiroyli soch o'rimi (Twin Pigtails with Ribbons)
//  • Chaqnoq quvnoq ko'zlar, yoqimli tabassum va qizg'ish yonoqlar
//  • Yelkada: Nafis binafsha-pushti maktab sumkasi (Pink/Purple School Backpack)
//  • Chap qo'lda: Rang-barang darslik kitobi (School Textbook / Kitob)
//  • O'ng qo'lda: Maktab chizg'ichi yoki qalami (School Ruler / Pen)
//  • Javob berish va ifodali she'r o'qish uchun artikulyatsiyalangan og'iz/jag'
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface SchoolgirlPoseState extends HeroPoseState {
  book?: number;
  ruler?: number;
}

export const SCHOOLGIRL_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Odobli tik turish (Polite Graceful Stance)
  stand: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 0,
    armL: 16, forearmL: -25,
    armR: -16, forearmR: -25, sword: 20,
    legL: 4, shinL: 2,
    legR: -4, shinR: 2,
    mouth: 0,
  },

  // 2. Darsda javob berish uchun qo'l ko'tarish ("Ustoz, ruxsat bering!")
  raise_hand: {
    hx: 0, hy: 0, torso: -2, head: 3, cape: 0,
    armL: 14, forearmL: -30,
    armR: -155, forearmR: -15, sword: 0, // O'ng qo'l baland ko'tarilgan
    legL: 3, shinL: 2,
    legR: -3, shinR: 2,
    mouth: 8,
  },

  // 3. Kitob o'qish (Studying / Reading School Textbook)
  read: {
    hx: 0, hy: 0, torso: 8, head: 14, cape: 0,
    armL: -75, forearmL: -55,
    armR: -65, forearmR: -60, sword: 40,
    legL: 5, shinL: 3,
    legR: -5, shinR: 3,
    mouth: 4,
  },

  // 4. Do'stlarga qo'l silkitish ("Salom, sinfdoshlar!")
  wave: {
    hx: 0, hy: 0, torso: -2, head: 3, cape: 0,
    armL: 15, forearmL: -20,
    armR: -125, forearmR: -60, sword: 25,
    legL: 4, shinL: 2,
    legR: -4, shinR: 2,
    mouth: 6,
  },

  // 5. Maktabga quvnoq qadam (Skipping / Walking to School)
  walk: {
    hx: 8, hy: 0, torso: 4, head: -2, cape: 0,
    armL: 20, forearmL: 12,
    armR: -24, forearmR: -15, sword: 25,
    legL: -20, shinL: 12,
    legR: 20, shinR: 22,
    mouth: 3,
  },

  // 6. Fikrga cho'mish / Masala yechish (Thinking / Problem Solving)
  thinking: {
    hx: 0, hy: 0, torso: 4, head: -8, cape: 0,
    armL: 18, forearmL: -30,
    armR: -100, forearmR: -110, sword: 45, // Barmog'i yuziga tegib turibdi
    legL: 5, shinL: 3,
    legR: -5, shinR: 3,
    mouth: 2,
  },
};

export const SCHOOLGIRL_OFFSETS = {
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

export function getSchoolgirlMarkup(idPrefix: string = 'girl_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Burmali to'q ko'k yubka (Pleated Navy Skirt) -->
        <linearGradient id="${p}skirtNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="60%" stop-color="#172554"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Yoqadagi qizil ipak lenta (Red Silk Bow) -->
        <linearGradient id="${p}ribbonRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="35%" stop-color="#ef4444"/>
          <stop offset="70%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>

        <!-- Qizlar maktab sumkasi pushti-binafsha (Pink/Violet Backpack) -->
        <linearGradient id="${p}packPink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="45%" stop-color="#ec4899"/>
          <stop offset="85%" stop-color="#db2777"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>

        <!-- Mayin jigar-qora soch (Glossy Chestnut Hair) -->
        <linearGradient id="${p}hairDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#522504"/>
          <stop offset="45%" stop-color="#381702"/>
          <stop offset="100%" stop-color="#1c0b01"/>
        </linearGradient>

        <!-- Qiz bola mayin terisi (Delicate Rosy Complexion) -->
        <linearGradient id="${p}girlSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="45%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fdba74"/>
        </linearGradient>

        <!-- Darslik kitob zumrad yashil muqovasi (Emerald Textbook) -->
        <linearGradient id="${p}bookEmerald" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="50%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#047857"/>
        </linearGradient>
      </defs>

      <!-- 1. ORQADAGI PUSHTI MAKTAB SUMKASI (Pink Backpack behind torso) -->
      <g id="${p}backpack" transform="translate(14, -100)">
        <rect x="-11" y="-28" width="24" height="52" rx="7" fill="url(#${p}packPink)" stroke="#be185d" stroke-width="2"/>
        <rect x="-7" y="-12" width="16" height="24" rx="4" fill="#fdf2f8" stroke="#f472b6" stroke-width="1.2"/>
        <!-- Kichik yulduzcha bezak -->
        <polygon points="1,-2 3,-7 8,-7 4,-10 6,-15 1,-12 -4,-15 -2,-10 -6,-7 -1,-7" fill="#facc15" transform="scale(0.6) translate(1, -2)"/>
        <!-- Yaltiroq tasma -->
        <path d="M-6,-28 Q-13,-36 -10,-18 L-8,14" stroke="#db2777" stroke-width="3.5" fill="none"/>
      </g>

      <!-- 2. CHAP OYOQ (Oq tizzagacha paypoq va qora lakli tufli) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <!-- Qoramtir yubka ostidagi ochiq oyoq qismi -->
        <path d="M-10,0 L10,0 L9,45 L-9,45 Z" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.2"/>
        <!-- Oq maktab paypog'i (Knee-high White Sock) -->
        <path d="M-10,45 L10,45 L9,95 L-9,95 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="-9" y1="48" x2="9" y2="48" stroke="#ef4444" stroke-width="1.5"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Qora laklangan qizlar tuflisi (Mary Jane shoe with strap) -->
            <path d="M-10,-5 L9,-5 L22,8 L19,15 L-11,15 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
            <!-- Qisqichli tasma (Strap) -->
            <line x1="-3" y1="-5" x2="3" y2="3" stroke="#facc15" stroke-width="1.8"/>
            <rect x="-11" y="12" width="31" height="3" rx="1" fill="#18181b"/>
          </g>
        </g>
      </g>

      <!-- 3. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-10,0 L10,0 L9,45 L-9,45 Z" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.2"/>
        <path d="M-10,45 L10,45 L9,95 L-9,95 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="-9" y1="48" x2="9" y2="48" stroke="#ef4444" stroke-width="1.5"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-5 L9,-5 L22,8 L19,15 L-11,15 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
            <line x1="-3" y1="-5" x2="3" y2="3" stroke="#facc15" stroke-width="1.8"/>
            <rect x="-11" y="12" width="31" height="3" rx="1" fill="#18181b"/>
          </g>
        </g>
      </g>

      <!-- 4. TORSO (Oq bluzka, burmali maktab yubkasi va qizil lentalik bo'yinbog') -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Oq maktab ko'ylagi (Blouse) -->
        <path d="M-22,-115 L22,-115 L18,-35 L-18,-35 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
        <!-- Ko'ylak tugmalari -->
        <circle cx="0" cy="-90" r="1.8" fill="#94a3b8"/>
        <circle cx="0" cy="-75" r="1.8" fill="#94a3b8"/>
        <circle cx="0" cy="-60" r="1.8" fill="#94a3b8"/>
        <circle cx="0" cy="-45" r="1.8" fill="#94a3b8"/>

        <!-- Burmali to'q ko'k yubka (Pleated Navy Skirt) -->
        <path d="M-19,-35 L19,-35 L26,18 L-26,18 Z" fill="url(#${p}skirtNavy)" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Burmalar (Pleat Lines) -->
        <line x1="-12" y1="-35" x2="-16" y2="18" stroke="#334155" stroke-width="1.5"/>
        <line x1="-5" y1="-35" x2="-6" y2="18" stroke="#334155" stroke-width="1.5"/>
        <line x1="5" y1="-35" x2="6" y2="18" stroke="#334155" stroke-width="1.5"/>
        <line x1="12" y1="-35" x2="16" y2="18" stroke="#334155" stroke-width="1.5"/>

        <!-- Yubka kamari -->
        <rect x="-19" y="-38" width="38" height="6" rx="2" fill="#0f172a"/>

        <!-- Oq yoqa (Peter-Pan rounded collar) -->
        <path d="M-12,-115 Q0,-102 -2,-115" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M12,-115 Q0,-102 2,-115" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>

        <!-- Qizil ipak lenta kapalak (Cute Red Ribbon Bow) -->
        <g transform="translate(0, -108)">
          <!-- Chap qanot -->
          <polygon points="0,0 -12,-6 -10,6" fill="url(#${p}ribbonRed)" stroke="#b91c1c" stroke-width="1"/>
          <!-- O'ng qanot -->
          <polygon points="0,0 12,-6 10,6" fill="url(#${p}ribbonRed)" stroke="#b91c1c" stroke-width="1"/>
          <!-- Markaziy tugun -->
          <circle cx="0" cy="0" r="3" fill="#ef4444"/>
          <!-- Osilib turgan lentalar -->
          <path d="M-2,2 L-6,14 L-2,13" fill="none" stroke="#dc2626" stroke-width="2"/>
          <path d="M2,2 L6,14 L2,13" fill="none" stroke="#dc2626" stroke-width="2"/>
        </g>

        <!-- 5. BOSH VA SOCH (HEAD & TWIN PIGTAILS WITH RIBBONS) -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-7" y="0" width="14" height="20" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.2"/>

          <!-- Chap va o'ng soch o'rimi (Twin Braids/Pigtails) -->
          <!-- Chap o'rim va qizil lenta -->
          <g transform="translate(-24, -28)">
            <ellipse cx="0" cy="0" rx="6" ry="6" fill="#ef4444"/>
            <path d="M-2,4 Q-14,20 -10,38 Q-6,44 -4,42 Q-6,26 4,4" fill="url(#${p}hairDark)" stroke="#1c0b01" stroke-width="1.5"/>
            <!-- Qizil lenta uchi -->
            <polygon points="-4,40 -1,46 -8,48" fill="#ef4444"/>
          </g>

          <!-- O'ng o'rim va qizil lenta -->
          <g transform="translate(24, -28)">
            <ellipse cx="0" cy="0" rx="6" ry="6" fill="#ef4444"/>
            <path d="M2,4 Q14,20 10,38 Q6,44 4,42 Q6,26 -4,4" fill="url(#${p}hairDark)" stroke="#1c0b01" stroke-width="1.5"/>
            <polygon points="4,40 1,46 8,48" fill="#ef4444"/>
          </g>

          <!-- Yuz asosi (Nafis yumshoq oval yuz) -->
          <ellipse cx="0" cy="-30" rx="22" ry="26" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.8"/>

          <!-- Quloqlar va sirg'alar -->
          <ellipse cx="-22" cy="-28" rx="3.5" ry="6" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1"/>
          <ellipse cx="22" cy="-28" rx="3.5" ry="6" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1"/>

          <!-- Chiroyli sochlar va tekis peshona soch (Neat Bangs) -->
          <path d="M-23,-34 C-25,-56 -14,-62 0,-62 C14,-62 25,-56 23,-34 C20,-42 12,-48 0,-47 C-12,-48 -20,-42 -23,-34 Z"
                fill="url(#${p}hairDark)" stroke="#1c0b01" stroke-width="1.8"/>
          <!-- Peshonadagi mayin kokillar -->
          <path d="M-16,-46 Q-6,-38 0,-44 Q6,-38 16,-46" stroke="#522504" stroke-width="2.5" fill="none" stroke-linecap="round"/>

          <!-- Qoshlar -->
          <path d="M-14,-38 Q-8,-42 -2,-38" stroke="#381702" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <path d="M2,-38 Q8,-42 14,-38" stroke="#381702" stroke-width="1.8" stroke-linecap="round" fill="none"/>

          <!-- Katta, chaqnoq mehribon ko'zlar (Large Sparkling Eyes) -->
          <ellipse cx="-9" cy="-30" rx="6" ry="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="-8.5" cy="-30" r="4" fill="#0f172a"/>
          <circle cx="-10" cy="-32" r="1.8" fill="#ffffff"/> <!-- Ko'z yaltirashi -->
          <circle cx="-7" cy="-28" r="0.8" fill="#ffffff"/>

          <ellipse cx="9" cy="-30" rx="6" ry="6.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="9.5" cy="-30" r="4" fill="#0f172a"/>
          <circle cx="8" cy="-32" r="1.8" fill="#ffffff"/>
          <circle cx="11" cy="-28" r="0.8" fill="#ffffff"/>

          <!-- Mayin kipriklar -->
          <path d="M-14,-34 L-16,-36" stroke="#0f172a" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M-5,-34 L-4,-37" stroke="#0f172a" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M14,-34 L16,-36" stroke="#0f172a" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M5,-34 L4,-37" stroke="#0f172a" stroke-width="1.2" stroke-linecap="round"/>

          <!-- Qizil yonoqlar (Cute Rosy Cheeks) -->
          <ellipse cx="-15" cy="-23" rx="4" ry="2.5" fill="#f43f5e" opacity="0.45"/>
          <ellipse cx="15" cy="-23" rx="4" ry="2.5" fill="#f43f5e" opacity="0.45"/>

          <!-- Kichik burun -->
          <path d="M0,-27 Q1,-23 0,-21" stroke="#ea580c" stroke-width="1.2" fill="none" stroke-linecap="round"/>

          <!-- 6. HARAKATLANUVCHI OG'IZ (TABASSUM / JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-10,-15 Q0,-9 10,-15 L8,-4 Q0,5 -8,-4 Z" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.2"/>
            <!-- Shirin tabassum -->
            <path d="M-7,-13 Q0,-6 7,-13 Q0,-2 -7,-13 Z" fill="#e11d48"/>
            <path d="M-5,-13 Q0,-9 5,-13 Q0,-11 -5,-13 Z" fill="#ffffff"/>
          </g>
        </g>

        <!-- 7. CHAP QO'L (DARSLIK KITOBI / SCHOOL TEXTBOOK) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <path d="M-10,0 L10,0 L11,70 L-11,70 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#f1f5f9"/>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <path d="M-10,0 L10,0 L9,70 L-9,70 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>

            <g id="${p}wristL" transform="translate(0, 70)">
              <ellipse cx="0" cy="8" rx="7" ry="8" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.2"/>

              <!-- Zumrad rangli maktab darsligi (School Textbook Prop) -->
              <g id="${p}propL" transform="translate(0, 15)">
                <rect x="-15" y="-14" width="30" height="42" rx="3" fill="url(#${p}bookEmerald)" stroke="#065f46" stroke-width="1.5"/>
                <!-- Kitob oltin hoshiyasi -->
                <rect x="-11" y="-10" width="22" height="34" rx="2" fill="none" stroke="#fef08a" stroke-width="1.2"/>
                <polygon points="0,-2 6,4 0,10 -6,4" fill="#fef08a"/>
                <!-- Varaqlar qalinligi -->
                <line x1="-15" y1="28" x2="15" y2="28" stroke="#ffffff" stroke-width="2"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 8. O'NG QO'L (MAKTAB CHIZG'ICHI / RULER) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <path d="M-10,0 L10,0 L11,70 L-11,70 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#f1f5f9"/>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <path d="M-10,0 L10,0 L9,70 L-9,70 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>

            <g id="${p}wristR" transform="translate(0, 70)">
              <ellipse cx="0" cy="8" rx="7" ry="8" fill="url(#${p}girlSkin)" stroke="#ea580c" stroke-width="1.2"/>

              <!-- O'lchov chizg'ichi (School Ruler Prop) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <rect x="-4" y="-25" width="8" height="52" rx="2" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>
                <!-- Chizg'ich millimetr bo'limlari -->
                <line x1="-4" y1="-20" x2="0" y2="-20" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="-14" x2="2" y2="-14" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="-8" x2="0" y2="-8" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="-2" x2="2" y2="-2" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="4" x2="0" y2="4" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="10" x2="2" y2="10" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="16" x2="0" y2="16" stroke="#713f12" stroke-width="1"/>
                <line x1="-4" y1="22" x2="2" y2="22" stroke="#713f12" stroke-width="1"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function drawSchoolgirlCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const rawId = config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7);
  const idPrefix = config.idPrefix || `girl_${rawId}_`;
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const markup = getSchoolgirlMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'schoolgirl',
    'class': 'rigged-schoolgirl-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && SCHOOLGIRL_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = SCHOOLGIRL_PRESET_POSES[poseName] || SCHOOLGIRL_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applySchoolgirlPoseToDom(containerGroup.node as unknown as SVGGElement, idPrefix, livePose);

  return containerGroup;
}

export function applySchoolgirlPoseToDom(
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
    const [ox, oy] = SCHOOLGIRL_OFFSETS.torso;
    setTransform('torso', `translate(${ox}, ${oy}) rotate(${pose.torso})`);
  }

  if (pose.head !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.head;
    setTransform('head', `translate(${ox}, ${oy}) rotate(${pose.head})`);
  }

  if (pose.mouth !== undefined) {
    const jawY = Math.min(pose.mouth, 20);
    setTransform('jaw', `translate(0, ${jawY})`);
  }

  if (pose.armL !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.armL;
    setTransform('armL', `translate(${ox}, ${oy}) rotate(${pose.armL})`);
  }
  if (pose.forearmL !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.forearmL;
    setTransform('forearmL', `translate(${ox}, ${oy}) rotate(${pose.forearmL})`);
  }
  if ((pose as any).wristL !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.wristL;
    setTransform('wristL', `translate(${ox}, ${oy}) rotate(${(pose as any).wristL})`);
  }
  if ((pose as any).book !== undefined || (pose as any).shield !== undefined) {
    const rot = (pose as any).book !== undefined ? (pose as any).book : (pose as any).shield;
    setTransform('propL', `translate(0, 15) rotate(${rot})`);
  }

  if (pose.armR !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.armR;
    setTransform('armR', `translate(${ox}, ${oy}) rotate(${pose.armR})`);
  }
  if (pose.forearmR !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.forearmR;
    setTransform('forearmR', `translate(${ox}, ${oy}) rotate(${pose.forearmR})`);
  }
  if ((pose as any).wristR !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.wristR;
    setTransform('wristR', `translate(${ox}, ${oy}) rotate(${(pose as any).wristR})`);
  }

  if (pose.sword !== undefined || (pose as any).ruler !== undefined) {
    const rot = (pose as any).ruler !== undefined ? (pose as any).ruler : pose.sword;
    setTransform('propR', `translate(0, 15) rotate(${rot})`);
  }

  if (pose.legL !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.legL;
    setTransform('legL', `translate(${ox}, ${oy}) rotate(${pose.legL})`);
  }
  if (pose.shinL !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.shinL;
    setTransform('shinL', `translate(${ox}, ${oy}) rotate(${pose.shinL})`);
  }

  if (pose.legR !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.legR;
    setTransform('legR', `translate(${ox}, ${oy}) rotate(${pose.legR})`);
  }
  if (pose.shinR !== undefined) {
    const [ox, oy] = SCHOOLGIRL_OFFSETS.shinR;
    setTransform('shinR', `translate(${ox}, ${oy}) rotate(${pose.shinR})`);
  }
}
