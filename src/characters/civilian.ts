// ============================================================================
// ODDIY INSON (CIVILIAN / CASUAL PERSON) — RIGGED SKELETAL CHARACTER
// Zamonaviy shahar aholisi:
// Kapshonli zamonaviy xudi/kurtka, oq futbolka, slim-fit jinsi shim,
// Zamonaviy oq krossovka, qahva stakani (Takeaway coffee),
// Smartfon (telefon) va simsiz naushnik, zamonaviy soch turmagi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface CivilianPoseState extends HeroPoseState {
  phone?: number;
  coffee?: number;
}

export const CIVILIAN_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Tinch va xotirjam turish (Relaxed casual stand with coffee & phone)
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 0,
    armL: 25, forearmL: -45,
    armR: -25, forearmR: -45, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 3,
  },

  // 2. Telefonda gaplashish (Talking on smartphone by the ear)
  phone_chat: {
    hx: 0, hy: 0, torso: 4, head: -8, cape: 0,
    armL: 18, forearmL: -30,
    armR: -75, forearmR: -85, sword: 35,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 16,
  },

  // 3. Telefonda yozish / xabar o'qish (Texting on smartphone with both hands)
  phone_text: {
    hx: 0, hy: 2, torso: 8, head: 14, cape: 0,
    armL: -55, forearmL: -75,
    armR: -60, forearmR: -75, sword: -25,
    legL: 4, shinL: 4,
    legR: -4, shinR: 4,
    mouth: 2,
  },

  // 4. Qahva ichish (Sipping hot coffee)
  coffee_sip: {
    hx: 0, hy: 0, torso: 2, head: 8, cape: 0,
    armL: -85, forearmL: -80,
    armR: 15, forearmR: -35, sword: 0,
    legL: 6, shinL: 5,
    legR: -6, shinR: 5,
    mouth: 10,
  },

  // 5. Ko'chada yurish (Casual walking stride)
  walk: {
    hx: 10, hy: 0, torso: 6, head: -2, cape: 0,
    armL: 35, forearmL: -20,
    armR: -35, forearmR: -40, sword: 20,
    legL: -25, shinL: 18,
    legR: 25, shinR: 28,
    mouth: 4,
  },

  // 6. Salom berish / Qo'l silkitish (Friendly greeting wave)
  wave: {
    hx: 0, hy: 0, torso: -2, head: 4, cape: 0,
    armL: 15, forearmL: -25,
    armR: -125, forearmR: 45, sword: -15,
    legL: 8, shinL: 4,
    legR: -8, shinR: 4,
    mouth: 12,
  },
};

export const CIVILIAN_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 65],
  wristL: [0, 65],
  coffee: [0, 10],
  armR: [24, -110],
  forearmR: [0, 65],
  wristR: [0, 65],
  phone: [0, 10],
  legL: [-15, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [15, 0],
  shinR: [0, 95],
  footR: [0, 95],
} as const;

export function getCivilianMarkup(idPrefix: string = 'civ_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Xudi / Kurtka gradienti (Modern Sapphire/Navy Hoodie) -->
        <linearGradient id="${p}hoodieGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2563eb"/>
          <stop offset="50%" stop-color="#1d4ed8"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Jinsi shim gradienti (Indigo Blue Denim Jeans) -->
        <linearGradient id="${p}jeansGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1e40af"/>
          <stop offset="45%" stop-color="#2563eb"/>
          <stop offset="70%" stop-color="#3b82f6"/>
          <stop offset="100%" stop-color="#1d4ed8"/>
        </linearGradient>

        <!-- Teri rangi gradienti (Warm healthy skin tone) -->
        <linearGradient id="${p}skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="50%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fba16c"/>
        </linearGradient>

        <!-- Zamonaviy soch rangi (Espresso brown with highlights) -->
        <linearGradient id="${p}hairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="40%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#1c0b02"/>
        </linearGradient>

        <!-- Zamonaviy Smartfon ekrani (Glowing OLED Phone Screen) -->
        <linearGradient id="${p}phoneScreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#6366f1"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>

        <!-- Qahva stakani kraft qog'ozi (Craft paper coffee cup) -->
        <linearGradient id="${p}coffeeCupGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="50%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>

        <linearGradient id="${p}coffeeSleeve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#d97706"/>
          <stop offset="50%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Zamonaviy krossovka tagcharmi -->
        <linearGradient id="${p}soleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Zamonaviy jinsi shim va oq krossovka) -->
      <g id="${p}legL" transform="translate(-15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}jeansGrad)" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Jinsi yon choki va tizza burmasi -->
        <line x1="8" y1="5" x2="7" y2="90" stroke="#f59e0b" stroke-width="0.8" stroke-dasharray="4 2"/>
        <path d="M-6,55 Q0,58 6,55" fill="none" stroke="#172554" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="11" fill="#172554"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}jeansGrad)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Jinsi buklangan etagi (Cuff) -->
          <rect x="-8.5" y="85" width="17" height="10" rx="1.5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>
          <circle cx="0" cy="0" r="9" fill="#172554"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Krossovka korpusi (White sneaker body with blue/red details) -->
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <!-- Qalin sport tagcharm (Thick runner sole) -->
            <rect x="-11" y="14" width="36" height="5" rx="2" fill="url(#${p}soleGrad)" stroke="#94a3b8" stroke-width="0.8"/>
            <!-- Sport bezak chiziqlari (Racing stripes) -->
            <path d="M-2,2 L10,12" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M3,-1 L14,9" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round"/>
            <!-- Krossovka bog'ichlari (White laces) -->
            <line x1="2" y1="2" x2="8" y2="2" stroke="#64748b" stroke-width="1.2"/>
            <line x1="4" y1="6" x2="10" y2="6" stroke="#64748b" stroke-width="1.2"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(15, 0)">
        <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}jeansGrad)" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="-8" y1="5" x2="-7" y2="90" stroke="#f59e0b" stroke-width="0.8" stroke-dasharray="4 2"/>
        <path d="M-6,55 Q0,58 6,55" fill="none" stroke="#172554" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="11" fill="#172554"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L9,0 L8,95 L-8,95 Z" fill="url(#${p}jeansGrad)" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="-8.5" y="85" width="17" height="10" rx="1.5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>
          <circle cx="0" cy="0" r="9" fill="#172554"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-10,-2 L10,-2 L24,14 L18,18 L-11,18 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
            <rect x="-11" y="14" width="36" height="5" rx="2" fill="url(#${p}soleGrad)" stroke="#94a3b8" stroke-width="0.8"/>
            <path d="M-2,2 L10,12" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M3,-1 L14,9" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="2" y1="2" x2="8" y2="2" stroke="#64748b" stroke-width="1.2"/>
            <line x1="4" y1="6" x2="10" y2="6" stroke="#64748b" stroke-width="1.2"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: ZAMONAVIY XUDI / KURTKA VA OQ FUTBOLKA -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (GAVDA ORQASIDA / QAHVA STAKANI USHLAGAN) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Xudi yelkasi -->
          <circle cx="0" cy="0" r="13" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Yengning elastik manjeti (Hoodie cuff) -->
            <rect x="-9.5" y="47" width="19" height="10" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="1"/>

            <!-- Chap kaft -->
            <g id="${p}wristL" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}skinGrad)"/>
              <rect x="-5" y="-2" width="10" height="14" rx="4" fill="url(#${p}skinGrad)"/>

              <!-- PROP: ZAMONAVIY TAKEAWAY QAHVA STAKANI (COFFEE CUP) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- Stakan korpusi (Paper cup body) -->
                <polygon points="-9,-14 9,-14 7,16 -7,16" fill="url(#${p}coffeeCupGrad)" stroke="#94a3b8" stroke-width="1"/>
                <!-- Kraft karton issiqlik ushlagichi (Thermal sleeve) -->
                <polygon points="-8.5,-4 8.5,-4 7.6,9 -7.6,9" fill="url(#${p}coffeeSleeve)" stroke="#78350f" stroke-width="0.8"/>
                <!-- Qahva loviyasi ramzi (Coffee bean icon) -->
                <ellipse cx="0" cy="2.5" rx="3.5" ry="4.5" fill="#451a03"/>
                <path d="M0,0 Q1.5,2.5 0,5" stroke="#fef3c7" stroke-width="0.8" fill="none"/>
                <!-- Oq qopqoq (Plastic sipping lid) -->
                <rect x="-10.5" y="-18" width="21" height="4.5" rx="1.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
                <rect x="-4" y="-20" width="8" height="2.5" rx="1" fill="#e2e8f0"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA: ZAMONAVIY XUDI VA ICHKI QISM -->
        <!-- Xudi asosi -->
        <path d="M-28,-120 L28,-120 L26,10 L-26,10 Z" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="2"/>
        <!-- Ichki oq futbolka bo'yin qismi -->
        <path d="M-12,-120 Q0,-102 12,-120 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>

        <!-- Xudi old zamogi (Zipper) -->
        <line x1="0" y1="-102" x2="0" y2="10" stroke="#94a3b8" stroke-width="1.8"/>
        <!-- Zamok tutqichi (Zip puller) -->
        <rect x="-1.5" y="-85" width="3" height="6" rx="0.8" fill="#e2e8f0" stroke="#475569" stroke-width="0.6"/>

        <!-- Keng old cho'ntak (Kangaroo pocket) -->
        <path d="M-20,-30 L20,-30 L16,5 L-16,5 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="-16" y1="-12" x2="-20" y2="-30" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="16" y1="-12" x2="20" y2="-30" stroke="#0f172a" stroke-width="1.2"/>

        <!-- Xudining pastki elastik qismi (Elastic hem) -->
        <rect x="-26" y="5" width="52" height="10" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="-25" y1="10" x2="25" y2="10" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="4 2"/>

        <!-- Kapshon yoqasi va iplari (Hood collar & drawstrings) -->
        <path d="M-24,-122 Q0,-136 24,-122 Q0,-115 -24,-122 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Chap va o'ng xudi iplari (White drawstrings with chrome aglets) -->
        <path d="M-8,-118 Q-10,-95 -7,-80" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <rect x="-8.5" y="-80" width="3" height="6" rx="1" fill="#cbd5e1" stroke="#475569" stroke-width="0.6"/>
        <path d="M8,-118 Q10,-95 7,-80" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <rect x="5.5" y="-80" width="3" height="6" rx="1" fill="#cbd5e1" stroke="#475569" stroke-width="0.6"/>

        <!-- 3c. BOSH, SOCH VA YUZ (ZAMONAVIY SOCH VA EXPRESSIV YUZ) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-8" y="-12" width="16" height="15" fill="url(#${p}skinGrad)"/>

          <!-- Yuz oval shakli -->
          <ellipse cx="0" cy="-35" rx="21" ry="24" fill="url(#${p}skinGrad)" stroke="#fba16c" stroke-width="0.8"/>

          <!-- Quloqlar va simsiz naushnik -->
          <ellipse cx="-21" cy="-34" rx="4" ry="6" fill="url(#${p}skinGrad)"/>
          <ellipse cx="21" cy="-34" rx="4" ry="6" fill="url(#${p}skinGrad)"/>
          <!-- O'ng quloqdagi zamonaviy oq simsiz naushnik (Wireless AirPod) -->
          <ellipse cx="22" cy="-34" rx="2.5" ry="3.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.6"/>
          <line x1="22" y1="-32" x2="23" y2="-27" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Qoshlar (Stylish arched eyebrows) -->
          <path d="M-15,-45 Q-10,-48 -4,-45" stroke="#382314" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M4,-45 Q10,-48 15,-45" stroke="#382314" stroke-width="2.5" stroke-linecap="round" fill="none"/>

          <!-- Chaqnoq, samimiy ko'zlar (Friendly lively eyes) -->
          <ellipse cx="-9" cy="-37" rx="3.2" ry="3.8" fill="#1e293b"/>
          <circle cx="-8" cy="-38.5" r="1.2" fill="#ffffff"/>
          <ellipse cx="9" cy="-37" rx="3.2" ry="3.8" fill="#1e293b"/>
          <circle cx="10" cy="-38.5" r="1.2" fill="#ffffff"/>
          <!-- Yuqori qovoq chizig'i -->
          <path d="M-14,-40 Q-9,-43 -4,-40" fill="none" stroke="#0f172a" stroke-width="1"/>
          <path d="M4,-40 Q9,-43 14,-40" fill="none" stroke="#0f172a" stroke-width="1"/>

          <!-- Burun (Toza zamonaviy burun chizig'i) -->
          <path d="M0,-38 L-1.5,-29 L2,-29" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Yonoqlardagi sog'lom mayin qizillik (Subtle blush) -->
          <circle cx="-13" cy="-30" r="4.5" fill="#f87171" opacity="0.3"/>
          <circle cx="13" cy="-30" r="4.5" fill="#f87171" opacity="0.3"/>

          <!-- HARAKATLANUVCHI JAG' VA TABASSUM (SPEECH & SMILE JAW) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-8,-22 Q0,-16 8,-22" fill="none" stroke="#991b1b" stroke-width="2" stroke-linecap="round"/>
            <path d="M-6,-22 Q0,-18 6,-22" fill="#ffffff"/>
          </g>

          <!-- ZAMONAVIY SOCH TURMAGI (TRENDY TEXTURED QUIFF & FADE) -->
          <g transform="translate(0, -42)">
            <!-- Soch orqa qavati va gumbazi -->
            <path d="M-22,6 C-24,-24 24,-24 22,6 C18,0 10,-4 0,-4 C-10,-4 -18,0 -22,6 Z" fill="url(#${p}hairGrad)"/>
            <!-- Old qosh ustidagi zamonaviy teksturali kokil (Stylized fringe) -->
            <path d="M-22,3 C-16,-10 -6,-14 4,-12 C14,-10 20,-3 22,5 C18,-2 12,-6 2,-5 C-8,-4 -16,1 -22,3 Z" fill="#5c2b09"/>
            <path d="M-12,-8 C-4,-18 8,-16 16,-6 C10,-12 0,-13 -8,-6 Z" fill="#9a3412"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA / SMARTFON USHLAGAN) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Xudi o'ng yelkasi -->
          <circle cx="0" cy="0" r="13" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,65 L-9,65 Z" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 65)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}hoodieGrad)" stroke="#0f172a" stroke-width="1.5"/>
            <!-- O'ng yeng manjeti -->
            <rect x="-9.5" y="47" width="19" height="10" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="1"/>

            <!-- O'ng kaft -->
            <g id="${p}wristR" transform="translate(0, 65)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}skinGrad)"/>
              <rect x="-5" y="-2" width="10" height="14" rx="4" fill="url(#${p}skinGrad)"/>

              <!-- PROP: ZAMONAVIY SMARTFON (SMARTPHONE WITH GLOWING SCREEN) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Telefon korpusi (Titanium frame & bezel) -->
                <rect x="-10" y="-18" width="20" height="36" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
                <!-- Yon tugmalar -->
                <rect x="10" y="-10" width="1.5" height="7" rx="0.5" fill="#64748b"/>
                <rect x="-11.5" y="-12" width="1.5" height="5" rx="0.5" fill="#64748b"/>
                <rect x="-11.5" y="-5" width="1.5" height="5" rx="0.5" fill="#64748b"/>
                <!-- Rang-barang jonli ekran (OLED glowing display) -->
                <rect x="-8.5" y="-16.5" width="17" height="33" rx="2.5" fill="url(#${p}phoneScreen)"/>
                <!-- Dinamik orol / sensor tuynugi (Dynamic Island camera pill) -->
                <rect x="-3.5" y="-15.5" width="7" height="2" rx="1" fill="#000000"/>
                <!-- Ekranda chat xabarlari chiziqlari (Chat bubbles) -->
                <rect x="-6" y="-10" width="9" height="3" rx="1" fill="#ffffff" opacity="0.85"/>
                <rect x="-2" y="-5" width="7" height="3" rx="1" fill="#dbeafe" opacity="0.85"/>
                <rect x="-6" y="0" width="8" height="3" rx="1" fill="#ffffff" opacity="0.85"/>
                <rect x="-1" y="5" width="7" height="3" rx="1" fill="#dbeafe" opacity="0.85"/>
                <!-- Pastki navigatsiya chizig'i (Home bar) -->
                <line x1="-4" y1="13.5" x2="4" y2="13.5" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyCivilianPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'civ_'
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
  if (legL) legL.setAttribute('transform', `translate(-15, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(15, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

export function drawCivilianCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `civ_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getCivilianMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'civilian',
    'class': 'rigged-civilian-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = CIVILIAN_PRESET_POSES[poseName] || CIVILIAN_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyCivilianPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
