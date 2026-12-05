// ============================================================================
// MOUNTAINEER (APEX SUMMIT CLIMBER) — PRO RIGGED SKELETAL HERO
// Everest va Pomir cho'qqilarini zabt etuvchi bahodir alpinist:
// Yorqin olovrang va qora qutb parkasi (Thermal Down Baffle Parka),
// Mo'ynali bo'ron qalpoq va tog' cho'qqilarini aks ettiruvchi muzlik ko'zoynagi,
// Orqadagi ekspeditsiya ryukzagi, o'ralgan dinamik arqon va karabinlar,
// Po'lat tikanli kramponli muz botinkalari (12-point Ice Crampons),
// O'ng qo'lda professional texnik muz boltasi (Ice Axe / Alpenstock),
// Chap qo'lda balandlik datchikli bilaguzuk va cho'qqi nishon bayrog'i.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const MOUNTAINEER_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 6,
    armL: 20, forearmL: -30,
    armR: -20, forearmR: -35, sword: 35,
    legL: 12, shinL: 6,
    legR: -12, shinR: 6,
    mouth: 0,
  },
  climb_ice: {
    hx: 15, hy: 10, torso: 24, head: -22, cape: 15,
    armL: -125, forearmL: -45,
    armR: -140, forearmR: -25, sword: -65,
    legL: -45, shinL: 75,
    legR: 35, shinR: 45,
    mouth: 15,
  },
  plant_flag: {
    hx: 0, hy: -10, torso: -15, head: 12, cape: 35,
    armL: 20, forearmL: -45,
    armR: -140, forearmR: -15, sword: 85,
    legL: 25, shinL: 18,
    legR: -25, shinR: 35,
    mouth: 10,
  },
  binoculars: {
    hx: 0, hy: 0, torso: 8, head: -15, cape: 10,
    armL: -75, forearmL: -85,
    armR: -75, forearmR: -85, sword: -40,
    legL: -15, shinL: 20,
    legR: 15, shinR: 15,
    mouth: 0,
  },
  rest: {
    hx: -10, hy: 15, torso: 18, head: 18, cape: 10,
    armL: 20, forearmL: -60,
    armR: 20, forearmR: -60, sword: -15,
    legL: -40, shinL: 70,
    legR: 40, shinR: 70,
    mouth: 5,
  },
  trek: {
    hx: 10, hy: 0, torso: 12, head: -6, cape: 14,
    armL: 30, forearmL: -25,
    armR: -35, forearmR: -20, sword: 25,
    legL: -30, shinL: 25,
    legR: 30, shinR: 20,
    mouth: 0,
  },
};

export function getMountaineerMarkup(idPrefix: string = 'mnt_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Summit to'q sariq va qizg'ish parka gradienti -->
        <linearGradient id="${p}parkaGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="40%" stop-color="#ea580c"/>
          <stop offset="80%" stop-color="#c2410c"/>
          <stop offset="100%" stop-color="#7c2d12"/>
        </linearGradient>

        <!-- Qutb qora uglerod va neylon mato -->
        <linearGradient id="${p}blackNylon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Muzlik ko'zoynagining ko'zgusimon moviy oynasi -->
        <linearGradient id="${p}gogglesGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="25%" stop-color="#38bdf8"/>
          <stop offset="70%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Po'lat muz boltasi va krampon tikanlari -->
        <linearGradient id="${p}steelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#e2e8f0"/>
          <stop offset="70%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Mo'yna hoshiya gradienti -->
        <linearGradient id="${p}furGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a16207"/>
          <stop offset="50%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
      </defs>

      <!-- 0. ULKAN EKSPEDITSIYA RYUKZAGI VA DINAMIK ARQON (SUMMIT BACKPACK) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <!-- Qutb ryukzagi orqa qismi -->
        <path d="M-5,10 Q-45,20 -50,90 Q-52,150 -30,175 Q-15,150 -20,95 Q-10,30 -5,10 Z" fill="url(#${p}blackNylon)" stroke="#0f172a" stroke-width="2"/>
        <!-- Yon tomondan o'ralgan yorqin sariq alpinistik arqon (Dynamic Climbing Rope) -->
        <g transform="translate(-32, 75)">
          <ellipse cx="0" cy="0" rx="14" ry="24" fill="none" stroke="#fde047" stroke-width="4.5"/>
          <ellipse cx="0" cy="0" rx="11" ry="20" fill="none" stroke="#ca8a04" stroke-width="3"/>
          <ellipse cx="0" cy="0" rx="8" ry="16" fill="none" stroke="#eab308" stroke-width="2"/>
        </g>
        <!-- Signal mayoqchasi nuri -->
        <circle cx="-38" cy="25" r="4" fill="#ef4444"/>
        <line x1="-38" y1="25" x2="-44" y2="8" stroke="#94a3b8" stroke-width="2"/>
      </g>

      <!-- 1. CHAP OYOQ (Termo shim, tizza himoyasi, po'lat kramponli etigi) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}blackNylon)" stroke="#09090b" stroke-width="1.8"/>
        <!-- Qora va sariq rangli mustahkamlangan tizza qoplami -->
        <rect x="-10" y="25" width="20" height="25" rx="4" fill="#0f172a" stroke="#ea580c" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="11" fill="#1e293b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}blackNylon)" stroke="#09090b" stroke-width="1.8"/>
          <!-- Qor o'tkazmaydigan gaiters to'sig'i -->
          <rect x="-9.5" y="45" width="19" height="50" rx="2" fill="#c2410c" stroke="#7c2d12" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="9" fill="#1e293b"/>

          <!-- 12 TIKANLI PO'LAT KRAMPONLI ALPINISTIK BOTINKA (CRAMPON BOOT) -->
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L25,14 L18,19 L-11,19 Z" fill="#09090b" stroke="#000000" stroke-width="1.5"/>
            <!-- Muzga sanchiluvchi o'tkir po'lat tikanlar (Front & Bottom crampon spikes) -->
            <polygon points="-8,19 -10,25 -5,19" fill="url(#${p}steelGrad)"/>
            <polygon points="4,19 2,25 7,19" fill="url(#${p}steelGrad)"/>
            <polygon points="16,19 14,25 19,19" fill="url(#${p}steelGrad)"/>
            <polygon points="25,14 31,16 23,19" fill="url(#${p}steelGrad)"/> <!-- Oldingi vertikal tikan -->
            <rect x="-11" y="15" width="37" height="4" rx="1.5" fill="#ea580c"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}blackNylon)" stroke="#09090b" stroke-width="1.8"/>
        <rect x="-10" y="25" width="20" height="25" rx="4" fill="#0f172a" stroke="#ea580c" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="11" fill="#1e293b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}blackNylon)" stroke="#09090b" stroke-width="1.8"/>
          <rect x="-9.5" y="45" width="19" height="50" rx="2" fill="#c2410c" stroke="#7c2d12" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="9" fill="#1e293b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L25,14 L18,19 L-11,19 Z" fill="#09090b" stroke="#000000" stroke-width="1.5"/>
            <polygon points="-8,19 -10,25 -5,19" fill="url(#${p}steelGrad)"/>
            <polygon points="4,19 2,25 7,19" fill="url(#${p}steelGrad)"/>
            <polygon points="16,19 14,25 19,19" fill="url(#${p}steelGrad)"/>
            <polygon points="25,14 31,16 23,19" fill="url(#${p}steelGrad)"/>
            <rect x="-11" y="15" width="37" height="4" rx="1.5" fill="#ea580c"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: OG'IR QUTB PARKASI, KO'KRAK VA BEL KARABINLARI (SIT HARNESS) -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l: Issiq qutb qo'lqopi va navigatsion bilaguzuk -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,75 L-9,75 Z" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="1.8"/>
          <!-- Parka gorizontal qavat chiziqlari (Down baffles) -->
          <line x1="-10" y1="25" x2="10" y2="25" stroke="#7c2d12" stroke-width="2"/>
          <line x1="-9" y1="50" x2="9" y2="50" stroke="#7c2d12" stroke-width="2"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="10" fill="#7c2d12"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="1.5"/>
            <!-- Qalin qora alpinist mitteni -->
            <rect x="-9.5" y="35" width="19" height="25" rx="3" fill="#0f172a" stroke="#ea580c" stroke-width="1"/>
            <circle cx="0" cy="55" r="9" fill="#09090b"/>

            <!-- Chap qo'ldagi balandlik datchikli GPS soati (Altimeter Watch) -->
            <rect x="-7" y="28" width="14" height="10" rx="2" fill="#0284c7"/>
            <circle cx="0" cy="33" r="2.5" fill="#38bdf8"/>
          </g>
        </g>

        <!-- Torso korpusi (Qalin patli parka) -->
        <path d="M-28,-120 L28,-120 L23,10 L-23,10 Z" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="2"/>

        <!-- Yelkalar ustidagi qora suv o'tkazmas qoplama -->
        <polygon points="-28,-120 28,-120 24,-90 -24,-90" fill="url(#${p}blackNylon)" stroke="#09090b" stroke-width="1.5"/>

        <!-- Gorizontal patli bo'lmachalar (Baffles) -->
        <line x1="-24" y1="-70" x2="24" y2="-70" stroke="#7c2d12" stroke-width="2.5"/>
        <line x1="-23" y1="-50" x2="23" y2="-50" stroke="#7c2d12" stroke-width="2.5"/>
        <line x1="-23" y1="-30" x2="23" y2="-30" stroke="#7c2d12" stroke-width="2.5"/>

        <!-- O'rta suv o'tkazmas fermuar (YKK zipper) va yorug'lik qaytaruvchi tasmalar -->
        <line x1="0" y1="-120" x2="0" y2="10" stroke="#09090b" stroke-width="3"/>
        <line x1="-12" y1="-75" x2="-12" y2="-45" stroke="#f8fafc" stroke-width="2" opacity="0.9"/>
        <line x1="12" y1="-75" x2="12" y2="-45" stroke="#f8fafc" stroke-width="2" opacity="0.9"/>

        <!-- ALPINISTIK XAVFSIZLIK KAMARI VA PO'LAT KARABINLAR (CLIMBING SIT HARNESS) -->
        <rect x="-25" y="-10" width="50" height="16" rx="2" fill="#0f172a" stroke="#ea580c" stroke-width="1.5"/>
        <!-- Osilgan po'lat karabinlar (Steel Carabiners) -->
        <ellipse cx="-16" cy="6" rx="4" ry="7" fill="none" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <ellipse cx="16" cy="6" rx="4" ry="7" fill="none" stroke="url(#${p}steelGrad)" stroke-width="2"/>
        <circle cx="0" cy="-2" r="5" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1"/>

        <!-- BOSH: MO'YNALI QALPOQ, BALAKLAVA VA KO'ZGUSIMON KO'ZOYNAK -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin bo'roni to'sig'i -->
          <rect x="-9" y="10" width="18" height="15" rx="2" fill="#0f172a"/>

          <!-- Qalin bo'ri mo'ynasi bilan o'ralgan kapyushon (Fur-lined Storm Hood) -->
          <circle cx="0" cy="0" r="23" fill="url(#${p}furGrad)" stroke="#451a03" stroke-width="2"/>
          <circle cx="0" cy="0" r="18" fill="url(#${p}parkaGrad)"/>

          <!-- Yuz ochig'i va qora qutb balaklavasi (Balaclava Mask) -->
          <ellipse cx="0" cy="1" rx="13" ry="14" fill="#0f172a"/>

          <!-- KO'ZGUSIMON MUZLIK KO'ZOYNAKLARI (MIRRORED GLACIER GOGGLES) -->
          <rect x="-14" y="-8" width="28" height="12" rx="4" fill="#020617" stroke="#ea580c" stroke-width="1.8"/>
          <!-- Chap va o'ng ko'zgusimon moviy linzalar (Tog' cho'qqisi aks etgan) -->
          <rect x="-12" y="-6" width="11" height="8" rx="2" fill="url(#${p}gogglesGrad)"/>
          <line x1="-11" y1="-4" x2="-4" y2="0" stroke="#ffffff" stroke-width="1.2"/>
          <rect x="1" y="-6" width="11" height="8" rx="2" fill="url(#${p}gogglesGrad)"/>
          <line x1="2" y1="-4" x2="9" y2="0" stroke="#ffffff" stroke-width="1.2"/>

          <!-- Jag' qismi (Balaklava va nafas olish ventilyatsiyasi) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <ellipse cx="0" cy="8" rx="6" ry="4" fill="#1e293b" stroke="#334155" stroke-width="1"/>
            <circle cx="-3" cy="8" r="1" fill="#09090b"/>
            <circle cx="0" cy="8" r="1" fill="#09090b"/>
            <circle cx="3" cy="8" r="1" fill="#09090b"/>
          </g>
        </g>

        <!-- O'ng qo'l va TEXNIK MUZ BOLTASI (TECHNICAL ICE AXE / ALPENSTOCK) -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,75 L-9,75 Z" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="1.8"/>
          <line x1="-10" y1="25" x2="10" y2="25" stroke="#7c2d12" stroke-width="2"/>
          <line x1="-9" y1="50" x2="9" y2="50" stroke="#7c2d12" stroke-width="2"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="10" fill="#7c2d12"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}parkaGrad)" stroke="#7c2d12" stroke-width="1.5"/>
            <rect x="-9.5" y="35" width="19" height="25" rx="3" fill="#0f172a" stroke="#ea580c" stroke-width="1"/>
            <circle cx="0" cy="55" r="9" fill="#09090b"/>

            <!-- TEXNIK MUZ BOLTASI (WEAPON MOUNT) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Alyuminiy qotishma dasta (Titanium/Alloy shaft) -->
              <rect x="-3" y="-55" width="6" height="110" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>
              <!-- Kauchuk tutqich qismi (Rubberized grip) -->
              <rect x="-3.5" y="10" width="7" height="35" rx="1.5" fill="#0f172a"/>
              <line x1="-3.5" y1="18" x2="3.5" y2="18" stroke="#ea580c" stroke-width="1.5"/>
              <line x1="-3.5" y1="28" x2="3.5" y2="28" stroke="#ea580c" stroke-width="1.5"/>
              <line x1="-3.5" y1="38" x2="3.5" y2="38" stroke="#ea580c" stroke-width="1.5"/>

              <!-- Pastki o'tkir po'lat tikan (Spike) -->
              <polygon points="0,55 -3,68 3,68" fill="url(#${p}steelGrad)" stroke="#334155" stroke-width="0.8"/>

              <!-- MUZ BOLTASI BOSHI (ICE TOOL HEAD: PICK & ADZE) -->
              <g transform="translate(0, -58)">
                <rect x="-5" y="-5" width="10" height="10" rx="2" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.2"/>
                <circle cx="0" cy="0" r="2.5" fill="#0f172a"/> <!-- Karabin teshigi -->

                <!-- Egri tikanli po'lat tumshuq (Curved aggressive Ice Pick) -->
                <path d="M4,-4 Q25,-8 34,-2 L30,4 Q20,-2 4,3 Z" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.2"/>
                <!-- Tishlar (Pick teeth) -->
                <polygon points="14,1 16,5 18,2" fill="#0f172a"/>
                <polygon points="22,2 24,6 26,3" fill="#0f172a"/>

                <!-- Orqa belkurakcha (Adze shovel) -->
                <polygon points="-4,-4 -18,-6 -16,4 -4,3" fill="url(#${p}steelGrad)" stroke="#0f172a" stroke-width="1.2"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyMountaineerPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'mnt_') {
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

export function drawMountaineerCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `mnt_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getMountaineerMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'mountaineer',
    'class': 'rigged-mountaineer-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = MOUNTAINEER_PRESET_POSES[poseName as keyof typeof MOUNTAINEER_PRESET_POSES] || MOUNTAINEER_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyMountaineerPose(containerGroup.node as unknown as SVGElement, initialPose, idPrefix);

  return containerGroup;
}
