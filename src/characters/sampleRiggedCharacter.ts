// ============================================================================
// NAMUNA PERSONAJ — SKELETAL RIG VA BO'G'INLAR BOSHQARUVI
// Ushbu fayl foydalanuvchining talabi asosida barcha tana a'zolari
// (yelka, tirsak, kaft, son, tizza, tovon, tana, bosh, og'iz) to'liq
// qo'lda va dasturda boshqariladigan namuna personaj tizimidir.
// ============================================================================

export interface JointOffsets {
  [joint: string]: [number, number];
}

/**
 * Namuna personajning har bir bo'g'inining markaziy o'qi (Pivot offsets).
 * Har bir a'zo o'z ota a'zosi koordinatasiga nisbatan harakatlanadi (Hierarchical FK).
 */
export const SAMPLE_HERO_OFFSETS: JointOffsets = {
  torso: [0, 0],         // Tana markazi (bel qismi)
  head: [0, -138],       // Bo'yin/bosh aylanma o'qi
  cape: [-12, -115],     // Plash birikkan joyi
  armL: [-20, -112],     // Chap yelka (Shoulder Left)
  forearmL: [0, 75],     // Chap tirsak (Elbow Left)
  armR: [22, -112],      // O'ng yelka (Shoulder Right)
  forearmR: [0, 75],     // O'ng tirsak (Elbow Right)
  sword: [0, 68],        // Qilich/qurol burchagi
  legL: [-16, 0],        // Chap chanoq/son (Hip Left)
  shinL: [0, 95],        // Chap tizza/boldir (Knee Left)
  legR: [16, 0],         // O'ng chanoq/son (Hip Right)
  shinR: [0, 95],        // O'ng tizza/boldir (Knee Right)
};

/**
 * Personajning to'liq poza holati (burchaklar darajada: -180° dan +180° gacha)
 */
export interface HeroPoseState {
  hx?: number;       // Personaj X joylashuvi (pixels)
  hy?: number;       // Personaj Y joylashuvi (pixels)
  rootX?: number;
  rootY?: number;
  rootRot?: number;
  torso?: number;    // Tana egriligi (-45°..+45°)
  head?: number;     // Bosh burilishi (-45°..+45°)
  cape?: number;     // Plash hilpirashi (-70°..+70°)
  armL?: number;     // Chap yelka burchagi (-140°..+120°)
  forearmL?: number; // Chap tirsak burchagi (-120°..+80°)
  armR?: number;     // O'ng yelka burchagi (-180°..+120°)
  forearmR?: number; // O'ng tirsak burchagi (-140°..+80°)
  sword?: number;    // Qilich/qurol burchagi (-90°..+180°)
  pipe?: number;     // Trubka burchagi (-90°..+180°)
  legL?: number;     // Chap son burchagi (-80°..+80°)
  shinL?: number;    // Chap tizza burchagi (-10°..+110°)
  footL?: number;    // Chap oyoq tovon burchagi
  legR?: number;     // O'ng son burchagi (-80°..+80°)
  shinR?: number;    // O'ng tizza burchagi (-10°..+110°)
  footR?: number;    // O'ng oyoq tovon burchagi
  jaw?: number;      // Jag'/og'iz burilishi
  mouth?: number;    // Lip-sync og'iz ochilishi (2..14px)
  [key: string]: number | undefined;
}

/**
 * 1. TAYYOR STANDART POZALAR KUTUBXONASI
 * Ushbu pozalardan to'g'ridan-to'g'ri foydalanib personajni harakatlantirish mumkin.
 */
export const HERO_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Tinch turish (Default Stand)
  stand: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 5,
    armL: 15, forearmL: -20,
    armR: -15, forearmR: -25, sword: 75,
    legL: 10, shinL: 8,
    legR: -10, shinR: 8,
    mouth: 2,
  },

  // 2. Qilich zarbasi (Sword Attack / Slash)
  attack: {
    hx: 60, hy: -10, torso: 24, head: -15, cape: -35,
    armL: 45, forearmL: -30,
    armR: -20, forearmR: 25, sword: 120,
    legL: 40, shinL: 20,
    legR: -50, shinR: 50,
    mouth: 5,
  },

  // 3. Qalqon bilan himoyalanish (Shield Block)
  defense: {
    hx: -30, hy: 15, torso: -12, head: 10, cape: 25,
    armL: -65, forearmL: -15,
    armR: 40, forearmR: -60, sword: 85,
    legL: 38, shinL: 35,
    legR: -35, shinR: 30,
    mouth: 2,
  },

  // 4. Qadam tashlash (Walk Step)
  walk: {
    hx: 20, hy: 0, torso: 8, head: -4, cape: 15,
    armL: -35, forearmL: 10,
    armR: 35, forearmR: -35, sword: 60,
    legL: -30, shinL: 15,
    legR: 35, shinR: 30,
    mouth: 2,
  },

  // 5. Yugurish (Run / Sprint)
  run: {
    hx: 40, hy: -15, torso: 18, head: -8, cape: -30,
    armL: -65, forearmL: 20,
    armR: 65, forearmR: -60, sword: 45,
    legL: -55, shinL: 25,
    legR: 50, shinR: 65,
    mouth: 4,
  },

  // 6. Osmonga sakrash (Jump)
  jump: {
    hx: 0, hy: -120, torso: 12, head: -10, cape: -45,
    armL: 40, forearmL: -40,
    armR: -140, forearmR: -15, sword: 15,
    legL: -25, shinL: 75,
    legR: 45, shinR: 30,
    mouth: 6,
  },

  // 7. Salom berish / Qo'l ko'tarish (Wave)
  wave: {
    hx: 0, hy: 0, torso: 0, head: 6, cape: 5,
    armL: 15, forearmL: -20,
    armR: -125, forearmR: -45, sword: 20,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 4,
  },

  // 8. G'alaba qichqirig'i (Victory Cheer)
  victory: {
    hx: 0, hy: -20, torso: -8, head: 14, cape: 20,
    armL: -110, forearmL: -35,
    armR: -110, forearmR: -35, sword: 90,
    legL: 20, shinL: 15,
    legR: -20, shinR: 15,
    mouth: 10,
  },

  // 9. Ta'zim / Tiz cho'kish (Bow / Kneel)
  bow: {
    hx: -10, hy: 25, torso: 35, head: 15, cape: 10,
    armL: 15, forearmL: -10,
    armR: 15, forearmR: -10, sword: 40,
    legL: 25, shinL: 65,
    legR: -40, shinR: 85,
    mouth: 2,
  },
};

/**
 * Namuna personajning to'liq SVG kodini yaratish.
 * Har bir a'zo guruhlangan va aniq identifikator (id) bilan ta'minlangan.
 * Zaif noutbuklarda ham 60 FPS silliq render bo'lishi uchun yengil vektorlardan foydalanilgan.
 */
export function getSampleHeroMarkup(idPrefix: string = 'j_', x: number = 600, y: number = 700): string {
  return `
    <g id="${idPrefix === 'j_' ? 'heroRoot' : `${idPrefix}heroRoot`}" transform="translate(${x}, ${y})">
      <defs>
        <linearGradient id="armorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#1d4ed8"/>
        </linearGradient>
        <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="50%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#7dd3fc"/>
        </linearGradient>
        <radialGradient id="shieldMagic" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.2"/>
          <stop offset="75%" stop-color="#38bdf8" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#e0f2fe" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- 1. PLASH (Cape) -->
      <g id="${idPrefix}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-95,110 -145,235 Q-55,215 15,225 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      </g>

      <!-- 2. CHAP OYOQ (Hip Left -> Knee Left -> Foot) -->
      <g id="${idPrefix}legL" transform="translate(-16, 0)">
        <line x1="0" y1="0" x2="0" y2="95" stroke="#1e293b" stroke-width="26" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="14" fill="#0f172a"/>
        <!-- Chap boldir / tizza -->
        <g id="${idPrefix}shinL" transform="translate(0, 95)">
          <line x1="0" y1="0" x2="0" y2="90" stroke="#334155" stroke-width="22" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="12" fill="#1e293b"/>
          <!-- Chap etik/kaft -->
          <path d="M-14,82 L34,82 Q42,94 26,98 L-16,98 Z" fill="#0f172a" stroke="#334155" stroke-width="2"/>
        </g>
      </g>

      <!-- 3. TANA (Torso: Zirh, Ko'krak, Kamar) -->
      <g id="${idPrefix}torso" transform="translate(0, 0)">
        <!-- Asosiy tana zirhi -->
        <path d="M-38,-128 L38,-128 L26,12 L-26,12 Z" fill="url(#armorGrad)" stroke="#bae6fd" stroke-width="4" stroke-linejoin="round"/>
        <!-- Ko'krak nishoni -->
        <polygon points="0,-115 -18,-70 0,-50 18,-70" fill="#fde047" opacity="0.85"/>
        <!-- Kamar -->
        <rect x="-30" y="-12" width="60" height="18" rx="4" fill="#78350f" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="0" cy="-3" r="6" fill="#fde047"/>

        <!-- 4. BOSH VA LIP-SYNC OG'IZ (Head, Helmet, Eyes, Mouth) -->
        <g id="${idPrefix}head" transform="translate(0, -138)">
          <!-- Yuz doirasi -->
          <circle cx="0" cy="-35" r="38" fill="#fde68a" stroke="#1e293b" stroke-width="4"/>
          
          <!-- Dubulg'a (Helmet) -->
          <path d="M-42,-42 Q0,-92 42,-42 L35,-16 L-35,-16 Z" fill="#334155" stroke="#94a3b8" stroke-width="3"/>
          <path d="M-5,-80 Q40,-122 88,-90 Q50,-60 15,-65 Z" fill="#ef4444"/>
          <circle cx="0" cy="-55" r="7" fill="#f59e0b"/>

          <!-- Ko'z va qosh -->
          <circle cx="16" cy="-34" r="5" fill="#0f172a"/>
          <circle cx="18" cy="-35" r="1.8" fill="#ffffff"/>
          <path d="M4,-45 L27,-38" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>

          <!-- LIP-SYNC OG'IZ (Dinamik balandlik ry bilan boshqariladi) -->
          <ellipse id="heroMouth" cx="16" cy="-16" rx="8" ry="2" fill="#7f1d1d" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- 5. CHAP QO'L + QALQON (Shoulder L -> Elbow L -> Shield) -->
        <g id="${idPrefix}armL" transform="translate(-20, -112)">
          <line x1="0" y1="0" x2="0" y2="75" stroke="#1e3a8a" stroke-width="22" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="14" fill="#1e293b"/>
          
          <!-- Chap tirsak -->
          <g id="${idPrefix}forearmL" transform="translate(0, 75)">
            <line x1="0" y1="0" x2="0" y2="68" stroke="#fde68a" stroke-width="18" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="11" fill="#1e3a8a"/>

            <!-- Qalqon (Shield) -->
            <g id="${idPrefix}shield" transform="translate(0, 65)">
              <path d="M-34,-48 Q0,-65 34,-48 L30,30 Q0,70 -30,30 Z" fill="#0f172a" stroke="#f59e0b" stroke-width="5"/>
              <circle cx="0" cy="-6" r="13" fill="#38bdf8"/>
              <path d="M-15,-6 L15,-6 M0,-21 L0,9" stroke="#fef08a" stroke-width="3"/>
              
              <!-- Sehrli himoya gumbazi (Special FX) -->
              <circle id="magicShieldBubble" cx="15" cy="-8" r="185" fill="url(#shieldMagic)" stroke="#7dd3fc" stroke-width="4" stroke-dasharray="18 10" opacity="0"/>
            </g>
          </g>
        </g>

        <!-- 6. O'NG QO'L + QILICH (Shoulder R -> Elbow R -> Sword) -->
        <g id="${idPrefix}armR" transform="translate(22, -112)">
          <line x1="0" y1="0" x2="0" y2="75" stroke="#2563eb" stroke-width="24" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="17" fill="#475569" stroke="#cbd5e1" stroke-width="3"/>

          <!-- O'ng tirsak -->
          <g id="${idPrefix}forearmR" transform="translate(0, 75)">
            <line x1="0" y1="0" x2="0" y2="70" stroke="#fde68a" stroke-width="18" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="11" fill="#1d4ed8"/>

            <!-- Qilich (Sword) -->
            <g id="${idPrefix}sword" transform="translate(0, 68) rotate(75)">
              <!-- Dasta -->
              <rect x="-6" y="-10" width="12" height="36" rx="4" fill="#78350f"/>
              <circle cx="0" cy="28" r="9" fill="#f59e0b"/>
              <rect x="-30" y="-16" width="60" height="10" rx="4" fill="#f59e0b"/>
              <!-- Tig' (Blade) -->
              <polygon points="-12,-16 12,-16 9,-215 0,-252 -9,-215" fill="url(#bladeGrad)" stroke="#38bdf8" stroke-width="2.5"/>
              <!-- Yaltirash chizig'i -->
              <line x1="0" y1="-20" x2="0" y2="-230" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
              <!-- Qilich zarbasi izi (Slash Trail) -->
              <path id="swordTrail" d="M0,-240 Q-190,-120 -240,80 Q-110,-60 0,-150 Z" fill="#38bdf8" opacity="0"/>
            </g>
          </g>
        </g>
      </g>

      <!-- 7. O'NG OYOQ (Hip Right -> Knee Right -> Foot) -->
      <g id="${idPrefix}legR" transform="translate(16, 0)">
        <line x1="0" y1="0" x2="0" y2="95" stroke="#334155" stroke-width="26" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="14" fill="#1e293b"/>
        <!-- O'ng boldir / tizza -->
        <g id="${idPrefix}shinR" transform="translate(0, 95)">
          <line x1="0" y1="0" x2="0" y2="90" stroke="#475569" stroke-width="22" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="12" fill="#334155"/>
          <!-- O'ng etik/kaft -->
          <path d="M-14,82 L36,82 Q44,94 28,98 L-16,98 Z" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        </g>
      </g>
    </g>
  `;
}

/**
 * Pozani DOM dagi SVG elementlariga qo'llash (60 FPS super yengil yangilanish).
 */
export function applyHeroPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'j_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${id}`);

  // Personajning asosiy ildiz koordinatalari
  const root = find('heroRoot');
  if (root) {
    const hx = 600 + (pose.hx || 0);
    const hy = 700 + (pose.hy || 0);
    root.setAttribute('transform', `translate(${hx}, ${hy})`);

    const shadow = find('heroShadow');
    if (shadow) {
      const hScale = Math.max(0.35, 1 + (pose.hy || 0) / 350);
      shadow.setAttribute('cx', String(hx));
      shadow.setAttribute('rx', String(150 * hScale));
    }
  }

  // Bo'g'inlarning burchaklari
  for (const [joint, [ox, oy]] of Object.entries(SAMPLE_HERO_OFFSETS)) {
    const elem = find(`${idPrefix}${joint}`);
    if (elem) {
      const angle = (pose[joint] !== undefined ? pose[joint] : (joint === 'sword' ? pose.pipe : 0)) || 0;
      elem.setAttribute('transform', `translate(${ox}, ${oy}) rotate(${angle})`);
    }
  }

  // Sherlok Xolms trubkasi yoki maxsus aksessuar
  const pipeEl = find(`${idPrefix}pipe`);
  if (pipeEl) {
    const pAngle = pose.pipe !== undefined ? pose.pipe : (pose.sword !== undefined ? pose.sword : 35);
    pipeEl.setAttribute('transform', `translate(0, 68) rotate(${pAngle})`);
  }

  // Lip-sync og'iz ochilishi
  if (pose.mouth !== undefined) {
    const mouth = find('heroMouth');
    if (mouth) {
      mouth.setAttribute('ry', String(Math.max(1, pose.mouth)));
    }
  }
}

/**
 * ============================================================================
 * QOLGAN PERSONAJLARNI SHU NAMUNAGA QARAB YASASH QO'LLANMASI:
 * ----------------------------------------------------------------------------
 * Qolgan personajlarni (masalan: Qirol, Olim, Kamondor, Dehqon) xuddi shu
 * iyerarxiya va bo'g'in offsetlariga ega qilib osongina moslash mumkin:
 * 
 * 1. BOSH VA SOCH/BOSH KIYIM:
 *    - Qirol uchun: Dubulg'a o'rniga Toj (<path fill="#fbbf24" d="..."/>) va oq soqol qo'yiladi.
 *    - Olim uchun: Ko'zoynak (<circle .../>) va kitob/kolba qo'yiladi.
 * 
 * 2. TANA VA KIYIM:
 *    - Qirol uchun: armorGrad o'rniga binafsharang/oltin shohona chopon.
 *    - Olim uchun: Oq xalat (<path fill="#ffffff" .../>).
 * 
 * 3. QUROL / BUYUM (Prop):
 *    - j_sword o'rniga:
 *      * Qirol uchun: Shohona asso (Scepter)
 *      * Kamondor uchun: Kamon (Bow)
 *      * Olim uchun: Sehrli tayoq yoki Kimyoviy kolba
 * 
 * BO'G'INLAR VA OFFSETS BIR XIL QOLADI!
 * Shunda bitta animatsiya tizimi barcha personajlarda 100% to'liq ishlayveradi!
 * ============================================================================
 */
