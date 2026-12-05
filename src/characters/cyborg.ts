// ============================================================================
// CYBORG (CYBER-TITAN / TERMINATOR) — PRO RIGGED SKELETAL HERO
// Kelajak kiber-jangchisi:
// Titan va xrom ekzoskelet, uglerod tolali (carbon fiber) zirh plitalari,
// Ko'krakda pulsatsiyalanuvchi moviy Arktik Reaktor yadrosi,
// Boshda yarim-inson, yarim-robot yuz, o'tkir qizil lazer sensori va kiber-antenna,
// Chap qo'lda energetik gologramma datchik va titan tirnoqli mexanik panja,
// O'ng qo'lda ko'p fazali giper-plazma to'pi (Mega Plasma Cannon).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const CYBORG_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 0,
    armL: 18, forearmL: -25,
    armR: -20, forearmR: -35, sword: 35,
    legL: 12, shinL: 6,
    legR: -12, shinR: 6,
    mouth: 0,
  },
  target_lock: {
    hx: 15, hy: 5, torso: 18, head: -14, cape: 15,
    armL: -45, forearmL: -75,
    armR: -95, forearmR: -15, sword: 85,
    legL: -35, shinL: 45,
    legR: 35, shinR: 20,
    mouth: 5,
  },
  overcharge: {
    hx: 0, hy: -10, torso: -22, head: 18, cape: -25,
    armL: -90, forearmL: -30,
    armR: -125, forearmR: -10, sword: 110,
    legL: 28, shinL: 25,
    legR: -28, shinR: 45,
    mouth: 20,
  },
  cyber_shield: {
    hx: 10, hy: 10, torso: 20, head: -12, cape: 20,
    armL: -85, forearmL: -85,
    armR: 30, forearmR: -45, sword: 40,
    legL: -45, shinL: 60,
    legR: 35, shinR: 35,
    mouth: 0,
  },
  tactical_scan: {
    hx: 0, hy: 20, torso: 25, head: -22, cape: 10,
    armL: -30, forearmL: -60,
    armR: -45, forearmR: -70, sword: 20,
    legL: -50, shinL: 75,
    legR: -30, shinR: 85,
    mouth: 0,
  },
  walk: {
    hx: 10, hy: 0, torso: 6, head: -3, cape: 8,
    armL: 26, forearmL: -25,
    armR: -28, forearmR: -20, sword: 25,
    legL: -28, shinL: 20,
    legR: 28, shinR: 22,
    mouth: 0,
  },
};

export function getCyborgMarkup(idPrefix: string = 'cyb_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Xrom va qotishma titan gradienti -->
        <linearGradient id="${p}chromeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="30%" stop-color="#cbd5e1"/>
          <stop offset="65%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Qora uglerod tolasi (Carbon Fiber Dark) -->
        <linearGradient id="${p}carbonGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>

        <!-- Moviy neon energiya va plazma gradienti -->
        <linearGradient id="${p}plasmaGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a5f3fc"/>
          <stop offset="40%" stop-color="#38bdf8"/>
          <stop offset="80%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>

        <!-- Qizil lazer nuri / HUD sensor gradienti -->
        <radialGradient id="${p}laserRed" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="30%" stop-color="#f87171"/>
          <stop offset="70%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </radialGradient>

        <!-- Tirik inson terisi qismi -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="60%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fb923c"/>
        </linearGradient>
      </defs>

      <!-- 0. KIBERNETIK TERMAL ENERGIYA PLASHI / QALQONI -->
      <g id="${p}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-40,40 -50,110 Q-55,160 -35,185 Q-20,150 -25,95 Q-15,40 0,0 Z" fill="url(#${p}carbonGrad)" stroke="#0284c7" stroke-width="1.8"/>
        <!-- Energetik neon sovutish tirqishlari -->
        <path d="M-5,15 Q-25,60 -32,120" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.8"/>
        <path d="M-12,35 Q-30,85 -36,150" stroke="#06b6d4" stroke-width="1.5" fill="none" opacity="0.7"/>
      </g>

      <!-- 1. CHAP OYOQ: GIDRAVLIK PISTONLI TITAN OYOQ -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}carbonGrad)" stroke="#0284c7" stroke-width="1.8"/>
        <!-- Xrom gidravlik tsilindr -->
        <rect x="-4" y="15" width="8" height="50" rx="3" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>
        <line x1="0" y1="20" x2="0" y2="60" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="url(#${p}chromeGrad)"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <!-- Mexanik tizza sharniri -->
          <circle cx="0" cy="0" r="11" fill="url(#${p}chromeGrad)" stroke="#0284c7" stroke-width="2"/>
          <circle cx="0" cy="0" r="5" fill="#38bdf8"/>

          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}carbonGrad)" stroke="#38bdf8" stroke-width="1.5"/>
          <!-- Neon mikrosxema chizig'i -->
          <line x1="-5" y1="20" x2="-5" y2="70" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="5" y1="20" x2="5" y2="70" stroke="#38bdf8" stroke-width="1.5"/>

          <!-- REAPULSOR MAGNETIK JET BOTINKA -->
          <g id="${p}footL" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L25,14 L18,20 L-11,20 Z" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Pastki reaktiv tortish nuri (Cyan thruster glow) -->
            <polygon points="-8,20 18,20 24,30 -2,30" fill="url(#${p}plasmaGrad)" opacity="0.6"/>
            <rect x="-11" y="16" width="36" height="4" rx="1.5" fill="#0f172a"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}carbonGrad)" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="-4" y="15" width="8" height="50" rx="3" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>
        <line x1="0" y1="20" x2="0" y2="60" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="url(#${p}chromeGrad)"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <circle cx="0" cy="0" r="11" fill="url(#${p}chromeGrad)" stroke="#0284c7" stroke-width="2"/>
          <circle cx="0" cy="0" r="5" fill="#38bdf8"/>

          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}carbonGrad)" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="-5" y1="20" x2="-5" y2="70" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="5" y1="20" x2="5" y2="70" stroke="#38bdf8" stroke-width="1.5"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L25,14 L18,20 L-11,20 Z" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1.5"/>
            <polygon points="-8,20 18,20 24,30 -2,30" fill="url(#${p}plasmaGrad)" opacity="0.6"/>
            <rect x="-11" y="16" width="36" height="4" rx="1.5" fill="#0f172a"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: ARKTIK REAKTOR VA OG'IR EKZOSKELET -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l: Sensorli bionik qo'l va mexanik panja -->
        <g id="${p}armL" transform="translate(-20, -112)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}chromeGrad)" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}carbonGrad)" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="0" y1="15" x2="0" y2="65" stroke="#38bdf8" stroke-width="2"/>

          <g id="${p}forearmL" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="10" fill="url(#${p}chromeGrad)" stroke="#0284c7" stroke-width="1.5"/>
            <path d="M-8,0 L8,0 L7,55 L-7,55 Z" fill="url(#${p}carbonGrad)" stroke="#38bdf8" stroke-width="1.5"/>

            <!-- Titan mexanik panja (Robotic Claws) -->
            <g id="${p}claw" transform="translate(0, 58)">
              <circle cx="0" cy="0" r="8" fill="url(#${p}chromeGrad)"/>
              <path d="M-7,2 Q-14,14 -10,22 Q-4,15 -5,4 Z" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>
              <path d="M7,2 Q14,14 10,22 Q4,15 5,4 Z" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>
              <path d="M0,4 Q0,16 2,24 Q-2,16 0,4 Z" fill="#38bdf8"/>
            </g>
          </g>
        </g>

        <!-- Torso korpusi (Qalin titan sovut plitalari) -->
        <path d="M-27,-120 L27,-120 L22,10 L-22,10 Z" fill="url(#${p}carbonGrad)" stroke="#0284c7" stroke-width="2.5"/>
        <line x1="-24" y1="-80" x2="24" y2="-80" stroke="#0f172a" stroke-width="3"/>
        <line x1="-22" y1="-30" x2="22" y2="-30" stroke="#0f172a" stroke-width="3"/>

        <!-- Yelkalar ustidagi xrom qoplamalar -->
        <rect x="-28" y="-124" width="22" height="12" rx="3" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>
        <rect x="6" y="-124" width="22" height="12" rx="3" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>

        <!-- KO'KRAK MARKAZIDAGI PULSION ARKTIK REAKTOR (ARC REACTOR CORE) -->
        <g transform="translate(0, -65)">
          <circle cx="0" cy="0" r="20" fill="#020617" stroke="url(#${p}chromeGrad)" stroke-width="3"/>
          <circle cx="0" cy="0" r="14" fill="#082f49" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="0" cy="0" r="8" fill="url(#${p}plasmaGrad)"/>
          <circle cx="0" cy="0" r="4" fill="#ffffff"/>
          <!-- Reaktor ventilyator parraklari -->
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#e0f2fe" stroke-width="1.5"/>
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#e0f2fe" stroke-width="1.5"/>
        </g>

        <!-- Qorin qismidagi gidravlik simlar va quvurlar -->
        <path d="M-18,-35 Q-10,-10 -15,5" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <path d="M18,-35 Q10,-10 15,5" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <rect x="-24" y="-8" width="48" height="16" rx="2" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1.5"/>

        <!-- BOSH: YARIM INSON, YARIM XROM TERMINATOR VA QIZIL LAZER KO'Z -->
        <g id="${p}head" transform="translate(0, -138)">
          <!-- Bo'yin kabel va pistonlari -->
          <rect x="-8" y="10" width="16" height="15" rx="2" fill="url(#${p}carbonGrad)" stroke="#38bdf8" stroke-width="1"/>
          <line x1="-4" y1="10" x2="-4" y2="25" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="4" y1="10" x2="4" y2="25" stroke="#38bdf8" stroke-width="1.5"/>

          <!-- Bosh asosi (Chap qismi inson, o'ng qismi robot) -->
          <ellipse cx="0" cy="0" rx="17" ry="20" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Chap yuzi: Inson terisi qatlami -->
          <path d="M0,-19 Q-17,-19 -17,0 Q-17,14 0,19 Z" fill="url(#${p}skinGrad)"/>
          <path d="M-12,-6 L-3,-4" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="-7" cy="-2" rx="3.5" ry="2" fill="#f8fafc"/>
          <circle cx="-7" cy="-2" r="1.8" fill="#1e293b"/>

          <!-- Yuzni ikkiga bo'luvchi kiber-chandiq / tikilgan metall to'r -->
          <path d="M0,-19 L2,-10 L-1,0 L3,10 L0,19" stroke="#38bdf8" stroke-width="1.8" fill="none"/>

          <!-- O'ng yuzi: QORA VA XROM TERMINATOR SENSORI -->
          <path d="M0,-19 Q17,-19 17,0 Q17,14 0,19 Z" fill="url(#${p}carbonGrad)" opacity="0.95"/>
          <!-- Quloq kiber-antenasi -->
          <line x1="16" y1="-2" x2="24" y2="-20" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="24" cy="-20" r="3" fill="#38bdf8"/>

          <!-- CHAQLOVCHI QIZIL TERMINATOR LAZER KO'ZI (HUD RETICLE) -->
          <rect x="2" y="-7" width="12" height="10" rx="2" fill="#020617" stroke="#ef4444" stroke-width="1.2"/>
          <circle cx="8" cy="-2" r="4.5" fill="url(#${p}laserRed)"/>
          <circle cx="8" cy="-2" r="2" fill="#ffffff"/>
          <line x1="1" y1="-2" x2="15" y2="-2" stroke="#ef4444" stroke-width="0.8"/>
          <line x1="8" y1="-8" x2="8" y2="4" stroke="#ef4444" stroke-width="0.8"/>

          <!-- MEXANIK TEMIR JAG' VA TISHLAR (TITANIUM JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-8,10 L8,10 L6,18 L-6,18 Z" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1"/>
            <line x1="-5" y1="13" x2="5" y2="13" stroke="#0f172a" stroke-width="1.2"/>
            <line x1="-3" y1="10" x2="-3" y2="17" stroke="#0f172a" stroke-width="0.8"/>
            <line x1="0" y1="10" x2="0" y2="17" stroke="#0f172a" stroke-width="0.8"/>
            <line x1="3" y1="10" x2="3" y2="17" stroke="#0f172a" stroke-width="0.8"/>
          </g>
        </g>

        <!-- O'ng qo'l va MEGA PLAZMA TO'PI (MEGA PLASMA HYPER-CANNON) -->
        <g id="${p}armR" transform="translate(22, -112)">
          <circle cx="0" cy="0" r="14" fill="url(#${p}chromeGrad)" stroke="#0284c7" stroke-width="2"/>
          <path d="M-10,0 L10,0 L8,75 L-8,75 Z" fill="url(#${p}carbonGrad)" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="0" y1="15" x2="0" y2="65" stroke="#38bdf8" stroke-width="2"/>

          <g id="${p}forearmR" transform="translate(0, 75)">
            <circle cx="0" cy="0" r="11" fill="url(#${p}chromeGrad)" stroke="#0284c7" stroke-width="1.8"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}carbonGrad)" stroke="#0284c7" stroke-width="1.5"/>
            <circle cx="0" cy="55" r="9" fill="url(#${p}chromeGrad)"/>

            <!-- MEGA PLAZMA TO'PI (WEAPON MOUNT) -->
            <g id="${p}sword" transform="translate(0, 68)">
              <!-- To'p orqa bloki va energiya batareyasi -->
              <rect x="-10" y="-35" width="20" height="45" rx="4" fill="url(#${p}carbonGrad)" stroke="url(#${p}chromeGrad)" stroke-width="2"/>
              <!-- Sovutish ventilyatsiya qobirg'alari -->
              <line x1="-8" y1="-25" x2="8" y2="-25" stroke="#38bdf8" stroke-width="1.8"/>
              <line x1="-8" y1="-15" x2="8" y2="-15" stroke="#38bdf8" stroke-width="1.8"/>
              <line x1="-8" y1="-5" x2="8" y2="-5" stroke="#38bdf8" stroke-width="1.8"/>

              <!-- To'p korpusi (Barrel) -->
              <rect x="-7" y="10" width="14" height="60" rx="3" fill="url(#${p}chromeGrad)" stroke="#0f172a" stroke-width="1.8"/>
              <!-- Ochiq plazma o'rami (Plasma coil) -->
              <rect x="-5" y="20" width="10" height="35" rx="2" fill="#082f49"/>
              <line x1="-5" y1="26" x2="5" y2="26" stroke="#38bdf8" stroke-width="3"/>
              <line x1="-5" y1="36" x2="5" y2="36" stroke="#38bdf8" stroke-width="3"/>
              <line x1="-5" y1="46" x2="5" y2="46" stroke="#38bdf8" stroke-width="3"/>

              <!-- Muzzle (To'p og'zi va chaqnoq nuri) -->
              <rect x="-9" y="70" width="18" height="10" rx="2" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
              <!-- Plazma otilish sferasi -->
              <circle cx="0" cy="88" r="10" fill="url(#${p}plasmaGrad)" opacity="0.85"/>
              <circle cx="0" cy="88" r="4" fill="#ffffff"/>
              <line x1="0" y1="88" x2="0" y2="125" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyCyborgPose(element: SVGElement, pose: Partial<HeroPoseState>, idPrefix: string = 'cyb_') {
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

export function drawCyborgCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `cyb_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getCyborgMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'cyborg',
    'class': 'rigged-cyborg-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = CYBORG_PRESET_POSES[poseName as keyof typeof CYBORG_PRESET_POSES] || CYBORG_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyCyborgPose(containerGroup.node as unknown as SVGElement, initialPose, idPrefix);

  return containerGroup;
}
