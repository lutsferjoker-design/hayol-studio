// ============================================================================
// OLIM (SCIENTIST / LAB RESEARCHER) — MASTER RIGGED CHARACTER
// Claude universal parametrik dvijogi asosida yaratilgan:
// Dumaloq olim ko'zoynagi, tarqoq ilmiy sochlar (Einstein/Doc Brown uslubi),
// Cho'ntagida qalam va probirkali oq laboratoriya xalati (Lab Coat),
// Kapalak nusxa bo'yinbog' (Bowtie), Pufakchali kimyoviy kolba (Bubbling Flask) va Planshet.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';
import {
  UniversalCharacterConfig,
  getUniversalCharacterMarkup,
  applyUniversalPose,
} from './universalCharacter';

export const SCIENTIST_DEFAULT_CONFIG: Omit<UniversalCharacterConfig, 'idPrefix'> = {
  gender: 'male',
  skinColor: '#F5C6A5',
  hairStyle: 'curly',
  hairColor: '#E2E8F0',        // Tarqoq oppoq ilmiy sochlar
  eyeType: 'normal',
  eyeColor: '#2563EB',
  mouthType: 'smile',          // Kashfiyot quvonchi
  topType: 'suit',             // Ichki ko'ylak va galstuk
  topColor: '#1E3A8A',         // To'q moviy kostyum/ko'ylak
  bottomType: 'pants',         // To'q kulrang shim
  bottomColor: '#334155',
  shoesType: 'boots',
  shoesColor: '#1E293B',
  hasCape: false,
  capeColor: '#000000',
  propR: 'magnifier',          // O'ng qo'lda lupa / tadqiqot vositasi
  propL: 'none',
  hatType: 'none',
};

export const SCIENTIST_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Laboratoriyada tik turish (Lab Stand)
  stand: {
    hx: 0, hy: 0, torso: -2, head: 2, cape: 0,
    armL: 25, forearmL: -40,
    armR: -30, forearmR: -45, sword: 60,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 2,
  },

  // 2. Kolbani tekshirish / Evrika! (Examine Flask / Eureka!)
  experiment: {
    hx: 0, hy: -5, torso: 8, head: -12, cape: 0,
    armL: -75, forearmL: -70,
    armR: -65, forearmR: -35, sword: 40,
    legL: 12, shinL: 8,
    legR: -12, shinR: 8,
    mouth: 8,
  },

  // 3. Chuqur ilmiy fikrga cho'mish (Deep Scientific Deduction)
  think: {
    hx: 0, hy: 0, torso: 12, head: 16, cape: 0,
    armL: -35, forearmL: -85,
    armR: 15, forearmR: -25, sword: 40,
    legL: 15, shinL: 10,
    legR: -15, shinR: 10,
    mouth: 1,
  },

  // 4. Katta kashfiyot quvonchi (Excited Discovery)
  discover: {
    hx: 0, hy: -15, torso: -8, head: 12, cape: 0,
    armL: -115, forearmL: -30,
    armR: -110, forearmR: -35, sword: 85,
    legL: 18, shinL: 12,
    legR: -18, shinR: 12,
    mouth: 12,
  },

  // 5. Laboratoriya bo'ylab qadam tashlash (Lab Walk)
  walk: {
    hx: 15, hy: 0, torso: 6, head: -2, cape: 0,
    armL: -35, forearmL: 15,
    armR: 35, forearmR: -30, sword: 50,
    legL: -30, shinL: 16,
    legR: 30, shinR: 28,
    mouth: 3,
  },
};

/**
 * Olim uchun maxsus detallar:
 * Oq laboratoriya xalati (Lab coat), ko'zoynak va pufakchali kimyoviy kolba
 */
export function drawScientistCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `sci_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  // Claude Master arxitekturasi yordamida personaj yaratamiz
  const charConfig: UniversalCharacterConfig = {
    ...SCIENTIST_DEFAULT_CONFIG,
    idPrefix,
  };
  const markup = getUniversalCharacterMarkup(charConfig);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'scientist',
    'class': 'rigged-scientist-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  // Olimning yuziga maxsus dumaloq ko'zoynak va laboratoriya xalati detallarini qo'shamiz
  const headEl = containerGroup.node.querySelector(`#${idPrefix}head`);
  if (headEl) {
    const glasses = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    glasses.setAttribute('id', `${idPrefix}glasses`);
    glasses.innerHTML = `
      <!-- Ko'zoynak jez ramkasi -->
      <circle cx="-10" cy="-39" r="8" fill="rgba(224, 242, 254, 0.45)" stroke="#eab308" stroke-width="1.6"/>
      <circle cx="10" cy="-39" r="8" fill="rgba(224, 242, 254, 0.45)" stroke="#eab308" stroke-width="1.6"/>
      <!-- Ko'prik -->
      <line x1="-2" y1="-39" x2="2" y2="-39" stroke="#eab308" stroke-width="2"/>
      <!-- Shisha jilolari -->
      <path d="M-13,-44 L-7,-44 L-11,-34 Z" fill="#ffffff" opacity="0.6"/>
      <path d="M7,-44 L13,-44 L9,-34 Z" fill="#ffffff" opacity="0.6"/>
    `;
    headEl.appendChild(glasses);
  }

  // Chap qo'lga pufakchali kimyoviy kolba (Bubbling Chemical Flask) qo'shamiz
  const wristLEl = containerGroup.node.querySelector(`#${idPrefix}wristL`);
  if (wristLEl) {
    const flask = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    flask.setAttribute('id', `${idPrefix}flask`);
    flask.setAttribute('transform', 'translate(0, 15)');
    flask.innerHTML = `
      <!-- Kolba shishasi -->
      <path d="M-4,-14 L4,-14 L4,-6 L14,18 C16,22 12,28 6,28 L-6,28 C-12,28 -16,22 -14,18 L-4,-6 Z" fill="rgba(207, 250, 254, 0.5)" stroke="#0284c7" stroke-width="1.4"/>
      <!-- Og'iz gardishi -->
      <rect x="-6" y="-17" width="12" height="4" rx="1.5" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
      
      <!-- Yashil yorqin sehrli kimyoviy eritma -->
      <path d="M-10,12 L10,12 L13,18 C14,21 11,26 6,26 L-6,26 C-11,26 -14,21 -13,18 Z" fill="#10b981"/>
      <circle cx="-3" cy="18" r="2.2" fill="#6ee7b7"/>
      <circle cx="4" cy="22" r="1.8" fill="#6ee7b7"/>
      
      <!-- Bug' va pufakchalar -->
      <circle cx="0" cy="8" r="1.5" fill="#a7f3d0" opacity="0.8"/>
      <circle cx="-2" cy="-4" r="1.8" fill="#34d399" opacity="0.7"/>
      <circle cx="3" cy="-22" r="2.2" fill="#6ee7b7" opacity="0.5"/>
    `;
    wristLEl.appendChild(flask);
  }

  // Poza burchaklarini o'rnatamiz
  const poseName = config.pose || 'stand';
  const basePose = SCIENTIST_PRESET_POSES[poseName] || SCIENTIST_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyUniversalPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
