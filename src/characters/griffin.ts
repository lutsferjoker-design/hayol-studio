// ============================================================================
// GRIFFIN (GRIFON / QANOTLI SHER-BURGUT) — RIGGED SKELETAL MYTHICAL BEAST
// Afsonaviy qanotli qudrat timsoli:
// Oltin burgut boshi va o'tkir qayrilgan tumshug'i,
// Ulkan patli qanotlar, oldingi o'tkir tirnoqli burgut panjalari,
// Orqa qismi esa mushakdor qudratli sher gavdasi va cho'qmor dumi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const GRIFFIN_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Qanotlarni keng yoyish (Majestic wings spread wide)
  spread_wings: {
    hx: 0, hy: -10, torso: 10, head: -12, cape: 55,
    armL: -95, forearmL: 15,
    armR: -95, forearmR: 15, sword: 0,
    legL: -20, shinL: 15,
    legR: 20, shinR: 15,
    mouth: 15,
  },

  // 2. Havodan sho'ng'ish / Tirnoq zarbasi (Diving swoop talon strike)
  swoop: {
    hx: 20, hy: -25, torso: -35, head: 35, cape: 70,
    armL: -130, forearmL: 20,
    armR: -130, forearmR: 20, sword: 0,
    legL: 45, shinL: -20,
    legR: 50, shinR: -15,
    mouth: 22,
  },

  // 3. Qoya ustida turish (Proud perched sentinel stance)
  stand: {
    hx: 0, hy: 0, torso: 4, head: -4, cape: 10,
    armL: 15, forearmL: -30,
    armR: -15, forearmR: -30, sword: 0,
    legL: 8, shinL: 4,
    legR: -8, shinR: 4,
    mouth: 2,
  },

  // 4. Havoda qanot qoqish / Qalqish (Hovering beat)
  hover: {
    hx: 0, hy: -15, torso: -10, head: 10, cape: 40,
    armL: -75, forearmL: -30,
    armR: -75, forearmR: -30, sword: 0,
    legL: 15, shinL: 10,
    legR: -15, shinR: 10,
    mouth: 8,
  },

  // 5. Yerga tashlanish (Pouncing strike)
  pounce: {
    hx: 15, hy: 15, torso: 25, head: -10, cape: 25,
    armL: -45, forearmL: -55,
    armR: -45, forearmR: -55, sword: 0,
    legL: -40, shinL: 35,
    legR: 35, shinR: 25,
    mouth: 20,
  },

  // 6. Qadam / Sayr (Stalking walk)
  walk: {
    hx: 10, hy: 0, torso: 8, head: -2, cape: 15,
    armL: 25, forearmL: -15,
    armR: -25, forearmR: -25, sword: 0,
    legL: -25, shinL: 15,
    legR: 25, shinR: 22,
    mouth: 4,
  },
};

export function getGriffinMarkup(idPrefix: string = 'grif_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Sher tanasi oltin-jigar rang gradienti (Tawny Lion Fur) -->
        <linearGradient id="${p}lionFur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="50%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>

        <!-- Burgut pati va qanotlari gradienti (Eagle Plumage & Wings) -->
        <linearGradient id="${p}wingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#f59e0b"/>
          <stop offset="70%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Burgut tumshug'i oltin sariq -->
        <linearGradient id="${p}beakGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>
      </defs>

      <!-- 0. ULKAN BURGUT QANOTLARI (GIANT FEATHERED WINGS) -->
      <g id="${p}cape" transform="translate(0, -110)">
        <!-- Chap qanot (Left massive wing) -->
        <path d="M-10,0 C-45,-75 -110,-55 -85,25 C-75,45 -45,35 -10,15 Z" fill="url(#${p}wingGrad)" stroke="#451a03" stroke-width="1.8"/>
        <!-- Patlar chiziqlari (Feather detail layers) -->
        <path d="M-25,-15 Q-70,-40 -65,10" fill="none" stroke="#fef08a" stroke-width="1.5" opacity="0.6"/>
        <path d="M-20,0 Q-55,-25 -50,20" fill="none" stroke="#fef08a" stroke-width="1.5" opacity="0.6"/>

        <!-- O'ng qanot (Right massive wing) -->
        <path d="M10,0 C45,-75 110,-55 85,25 C75,45 45,35 10,15 Z" fill="url(#${p}wingGrad)" stroke="#451a03" stroke-width="1.8"/>
        <path d="M25,-15 Q70,-40 65,10" fill="none" stroke="#fef08a" stroke-width="1.5" opacity="0.6"/>
        <path d="M20,0 Q55,-25 50,20" fill="none" stroke="#fef08a" stroke-width="1.5" opacity="0.6"/>
      </g>

      <!-- 1. SHERNING ORQA TANASI, DUMI VA ORQA OYOQLARI (LION QUADRUPED LOWER BODY) -->
      <!-- Sher dumi va uchidagi cho'g'i (Lion tail with tuft) -->
      <path d="M-60,15 Q-90,45 -75,90 Q-70,95 -65,85 Q-75,50 -50,25 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
      <ellipse cx="-75" cy="90" rx="9" ry="14" transform="rotate(25 -75 90)" fill="#451a03"/>

      <!-- Orqa oyoq (Hind lion leg) -->
      <g transform="translate(-45, 10)">
        <path d="M-11,0 L11,0 L8,75 L-8,75 Z" fill="url(#${p}lionFur)" stroke="#78350f" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="11" fill="#78350f"/>
        <g transform="translate(0, 75)">
          <path d="M-8,0 L8,0 L6,70 L-6,70 Z" fill="url(#${p}lionFur)" stroke="#78350f" stroke-width="1.8"/>
          <!-- Sher panjasi (Padded lion paw) -->
          <ellipse cx="2" cy="70" rx="14" ry="7" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        </g>
      </g>

      <!-- Sher orqa tanasi (Lion barrel and rump) -->
      <path d="M-60,5 C-60,-15 -35,-10 -15,-5 L25,10 C35,25 25,55 5,55 L-45,55 C-60,55 -60,25 -60,5 Z" fill="url(#${p}lionFur)" stroke="#78350f" stroke-width="2"/>

      <!-- Old oyoqlar (Old panjalar — o'tkir burgut tirnoqlari bilan) -->
      <g id="${p}legL" transform="translate(10, 35)">
        <path d="M-8,0 L8,0 L6,70 L-6,70 Z" fill="url(#${p}wingGrad)" stroke="#78350f" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="8" fill="#78350f"/>

        <g id="${p}shinL" transform="translate(0, 70)">
          <path d="M-6,0 L6,0 L5,65 L-5,65 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
          <!-- Burgut tirnoqlari (Eagle talons) -->
          <g transform="translate(0, 65)">
            <path d="M-6,0 L-10,12 L-4,12" stroke="#1c0b02" stroke-width="2" fill="none"/>
            <path d="M0,0 L2,15 L7,13" stroke="#1c0b02" stroke-width="2" fill="none"/>
            <path d="M6,0 L12,12 L16,10" stroke="#1c0b02" stroke-width="2" fill="none"/>
          </g>
        </g>
      </g>

      <g id="${p}legR" transform="translate(30, 35)">
        <path d="M-8,0 L8,0 L6,70 L-6,70 Z" fill="url(#${p}wingGrad)" stroke="#78350f" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="8" fill="#78350f"/>

        <g id="${p}shinR" transform="translate(0, 70)">
          <path d="M-6,0 L6,0 L5,65 L-5,65 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
          <g transform="translate(0, 65)">
            <path d="M-6,0 L-10,12 L-4,12" stroke="#1c0b02" stroke-width="2" fill="none"/>
            <path d="M0,0 L2,15 L7,13" stroke="#1c0b02" stroke-width="2" fill="none"/>
            <path d="M6,0 L12,12 L16,10" stroke="#1c0b02" stroke-width="2" fill="none"/>
          </g>
        </g>
      </g>

      <!-- 2. SHERNING KO'KRAK QISMI VA BURGUT BOSHI (EAGLE HEAD & PLUMAGE CHEST) -->
      <g id="${p}torso" transform="translate(15, -10)">
        <!-- Chap qanot suyagi tutashuvi -->
        <g id="${p}armL" transform="translate(-20, -95)">
          <circle cx="0" cy="0" r="11" fill="url(#${p}wingGrad)" stroke="#451a03" stroke-width="1.2"/>
          <g id="${p}forearmL" transform="translate(0, 50)">
            <circle cx="0" cy="0" r="7" fill="url(#${p}wingGrad)"/>
            <g id="${p}wristL" transform="translate(0, 45)"><circle cx="0" cy="0" r="5" fill="#ca8a04"/></g>
          </g>
        </g>

        <!-- Gavda (Sher ko'kragi va burgut patli yoqasi) -->
        <path d="M-24,-110 L24,-110 L22,15 L-22,15 Z" fill="url(#${p}lionFur)" stroke="#78350f" stroke-width="2"/>
        <!-- Bo'yindagi qalin burgut patlari (Eagle feather ruff) -->
        <path d="M-26,-115 L-15,-70 L-22,-65 L-8,-40 L0,-45 L8,-40 L22,-65 L15,-70 L26,-115 Z" fill="url(#${p}wingGrad)" stroke="#451a03" stroke-width="1.5"/>

        <!-- 2c. BOSH: OLTI BURGUT BOSHI VA O'TKIR QAYRILGAN TUMSHUQ (EAGLE HEAD & BEAK) -->
        <g id="${p}head" transform="translate(0, -125)">
          <!-- Bo'yin -->
          <rect x="-9" y="-10" width="18" height="15" fill="url(#${p}wingGrad)"/>

          <!-- Burgut bosh shakli -->
          <path d="M-18,-35 C-20,-50 20,-50 22,-35 L16,-12 L-16,-12 Z" fill="url(#${p}wingGrad)" stroke="#451a03" stroke-width="1.5"/>
          <!-- Quloq o'rnidagi pat qanotchalar (Griffin ear feathers) -->
          <polygon points="-16,-45 -26,-58 -14,-48" fill="#ca8a04" stroke="#451a03" stroke-width="1"/>
          <polygon points="16,-45 26,-58 14,-48" fill="#ca8a04" stroke="#451a03" stroke-width="1"/>

          <!-- Chaqnoq o'tkir burgut ko'zi -->
          <circle cx="6" cy="-34" r="5" fill="#facc15" stroke="#78350f" stroke-width="1.2"/>
          <circle cx="6" cy="-34" r="2.5" fill="#000000"/>
          <circle cx="7" cy="-35.5" r="1" fill="#ffffff"/>

          <!-- O'TKIR QAYRILGAN BURGUT TUMSHUG'I (SHARP HOOKED EAGLE BEAK) -->
          <path d="M12,-38 L38,-30 Q44,-24 38,-15 L20,-18 Z" fill="url(#${p}beakGrad)" stroke="#78350f" stroke-width="1.5"/>
          <!-- Burun teshigi (Nostril) -->
          <ellipse cx="22" cy="-32" rx="2" ry="1" fill="#451a03"/>

          <!-- HARAKATLANUVCHI PASTKI TUMSHUQ (LOWER BEAK / SCREECH JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M14,-18 L32,-16 L18,-10 Z" fill="url(#${p}beakGrad)" stroke="#78350f" stroke-width="1.2"/>
            <path d="M16,-16 L28,-15" stroke="#ef4444" stroke-width="2"/>
          </g>
        </g>

        <!-- O'ng qanot tutashuvi -->
        <g id="${p}armR" transform="translate(20, -95)">
          <circle cx="0" cy="0" r="11" fill="url(#${p}wingGrad)" stroke="#451a03" stroke-width="1.2"/>
          <g id="${p}forearmR" transform="translate(0, 50)">
            <circle cx="0" cy="0" r="7" fill="url(#${p}wingGrad)"/>
            <g id="${p}wristR" transform="translate(0, 45)"><circle cx="0" cy="0" r="5" fill="#ca8a04"/></g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyGriffinPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'grif_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${idPrefix}${id}`);

  const root = find('root');
  if (root && (pose.hx !== undefined || pose.hy !== undefined)) {
    root.setAttribute('transform', `translate(${pose.hx || 0}, ${pose.hy || 0})`);
  }

  const torso = find('torso');
  if (torso) {
    torso.setAttribute('transform', `translate(15, -10) rotate(${pose.torso || 0})`);
  }

  const cape = find('cape');
  if (cape) {
    cape.setAttribute('transform', `translate(0, -110) rotate(${pose.cape || 0})`);
  }

  const head = find('head');
  if (head) {
    head.setAttribute('transform', `translate(0, -125) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(30, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(10, 35) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 70) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(30, 35) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 70) rotate(${pose.shinR || 0})`);
}

export function drawGriffinCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `grif_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1.1;
  const flip = config.flipX ? -1 : 1;

  const markup = getGriffinMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'griffin',
    'class': 'rigged-griffin-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'spread_wings';
  const basePose = GRIFFIN_PRESET_POSES[poseName] || GRIFFIN_PRESET_POSES.spread_wings;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyGriffinPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
