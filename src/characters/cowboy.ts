// ============================================================================
// COWBOY (WILD WEST GUNSLINGER & SHERIFF) — PRO RIGGED SKELETAL HERO
// Yovvoyi G'arb afsonasi:
// Qalin charmdan ishlangan chang o'tkazmas plash (Duster Coat),
// Klassik keng qayrilgan Stetson kovboy shlyapasi va ilon terisi tasmasi,
// Qizil ipak bo'yinbog' (Wild West Bandanna) va oltin 6-qirrali Sherif yulduzi,
// Moviy jinsi shim, chetlari popukli qalin charm chapslar va kumush shporali botinkalar,
// Chap boldirda o'ralgan lasso, o'ng qo'lda afsonaviy o'yma naqshli Colt Peacemaker revolveri.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const COWBOY_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 6,
    armL: 20, forearmL: -30,
    armR: -20, forearmR: -35, sword: 35,
    legL: 12, shinL: 6,
    legR: -12, shinR: 6,
    mouth: 0,
  },
  quick_draw: {
    hx: 15, hy: 5, torso: 18, head: -12, cape: -20,
    armL: -30, forearmL: -55,
    armR: -95, forearmR: -15, sword: 85,
    legL: -35, shinL: 45,
    legR: 35, shinR: 20,
    mouth: 5,
  },
  aim_revolver: {
    hx: 10, hy: 0, torso: 10, head: -8, cape: 15,
    armL: -50, forearmL: -75,
    armR: -90, forearmR: -10, sword: 90,
    legL: -25, shinL: 35,
    legR: 25, shinR: 15,
    mouth: 0,
  },
  twirl_lasso: {
    hx: 0, hy: -10, torso: -16, head: 12, cape: 35,
    armL: -130, forearmL: -35,
    armR: 25, forearmR: -20, sword: 45,
    legL: 22, shinL: 15,
    legR: -22, shinR: 25,
    mouth: 10,
  },
  lean_relaxed: {
    hx: -10, hy: 5, torso: -12, head: 10, cape: 10,
    armL: 25, forearmL: -65,
    armR: 25, forearmR: -65, sword: -20,
    legL: -15, shinL: 30,
    legR: 18, shinR: 12,
    mouth: 0,
  },
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 12,
    armL: 30, forearmL: -20,
    armR: -30, forearmR: -20, sword: 25,
    legL: -30, shinL: 20,
    legR: 30, shinR: 18,
    mouth: 0,
  },
};

export function getCowboyMarkup(idPrefix: string = 'cwb_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Ob-havoda toblangan qalin charm gradienti (Duster Leather) -->
        <linearGradient id="${p}dusterGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="45%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Stetson kovboy shlyapasi gradienti -->
        <linearGradient id="${p}hatGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="50%" stop-color="#5a2307"/>
          <stop offset="100%" stop-color="#271103"/>
        </linearGradient>

        <!-- Qotishma po'lat va kumush (Colt Peacemaker) -->
        <linearGradient id="${p}silverGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="#e2e8f0"/>
          <stop offset="70%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Oltin Sherif yulduzi va to'qasi -->
        <linearGradient id="${p}goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#854d0e"/>
        </linearGradient>

        <!-- Teri rangi -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="60%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fba16c"/>
        </linearGradient>
      </defs>

      <!-- 0. HILPIRAYDIGAN CHARM PLASH (DUSTER COAT TAILS) -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-40,40 -50,110 Q-60,170 -35,190 Q-20,155 -30,105 Q-15,45 0,0 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="2"/>
        <path d="M-5,15 Q-28,65 -35,135 Q-22,100 -12,40" stroke="#d97706" stroke-width="1.8" fill="none" opacity="0.6"/>
      </g>

      <!-- 1. CHAP OYOQ (Moviy jinsi, cheti popukli charm chapslar) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Qalin charm chaps qoplama -->
        <path d="M-13,0 L2,0 L1,95 L-11,95 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.5"/>
        <!-- Popuklar (Chaps fringe) -->
        <line x1="-12" y1="15" x2="-18" y2="20" stroke="#78350f" stroke-width="2"/>
        <line x1="-12" y1="35" x2="-18" y2="40" stroke="#78350f" stroke-width="2"/>
        <line x1="-11" y1="55" x2="-17" y2="60" stroke="#78350f" stroke-width="2"/>
        <line x1="-11" y1="75" x2="-17" y2="80" stroke="#78350f" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#451a03"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.8"/>
          <line x1="-10" y1="15" x2="-16" y2="20" stroke="#78350f" stroke-width="2"/>
          <line x1="-9" y1="35" x2="-15" y2="40" stroke="#78350f" stroke-width="2"/>
          <circle cx="0" cy="0" r="9" fill="#451a03"/>

          <!-- O'TKIR BURUNLI CHARM KOVBOY BOTINKASI VA SHPORA (SPURRED BOOT) -->
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-11,-2 L11,-2 L26,14 L20,19 L-12,19 Z" fill="#292524" stroke="#000000" stroke-width="1.5"/>
            <!-- Kumush shpora yulduzchasi (Silver Spur Star) -->
            <circle cx="-13" cy="15" r="4.5" fill="url(#${p}silverGrad)" stroke="#334155" stroke-width="0.8"/>
            <line x1="-13" y1="8" x2="-13" y2="22" stroke="#ffffff" stroke-width="1"/>
            <line x1="-20" y1="15" x2="-6" y2="15" stroke="#ffffff" stroke-width="1"/>
            <rect x="-12" y="15" width="38" height="4" rx="1.5" fill="#451a03"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M-2,0 L13,0 L11,95 L-1,95 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.5"/>
        <line x1="12" y1="15" x2="18" y2="20" stroke="#78350f" stroke-width="2"/>
        <line x1="12" y1="35" x2="18" y2="40" stroke="#78350f" stroke-width="2"/>
        <line x1="11" y1="55" x2="17" y2="60" stroke="#78350f" stroke-width="2"/>
        <line x1="11" y1="75" x2="17" y2="80" stroke="#78350f" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#451a03"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.8"/>
          <line x1="10" y1="15" x2="16" y2="20" stroke="#78350f" stroke-width="2"/>
          <line x1="9" y1="35" x2="15" y2="40" stroke="#78350f" stroke-width="2"/>
          <circle cx="0" cy="0" r="9" fill="#451a03"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-2 L11,-2 L26,14 L20,19 L-12,19 Z" fill="#292524" stroke="#000000" stroke-width="1.5"/>
            <circle cx="-13" cy="15" r="4.5" fill="url(#${p}silverGrad)" stroke="#334155" stroke-width="0.8"/>
            <line x1="-13" y1="8" x2="-13" y2="22" stroke="#ffffff" stroke-width="1"/>
            <line x1="-20" y1="15" x2="-6" y2="15" stroke="#ffffff" stroke-width="1"/>
            <rect x="-12" y="15" width="38" height="4" rx="1.5" fill="#451a03"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: QIZIL KATAKLI KO'YLAK, CHARM JILET, SHERIF YULDUZI VA QUROL KAMARI -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l: To'qilgan oltin rang Lasso arqoni -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.5"/>
          <line x1="-9" y1="25" x2="9" y2="25" stroke="#450a0a" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="#7f1d1d"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.5"/>
            <!-- Qalin charm kovboy qo'lqopi -->
            <rect x="-8.5" y="45" width="17" height="15" rx="2" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#78350f"/>

            <!-- BO'G'ILGAN OLTIN LASSO (COILED LARIAT LASSO) -->
            <g transform="translate(-10, 50)">
              <ellipse cx="0" cy="0" rx="14" ry="18" fill="none" stroke="#fef08a" stroke-width="3"/>
              <ellipse cx="0" cy="0" rx="12" ry="16" fill="none" stroke="#ca8a04" stroke-width="2"/>
              <ellipse cx="0" cy="0" rx="10" ry="14" fill="none" stroke="#78350f" stroke-width="1.5"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Qizil katakli ko'ylak) -->
        <path d="M-26,-120 L26,-120 L22,10 L-22,10 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>
        <!-- Katakli naqshlar (Plaid checks) -->
        <line x1="-24" y1="-95" x2="24" y2="-95" stroke="#450a0a" stroke-width="2"/>
        <line x1="-23" y1="-70" x2="23" y2="-70" stroke="#450a0a" stroke-width="2"/>
        <line x1="-22" y1="-45" x2="22" y2="-45" stroke="#450a0a" stroke-width="2"/>
        <line x1="-22" y1="-20" x2="22" y2="-20" stroke="#450a0a" stroke-width="2"/>

        <!-- Ochiq charm kovboy jileti (Leather Vest) -->
        <path d="M-26,-120 L-10,-120 L-4,0 L-22,0 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.5"/>
        <path d="M26,-120 L10,-120 L4,0 L22,0 Z" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.5"/>

        <!-- OLTIN 6-QIRRALI SHERIF YULDUZI NISHONI (SHERIFF STAR BADGE) -->
        <g transform="translate(-15, -95) scale(0.95)">
          <!-- 6 qirrali yulduz -->
          <polygon points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3" fill="url(#${p}goldGrad)" stroke="#78350f" stroke-width="1"/>
          <circle cx="0" cy="0" r="3" fill="#ca8a04"/>
        </g>

        <!-- QIZIL IPAR BO'YINBOG' (WILD WEST RED BANDANNA) -->
        <polygon points="-12,-120 12,-120 0,-98" fill="#dc2626" stroke="#991b1b" stroke-width="1.2"/>
        <line x1="-8" y1="-115" x2="8" y2="-115" stroke="#ffffff" stroke-width="1" stroke-dasharray="2,2"/>
        <line x1="-5" y1="-108" x2="5" y2="-108" stroke="#ffffff" stroke-width="1" stroke-dasharray="2,2"/>

        <!-- OG'IR CHARM QUROL KAMARI (CARTRIDGE GUNBELT) -->
        <rect x="-25" y="-12" width="50" height="18" rx="2" fill="#451a03" stroke="#292524" stroke-width="1.5"/>
        <!-- Mis patronlar (Brass bullets) -->
        <circle cx="-16" cy="-3" r="2" fill="url(#${p}goldGrad)"/>
        <circle cx="-10" cy="-3" r="2" fill="url(#${p}goldGrad)"/>
        <circle cx="-4" cy="-3" r="2" fill="url(#${p}goldGrad)"/>
        <circle cx="2" cy="-3" r="2" fill="url(#${p}goldGrad)"/>
        <!-- Katta kumush to'qa -->
        <rect x="8" y="-14" width="14" height="22" rx="2" fill="url(#${p}silverGrad)" stroke="#334155" stroke-width="1"/>

        <!-- BOSH: STETSON SHLYAPASI, SHADID NIGOH VA SOQOL MO'YLAB -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin -->
          <rect x="-8" y="10" width="16" height="15" rx="2" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1"/>

          <!-- Yuz (Quyoshda toblangan jasur qiyofa) -->
          <ellipse cx="0" cy="0" rx="17" ry="20" fill="url(#${p}skinGrad)" stroke="#c2410c" stroke-width="1.5"/>

          <!-- Qora qoshlar va o'tkir lochin ko'zlar -->
          <path d="M-12,-7 L-3,-4" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M12,-7 L3,-4" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="-7" cy="-2" rx="3.5" ry="2" fill="#ffffff"/>
          <circle cx="-7" cy="-2" r="1.8" fill="#1e293b"/>
          <ellipse cx="7" cy="-2" rx="3.5" ry="2" fill="#ffffff"/>
          <circle cx="7" cy="-2" r="1.8" fill="#1e293b"/>

          <!-- O'tkir burun -->
          <path d="M0,-3 L-2,5 L2,5 Z" fill="#fba16c"/>

          <!-- Jag' qismi (Qalin mo'ylab va soqol) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <ellipse cx="0" cy="11" rx="4" ry="2.5" fill="#450a0a"/>
            <!-- Qalin jigar kovboy mo'ylabi (Bushy Horseshoe Moustache) -->
            <path d="M-12,7 Q0,3 12,7 Q6,16 3,14 Q0,10 -3,14 Q-6,16 -12,7 Z" fill="#451a03"/>
            <!-- Engakdagi chandiq va soqol tuklari -->
            <path d="M-6,18 Q0,22 6,18" stroke="#78350f" stroke-width="1.5" fill="none"/>
          </g>

          <!-- ULUG'VOR KENG QAYRILGAN STETSON SHLYAPASI (STETSON COWBOY HAT) -->
          <!-- Keng egri hoshiya (Curved Brim) -->
          <path d="M-36,-4 Q0,-16 36,-4 Q28,4 0,0 Q-28,4 -36,-4 Z" fill="url(#${p}hatGrad)" stroke="#271103" stroke-width="2"/>

          <!-- Baland bukik toj (Pinched Crown) -->
          <path d="M-18,-4 Q-22,-34 0,-38 Q22,-34 18,-4 Z" fill="url(#${p}hatGrad)" stroke="#271103" stroke-width="1.5"/>
          <!-- Toj markazidagi egilgan chuqurlik -->
          <path d="M-6,-36 Q0,-30 6,-36" stroke="#271103" stroke-width="2" fill="none"/>

          <!-- Ilon terisidan shlyapa tasmasi va kumush sherif nishonchasi -->
          <path d="M-18,-6 Q0,-10 18,-6 L17,-2 Q0,-6 -17,-2 Z" fill="#ca8a04" stroke="#78350f" stroke-width="1"/>
          <circle cx="0" cy="-5" r="3" fill="url(#${p}silverGrad)" stroke="#334155" stroke-width="0.8"/>
        </g>

        <!-- O'ng qo'l va O'YMA NAQSHLI COLT PEACEMAKER REVOLVERI -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="12" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1.5"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.5"/>
          <line x1="-9" y1="25" x2="9" y2="25" stroke="#450a0a" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="9" fill="#7f1d1d"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.5"/>
            <rect x="-8.5" y="45" width="17" height="15" rx="2" fill="url(#${p}dusterGrad)" stroke="#451a03" stroke-width="1"/>
            <circle cx="0" cy="55" r="8" fill="#78350f"/>

            <!-- COLT SINGLE ACTION ARMY PEACEMAKER (WEAPON MOUNT) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- Yong'oq yog'ochi dasta (Walnut grip) -->
              <path d="M-4,-12 L2,-12 L4,10 L-2,14 Z" fill="#78350f" stroke="#451a03" stroke-width="1.2"/>

              <!-- Ramka va aylanuvchi 6 teshikli baraban (Cylinder) -->
              <rect x="0" y="-8" width="14" height="16" rx="2" fill="url(#${p}silverGrad)" stroke="#1e293b" stroke-width="1.2"/>
              <circle cx="7" cy="0" r="4.5" fill="#334155"/>
              <circle cx="7" cy="0" r="2" fill="#e2e8f0"/>

              <!-- Uzun po'lat stvol va o'yma naqshlar (Engraved 7.5-inch barrel) -->
              <rect x="14" y="-5" width="34" height="6" rx="1.5" fill="url(#${p}silverGrad)" stroke="#1e293b" stroke-width="1.2"/>
              <!-- Oldingi mo'ljal tirqishi (Front blade sight) -->
              <polygon points="44,-5 47,-8 48,-5" fill="#1e293b"/>

              <!-- Otilgan oq porox tutuni (Gunpowder smoke) -->
              <ellipse cx="56" cy="-6" rx="6" ry="4" fill="rgba(241, 245, 249, 0.5)"/>
              <circle cx="64" cy="-9" r="4" fill="rgba(241, 245, 249, 0.3)"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyCowboyPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'cwb_') {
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

export function drawCowboyCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `cwb_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getCowboyMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'cowboy',
    'class': 'rigged-cowboy-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = COWBOY_PRESET_POSES[poseName as keyof typeof COWBOY_PRESET_POSES] || COWBOY_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyCowboyPose(containerGroup.node as unknown as SVGElement, initialPose, idPrefix);

  return containerGroup;
}
