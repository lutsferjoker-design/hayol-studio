// ============================================================================
// MUMMY (PHARAOH UNDEAD KING) — PRO RIGGED SKELETAL HERO
// Qadimgi Misr afsonasi:
// Ming yillik tilla ipli chirigan bog'ichlar, Firavnning ko'k va oltin Nemes bosh kiyimi,
// Peshonadagi zahar sochuvchi oltin Kobra Uraeus nishoni,
// Ko'krakdagi lojuvard (Lapis Lazuli) qimmatbaho Usekh bo'yinturug'i va qanotli Skarabey,
// Qorong'ulikda yonuvchi zumrad-yashil la'nat ko'zlari,
// O'ng qo'lda sehrli zumrad nurlar taratuvchi Oltin Anx va Was asosi (Pharaoh Scepter).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const MUMMY_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 8,
    armL: 18, forearmL: -25,
    armR: -18, forearmR: -30, sword: 35,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 0,
  },
  curse: {
    hx: 0, hy: -10, torso: -18, head: 15, cape: 35,
    armL: -115, forearmL: -25,
    armR: -125, forearmR: -20, sword: 85,
    legL: 25, shinL: 20,
    legR: -25, shinR: 35,
    mouth: 25,
  },
  lunge: {
    hx: 25, hy: 15, torso: 26, head: -18, cape: -25,
    armL: -80, forearmL: -45,
    armR: -95, forearmR: -35, sword: -15,
    legL: -45, shinL: 65,
    legR: 40, shinR: 20,
    mouth: 15,
  },
  summon_sand: {
    hx: 10, hy: -5, torso: -10, head: -15, cape: 45,
    armL: -45, forearmL: -60,
    armR: -145, forearmR: -10, sword: 110,
    legL: -25, shinL: 35,
    legR: 25, shinR: 25,
    mouth: 20,
  },
  rise: {
    hx: 0, hy: 30, torso: 15, head: -20, cape: 10,
    armL: -50, forearmL: -85,
    armR: -50, forearmR: -85, sword: 20,
    legL: -30, shinL: 50,
    legR: -30, shinR: 50,
    mouth: 10,
  },
  walk: {
    hx: 10, hy: 0, torso: 10, head: -5, cape: 15,
    armL: -50, forearmL: -20,
    armR: -30, forearmR: -25, sword: 25,
    legL: -30, shinL: 25,
    legR: 28, shinR: 18,
    mouth: 5,
  },
};

export function getMummyMarkup(idPrefix: string = 'mum_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Qadimgi sarg'aygan kanop bog'ichlar gradienti -->
        <linearGradient id="${p}wrapGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="35%" stop-color="#fde047"/>
          <stop offset="70%" stop-color="#ca8a04"/>
          <stop offset="100%" stop-color="#713f12"/>
        </linearGradient>

        <!-- Firavn qirollik sof oltin gradienti -->
        <linearGradient id="${p}goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="25%" stop-color="#fef08a"/>
          <stop offset="60%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#854d0e"/>
        </linearGradient>

        <!-- Lojuvard (Lapis Lazuli ko'k) -->
        <linearGradient id="${p}lapisGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </linearGradient>

        <!-- Zumrad yashil la'nat nuri (Curse Glow) -->
        <radialGradient id="${p}curseGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#bbf7d0"/>
          <stop offset="35%" stop-color="#4ade80"/>
          <stop offset="75%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </radialGradient>
      </defs>

      <!-- 0. HILPIRAYDIGAN YIRTILGAN KANOP VA OLTIN LENTALAR (TATTERED WRAPS) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-45,35 -55,100 Q-65,160 -40,195 Q-25,160 -35,105 Q-15,45 0,0 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.5"/>
        <!-- Bo'shashgan yirtiq bog'ichlar -->
        <path d="M-5,20 Q-35,70 -42,140 Q-30,110 -15,40" stroke="#ca8a04" stroke-width="2" fill="none" opacity="0.8"/>
        <path d="M-15,40 Q-50,95 -48,175 Q-35,120 -25,60" stroke="#fef08a" stroke-width="1.5" fill="none" opacity="0.6"/>
      </g>

      <!-- 1. CHAP OYOQ (Zich o'ralgan mumiyo oyog'i) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
        <!-- O'ralgan kanop chiziqlari va iyeroglif naqshlari -->
        <line x1="-11" y1="18" x2="11" y2="25" stroke="#713f12" stroke-width="1.8"/>
        <line x1="11" y1="38" x2="-11" y2="45" stroke="#713f12" stroke-width="1.8"/>
        <line x1="-10" y1="58" x2="10" y2="65" stroke="#713f12" stroke-width="1.8"/>
        <line x1="10" y1="78" x2="-10" y2="85" stroke="#713f12" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#854d0e"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
          <line x1="-9" y1="20" x2="9" y2="28" stroke="#713f12" stroke-width="1.8"/>
          <line x1="9" y1="42" x2="-9" y2="50" stroke="#713f12" stroke-width="1.8"/>
          <line x1="-8" y1="65" x2="8" y2="73" stroke="#713f12" stroke-width="1.8"/>
          <!-- Oltin bilaguzuk halqa -->
          <rect x="-9.5" y="70" width="19" height="10" rx="1" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="0.8"/>
          <circle cx="0" cy="0" r="9" fill="#854d0e"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.5"/>
            <line x1="8" y1="6" x2="18" y2="15" stroke="#713f12" stroke-width="1.5"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#713f12"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
        <line x1="-11" y1="18" x2="11" y2="25" stroke="#713f12" stroke-width="1.8"/>
        <line x1="11" y1="38" x2="-11" y2="45" stroke="#713f12" stroke-width="1.8"/>
        <line x1="-10" y1="58" x2="10" y2="65" stroke="#713f12" stroke-width="1.8"/>
        <line x1="10" y1="78" x2="-10" y2="85" stroke="#713f12" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#854d0e"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
          <line x1="-9" y1="20" x2="9" y2="28" stroke="#713f12" stroke-width="1.8"/>
          <line x1="9" y1="42" x2="-9" y2="50" stroke="#713f12" stroke-width="1.8"/>
          <line x1="-8" y1="65" x2="8" y2="73" stroke="#713f12" stroke-width="1.8"/>
          <rect x="-9.5" y="70" width="19" height="10" rx="1" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="0.8"/>
          <circle cx="0" cy="0" r="9" fill="#854d0e"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.5"/>
            <line x1="8" y1="6" x2="18" y2="15" stroke="#713f12" stroke-width="1.5"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#713f12"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: FIRAVN KO'KRAK NISHONI (USEKH COLLAR) VA SHENDYT YUBKASI -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l: Zaharli tirnoqlar va qadimiy kanop bog'ichlar -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
          <line x1="-9" y1="25" x2="9" y2="30" stroke="#713f12" stroke-width="1.8"/>
          <line x1="9" y1="50" x2="-9" y2="55" stroke="#713f12" stroke-width="1.8"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="#854d0e"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.5"/>
            <!-- Oltin firavn bilakuzugi -->
            <rect x="-8.5" y="15" width="17" height="15" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#ca8a04"/>

            <!-- Qurigan yovuz tirnoqli qo'l va la'nat aurası -->
            <g transform="translate(0, 58)">
              <circle cx="0" cy="0" r="12" fill="url(#${p}curseGlow)" opacity="0.6"/>
              <!-- O'tkir tilla tirnoqlar -->
              <path d="M-6,2 Q-10,14 -8,22 Q-3,14 -4,4 Z" fill="#fef08a" stroke="#854d0e" stroke-width="0.8"/>
              <path d="M6,2 Q10,14 8,22 Q3,14 4,4 Z" fill="#fef08a" stroke="#854d0e" stroke-width="0.8"/>
              <path d="M0,4 Q0,16 2,24 Q-2,16 0,4 Z" fill="#fef08a" stroke="#854d0e" stroke-width="0.8"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Zich kanop bog'ichlar) -->
        <path d="M-26,-120 L26,-120 L22,10 L-22,10 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="2"/>
        <line x1="-25" y1="-105" x2="25" y2="-98" stroke="#713f12" stroke-width="1.8"/>
        <line x1="25" y1="-85" x2="-25" y2="-78" stroke="#713f12" stroke-width="1.8"/>
        <line x1="-24" y1="-65" x2="24" y2="-58" stroke="#713f12" stroke-width="1.8"/>
        <line x1="23" y1="-45" x2="-23" y2="-38" stroke="#713f12" stroke-width="1.8"/>

        <!-- FIRAVN ULUG'VOR USEKH BO'YINTURUG'I (BROAD COLLAR OF GOLD & LAPIS) -->
        <path d="M-26,-120 Q0,-95 26,-120 L22,-90 Q0,-70 -22,-90 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
        <path d="M-22,-110 Q0,-90 22,-110 L18,-95 Q0,-80 -18,-95 Z" fill="url(#${p}lapisGrad)"/>

        <!-- QANOTLI MUQADDAS SKARABEY NISHONI (WINGED SCARAB PECTORAL) -->
        <g transform="translate(0, -68)">
          <!-- Qanotlar -->
          <path d="M-18,-4 Q-12,-14 0,-6 Q12,-14 18,-4 Q10,4 0,0 Q-10,4 -18,-4 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1"/>
          <!-- Skarabey tanasi (Lapis lazuli) -->
          <ellipse cx="0" cy="-2" rx="7" ry="9" fill="url(#${p}lapisGrad)" stroke="#fef08a" stroke-width="1"/>
          <!-- Oltin quyosh diski (Ra Sun disk) -->
          <circle cx="0" cy="-14" r="5" fill="url(#${p}goldGrad)" stroke="#dc2626" stroke-width="1"/>
        </g>

        <!-- Firavn qirollik Shendyt kamari -->
        <rect x="-24" y="-10" width="48" height="15" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
        <rect x="-6" y="-12" width="12" height="20" rx="1.5" fill="url(#${p}lapisGrad)" stroke="#fef08a" stroke-width="1"/>

        <!-- BOSH: NEMES BOSH KIYIMI, OLTIN KOBRA VA CHAQNOQ ZUMRAD KO'ZLAR -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin -->
          <rect x="-8" y="10" width="16" height="15" rx="2" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1"/>

          <!-- NEMES FIRAVN RO'MOLI ORQA QANOTLARI (LAPIS & GOLD STRIPES) -->
          <path d="M-28,-10 Q-32,15 -22,35 L-14,35 Q-18,15 -16,-10 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
          <line x1="-28" y1="0" x2="-16" y2="0" stroke="#0284c7" stroke-width="3"/>
          <line x1="-26" y1="12" x2="-16" y2="12" stroke="#0284c7" stroke-width="3"/>
          <line x1="-24" y1="24" x2="-14" y2="24" stroke="#0284c7" stroke-width="3"/>

          <path d="M28,-10 Q32,15 22,35 L14,35 Q18,15 16,-10 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
          <line x1="28" y1="0" x2="16" y2="0" stroke="#0284c7" stroke-width="3"/>
          <line x1="26" y1="12" x2="16" y2="12" stroke="#0284c7" stroke-width="3"/>
          <line x1="24" y1="24" x2="14" y2="24" stroke="#0284c7" stroke-width="3"/>

          <!-- Mumiyo yuzi (O'ralgan kanop) -->
          <ellipse cx="0" cy="0" rx="17" ry="20" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
          <!-- Yuz kanoplari -->
          <line x1="-16" y1="-10" x2="16" y2="-6" stroke="#713f12" stroke-width="1.5"/>
          <line x1="16" y1="2" x2="-16" y2="6" stroke="#713f12" stroke-width="1.5"/>

          <!-- Qora ko'z bo'shlig'i tirqishi -->
          <rect x="-13" y="-6" width="26" height="8" rx="2" fill="#1c1917"/>

          <!-- QADIMGI LA'NAT ZUMRAD KO'ZLARI (GLOWING CURSED EYES) -->
          <circle cx="-6" cy="-2" r="3.5" fill="url(#${p}curseGlow)"/>
          <circle cx="-6" cy="-2" r="1.5" fill="#ffffff"/>
          <circle cx="6" cy="-2" r="3.5" fill="url(#${p}curseGlow)"/>
          <circle cx="6" cy="-2" r="1.5" fill="#ffffff"/>

          <!-- Jag' qismi (Qichqiruvchi ochilgan mumiyo og'zi) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <ellipse cx="0" cy="11" rx="5" ry="3.5" fill="#292524"/>
            <!-- Oltin soxta firavn soqoli (Osiris Postiche Beard) -->
            <path d="M-3,13 L3,13 L2,30 L-2,30 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1"/>
            <line x1="-3" y1="18" x2="3" y2="18" stroke="#0284c7" stroke-width="1.5"/>
            <line x1="-2.5" y1="24" x2="2.5" y2="24" stroke="#0284c7" stroke-width="1.5"/>
          </g>

          <!-- NEMES RO'MOLINING TEPASI VA PESHONADAGI OLTIN KOBRA (URAEUS COBRA) -->
          <path d="M-18,-4 Q0,-28 18,-4 L16,-12 Q0,-32 -16,-12 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
          <circle cx="0" cy="-20" r="5" fill="url(#${p}lapisGrad)"/>

          <!-- OLTIN KOBRA NISHONI (URAEUS) -->
          <path d="M0,-16 Q-4,-24 0,-30 Q4,-24 0,-16 Z" fill="url(#${p}goldGrad)" stroke="#dc2626" stroke-width="1"/>
          <circle cx="0" cy="-28" r="1.5" fill="#ef4444"/>
        </g>

        <!-- O'ng qo'l va FIRAVNNING QADIMGI ANX VA WAS ASOSI (PHARAOH SCEPTER) -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.8"/>
          <line x1="-9" y1="25" x2="9" y2="30" stroke="#713f12" stroke-width="1.8"/>
          <line x1="9" y1="50" x2="-9" y2="55" stroke="#713f12" stroke-width="1.8"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="#854d0e"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="url(#${p}wrapGrad)" stroke="#713f12" stroke-width="1.5"/>
            <rect x="-8.5" y="15" width="17" height="15" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#ca8a04"/>

            <!-- FIRAVNNING OLTIN ANX VA WAS HUKM ASOSI (SCEPTER) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Oltin novda (Staff) -->
              <rect x="-3" y="-55" width="6" height="110" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
              <circle cx="0" cy="54" r="5" fill="url(#${p}lapisGrad)" stroke="#854d0e" stroke-width="1"/>

              <!-- Asos boshidagi Muqaddas ANX (Hayot va O'lim halqasi) -->
              <g transform="translate(0, -62)">
                <!-- Zumrad nur aurası -->
                <circle cx="0" cy="-12" r="16" fill="url(#${p}curseGlow)" opacity="0.7"/>

                <!-- Anx ko'ndalang to'sig'i -->
                <rect x="-14" y="-3" width="28" height="6" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
                <circle cx="-11" cy="0" r="2.5" fill="url(#${p}lapisGrad)"/>
                <circle cx="11" cy="0" r="2.5" fill="url(#${p}lapisGrad)"/>

                <!-- Anx halqasi (Loop of Eternal Life) -->
                <ellipse cx="0" cy="-15" rx="10" ry="14" fill="none" stroke="url(#${p}goldGrad)" stroke-width="4.5"/>
                <ellipse cx="0" cy="-15" rx="6" ry="10" fill="#022c22"/>

                <!-- Halqa ichidagi sehrli zumrad ko'z -->
                <circle cx="0" cy="-15" r="4" fill="url(#${p}curseGlow)"/>
                <circle cx="0" cy="-15" r="1.5" fill="#ffffff"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyMummyPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'mum_') {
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

export function drawMummyCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `mum_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getMummyMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'mummy',
    'class': 'rigged-mummy-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = MUMMY_PRESET_POSES[poseName as keyof typeof MUMMY_PRESET_POSES] || MUMMY_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyMummyPose(containerGroup.node as unknown as SVGElement, initialPose, idPrefix);

  return containerGroup;
}
