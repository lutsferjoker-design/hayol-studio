// ============================================================================
// HIERARCHICAL SKELETAL RIGS (FORWARD KINEMATICS)
// Forward Kinematics rigs for Warrior, Dragon, King, and Stickman
// ============================================================================

export interface Point2D {
  x: number;
  y: number;
}

export type JointOffsets = Record<string, [number, number]>;

export const HERO_OFFSETS: JointOffsets = {
  torso: [0, 0],
  head: [0, -138],
  cape: [-12, -115],
  armL: [-20, -112],
  forearmL: [0, 75],
  armR: [22, -112],
  forearmR: [0, 75],
  sword: [0, 68],
  legL: [-16, 0],
  shinL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
};

export const DRAGON_OFFSETS: JointOffsets = {
  neck: [-65, -35],
  head: [-110, -55],
  jaw: [5, 15],
  wing: [10, -45],
  wingBack: [-20, -40],
  tail: [95, 75],
};

export const KING_OFFSETS: JointOffsets = {
  torso: [0, 0],
  head: [0, -135],
  crown: [0, -42],
  armL: [-20, -105],
  forearmL: [0, 70],
  scepter: [0, 65],
  armR: [22, -105],
  forearmR: [0, 70],
  legL: [-16, 0],
  shinL: [0, 90],
  legR: [16, 0],
  shinR: [0, 90],
};

/**
 * Returns shared SVG gradient and filter definitions for high-fidelity rendering.
 */
export function getSceneDefsMarkup(): string {
  return `
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#070a14"/>
        <stop offset="50%" stop-color="#1e1b4b"/>
        <stop offset="85%" stop-color="#7c2d12"/>
        <stop offset="100%" stop-color="#451a03"/>
      </linearGradient>

      <radialGradient id="bloodMoon" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="35%" stop-color="#f97316" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
      </radialGradient>

      <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>

      <linearGradient id="armorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#1d4ed8"/>
      </linearGradient>

      <linearGradient id="royalArmorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="50%" stop-color="#b45309"/>
        <stop offset="100%" stop-color="#78350f"/>
      </linearGradient>

      <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="50%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#7dd3fc"/>
      </linearGradient>

      <linearGradient id="dragonSkin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#dc2626"/>
        <stop offset="60%" stop-color="#991b1b"/>
        <stop offset="100%" stop-color="#450a0a"/>
      </linearGradient>

      <linearGradient id="dragonWingGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f97316" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.95"/>
      </linearGradient>

      <linearGradient id="fireGrad" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="25%" stop-color="#fde047"/>
        <stop offset="65%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
      </linearGradient>

      <radialGradient id="shieldMagic" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.2"/>
        <stop offset="75%" stop-color="#38bdf8" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#e0f2fe" stop-opacity="0"/>
      </radialGradient>

      <radialGradient id="sparkGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="60%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>
    </defs>
  `;
}

/**
 * Returns Warrior Rig markup.
 */
export function getRiggedWarriorMarkup(idPrefix: string = 'j_'): string {
  return `
    <g id="heroRoot" transform="translate(600, 700)">
      <!-- Plash -->
      <g id="${idPrefix}cape" transform="translate(-12, -115)">
        <path d="M0,0 Q-95,110 -145,235 Q-55,215 15,225 Z" fill="#dc2626"/>
      </g>

      <!-- Chap oyoq -->
      <g id="${idPrefix}legL" transform="translate(-16, 0)">
        <line x1="0" y1="0" x2="0" y2="95" stroke="#1e293b" stroke-width="26" stroke-linecap="round"/>
        <g id="${idPrefix}shinL" transform="translate(0, 95)">
          <line x1="0" y1="0" x2="0" y2="90" stroke="#334155" stroke-width="22" stroke-linecap="round"/>
          <path d="M-12,85 L32,85 Q40,95 25,100 L-15,100 Z" fill="#0f172a"/>
        </g>
      </g>

      <!-- Tana (Zirh) -->
      <g id="${idPrefix}torso" transform="translate(0, 0)">
        <path d="M-38,-128 L38,-128 L26,12 L-26,12 Z" fill="url(#armorGrad)" stroke="#bae6fd" stroke-width="4" stroke-linejoin="round"/>
        <rect x="-30" y="-12" width="60" height="18" rx="4" fill="#78350f" stroke="#f59e0b" stroke-width="3"/>

        <!-- Bosh va Lip-Sync Og'iz -->
        <g id="${idPrefix}head" transform="translate(0, -138)">
          <circle cx="0" cy="-35" r="38" fill="#fde68a" stroke="#1e293b" stroke-width="5"/>
          <!-- Dubulg'a -->
          <path d="M-42,-42 Q0,-88 42,-42 L35,-16 L-35,-16 Z" fill="#334155" stroke="#94a3b8" stroke-width="4"/>
          <path d="M-5,-78 Q40,-118 85,-88 Q50,-60 15,-65 Z" fill="#ef4444"/>
          <!-- Jonli ko'z va nur aksi (Blinking & Glint) -->
          <g id="heroEyeGroup" transform="translate(15, -34)">
            <ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <circle cx="0.5" cy="0" r="3.8" fill="#1e40af"/>
            <circle cx="0.5" cy="0" r="2.3" fill="#0f172a"/>
            <!-- Nur aksi (Specular Glint) -->
            <circle cx="-1.2" cy="-1.5" r="1.4" fill="#ffffff"/>
            <circle cx="2" cy="1" r="0.7" fill="#ffffff" opacity="0.8"/>
          </g>
          <!-- Emotsional Qosh -->
          <path d="M3,-46 Q14,-49 27,-40" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Lip-Sync Og'iz -->
          <ellipse id="heroMouth" cx="16" cy="-16" rx="8" ry="2" fill="#7f1d1d" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Chap qo'l + Qalqon + Sehrli Qobiq -->
        <g id="${idPrefix}armL" transform="translate(-20, -112)">
          <line x1="0" y1="0" x2="0" y2="75" stroke="#1e3a8a" stroke-width="22" stroke-linecap="round"/>
          <g id="${idPrefix}forearmL" transform="translate(0, 75)">
            <line x1="0" y1="0" x2="0" y2="68" stroke="#fde68a" stroke-width="18" stroke-linecap="round"/>
            <g transform="translate(0, 65)">
              <path d="M-32,-45 Q0,-62 32,-45 L28,28 Q0,65 -28,28 Z" fill="#0f172a" stroke="#f59e0b" stroke-width="6"/>
              <circle cx="0" cy="-5" r="12" fill="#38bdf8"/>
              <!-- Sehrli himoya gumbazi -->
              <circle id="magicShieldBubble" cx="20" cy="-10" r="190" fill="url(#shieldMagic)" stroke="#7dd3fc" stroke-width="4" stroke-dasharray="18 10" opacity="0"/>
            </g>
          </g>
        </g>

        <!-- O'ng qo'l + Nurli Qilich -->
        <g id="${idPrefix}armR" transform="translate(22, -112)">
          <line x1="0" y1="0" x2="0" y2="75" stroke="#2563eb" stroke-width="24" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="18" fill="#475569" stroke="#cbd5e1" stroke-width="3"/>
          <g id="${idPrefix}forearmR" transform="translate(0, 75)">
            <line x1="0" y1="0" x2="0" y2="70" stroke="#fde68a" stroke-width="18" stroke-linecap="round"/>
            <g id="${idPrefix}sword" transform="translate(0, 68) rotate(75)">
              <rect x="-6" y="-10" width="12" height="36" rx="4" fill="#78350f"/>
              <circle cx="0" cy="28" r="9" fill="#f59e0b"/>
              <rect x="-30" y="-16" width="60" height="10" rx="4" fill="#f59e0b"/>
              <polygon points="-12,-16 12,-16 9,-210 0,-245 -9,-210" fill="url(#bladeGrad)" stroke="#38bdf8" stroke-width="2.5"/>
              <!-- Qilich kesish izi (Slash Trail) -->
              <path id="swordTrail" d="M0,-240 Q-190,-120 -240,80 Q-110,-60 0,-150 Z" fill="#38bdf8" opacity="0"/>
            </g>
          </g>
        </g>
      </g>

      <!-- O'ng oyoq -->
      <g id="${idPrefix}legR" transform="translate(16, 0)">
        <line x1="0" y1="0" x2="0" y2="95" stroke="#334155" stroke-width="26" stroke-linecap="round"/>
        <g id="${idPrefix}shinR" transform="translate(0, 95)">
          <line x1="0" y1="0" x2="0" y2="90" stroke="#475569" stroke-width="22" stroke-linecap="round"/>
          <path d="M-12,85 L34,85 Q42,95 27,100 L-15,100 Z" fill="#1e293b"/>
        </g>
      </g>
    </g>
  `;
}

/**
 * Returns Dragon Rig markup.
 */
export function getRiggedDragonMarkup(idPrefix: string = 'd_'): string {
  return `
    <g id="dragonRoot" transform="translate(1380, 480)">
      <!-- Orqa qanot -->
      <g id="${idPrefix}wingBack" transform="translate(-20, -40)">
        <path d="M0,0 L-120,-190 L-260,-130 Q-190,-30 -150,40 Q-70,10 0,0 Z" fill="#7f1d1d" stroke="#450a0a" stroke-width="5"/>
      </g>

      <!-- Dumi -->
      <g id="${idPrefix}tail" transform="translate(95, 75)">
        <path d="M0,0 Q130,45 240,-35 Q160,95 10,40 Z" fill="url(#dragonSkin)" stroke="#450a0a" stroke-width="4"/>
        <polygon points="240,-35 275,-60 260,-15 225,-20" fill="#f59e0b"/>
      </g>

      <!-- Ajdar Tanasi -->
      <path d="M-75,-50 Q20,-90 105,65 Q25,135 -85,65 Q-110,5 -75,-50 Z" fill="url(#dragonSkin)" stroke="#450a0a" stroke-width="5"/>
      <!-- Qorin tangachalari -->
      <path d="M-78,-20 Q-30,65 55,85" fill="none" stroke="#fbbf24" stroke-width="14" stroke-dasharray="14 8" stroke-linecap="round"/>

      <!-- Bo'yin va Bosh -->
      <g id="${idPrefix}neck" transform="translate(-65, -35)">
        <path d="M0,0 Q-65,-75 -115,-65 L-95,-15 Q-45,-15 0,30 Z" fill="url(#dragonSkin)"/>
        <g id="${idPrefix}head" transform="translate(-110, -55)">
          <!-- Yuqori jag' va shoxlar -->
          <path d="M20,-25 L-95,-10 L-75,20 L25,15 Z" fill="url(#dragonSkin)" stroke="#450a0a" stroke-width="4"/>
          <path d="M5,-22 L75,-75 L35,-12 Z" fill="#fbbf24"/>
          <!-- Ajdar ko'zi (Drakon yirtqich ko'zi & nur aksi) -->
          <ellipse cx="-25" cy="-8" rx="9" ry="7" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
          <ellipse cx="-26" cy="-8" rx="2.4" ry="6.2" fill="#450a0a"/>
          <circle cx="-27.5" cy="-10" r="1.3" fill="#ffffff"/>
          
          <!-- Pastki jag' (Olov purkaganda ochiladi) -->
          <g id="${idPrefix}jaw" transform="translate(5, 15)">
            <path d="M0,0 L-80,15 L-65,32 L15,18 Z" fill="#7f1d1d" stroke="#450a0a" stroke-width="3"/>
          </g>

          <!-- AJDAR OLOVI (Fire Breath Cone) -->
          <g id="dragonFireGroup" opacity="0" transform="translate(-85, 8)">
            <polygon points="0,0 -680,140 -620,260 -720,310 0,25" fill="url(#fireGrad)"/>
            <circle cx="-580" cy="210" r="65" fill="#fde047" opacity="0.75"/>
          </g>
        </g>
      </g>

      <!-- Oldingi asosiy qanot -->
      <g id="${idPrefix}wing" transform="translate(10, -45)">
        <path d="M0,0 L-85,-230 L-310,-160 Q-230,-40 -195,55 Q-110,-10 -55,45 Q-20,10 0,0 Z" fill="url(#dragonWingGrad)" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/>
      </g>
    </g>
  `;
}

/**
 * Returns King Rig markup.
 */
export function getRiggedKingMarkup(idPrefix: string = 'k_'): string {
  return `
    <g id="kingRoot" transform="translate(450, 700)">
      <!-- Royal Cape -->
      <g id="${idPrefix}cape" transform="translate(-10, -110)">
        <path d="M0,0 Q-85,100 -120,220 Q-45,210 10,210 Z" fill="#701a75"/>
      </g>

      <!-- Chap oyoq -->
      <g id="${idPrefix}legL" transform="translate(-14, 0)">
        <line x1="0" y1="0" x2="0" y2="90" stroke="#1e1b4b" stroke-width="24" stroke-linecap="round"/>
        <g id="${idPrefix}shinL" transform="translate(0, 90)">
          <line x1="0" y1="0" x2="0" y2="85" stroke="#312e81" stroke-width="20" stroke-linecap="round"/>
          <path d="M-10,80 L28,80 Q36,90 22,95 L-12,95 Z" fill="#0f172a"/>
        </g>
      </g>

      <!-- Tana (Shohona Zirh va Kamar) -->
      <g id="${idPrefix}torso" transform="translate(0, 0)">
        <path d="M-36,-125 L36,-125 L24,10 L-24,10 Z" fill="url(#royalArmorGrad)" stroke="#fef08a" stroke-width="4" stroke-linejoin="round"/>
        <rect x="-28" y="-10" width="56" height="16" rx="4" fill="#581c87" stroke="#fbbf24" stroke-width="2.5"/>

        <!-- Bosh va Toj -->
        <g id="${idPrefix}head" transform="translate(0, -135)">
          <circle cx="0" cy="-35" r="36" fill="#fde68a" stroke="#1e293b" stroke-width="4.5"/>
          <!-- Soqol -->
          <path d="M-22,-20 Q0,25 22,-20 Q0,-5 -22,-20 Z" fill="#f8fafc"/>
          <!-- Toj -->
          <path d="M-34,-58 L-30,-88 L-10,-72 L0,-94 L10,-72 L30,-88 L34,-58 Z" fill="#fbbf24" stroke="#78350f" stroke-width="3"/>
          <circle cx="0" cy="-76" r="4.5" fill="#ef4444"/>
          <!-- Ko'z va qosh -->
          <circle cx="12" cy="-36" r="4.5" fill="#0f172a"/>
          <path d="M2,-44 L22,-40" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
        </g>

        <!-- Asso / Hassa (Scepter) tutgan qo'l -->
        <g id="${idPrefix}armL" transform="translate(-18, -105)">
          <line x1="0" y1="0" x2="0" y2="70" stroke="#831843" stroke-width="20" stroke-linecap="round"/>
          <g id="${idPrefix}forearmL" transform="translate(0, 70)">
            <line x1="0" y1="0" x2="0" y2="65" stroke="#fde68a" stroke-width="16" stroke-linecap="round"/>
            <g id="${idPrefix}scepter" transform="translate(0, 60)">
              <line x1="0" y1="-80" x2="0" y2="110" stroke="#fbbf24" stroke-width="7" stroke-linecap="round"/>
              <circle cx="0" cy="-85" r="14" fill="#ef4444" stroke="#fbbf24" stroke-width="4"/>
            </g>
          </g>
        </g>

        <!-- O'ng qo'l -->
        <g id="${idPrefix}armR" transform="translate(20, -105)">
          <line x1="0" y1="0" x2="0" y2="70" stroke="#831843" stroke-width="22" stroke-linecap="round"/>
          <g id="${idPrefix}forearmR" transform="translate(0, 70)">
            <line x1="0" y1="0" x2="0" y2="65" stroke="#fde68a" stroke-width="16" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- O'ng oyoq -->
      <g id="${idPrefix}legR" transform="translate(14, 0)">
        <line x1="0" y1="0" x2="0" y2="90" stroke="#312e81" stroke-width="24" stroke-linecap="round"/>
        <g id="${idPrefix}shinR" transform="translate(0, 90)">
          <line x1="0" y1="0" x2="0" y2="85" stroke="#4338ca" stroke-width="20" stroke-linecap="round"/>
          <path d="M-10,80 L30,80 Q38,90 24,95 L-12,95 Z" fill="#0f172a"/>
        </g>
      </g>
    </g>
  `;
}

/**
 * Returns dynamic shadow markup for a character.
 */
export function getShadowMarkup(id: string, cx: number, cy: number, rx: number, ry: number, opacity: number = 0.5): string {
  return `<ellipse id="${id}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000000" opacity="${opacity}"/>`;
}
