// ============================================================================
// WIZARD (SEHRGAR / JODUGAR / AFSONAVIY DONISHMAND) — RIGGED SKELETAL MAGE
// Qadimiy sehr va tilsimlar ustasi:
// Moviy yulduzli uchli sehrgar shlyapasi, beligacha tushgan kumush soqol,
// Yulduzli va runik naqshli shoyi chopon (Robe),
// Uchida nurlanuvchi billur kristall shar bo'lgan afsonaviy sehrli aso (Staff).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const WIZARD_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Sehrli afsun o'qish (Casting spell with glowing magic staff)
  cast_spell: {
    hx: 0, hy: -8, torso: -6, head: -10, cape: 20,
    armL: -75, forearmL: -70,
    armR: -160, forearmR: 15, sword: -25,
    legL: 8, shinL: 5,
    legR: -8, shinR: 5,
    mouth: 15,
  },

  // 2. Qadimiy kitobni ochish (Reading floating ancient spell tome)
  read_tome: {
    hx: 0, hy: 0, torso: 6, head: 12, cape: 0,
    armL: -55, forearmL: -75,
    armR: -35, forearmR: -50, sword: 20,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 5,
  },

  // 3. Afsungar chorlovi (Summoning elements with both hands high)
  summon: {
    hx: 0, hy: -10, torso: -12, head: 18, cape: 35,
    armL: -120, forearmL: -20,
    armR: -120, forearmR: -20, sword: 0,
    legL: 12, shinL: 8,
    legR: -12, shinR: 8,
    mouth: 22,
  },

  // 4. Donishmandona viqor bilan turish (Pondering elder stance)
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 5,
    armL: 15, forearmL: -30,
    armR: -30, forearmR: -45, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 2,
  },

  // 5. Chuqur o'yga cho'mish / Soqolini silash (Deep contemplation)
  ponder: {
    hx: 0, hy: 2, torso: 8, head: 10, cape: 0,
    armL: 15, forearmL: -25,
    armR: -65, forearmR: -85, sword: 15,
    legL: 4, shinL: 4,
    legR: -4, shinR: 4,
    mouth: 3,
  },

  // 6. Asoga tayanib yurish (Walking with staff)
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 15,
    armL: 25, forearmL: -15,
    armR: -40, forearmR: -35, sword: 25,
    legL: -24, shinL: 16,
    legR: 24, shinR: 24,
    mouth: 4,
  },
};

export function getWizardMarkup(idPrefix: string = 'wiz_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Sehrgar to'q ko'k shoyi choponi (Celestial Indigo Robe) -->
        <linearGradient id="${p}robeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#312e81"/>
          <stop offset="50%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Yulduzli qalpoq gradienti -->
        <linearGradient id="${p}hatGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4338ca"/>
          <stop offset="50%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#1e1b4b"/>
        </linearGradient>

        <!-- Sehrli kristall shar nurlanishi (Glowing Magic Orb) -->
        <radialGradient id="${p}manaOrb" cx="0.4" cy="0.4" r="0.6">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#67e8f9"/>
          <stop offset="80%" stop-color="#06b6d4"/>
          <stop offset="100%" stop-color="#0891b2"/>
        </radialGradient>

        <!-- Asodagi qadimiy yog'och (Gnarled wizard staff) -->
        <linearGradient id="${p}woodGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#854d0e"/>
          <stop offset="50%" stop-color="#713f12"/>
          <stop offset="100%" stop-color="#3f2305"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (CHOPON OSTIDA) -->
      <g id="${p}legL" transform="translate(-13, 0)">
        <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="10" fill="#1e1b4b"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-8,0 L8,0 L7,95 L-7,95 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="8" fill="#1e1b4b"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Sehrgar charik / uchi yuqoriga qayrilgan tufli -->
            <path d="M-9,-2 L9,-2 L24,10 Q28,8 26,4 L-9,14 Z" fill="#312e81" stroke="#ca8a04" stroke-width="1.2"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(13, 0)">
        <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="10" fill="#1e1b4b"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-8,0 L8,0 L7,95 L-7,95 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="8" fill="#1e1b4b"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-9,-2 L9,-2 L24,10 Q28,8 26,4 L-9,14 Z" fill="#312e81" stroke="#ca8a04" stroke-width="1.2"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: YULDUZLI SHOYI CHOPON VA BELBOG' -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.2"/>
            <!-- Keng sehrgar yengi (Wide wizard bell sleeve) -->
            <polygon points="-9,0 9,0 20,55 -20,55" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.5"/>
            <!-- Oltin yeng hoshiyasi -->
            <line x1="-20" y1="55" x2="20" y2="55" stroke="#facc15" stroke-width="1.5"/>

            <g id="${p}wristL" transform="translate(0, 55)">
              <circle cx="0" cy="0" r="7" fill="#fed7aa"/>
              <!-- Sehrli nur uchqunlari (Magic spark particles) -->
              <circle cx="-5" cy="5" r="2" fill="#67e8f9" filter="drop-shadow(0 0 2px #67e8f9)"/>
              <circle cx="3" cy="8" r="1.5" fill="#facc15"/>
            </g>
          </g>
        </g>

        <!-- Chopon asosi -->
        <path d="M-28,-120 L28,-120 L34,35 L-34,35 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="2"/>
        
        <!-- Oltin yulduzlar va yarim oy bezaklari (Gold star & moon runes) -->
        <polygon points="0,-85 2,-78 8,-78 4,-74 6,-68 0,-72 -6,-68 -4,-74 -8,-78 -2,-78" fill="#facc15"/>
        <polygon points="-16,-45 -14,-40 -9,-40 -12,-37 -11,-32 -16,-35 -21,-32 -20,-37 -23,-40 -18,-40" fill="#facc15"/>
        <polygon points="16,-45 18,-40 23,-40 20,-37 21,-32 16,-35 11,-32 12,-37 9,-40 14,-40" fill="#facc15"/>
        <!-- Yarim oy (Crescent moon) -->
        <path d="M-10,-10 A5,5 0 0,0 0,0 A4,4 0 0,1 -10,-10 Z" fill="#facc15"/>

        <!-- Oltin belbog' (Gold rope belt with dangling tassel) -->
        <rect x="-26" y="5" width="52" height="6" rx="2" fill="#ca8a04" stroke="#713f12" stroke-width="1"/>
        <path d="M-8,11 Q-14,25 -10,38" fill="none" stroke="#ca8a04" stroke-width="2.5"/>
        <ellipse cx="-10" cy="38" rx="3.5" ry="5" fill="#facc15"/>

        <!-- 3c. BOSH: UZUN KUMUSH SOQOL VA YULDUZLI UCHLI SHLYAPA -->
        <g id="${p}head" transform="translate(0, -135)">
          <rect x="-8" y="-12" width="16" height="15" fill="#fed7aa"/>

          <!-- Yuz -->
          <ellipse cx="0" cy="-35" rx="20" ry="24" fill="#fed7aa" stroke="#ea580c" stroke-width="0.8"/>

          <!-- Qoshlar (Bushy wise elder brows) -->
          <path d="M-16,-42 L-4,-40" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
          <path d="M16,-42 L4,-40" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>

          <!-- Chaqnoq donishmand ko'zlar -->
          <circle cx="-8" cy="-35" r="2.5" fill="#0284c7"/><circle cx="-7.5" cy="-36" r="0.8" fill="#ffffff"/>
          <circle cx="8" cy="-35" r="2.5" fill="#0284c7"/><circle cx="8.5" cy="-36" r="0.8" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M0,-35 L-2,-25 L3,-25" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- BELGACHA TUSHGAN KUMUSH SOQOL VA MO'YLOV (LONG SILVER BEARD) -->
          <path d="M-18,-25 C-22,5 -14,65 0,75 C14,65 22,5 18,-25 C14,-18 6,-20 0,-20 C-6,-20 -14,-18 -18,-25 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M-10,-5 Q-2,35 0,65 Q2,35 10,-5" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Qalin mo'ylov -->
          <path d="M0,-21 C-6,-21 -14,-24 -18,-17 C-15,-12 -6,-14 0,-17 C6,-14 15,-12 18,-17 C14,-24 6,-21 0,-21 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/>

          <!-- Harakatlanuvchi og'iz -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-6,-15 Q0,-8 6,-15" fill="none" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- UCHLI SEHRGAR SHLYAPASI (POINTED WIZARD HAT WITH STARS) -->
          <g transform="translate(0, -42)">
            <!-- Keng chetki gardish (Wide brim) -->
            <ellipse cx="0" cy="5" rx="34" ry="10" fill="#312e81" stroke="#1e1b4b" stroke-width="2"/>
            <ellipse cx="0" cy="5" rx="33" ry="9" fill="none" stroke="#facc15" stroke-width="1"/>

            <!-- Egri uchli konussimon gumbaz (Crooked pointed hat cone) -->
            <path d="M-22,3 Q-14,-45 0,-70 Q14,-45 22,3 Z" fill="url(#${p}hatGrad)" stroke="#1e1b4b" stroke-width="1.8"/>
            <!-- Qalpoqdagi oltin yulduzlar -->
            <polygon points="0,-45 2,-40 7,-40 3,-37 5,-32 0,-35 -5,-32 -3,-37 -7,-40 -2,-40" fill="#facc15"/>
            <!-- Uchidagi egri burilish -->
            <path d="M0,-70 Q-5,-82 4,-88" fill="none" stroke="#312e81" stroke-width="4" stroke-linecap="round"/>
            <circle cx="4" cy="-88" r="3" fill="#facc15"/>
          </g>
        </g>

        <!-- O'ng qo'l va Sehrli Aso (Staff with Glowing Orb) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.2"/>
            <polygon points="-9,0 9,0 20,55 -20,55" fill="url(#${p}robeGrad)" stroke="#1e1b4b" stroke-width="1.5"/>
            <line x1="-20" y1="55" x2="20" y2="55" stroke="#facc15" stroke-width="1.5"/>

            <g id="${p}wristR" transform="translate(0, 55)">
              <circle cx="0" cy="0" r="7" fill="#fed7aa"/>

              <!-- PROP: AFSONAVIY SEHRLI ASO VA KRISTALL SHAR (MAGIC STAFF) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Yog'och aso tanasi (Carved wood staff) -->
                <path d="M-3,-65 Q2,20 -3,90 L3,90 Q8,20 3,-65 Z" fill="url(#${p}woodGrad)" stroke="#271504" stroke-width="1.5"/>
                
                <!-- Kristallni ushlab turuvchi shoxsimon panjalar (Staff crown prongs) -->
                <path d="M-14,-75 Q-4,-65 0,-62 Q4,-65 14,-75" fill="none" stroke="#ca8a04" stroke-width="2.5"/>

                <!-- NURLANUVCHI SEHRLI KRISTALL SHAR (GLOWING MANA ORB) -->
                <circle cx="0" cy="-78" r="11" fill="url(#${p}manaOrb)" stroke="#ffffff" stroke-width="1.2" filter="drop-shadow(0 0 6px #67e8f9)"/>
                
                <!-- Sehrli nur halqasi (Magic aura ring) -->
                <ellipse cx="0" cy="-78" rx="16" ry="6" fill="none" stroke="#67e8f9" stroke-width="1" stroke-dasharray="4 2" transform="rotate(-15 0 -78)"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyWizardPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'wiz_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${idPrefix}${id}`);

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
    cape.setAttribute('transform', `translate(0, -115) rotate(${pose.cape || 0})`);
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
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-13, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(13, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

export function drawWizardCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `wiz_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1.0;
  const flip = config.flipX ? -1 : 1;

  const markup = getWizardMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'wizard',
    'class': 'rigged-wizard-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = WIZARD_PRESET_POSES[poseName] || WIZARD_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyWizardPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
