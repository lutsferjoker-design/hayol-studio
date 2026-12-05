// ============================================================================
// CENTAUR (KENTAVR / KENTAVER / YARIM ODAM YARIM OT) — RIGGED MYTHICAL WARRIOR
// Antik mifologiyaning epik jonzoti:
// Yuqori qismi jasur kamonchi jangchi (kamon, o'qdon, charm tasmalar),
// Pastki qismi qudratli 4 oyoqli chopqir tulpor (Ot tanasi, tuyoqlar va dumi).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const CENTAUR_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Kamondan nishonga olish (Aiming great hunting bow)
  aim_bow: {
    hx: 0, hy: 0, torso: 10, head: -12, cape: 0,
    armL: -75, forearmL: -10,
    armR: -80, forearmR: -85, sword: 15,
    legL: -15, shinL: 10,
    legR: 15, shinR: 12,
    mouth: 5,
  },

  // 2. Otyonish / Ort oyoqqa turish (Rearing up majestically on hind legs)
  rear_up: {
    hx: -10, hy: -25, torso: -35, head: 30, cape: 20,
    armL: -110, forearmL: -30,
    armR: -110, forearmR: -30, sword: -20,
    legL: 45, shinL: -20,
    legR: 50, shinR: -25,
    mouth: 18,
  },

  // 3. To'liq tezlikda chopish (Full gallop)
  gallop: {
    hx: 20, hy: 5, torso: 25, head: -10, cape: 10,
    armL: -60, forearmL: -30,
    armR: -45, forearmR: -60, sword: 25,
    legL: -45, shinL: 35,
    legR: 45, shinR: 25,
    mouth: 10,
  },

  // 4. Viqorli turish (Proud centaur stance)
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 0,
    armL: 20, forearmL: -35,
    armR: -25, forearmR: -45, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 2,
  },

  // 5. Nayza / Kamon bilan hujum (Charging battle strike)
  charge: {
    hx: 15, hy: 0, torso: 20, head: -8, cape: 5,
    armL: 30, forearmL: -45,
    armR: -100, forearmR: 20, sword: 35,
    legL: -30, shinL: 20,
    legR: 30, shinR: 20,
    mouth: 14,
  },

  // 6. Qadam / Yo'rtish (Trotting stride)
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 0,
    armL: 25, forearmL: -20,
    armR: -35, forearmR: -40, sword: 20,
    legL: -25, shinL: 15,
    legR: 25, shinR: 22,
    mouth: 4,
  },
};

export function getCentaurMarkup(idPrefix: string = 'cen_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Ot tanasi gradienti (Rich Chestnut Stallion Coat) -->
        <linearGradient id="${p}horseCoat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="50%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Inson tanasi terisi (Sun-bronzed warrior skin) -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="50%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>

        <!-- Buyuk ovchi kamoni (Yew Longbow) -->
        <linearGradient id="${p}bowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a16207"/>
          <stop offset="50%" stop-color="#713f12"/>
          <stop offset="100%" stop-color="#3f2305"/>
        </linearGradient>
      </defs>

      <!-- 1. OTNING PASTKI TANASI VA 4 TA TUYOQLI OYOQLARI (HORSE QUADRUPED BODY) -->
      <!-- Oqimli uzun dum (Flowing horse tail) -->
      <path d="M-65,25 Q-95,65 -80,120 Q-75,125 -70,115 Q-80,70 -55,35 Z" fill="#291402" stroke="#1c0b02" stroke-width="1.2"/>

      <!-- Ot orqa oyoqlari (Hind legs) -->
      <g transform="translate(-50, 20)">
        <path d="M-10,0 L10,0 L6,75 L-6,75 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="10" fill="#3f1c04"/>
        <g transform="translate(0, 75)">
          <path d="M-6,0 L6,0 L4,70 L-4,70 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="1.5"/>
          <!-- Qora tuyoq (Black Hoof) -->
          <polygon points="-6,70 6,70 9,82 -9,82" fill="#1c0b02"/>
        </g>
      </g>

      <!-- Ot gavdasi (Horse barrel, flank and rump) -->
      <path d="M-65,15 C-65,-10 -35,-5 -15,0 L35,15 C45,30 35,60 15,60 L-50,60 C-68,60 -68,35 -65,15 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="2"/>
      
      <!-- Oltin bezakli egar bog'ichi (Girth harness) -->
      <path d="M-20,0 L-10,60" stroke="#ca8a04" stroke-width="3"/>
      <path d="M-10,0 L0,60" stroke="#ca8a04" stroke-width="3"/>

      <!-- Old oyoqlar (Front legs) -->
      <g id="${p}legL" transform="translate(15, 45)">
        <path d="M-8,0 L8,0 L6,70 L-6,70 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="8" fill="#3f1c04"/>
        <g id="${p}shinL" transform="translate(0, 70)">
          <path d="M-6,0 L6,0 L4,65 L-4,65 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="1.5"/>
          <polygon points="-6,65 6,65 8,76 -8,76" fill="#1c0b02"/>
        </g>
      </g>

      <g id="${p}legR" transform="translate(35, 45)">
        <path d="M-8,0 L8,0 L6,70 L-6,70 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="8" fill="#3f1c04"/>
        <g id="${p}shinR" transform="translate(0, 70)">
          <path d="M-6,0 L6,0 L4,65 L-4,65 Z" fill="url(#${p}horseCoat)" stroke="#3f1c04" stroke-width="1.5"/>
          <polygon points="-6,65 6,65 8,76 -8,76" fill="#1c0b02"/>
        </g>
      </g>

      <!-- 2. INSON GAVDASI (JANGCHI KAMONCHI YUQORI QISMI) -->
      <g id="${p}torso" transform="translate(10, 0)">
        <!-- Chap qo'l va Kamon -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>
            <!-- Kamonchi charm bilakbozi -->
            <rect x="-9.5" y="38" width="19" height="15" rx="2" fill="#78350f" stroke="#451a03" stroke-width="1"/>

            <g id="${p}wristL" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="8" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="0.8"/>

              <!-- PROP: AFSONAVIY BUYUK OVCHI KAMONI (ELVEN LONGBOW) -->
              <g id="${p}propL" transform="translate(0, 5)">
                <!-- Egri kamon yog'ochi -->
                <path d="M0,-65 Q25,0 0,65" fill="none" stroke="url(#${p}bowGrad)" stroke-width="4.5" stroke-linecap="round"/>
                <path d="M0,-65 Q22,0 0,65" fill="none" stroke="#ca8a04" stroke-width="1.5"/>
                <!-- Kamon ipi (Bowstring) -->
                <line x1="0" y1="-65" x2="0" y2="65" stroke="#ffffff" stroke-width="1.2"/>
              </g>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Inson ko'kragi ot gavdasi bilan bog'lanadi) -->
        <path d="M-24,-120 L24,-120 L20,10 L-20,10 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="2"/>
        <!-- Ko'krak mushaklari -->
        <path d="M-18,-75 Q0,-65 18,-75" fill="none" stroke="#c2410c" stroke-width="1.5"/>
        <line x1="0" y1="-75" x2="0" y2="0" stroke="#c2410c" stroke-width="1.5"/>

        <!-- Orqadagi o'qdon va tasmalar (Quiver & harness) -->
        <line x1="-22" y1="-115" x2="15" y2="-5" stroke="#78350f" stroke-width="4"/>
        <polygon points="-32,-135 -18,-145 -10,-85 -24,-80" fill="#78350f" stroke="#451a03" stroke-width="1.2"/>
        <!-- O'q patlari (Arrow fletchings) -->
        <line x1="-24" y1="-140" x2="-28" y2="-155" stroke="#22c55e" stroke-width="2.5"/>
        <line x1="-20" y1="-142" x2="-22" y2="-158" stroke="#ef4444" stroke-width="2.5"/>
        <line x1="-16" y1="-144" x2="-16" y2="-156" stroke="#facc15" stroke-width="2.5"/>

        <!-- 2c. BOSH: OLTI BOSHQALPOQ/BOG'ICH VA QAHRAMONONA SOCH -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="-12" width="16" height="15" fill="url(#${p}skinGrad)"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-35" rx="20" ry="24" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="0.8"/>

          <!-- Quloqlar -->
          <ellipse cx="-20" cy="-34" rx="3.5" ry="5.5" fill="url(#${p}skinGrad)"/>
          <ellipse cx="20" cy="-34" rx="3.5" ry="5.5" fill="url(#${p}skinGrad)"/>

          <!-- O'tkir ko'zlar -->
          <circle cx="-8" cy="-34" r="2.5" fill="#451a03"/><circle cx="-7.5" cy="-35" r="0.8" fill="#ffffff"/>
          <circle cx="8" cy="-34" r="2.5" fill="#451a03"/><circle cx="8.5" cy="-35" r="0.8" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M0,-35 L-1.5,-26 L2,-26" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Harakatlanuvchi og'iz -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-6,-18 Q0,-12 6,-18" fill="none" stroke="#991b1b" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- Soch va oltin bog'ich (Flowing warrior hair with headband) -->
          <g transform="translate(0, -42)">
            <path d="M-21,6 C-24,-24 24,-24 21,6 C16,-2 8,-4 0,-4 C-8,-4 -16,-2 -21,6 Z" fill="#451a03"/>
            <!-- Oltin peshana bog'ichi (Gold warrior circlet) -->
            <rect x="-21" y="-8" width="42" height="5" rx="1.5" fill="#facc15" stroke="#854d0e" stroke-width="0.8"/>
            <circle cx="0" cy="-5.5" r="3.5" fill="#ef4444"/>
            <!-- To'kilgan kokillar -->
            <path d="M-22,6 L-26,22 L-18,18 Z" fill="#451a03"/>
            <path d="M22,6 L26,22 L18,18 Z" fill="#451a03"/>
          </g>
        </g>

        <!-- O'ng qo'l va Kamon o'qi (Arrow) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>
            <rect x="-9.5" y="38" width="19" height="15" rx="2" fill="#78350f" stroke="#451a03" stroke-width="1"/>

            <g id="${p}wristR" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="8" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="0.8"/>

              <!-- PROP: KAMON O'QI (ARROW PULLED) -->
              <g id="${p}propR" transform="translate(0, 5)">
                <line x1="-35" y1="0" x2="35" y2="0" stroke="#a16207" stroke-width="2.5"/>
                <!-- O'tkir po'lat uchi -->
                <polygon points="35,-4 45,0 35,4" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
                <!-- Orqa patlar -->
                <polygon points="-35,-4 -28,0 -35,4" fill="#ef4444"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyCentaurPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'cen_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${idPrefix}${id}`);

  const root = find('root');
  if (root && (pose.hx !== undefined || pose.hy !== undefined)) {
    root.setAttribute('transform', `translate(${pose.hx || 0}, ${pose.hy || 0})`);
  }

  const torso = find('torso');
  if (torso) {
    torso.setAttribute('transform', `translate(10, 0) rotate(${pose.torso || 0})`);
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
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 65) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 65) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 5) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(15, 45) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 70) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(35, 45) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 70) rotate(${pose.shinR || 0})`);
}

export function drawCentaurCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `cen_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1.1;
  const flip = config.flipX ? -1 : 1;

  const markup = getCentaurMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'centaur',
    'class': 'rigged-centaur-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'aim_bow';
  const basePose = CENTAUR_PRESET_POSES[poseName] || CENTAUR_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyCentaurPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
