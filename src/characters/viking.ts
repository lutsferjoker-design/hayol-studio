// ============================================================================
// VIKING (BERSERKER) — PRO RIGGED SKELETAL HERO
// Shimol afsonasi:
// Qalin bo'ri mo'ynali plash, temir va bronza Spangenhelm dubulg'asi,
// Ko'krakdagi qalin zanjir zirh va charm qoplama,
// O'rilgan qizg'ish uzun soqol va oltin runik halqalar,
// Chap qo'lda po'lat gardishli doirasimon qalqon,
// O'ng qo'lda Skandinaviya runalari o'yilgan og'ir jangovar Bolta (Mammen Axe).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const VIKING_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 6,
    armL: 25, forearmL: -45,
    armR: -25, forearmR: -30, sword: 35,
    legL: 14, shinL: 6,
    legR: -14, shinR: 6,
    mouth: 0,
  },
  axe_smash: {
    hx: 20, hy: -10, torso: -25, head: 18, cape: -35,
    armL: -40, forearmL: -50,
    armR: -140, forearmR: -15, sword: -85,
    legL: -42, shinL: 55,
    legR: 42, shinR: 20,
    mouth: 22,
  },
  shield_bash: {
    hx: 15, hy: 15, torso: 24, head: -16, cape: 25,
    armL: -85, forearmL: -75,
    armR: 35, forearmR: -50, sword: 55,
    legL: -45, shinL: 60,
    legR: 35, shinR: 35,
    mouth: 12,
  },
  war_cry: {
    hx: 0, hy: -5, torso: -15, head: -26, cape: 30,
    armL: -115, forearmL: -25,
    armR: -125, forearmR: -20, sword: 65,
    legL: 26, shinL: 20,
    legR: -26, shinR: 20,
    mouth: 30,
  },
  charge: {
    hx: 25, hy: 20, torso: 28, head: -15, cape: 40,
    armL: -65, forearmL: -55,
    armR: 50, forearmR: -65, sword: 45,
    legL: -50, shinL: 60,
    legR: 45, shinR: 25,
    mouth: 18,
  },
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 12,
    armL: 30, forearmL: -35,
    armR: -30, forearmR: -25, sword: 25,
    legL: -30, shinL: 22,
    legR: 30, shinR: 20,
    mouth: 0,
  },
};

export function getVikingMarkup(idPrefix: string = 'vik_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Mo'yna va charm gradienti -->
        <linearGradient id="${p}furGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9a3412"/>
          <stop offset="50%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#292524"/>
        </linearGradient>

        <!-- Po'lat va temir zirh gradienti -->
        <linearGradient id="${p}steelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="25%" stop-color="#e2e8f0"/>
          <stop offset="65%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Qadimiy bronza / oltin bezaklar -->
        <linearGradient id="${p}bronzeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="40%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Ko'k yog'och qalqon gradienti -->
        <radialGradient id="${p}shieldWood" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="55%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#082f49"/>
        </radialGradient>

        <!-- Soch va soqol (Olovrang Skandinaviya) -->
        <linearGradient id="${p}beardGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="50%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>
      </defs>

      <!-- 0. BO'RI MO'YNALI VA CHARM PLASH -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-45,35 -60,95 Q-75,155 -45,190 Q-25,160 -35,100 Q-15,45 0,0 Z" fill="url(#${p}furGrad)" stroke="#1c1917" stroke-width="2"/>
        <!-- Bo'ri yungi chiziqlari -->
        <path d="M-5,15 Q-25,60 -35,130 Q-20,95 -10,40" stroke="#f97316" stroke-width="1.2" fill="none" opacity="0.6"/>
        <path d="M-15,30 Q-40,85 -48,160 Q-35,115 -25,50" stroke="#fdba74" stroke-width="1.2" fill="none" opacity="0.4"/>
      </g>

      <!-- 1. CHAP OYOQ (Zanjirli shim, charm bog'ichlar) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
        <!-- To'qilgan charm tasmalari -->
        <line x1="-11" y1="25" x2="11" y2="35" stroke="#78350f" stroke-width="2.5"/>
        <line x1="11" y1="50" x2="-11" y2="60" stroke="#78350f" stroke-width="2.5"/>
        <circle cx="0" cy="0" r="12" fill="#1e293b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="#451a03" stroke="#1c1917" stroke-width="2"/>
          <!-- Xochsimon oltinrang tasmalangan etigi -->
          <line x1="-10" y1="20" x2="10" y2="40" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="10" y1="20" x2="-10" y2="40" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="-9" y1="55" x2="9" y2="75" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="9" y1="55" x2="-9" y2="75" stroke="#fef08a" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#292524"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-11,-2 L11,-2 L26,14 L20,20 L-12,20 Z" fill="#1c1917" stroke="#000000" stroke-width="1.5"/>
            <rect x="-12" y="16" width="38" height="4" rx="1.5" fill="#451a03"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-12,0 L12,0 L10,95 L-10,95 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
        <line x1="-11" y1="25" x2="11" y2="35" stroke="#78350f" stroke-width="2.5"/>
        <line x1="11" y1="50" x2="-11" y2="60" stroke="#78350f" stroke-width="2.5"/>
        <circle cx="0" cy="0" r="12" fill="#1e293b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L9,95 L-9,95 Z" fill="#451a03" stroke="#1c1917" stroke-width="2"/>
          <line x1="-10" y1="20" x2="10" y2="40" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="10" y1="20" x2="-10" y2="40" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="-9" y1="55" x2="9" y2="75" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="9" y1="55" x2="-9" y2="75" stroke="#fef08a" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#292524"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-2 L11,-2 L26,14 L20,20 L-12,20 Z" fill="#1c1917" stroke="#000000" stroke-width="1.5"/>
            <rect x="-12" y="16" width="38" height="4" rx="1.5" fill="#451a03"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: ZANJIR ZIRH, CHARM JILITKA VA MO'YNA YOQA -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l va Doirasimon Viking Qalqoni -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="14" fill="#78350f" stroke="#292524" stroke-width="2"/>
          <path d="M-11,0 L11,0 L9,75 L-9,75 Z" fill="#451a03" stroke="#1c1917" stroke-width="2"/>
          <rect x="-12" y="25" width="24" height="20" rx="3" fill="#78350f" stroke="#ca8a04" stroke-width="1"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="10" fill="#451a03" stroke="#1c1917" stroke-width="1.5"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="#292524" stroke="#000000" stroke-width="1.5"/>
            <circle cx="0" cy="55" r="9" fill="#1c1917"/>

            <!-- DOIRASIMON VIKING QALQONI (ROUND SHIELD) -->
            <g id="${p}shield" transform="translate(-15, 45)">
              <!-- Tashqi eman yog'ochi va po'lat gardish -->
              <circle cx="0" cy="0" r="38" fill="url(#${p}shieldWood)" stroke="url(#${p}steelGrad)" stroke-width="4.5"/>
              <!-- Yog'och taxtalarining kesishgan oraliq chiziqlari -->
              <line x1="-36" y1="-14" x2="36" y2="-14" stroke="#075985" stroke-width="1.5"/>
              <line x1="-37" y1="0" x2="37" y2="0" stroke="#075985" stroke-width="1.5"/>
              <line x1="-36" y1="14" x2="36" y2="14" stroke="#075985" stroke-width="1.5"/>
              <!-- Runik simvol (Valknut uchburchaklari) -->
              <polygon points="0,-18 10,-2 -10,-2" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.8"/>
              <polygon points="-6,-6 14,-6 4,12" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.8"/>
              <!-- Markaziy qabariq temir Umbo (Boss) -->
              <circle cx="0" cy="0" r="14" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="2"/>
              <circle cx="0" cy="0" r="6" fill="#f8fafc" opacity="0.6"/>
              <!-- Gardishdagi temir mixlar -->
              <circle cx="0" cy="-34" r="2" fill="#f8fafc"/>
              <circle cx="34" cy="0" r="2" fill="#f8fafc"/>
              <circle cx="0" cy="34" r="2" fill="#f8fafc"/>
              <circle cx="-34" cy="0" r="2" fill="#f8fafc"/>
              <circle cx="24" cy="-24" r="2" fill="#f8fafc"/>
              <circle cx="-24" cy="-24" r="2" fill="#f8fafc"/>
              <circle cx="24" cy="24" r="2" fill="#f8fafc"/>
              <circle cx="-24" cy="24" r="2" fill="#f8fafc"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Zanjirli kiyinish, po'lat nishonlar, charm kamar) -->
        <path d="M-28,-120 L28,-120 L23,10 L-23,10 Z" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Zanjirli sovut to'rlari (Chainmail hauberk rings) -->
        <path d="M-24,-110 Q0,-100 24,-110" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" fill="none"/>
        <path d="M-24,-95 Q0,-85 24,-95" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" fill="none"/>
        <path d="M-23,-80 Q0,-70 23,-80" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" fill="none"/>
        <path d="M-22,-65 Q0,-55 22,-65" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" fill="none"/>
        <path d="M-22,-50 Q0,-40 22,-50" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" fill="none"/>

        <!-- Qalin charm jilet va bronza bog'lamalar -->
        <path d="M-24,-120 L-6,-40 L-18,10" stroke="#451a03" stroke-width="5" fill="none"/>
        <path d="M24,-120 L6,-40 L18,10" stroke="#451a03" stroke-width="5" fill="none"/>
        <circle cx="-14" cy="-85" r="4" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="1"/>
        <circle cx="14" cy="-85" r="4" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="1"/>

        <!-- Yelkaga tushgan ulkan Bo'ri mo'ynasi (Fur mantle collar) -->
        <path d="M-34,-128 Q-40,-95 -20,-92 Q0,-90 20,-92 Q40,-95 34,-128 Q18,-135 0,-132 Q-18,-135 -34,-128 Z" fill="url(#${p}furGrad)" stroke="#1c1917" stroke-width="2"/>
        <circle cx="-16" cy="-115" r="5" fill="url(#${p}bronzeGrad)" stroke="#451a03" stroke-width="1"/>
        <circle cx="16" cy="-115" r="5" fill="url(#${p}bronzeGrad)" stroke="#451a03" stroke-width="1"/>
        <line x1="-16" y1="-115" x2="16" y2="-115" stroke="#ca8a04" stroke-width="2"/>

        <!-- Katta bronza to'qali og'ir jangchi kamari -->
        <rect x="-25" y="-12" width="50" height="18" rx="2" fill="#1c1917" stroke="#451a03" stroke-width="1.5"/>
        <rect x="-10" y="-15" width="20" height="24" rx="2" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="1.5"/>
        <rect x="-5" y="-9" width="10" height="12" rx="1" fill="#1c1917"/>

        <!-- BOSH: TEMIR SPANGENHELM DUBULG'A, SHADID KO'ZLAR, O'RILGAN QIZIL SOQOL -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin -->
          <rect x="-10" y="8" width="20" height="16" rx="2" fill="#fed7aa" stroke="#ea580c" stroke-width="1"/>

          <!-- Yuz (Nordic jangchi) -->
          <ellipse cx="0" cy="0" rx="17" ry="20" fill="#fed7aa" stroke="#c2410c" stroke-width="1.5"/>
          <!-- Qoshlar va shafqatsiz chaqnoq ko'k ko'zlar -->
          <path d="M-12,-8 L-3,-4" stroke="#9a3412" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M12,-8 L3,-4" stroke="#9a3412" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="-7" cy="-3" rx="3.5" ry="2.5" fill="#f8fafc"/>
          <circle cx="-7" cy="-3" r="1.8" fill="#0284c7"/>
          <ellipse cx="7" cy="-3" rx="3.5" ry="2.5" fill="#f8fafc"/>
          <circle cx="7" cy="-3" r="1.8" fill="#0284c7"/>
          <!-- Yuzdagi jangovar chandiq -->
          <line x1="4" y1="-10" x2="9" y2="4" stroke="#b91c1c" stroke-width="1.5" stroke-linecap="round"/>

          <!-- O'tkir burun va jangovar qichqiruvchi jag' -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <ellipse cx="0" cy="7" rx="6" ry="4" fill="#450a0a"/>
            <!-- Oq o'tkir tishlar -->
            <path d="M-4,5 L-2,8 L0,5 L2,8 L4,5" stroke="#ffffff" stroke-width="1.2" fill="none"/>
            <!-- Qalin, o'rilgan olovrang soqol (Braided Beard) -->
            <path d="M-17,2 Q-22,25 -10,50 Q-2,55 0,55 Q2,55 10,50 Q22,25 17,2 Z" fill="url(#${p}beardGrad)" stroke="#7c2d12" stroke-width="1.8"/>
            <!-- O'rilgan soqol o'ramlari va oltin runik uzuklar -->
            <line x1="-5" y1="20" x2="-5" y2="45" stroke="#7c2d12" stroke-width="2.5"/>
            <line x1="5" y1="20" x2="5" y2="45" stroke="#7c2d12" stroke-width="2.5"/>
            <rect x="-8" y="32" width="6" height="5" rx="1" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="0.8"/>
            <rect x="2" y="32" width="6" height="5" rx="1" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="0.8"/>
          </g>

          <!-- TEMIR SPANGENHELM DUBULG'ASI (KO'ZNI HIMOYA QILUVCHI BURUN TO'SIQLI) -->
          <path d="M-19,-4 Q0,-32 19,-4 L17,4 L-17,4 Z" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="2"/>
          <path d="M-18,-3 Q0,-8 18,-3 L14,4 Q0,1 -14,4 Z" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="1"/>
          <!-- Ko'z atrofidagi spektakl himoya temiri (Spectacle Eye-guard) -->
          <path d="M-12,-4 Q-12,4 -4,4 Q-1,4 -1,-4 L1,-4 Q1,4 4,4 Q12,4 12,-4" fill="none" stroke="url(#${p}steelGrad)" stroke-width="3"/>
          <rect x="-2" y="-12" width="4" height="18" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1"/>

          <!-- QUDPATLI DUBULG'A SHOXLARI (WAR HORNS) -->
          <!-- Chap shox -->
          <path d="M-16,-10 Q-34,-25 -38,-50 Q-26,-32 -14,-18 Z" fill="#f8fafc" stroke="#451a03" stroke-width="1.8"/>
          <polygon points="-16,-10 -14,-18 -18,-15" fill="url(#${p}bronzeGrad)"/>
          <!-- O'ng shox -->
          <path d="M16,-10 Q34,-25 38,-50 Q26,-32 14,-18 Z" fill="#f8fafc" stroke="#451a03" stroke-width="1.8"/>
          <polygon points="16,-10 14,-18 18,-15" fill="url(#${p}bronzeGrad)"/>
        </g>

        <!-- O'ng qo'l va MAMMEN JANGOVAR BOLTASI (DOUBLE BEARDED BATTLEAXE) -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="14" fill="#78350f" stroke="#292524" stroke-width="2"/>
          <path d="M-11,0 L11,0 L9,75 L-9,75 Z" fill="#451a03" stroke="#1c1917" stroke-width="2"/>
          <rect x="-12" y="25" width="24" height="20" rx="3" fill="#78350f" stroke="#ca8a04" stroke-width="1"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="10" fill="#451a03" stroke="#1c1917" stroke-width="1.5"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="#292524" stroke="#000000" stroke-width="1.5"/>
            <!-- Qalin temir tikanli bilaguzuk -->
            <rect x="-10" y="20" width="20" height="15" rx="2" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.2"/>
            <circle cx="0" cy="55" r="9" fill="#1c1917"/>

            <!-- MAMMEN JANGOVAR OG'IR BOLTASI (BATTLEAXE) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Qattiq kul yog'ochi dastasi (Ash wood shaft) -->
              <rect x="-3.5" y="-55" width="7" height="110" rx="3" fill="#78350f" stroke="#1c1917" stroke-width="1.2"/>
              <!-- Charm bog'ich o'ramlari -->
              <line x1="-3.5" y1="-20" x2="3.5" y2="-15" stroke="#fef08a" stroke-width="1.5"/>
              <line x1="-3.5" y1="-10" x2="3.5" y2="-5" stroke="#fef08a" stroke-width="1.5"/>
              <line x1="-3.5" y1="0" x2="3.5" y2="5" stroke="#fef08a" stroke-width="1.5"/>
              <line x1="-3.5" y1="10" x2="3.5" y2="15" stroke="#fef08a" stroke-width="1.5"/>

              <!-- Dasta uchidagi bronza bosh suyagi bezagi -->
              <ellipse cx="0" cy="54" rx="6" ry="7" fill="url(#${p}bronzeGrad)" stroke="#78350f" stroke-width="1"/>

              <!-- BOLTA TEMIR KOLLARI (AXE SOCKET) -->
              <rect x="-6" y="-62" width="12" height="16" rx="2" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.5"/>

              <!-- KATTA SOQOLLIK BOLTA TIG'I (BEARDED AXE HEAD) -->
              <path d="M-3,-62 Q-35,-85 -48,-55 Q-38,-45 -6,-50 Z" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.8"/>
              <!-- Ikkinchi orqa o'tkir tikan (Back spike) -->
              <polygon points="6,-56 22,-54 6,-50" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.5"/>

              <!-- Tig'dagi o'tkir charxlangan po'lat jilva va o'yilgan Runalar -->
              <path d="M-44,-60 Q-48,-55 -38,-48" stroke="#ffffff" stroke-width="2.5" fill="none"/>
              <path d="M-22,-58 L-22,-52 M-25,-55 L-19,-55 M-14,-58 L-14,-52 L-10,-55" stroke="#38bdf8" stroke-width="1.5" fill="none" opacity="0.9"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyVikingPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'vik_') {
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
    const rot = Math.min(30, Math.max(0, (pose.mouth || 0) * 1.5));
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

export function drawVikingCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `vik_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getVikingMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'viking',
    'class': 'rigged-viking-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = VIKING_PRESET_POSES[poseName as keyof typeof VIKING_PRESET_POSES] || VIKING_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyVikingPose(containerGroup.node as unknown as SVGElement, initialPose, idPrefix);

  return containerGroup;
}
