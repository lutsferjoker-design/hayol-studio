// ============================================================================
// SEA KING (POSEIDON / NEPTUNE) — PRO RIGGED SKELETAL HERO
// Okeanlar va to'fonlar hukmdori:
// Akvamarin va chuqur dengiz tangachali oltin sovut (Scaled Sea-Armor),
// Hilpiraydigan moviy dengiz to'lqini va oq ko'pikli plash (Tidal Wave Mantle),
// Dengiz marjonlaridan yasalgan ulug'vor Oltin Toj va yoqut marvaridlar,
// To'lqinlanuvchi zumrad-feruza dengiz soqoli va chaqnoq okean ko'zlari,
// O'ng qo'lda yashin va girdob chaqiruvchi afsonaviy Oltin Uchayri (Poseidon Trident).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const SEA_KING_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 8,
    armL: 20, forearmL: -30,
    armR: -20, forearmR: -35, sword: 35,
    legL: 12, shinL: 6,
    legR: -12, shinR: 6,
    mouth: 0,
  },
  raise_trident: {
    hx: 0, hy: -10, torso: -18, head: 15, cape: 35,
    armL: -45, forearmL: -50,
    armR: -145, forearmR: -15, sword: 85,
    legL: 25, shinL: 20,
    legR: -25, shinR: 35,
    mouth: 20,
  },
  summon_wave: {
    hx: 20, hy: 10, torso: 22, head: -16, cape: 40,
    armL: -85, forearmL: -75,
    armR: -75, forearmR: -65, sword: 45,
    legL: -45, shinL: 60,
    legR: 35, shinR: 25,
    mouth: 25,
  },
  swim: {
    hx: 15, hy: 20, torso: 35, head: 25, cape: -30,
    armL: -110, forearmL: -25,
    armR: -105, forearmR: -20, sword: -30,
    legL: 15, shinL: 45,
    legR: -15, shinR: 50,
    mouth: 0,
  },
  command: {
    hx: 10, hy: 0, torso: 10, head: -6, cape: 20,
    armL: -90, forearmL: -10,
    armR: 20, forearmR: -35, sword: 40,
    legL: -25, shinL: 30,
    legR: 25, shinR: 15,
    mouth: 10,
  },
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 14,
    armL: 30, forearmL: -25,
    armR: -30, forearmR: -25, sword: 25,
    legL: -30, shinL: 20,
    legR: 30, shinR: 20,
    mouth: 0,
  },
};

export function getSeaKingMarkup(idPrefix: string = 'sea_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Okean akvamarin va zumrad gradienti -->
        <linearGradient id="${p}oceanGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="35%" stop-color="#06b6d4"/>
          <stop offset="70%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#082f49"/>
        </linearGradient>

        <!-- Qirollik sof oltin gradienti (Poseidon Gold) -->
        <linearGradient id="${p}goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="25%" stop-color="#fef08a"/>
          <stop offset="60%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#854d0e"/>
        </linearGradient>

        <!-- To'lqin ko'pigi va shaffof suv gradienti -->
        <linearGradient id="${p}waveGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a5f3fc"/>
          <stop offset="40%" stop-color="rgba(56, 189, 248, 0.8)"/>
          <stop offset="85%" stop-color="rgba(2, 132, 199, 0.4)"/>
          <stop offset="100%" stop-color="rgba(8, 47, 73, 0.1)"/>
        </linearGradient>

        <!-- Feruza dengiz soqoli gradienti -->
        <linearGradient id="${p}foamGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="45%" stop-color="#67e8f9"/>
          <stop offset="100%" stop-color="#0891b2"/>
        </linearGradient>

        <!-- Teri rangi (Quyoshda toblangan ilohiy tana) -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="60%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fba16c"/>
        </linearGradient>
      </defs>

      <!-- 0. HILPIRAYDIGAN TO'LQIN VA GIRDOR PLASH (TIDAL WAVE MANTLE) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-45,35 -55,100 Q-70,165 -40,195 Q-20,160 -30,105 Q-15,45 0,0 Z" fill="url(#${p}waveGrad)" stroke="#38bdf8" stroke-width="2"/>
        <!-- Oq dengiz ko'pigi qirralari -->
        <path d="M-5,15 Q-30,65 -38,135 Q-25,100 -12,40" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.8"/>
        <path d="M-15,35 Q-45,95 -46,170 Q-32,120 -22,60" stroke="#bae6fd" stroke-width="1.8" fill="none" opacity="0.6"/>
      </g>

      <!-- 1. CHAP OYOQ (Baliq tangachalari, suv parraklari va oltin etigi) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}oceanGrad)" stroke="#0c4a6e" stroke-width="1.8"/>
        <!-- Tangachalar naqshi (Fish scale arcs) -->
        <path d="M-9,20 Q0,28 9,20" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <path d="M-9,45 Q0,53 9,45" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <path d="M-8,70 Q0,78 8,70" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <circle cx="0" cy="0" r="11" fill="#0369a1"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}oceanGrad)" stroke="#0c4a6e" stroke-width="1.8"/>
          <!-- Boldirdagi suzgich parrak (Aquatic Fin) -->
          <polygon points="-9,25 -22,45 -9,65" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2" opacity="0.85"/>
          <path d="M-8,25 Q0,32 8,25" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
          <path d="M-8,55 Q0,62 8,55" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
          <circle cx="0" cy="0" r="9" fill="#0369a1"/>

          <!-- OLTIN DENGIZ ETIGI (GOLDEN SCALE FIN BOOT) -->
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
            <polygon points="-8,4 6,4 14,14 -4,14" fill="#0284c7" opacity="0.6"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#0c4a6e"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}oceanGrad)" stroke="#0c4a6e" stroke-width="1.8"/>
        <path d="M-9,20 Q0,28 9,20" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <path d="M-9,45 Q0,53 9,45" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <path d="M-8,70 Q0,78 8,70" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <circle cx="0" cy="0" r="11" fill="#0369a1"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}oceanGrad)" stroke="#0c4a6e" stroke-width="1.8"/>
          <polygon points="9,25 22,45 9,65" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2" opacity="0.85"/>
          <path d="M-8,25 Q0,32 8,25" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
          <path d="M-8,55 Q0,62 8,55" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
          <circle cx="0" cy="0" r="9" fill="#0369a1"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
            <polygon points="-8,4 6,4 14,14 -4,14" fill="#0284c7" opacity="0.6"/>
            <rect x="-11" y="14" width="36" height="4" rx="1.5" fill="#0c4a6e"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: OKEAN ZIRHI, MARJON KAMAR VA CHIG'ANOQ NISHONLARI -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l: Oltin chig'anoq yelkasi, suv girdobi datchigi -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="#0284c7"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>
            <!-- Oltin tangachali bilaguzuk -->
            <rect x="-8.5" y="25" width="17" height="20" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#fba16c"/>

            <!-- Chap qo'ldagi aylanma suv qalqoni (Water Vortex Shield) -->
            <g transform="translate(-10, 50)">
              <circle cx="0" cy="0" r="16" fill="url(#${p}waveGrad)" stroke="#38bdf8" stroke-width="2"/>
              <circle cx="0" cy="0" r="8" fill="#e0f2fe" opacity="0.7"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Tangachali ko'krak zirhi) -->
        <path d="M-26,-120 L26,-120 L22,10 L-22,10 Z" fill="url(#${p}oceanGrad)" stroke="#0c4a6e" stroke-width="2"/>
        <!-- Atletik ko'krak relyefi va oltin qobirg'a chiziqlari -->
        <path d="M-22,-95 Q0,-82 22,-95" stroke="url(#${p}goldGrad)" stroke-width="2.5" fill="none"/>
        <path d="M-20,-70 Q0,-58 20,-70" stroke="url(#${p}goldGrad)" stroke-width="2" fill="none"/>
        <path d="M-18,-45 Q0,-35 18,-45" stroke="url(#${p}goldGrad)" stroke-width="1.8" fill="none"/>

        <!-- Yelkalar ustidagi Oltin Dengiz Qobirg'alari (Sea Shell Pauldrons) -->
        <path d="M-30,-124 Q-15,-135 -12,-118 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
        <path d="M30,-124 Q15,-135 12,-118 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>

        <!-- DENGIZ MARJONI VA CHIG'ANOQ KAMARI (CORAL & GOLDEN SHELL BELT) -->
        <rect x="-24" y="-8" width="48" height="15" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
        <!-- Markaziy qabariq oltin chig'anoq (Golden Scallop Shell) -->
        <circle cx="0" cy="-1" r="9" fill="url(#${p}goldGrad)" stroke="#78350f" stroke-width="1.2"/>
        <line x1="-5" y1="-5" x2="0" y2="4" stroke="#78350f" stroke-width="1"/>
        <line x1="0" y1="-8" x2="0" y2="6" stroke="#78350f" stroke-width="1"/>
        <line x1="5" y1="-5" x2="0" y2="4" stroke="#78350f" stroke-width="1"/>
        <circle cx="0" cy="-1" r="3" fill="#38bdf8"/> <!-- Feruza dur -->

        <!-- BOSH: OLTIN MARJON TOJ, FERUZA KO'PIK SOQOL VA CHAQNOQ KO'ZLAR -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin -->
          <rect x="-8" y="10" width="16" height="15" rx="2" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1"/>

          <!-- Yuz (Ulug'vor ilohiy yuz) -->
          <ellipse cx="0" cy="0" rx="17" ry="20" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>

          <!-- Oq qoshlar va chaqnoq feruza okean ko'zlari -->
          <path d="M-12,-7 L-3,-4" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M12,-7 L3,-4" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="-7" cy="-2" rx="3.5" ry="2" fill="#ffffff"/>
          <circle cx="-7" cy="-2" r="2" fill="#06b6d4"/>
          <circle cx="-7" cy="-2" r="0.8" fill="#ffffff"/>
          <ellipse cx="7" cy="-2" rx="3.5" ry="2" fill="#ffffff"/>
          <circle cx="7" cy="-2" r="2" fill="#06b6d4"/>
          <circle cx="7" cy="-2" r="0.8" fill="#ffffff"/>

          <!-- O'tkir burun -->
          <path d="M0,-3 L-2,5 L2,5 Z" fill="#fba16c"/>

          <!-- Qichqiruvchi ochilgan og'iz va ulug'vor feruza soqol (Flowing Seafoam Beard) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <ellipse cx="0" cy="9" rx="5" ry="3.5" fill="#082f49"/>
            <!-- Oq tishlar -->
            <path d="M-4,7 L-2,9 L0,7 L2,9 L4,7" stroke="#ffffff" stroke-width="1" fill="none"/>

            <!-- TO'LQINLANUVCHI DENGIZ SOQOLI (FLOWING AQUATIC BEARD) -->
            <path d="M-17,4 Q-24,30 -12,55 Q0,62 12,55 Q24,30 17,4 Q8,18 0,16 Q-8,18 -17,4 Z" fill="url(#${p}foamGrad)" stroke="#0284c7" stroke-width="1.8"/>
            <path d="M-10,25 Q-6,45 0,50 Q6,45 10,25" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.8"/>
          </g>

          <!-- DENGIZ MARJONI VA QIMMATBAHO TOJ (CORAL CROWN OF ATLANTIS) -->
          <!-- Toj asosi -->
          <path d="M-18,-4 L-16,-22 L-8,-14 L0,-34 L8,-14 L16,-22 L18,-4 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
          <!-- Toj cho'qqilaridagi qimmatbaho feruza marvaridlar -->
          <circle cx="-16" cy="-22" r="3" fill="#38bdf8" stroke="#ffffff" stroke-width="0.8"/>
          <circle cx="0" cy="-34" r="4.5" fill="#38bdf8" stroke="#ffffff" stroke-width="1"/>
          <circle cx="16" cy="-22" r="3" fill="#38bdf8" stroke="#ffffff" stroke-width="0.8"/>
        </g>

        <!-- O'ng qo'l va AFSANAVIY POSEYDON OLTIN UCHAYRI (POSEIDON TRIDENT) -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="#0284c7"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>
            <rect x="-8.5" y="25" width="17" height="20" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#fba16c"/>

            <!-- AFSANAVIY OLTIN UCHAYRI (WEAPON MOUNT) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Oltin novda (Trident golden shaft) -->
              <rect x="-3" y="-55" width="6" height="120" rx="2" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
              <circle cx="0" cy="62" r="5" fill="#06b6d4" stroke="#854d0e" stroke-width="1"/>

              <!-- UCHAYRI BOSH QISMI (TRIDENT HEAD) -->
              <g transform="translate(0, -60)">
                <!-- Moviy to'lqin nuri aurası -->
                <circle cx="0" cy="-15" r="18" fill="url(#${p}waveGrad)" opacity="0.6"/>

                <!-- O'rta tig' (Center spearhead) -->
                <polygon points="0,-45 7,-10 -7,-10" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
                <line x1="0" y1="-42" x2="0" y2="-10" stroke="#ffffff" stroke-width="1.5"/>

                <!-- Chap egri shox (Left prong) -->
                <path d="M-6,-10 Q-22,-20 -20,-42 L-14,-40 Q-16,-18 0,-6 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>
                <!-- O'ng egri shox (Right prong) -->
                <path d="M6,-10 Q22,-20 20,-42 L14,-40 Q16,-18 0,-6 Z" fill="url(#${p}goldGrad)" stroke="#854d0e" stroke-width="1.2"/>

                <!-- Markazdagi feruza okean gavhari -->
                <ellipse cx="0" cy="-6" rx="6" ry="5" fill="#06b6d4" stroke="#ffffff" stroke-width="1"/>
                <circle cx="0" cy="-6" r="2" fill="#ffffff"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applySeaKingPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'sea_') {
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

export function drawSeaKingCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `sea_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getSeaKingMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'sea_king',
    'class': 'rigged-sea-king-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = SEA_KING_PRESET_POSES[poseName as keyof typeof SEA_KING_PRESET_POSES] || SEA_KING_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applySeaKingPose(containerGroup.node as unknown as SVGElement, initialPose, idPrefix);

  return containerGroup;
}
