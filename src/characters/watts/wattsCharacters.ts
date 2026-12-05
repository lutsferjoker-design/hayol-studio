// ============================================================================
// WATTS DOCUMENTARY CHARACTERS — VECTOR RIG RENDERING
// Chris Watts, Officer Scott Coonrod, Neighbor Nate, Agent Tammy Lee,
// Frank Rzucek (Father), Judge Marcelo Kopcow
// ============================================================================

export interface CharacterRenderProps {
  x?: number;
  y?: number;
  scale?: number;
  speaking?: boolean;
  mouthOpen?: number; // 0 to 1
  eyeBlink?: boolean;
  t?: number;
}

/**
 * 1. Chris Watts (The Suspect)
 * Outfits: 'work' (gray tee), 'nc_tee' (North Carolina blue/gray), 'polo' (interrogation), 'prison' (orange DOC)
 * Poses: 'neutral', 'nervous', 'handsOnHead' (Nate's TV scene), 'shrug' (porch interview), 'headDown' (breakdown), 'cuffed' (court)
 */
export function getChrisWattsMarkup(
  x = 0, y = 0, scale = 1,
  pose: 'neutral' | 'nervous' | 'handsOnHead' | 'shrug' | 'headDown' | 'cuffed' = 'neutral',
  outfit: 'work' | 'nc_tee' | 'polo' | 'prison' = 'work',
  speaking = false,
  mouthOpen = 0
): string {
  // Shirt and pant colors based on outfit
  let shirtColor = '#94a3b8'; // work gray
  let shirtStroke = '#64748b';
  let pantsColor = '#1e3a8a'; // blue jeans
  let shirtDecal = '';

  if (outfit === 'nc_tee') {
    shirtColor = '#38bdf8'; // Carolina blue
    shirtStroke = '#0284c7';
    shirtDecal = `
      <rect x="-16" y="22" width="32" height="18" rx="2" fill="#0369a1"/>
      <text x="0" y="35" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" fill="#f8fafc">NC</text>
    `;
  } else if (outfit === 'polo') {
    shirtColor = '#1e293b'; // dark navy polo
    shirtStroke = '#0f172a';
    shirtDecal = `
      <polygon points="0,5 -10,18 0,16 10,18" fill="#334155"/>
      <circle cx="0" cy="22" r="1.5" fill="#cbd5e1"/>
      <circle cx="0" cy="28" r="1.5" fill="#cbd5e1"/>
    `;
  } else if (outfit === 'prison') {
    shirtColor = '#ea580c'; // Colorado DOC Orange
    shirtStroke = '#c2410c';
    pantsColor = '#ea580c';
    shirtDecal = `
      <rect x="-18" y="24" width="36" height="14" rx="2" fill="#0f172a" opacity="0.6"/>
      <text x="0" y="34" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="900" fill="#fff">DOC</text>
    `;
  }

  // Head and facial features
  const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;

  // Arms and legs geometry based on pose
  let armsSvg = '';
  let headTransform = '';
  let handsBehindHeadSvg = '';

  if (pose === 'handsOnHead') {
    // Clutching back of head with both hands in extreme anxiety (Scene 3 Nate TV)
    headTransform = 'transform="translate(0, 2) rotate(4)"';
    armsSvg = `
      <!-- Left Arm raised to back of head -->
      <path d="M -22,12 C -42,-10 -25,-35 -12,-35" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="-10" cy="-35" r="7" fill="#fed7aa"/>
      <!-- Right Arm raised to back of head -->
      <path d="M 22,12 C 42,-10 25,-35 12,-35" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="10" cy="-35" r="7" fill="#fed7aa"/>
    `;
  } else if (pose === 'shrug') {
    // Front porch interview awkward shrug & crossed arms
    headTransform = 'transform="translate(0, -2) rotate(-3)"';
    armsSvg = `
      <!-- Crossed arms across chest -->
      <path d="M -22,14 C -15,35 15,35 24,24" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 22,14 C 15,35 -15,35 -24,24" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="22" cy="24" r="6" fill="#fed7aa"/>
      <circle cx="-22" cy="24" r="6" fill="#fed7aa"/>
    `;
  } else if (pose === 'headDown') {
    // Interrogation room breakdown: head down on table
    headTransform = 'transform="translate(0, 20) rotate(18)"';
    armsSvg = `
      <!-- Arms spread on desk -->
      <path d="M -22,14 L -45,45 L -10,50" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 22,14 L 45,45 L 10,50" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-10" cy="50" r="6" fill="#fed7aa"/>
      <circle cx="10" cy="50" r="6" fill="#fed7aa"/>
    `;
  } else if (pose === 'cuffed') {
    // Handcuffed in front in courtroom
    armsSvg = `
      <path d="M -22,14 L -8,48" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 22,14 L 8,48" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-6" cy="50" r="6" fill="#fed7aa"/>
      <circle cx="6" cy="50" r="6" fill="#fed7aa"/>
      <!-- Steel handcuffs and chain -->
      <rect x="-12" y="47" width="24" height="6" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
      <line x1="-3" y1="50" x2="3" y2="50" stroke="#cbd5e1" stroke-width="2"/>
    `;
  } else {
    // Neutral or slightly nervous
    armsSvg = `
      <path d="M -22,14 L -26,52" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-26" cy="54" r="6" fill="#fed7aa"/>
      <path d="M 22,14 L 26,52" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="26" cy="54" r="6" fill="#fed7aa"/>
    `;
  }

  return `
    <g class="char-chris-watts" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="32" ry="7" fill="rgba(0,0,0,0.35)" filter="blur(2px)"/>

      <!-- Legs & Pants -->
      <path d="M -12,55 L -12,112" stroke="${pantsColor}" stroke-width="13" stroke-linecap="round"/>
      <path d="M 12,55 L 12,112" stroke="${pantsColor}" stroke-width="13" stroke-linecap="round"/>
      <!-- Work Boots / Shoes -->
      <rect x="-19" y="110" width="16" height="10" rx="4" fill="#451a03"/>
      <rect x="5" y="110" width="16" height="10" rx="4" fill="#451a03"/>

      <!-- Torso -->
      <path d="M -22,12 L 22,12 L 18,58 L -18,58 Z" fill="${shirtColor}" stroke="${shirtStroke}" stroke-width="2"/>
      ${shirtDecal}

      <!-- Arms -->
      ${armsSvg}

      <!-- Head & Neck -->
      <g ${headTransform}>
        <!-- Neck -->
        <rect x="-6" y="-3" width="12" height="16" fill="#fbcfe8"/>
        <!-- Head base -->
        <circle cx="0" cy="-22" r="19" fill="#fed7aa" stroke="#fcd34d" stroke-width="0.8"/>
        <!-- Buzzed short brown hair -->
        <path d="M -18,-24 C -18,-42 18,-42 18,-24 C 15,-36 -15,-36 -18,-24 Z" fill="#451a03"/>
        <!-- Stubble / Goatee beard -->
        <path d="M -10,-12 C -5,-8 5,-8 10,-12 C 12,-4 0,-1 -10,-12 Z" fill="#78350f" opacity="0.75"/>

        <!-- Eyes -->
        <circle cx="-7" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="7" cy="-22" r="2.5" fill="#0f172a"/>
        <line x1="-12" y1="-27" x2="-3" y2="-26" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        <line x1="3" y1="-26" x2="12" y2="-27" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>

        <!-- Nose -->
        <path d="M 0,-21 L 2,-16 L -1,-15" fill="none" stroke="#d97706" stroke-width="1.4" stroke-linecap="round"/>

        <!-- Mouth (Mouth flaps if speaking) -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4.5" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : (pose === 'shrug' ? `
          <!-- Awkward crooked smile from the famous porch interview -->
          <path d="M -6,-10 Q 0,-8 7,-12" fill="none" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        ` : `
          <line x1="-6" y1="-9" x2="6" y2="-9" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        `)}
      </g>
    </g>
  `;
}

/**
 * 2. Officer Scott Coonrod (Frederick Police Department)
 */
export function getOfficerCoonrodMarkup(
  x = 0, y = 0, scale = 1,
  pose: 'stand' | 'investigate' | 'radio' = 'stand',
  speaking = false,
  mouthOpen = 0
): string {
  const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;

  let armLeft = '<path d="M -24,14 L -28,52" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/><circle cx="-28" cy="54" r="6" fill="#fed7aa"/>';
  let armRight = '<path d="M 24,14 L 28,52" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/><circle cx="28" cy="54" r="6" fill="#fed7aa"/>';

  if (pose === 'investigate') {
    // Pointing / holding flashlight
    armRight = `
      <path d="M 24,14 L 48,28" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
      <circle cx="50" cy="28" r="6" fill="#fed7aa"/>
      <!-- Flashlight beam -->
      <rect x="46" y="24" width="16" height="8" rx="2" fill="#334155"/>
      <polygon points="62,24 160,-10 160,70 62,32" fill="rgba(254,240,138,0.3)"/>
    `;
  } else if (pose === 'radio') {
    // Hand at shoulder radio
    armRight = `
      <path d="M 24,14 L 18,-6" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
      <circle cx="18" cy="-6" r="6" fill="#fed7aa"/>
    `;
  }

  return `
    <g class="char-officer-coonrod" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="34" ry="7" fill="rgba(0,0,0,0.35)" filter="blur(2px)"/>

      <!-- Dark Navy Duty Pants -->
      <path d="M -13,58 L -13,114" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
      <path d="M 13,58 L 13,114" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
      <rect x="-21" y="112" width="18" height="10" rx="3" fill="#020617"/>
      <rect x="5" y="112" width="18" height="10" rx="3" fill="#020617"/>

      <!-- Navy Blue Uniform Shirt -->
      <path d="M -24,12 L 24,12 L 20,58 L -20,58 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
      
      <!-- Gold Police Shield Badge on Chest -->
      <polygon points="-12,22 -6,20 0,22 -6,32" fill="#fbbf24" stroke="#d97706" stroke-width="1"/>
      <!-- Police Nameplate -->
      <rect x="4" y="24" width="15" height="5" rx="1" fill="#cbd5e1"/>

      <!-- Body Camera (Axon Body 2) on Center Chest with blinking red LED -->
      <rect x="-5" y="32" width="10" height="12" rx="2" fill="#1e293b" stroke="#475569" stroke-width="1"/>
      <circle cx="0" cy="36" r="2.5" fill="#ef4444">
        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
      </circle>

      <!-- Duty Belt with Holster & Radio -->
      <rect x="-22" y="54" width="44" height="8" rx="2" fill="#020617" stroke="#334155" stroke-width="1.5"/>
      <rect x="-3" y="54" width="6" height="8" rx="1" fill="#fbbf24"/>
      <!-- Radio on Left Shoulder -->
      <rect x="-20" y="4" width="8" height="14" rx="2" fill="#020617"/>
      <line x1="-16" y1="4" x2="-16" y2="-8" stroke="#020617" stroke-width="2"/>

      <!-- Arms -->
      ${armLeft}
      ${armRight}

      <!-- Head with Police Officer Cap -->
      <g>
        <circle cx="0" cy="-22" r="19" fill="#fed7aa"/>
        <!-- Eyes -->
        <circle cx="-6" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="6" cy="-22" r="2.5" fill="#0f172a"/>
        <!-- Serious Eyebrows -->
        <line x1="-11" y1="-27" x2="-2" y2="-25" stroke="#451a03" stroke-width="2"/>
        <line x1="2" y1="-25" x2="11" y2="-27" stroke="#451a03" stroke-width="2"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4.5" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-5" y1="-9" x2="5" y2="-9" stroke="#451a03" stroke-width="2"/>
        `}

        <!-- Peaked Police Cap -->
        <path d="M -22,-25 Q 0,-44 22,-25 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
        <rect x="-24" y="-27" width="48" height="6" rx="2" fill="#020617"/>
        <!-- Gold Star Badge on Cap -->
        <polygon points="0,-36 3,-30 8,-30 4,-26 6,-20 0,-24 -6,-20 -4,-26 -8,-30 -3,-30" fill="#fbbf24"/>
      </g>
    </g>
  `;
}

/**
 * 3. Neighbor Nate (Nathaniel Trinastich)
 */
export function getNeighborNateMarkup(
  x = 0, y = 0, scale = 1,
  pose: 'watch' | 'whisper' = 'watch',
  speaking = false,
  mouthOpen = 0
): string {
  const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;

  let armLeft = '<path d="M -22,14 L -26,52" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/><circle cx="-26" cy="54" r="6" fill="#fed7aa"/>';
  let armRight = '<path d="M 22,14 L 26,52" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/><circle cx="26" cy="54" r="6" fill="#fed7aa"/>';

  if (pose === 'whisper') {
    // Hand shielding mouth whispering to officer
    armRight = `
      <path d="M 22,14 L 6,-6" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
      <circle cx="6" cy="-6" r="6" fill="#fed7aa"/>
    `;
  }

  return `
    <g class="char-neighbor-nate" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="30" ry="7" fill="rgba(0,0,0,0.3)" filter="blur(2px)"/>

      <!-- Pants -->
      <path d="M -11,55 L -11,112" stroke="#334155" stroke-width="12" stroke-linecap="round"/>
      <path d="M 11,55 L 11,112" stroke="#334155" stroke-width="12" stroke-linecap="round"/>
      <rect x="-17" y="110" width="14" height="10" rx="3" fill="#1e293b"/>
      <rect x="5" y="110" width="14" height="10" rx="3" fill="#1e293b"/>

      <!-- Casual Gray Hoodie / Long-sleeve -->
      <path d="M -22,12 L 22,12 L 18,56 L -18,56 Z" fill="#475569" stroke="#334155" stroke-width="2"/>

      <!-- Arms -->
      ${armLeft}
      ${armRight}

      <!-- Head with Glasses -->
      <g>
        <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
        <!-- Brown Hair -->
        <path d="M -18,-24 C -18,-40 18,-40 18,-24 Z" fill="#78350f"/>
        
        <!-- Glasses Wireframe -->
        <rect x="-14" y="-27" width="11" height="9" rx="2" fill="none" stroke="#020617" stroke-width="1.8"/>
        <rect x="3" y="-27" width="11" height="9" rx="2" fill="none" stroke="#020617" stroke-width="1.8"/>
        <line x1="-3" y1="-22" x2="3" y2="-22" stroke="#020617" stroke-width="1.8"/>

        <!-- Eyes behind glasses -->
        <circle cx="-8.5" cy="-22.5" r="2" fill="#0f172a"/>
        <circle cx="8.5" cy="-22.5" r="2" fill="#0f172a"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-5" y1="-9" x2="5" y2="-9" stroke="#451a03" stroke-width="1.8"/>
        `}
      </g>
    </g>
  `;
}

/**
 * 4. CBI Special Agent Tammy Lee (Polygraph Examiner)
 */
export function getAgentTammyLeeMarkup(
  x = 0, y = 0, scale = 1,
  pose: 'sit' | 'leanIn' = 'sit',
  speaking = false,
  mouthOpen = 0
): string {
  const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;

  return `
    <g class="char-agent-tammy" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="30" ry="7" fill="rgba(0,0,0,0.3)" filter="blur(2px)"/>

      <!-- Professional Dark Slacks -->
      <path d="M -11,55 L -11,112" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>
      <path d="M 11,55 L 11,112" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>
      <rect x="-17" y="110" width="14" height="10" rx="3" fill="#020617"/>
      <rect x="5" y="110" width="14" height="10" rx="3" fill="#020617"/>

      <!-- FBI/CBI Blazer Jacket -->
      <path d="M -22,12 L 22,12 L 18,56 L -18,56 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <polygon points="0,12 -12,32 0,42 12,32" fill="#f8fafc"/>
      <circle cx="-12" cy="46" r="3" fill="#fbbf24"/> <!-- Gold CBI badge on waist -->

      <!-- Arms resting on table / holding pen -->
      <path d="M -22,14 L -8,48 L 10,48" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/>
      <circle cx="12" cy="48" r="5" fill="#fed7aa"/>
      <line x1="8" y1="44" x2="18" y2="44" stroke="#38bdf8" stroke-width="2"/> <!-- Pen -->

      <!-- Head & Blonde/Brown Hair -->
      <g transform="${pose === 'leanIn' ? 'translate(4, 2) rotate(6)' : ''}">
        <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
        <!-- Professional Hair Cut -->
        <path d="M -18,-24 C -18,-42 18,-42 18,-24 C 20,-10 18,2 14,8 C 14,-15 -14,-15 -14,8 C -18,2 -20,-10 -18,-24 Z" fill="#b45309"/>

        <!-- Calm, penetrating eyes -->
        <circle cx="-6" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="6" cy="-22" r="2.5" fill="#0f172a"/>
        <line x1="-10" y1="-26" x2="-2" y2="-25" stroke="#78350f" stroke-width="1.8"/>
        <line x1="2" y1="-25" x2="10" y2="-26" stroke="#78350f" stroke-width="1.8"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-5" y1="-9" x2="5" y2="-9" stroke="#451a03" stroke-width="1.8"/>
        `}
      </g>
    </g>
  `;
}

/**
 * 5. Judge Marcelo Kopcow (Weld County District Court)
 */
export function getJudgeKopcowMarkup(
  x = 0, y = 0, scale = 1,
  speaking = false,
  mouthOpen = 0
): string {
  const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;

  return `
    <g class="char-judge-kopcow" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Black Judicial Robes -->
      <path d="M -26,12 L 26,12 L 32,85 L -32,85 Z" fill="#0f172a" stroke="#020617" stroke-width="2"/>
      <polygon points="0,12 -8,28 0,35 8,28" fill="#f8fafc"/> <!-- White judicial collar -->

      <!-- Hands on Gavel -->
      <circle cx="-6" cy="45" r="5" fill="#fed7aa"/>
      <circle cx="6" cy="45" r="5" fill="#fed7aa"/>
      <line x1="-12" y1="42" x2="14" y2="42" stroke="#78350f" stroke-width="4"/>
      <rect x="12" y="36" width="12" height="14" rx="2" fill="#451a03"/> <!-- Gavel head -->

      <!-- Head with Silver / Gray Hair -->
      <g>
        <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
        <!-- Silver Hair -->
        <path d="M -18,-24 C -18,-42 18,-42 18,-24 Z" fill="#94a3b8"/>

        <!-- Serious Judicial Eyes -->
        <circle cx="-6" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="6" cy="-22" r="2.5" fill="#0f172a"/>
        <line x1="-10" y1="-26" x2="-2" y2="-25" stroke="#475569" stroke-width="2"/>
        <line x1="2" y1="-25" x2="10" y2="-26" stroke="#475569" stroke-width="2"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4.5" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-6" y1="-9" x2="6" y2="-9" stroke="#451a03" stroke-width="2"/>
        `}
      </g>
    </g>
  `;
}

