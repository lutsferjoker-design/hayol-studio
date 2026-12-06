/** Fixed local-space SVG rig. L/R denote canvas left/right in the rest pose.
 * Give every simultaneously mounted instance a unique idPrefix.
 * Animate transform attributes, preserving translate before rotate.
 * The origin is the pelvis; soles are approximately y=210, not y=0.
 */
export interface UniversalCharacterConfig {
  idPrefix: string;
  gender: 'male' | 'female';
  /** Opaque CSS hex color, or a local url(#gradientId) defined by the host SVG. */
  skinColor: string;
  hairStyle: 'short' | 'long' | 'slick' | 'curly' | 'none';
  hairColor: string;
  eyeType: 'normal' | 'serious' | 'cataract' | 'angry';
  mouthType: 'neutral' | 'smile' | 'teeth' | 'open';
  topType: 'shirt' | 'armor' | 'coat' | 'tattered' | 'suit';
  topColor: string;
  bottomType: 'pants' | 'skirt' | 'armor' | 'torn';
  bottomColor: string;
  shoesType: 'boots' | 'sneakers' | 'armor_boots' | 'barefoot';
  shoesColor: string;
  hasCape: boolean;
  capeColor: string;
  propL: 'sword' | 'shield' | 'magnifier' | 'pipe' | 'none';
  propR: 'sword' | 'shield' | 'magnifier' | 'pipe' | 'none';
}

export const UNIVERSAL_CHARACTER_DEFAULTS: Readonly<UniversalCharacterConfig> = Object.freeze({
  idPrefix: 'hero-', gender: 'male', skinColor: '#D7A07E',
  hairStyle: 'short', hairColor: '#293346', eyeType: 'normal', mouthType: 'neutral',
  topType: 'shirt', topColor: '#327E87', bottomType: 'pants', bottomColor: '#344458',
  shoesType: 'boots', shoesColor: '#493A35', hasCape: false, capeColor: '#803C4D',
  propL: 'none', propR: 'none',
});

export const UNIVERSAL_JOINTS = {
  root: [null, 0, 0], cape: ['root', 0, -115],
  legL: ['root', -16, 0], shinL: ['legL', 0, 95], footL: ['shinL', 0, 95],
  legR: ['root', 16, 0], shinR: ['legR', 0, 95], footR: ['shinR', 0, 95],
  torso: ['root', 0, 0], head: ['torso', 0, -135], jaw: ['head', 0, 0],
  hair: ['head', 0, 0], hat: ['head', 0, 0],
  armL: ['root', -24, -110], forearmL: ['armL', 0, 70], wristL: ['forearmL', 0, 70],
  armR: ['root', 24, -110], forearmR: ['armR', 0, 70], wristR: ['forearmR', 0, 70],
} as const;
export type UniversalJointName = keyof typeof UNIVERSAL_JOINTS;

/** Returns one complete, transparent SVG. No dependencies or global CSS. */
export function getUniversalCharacterMarkup(config: UniversalCharacterConfig): string {
  const c = config;
  if (!/^[A-Za-z_][A-Za-z0-9_-]*$/.test(c.idPrefix)) {
    throw new TypeError('idPrefix must begin with a letter or underscore and contain only letters, digits, _ or -.');
  }
  const choices: Record<string, readonly string[]> = {
    gender: ['male', 'female'], hairStyle: ['short', 'long', 'slick', 'curly', 'none'],
    eyeType: ['normal', 'serious', 'cataract', 'angry'], mouthType: ['neutral', 'smile', 'teeth', 'open'],
    topType: ['shirt', 'armor', 'coat', 'tattered', 'suit'], bottomType: ['pants', 'skirt', 'armor', 'torn'],
    shoesType: ['boots', 'sneakers', 'armor_boots', 'barefoot'],
    propL: ['sword', 'shield', 'magnifier', 'pipe', 'none'], propR: ['sword', 'shield', 'magnifier', 'pipe', 'none'],
  };
  for (const [key, values] of Object.entries(choices)) {
    if (!values.includes(c[key as keyof UniversalCharacterConfig] as string)) throw new TypeError(`Invalid ${key}`);
  }
  if (typeof c.hasCape !== 'boolean') throw new TypeError('hasCape must be boolean');
  const paint = (value: string): string => {
    if (!/^(?:#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|url\(#[A-Za-z_][A-Za-z0-9_-]*\))$/.test(value)) {
      throw new TypeError('Paints must be opaque #RGB/#RRGGBB or a local url(#id).');
    }
    return value;
  };
  const skin = paint(c.skinColor), top = paint(c.topColor), bottom = paint(c.bottomColor);
  const shoe = paint(c.shoesColor), hairColor = paint(c.hairColor), capeColor = paint(c.capeColor);
  const id = (name: string) => `${c.idPrefix}${name}`;
  const ink = '#202A38';
  const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const detail = (d: string, color = ink, width = 1.3) => path(d, 'none', `stroke="${color}" stroke-width="${width}"`);
  const circle = (x: number, y: number, r: number, fill: string, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const joint = (name: string, x: number, y: number, art: string) =>
    `<g id="${id(name)}" data-joint="${name}" data-pivot-x="${x}" data-pivot-y="${y}" transform="translate(${x}, ${y}) rotate(0)">${art}</g>`;
  const outline = `stroke="${ink}" stroke-width="1.5"`;
  const volume = (d: string, fill: string) => path(d, fill, outline) + path(d, `url(#${id('volume')})`);
  // Full disks on both sides of each pivot guarantee geometric coverage at all angles.
  // The inset disk hides the incoming segment's end stroke; no cutout masks are used.
  const cap = (r: number, fill: string) => circle(0, 0, r, fill, outline) + circle(0, 0, r - 1, fill);
  const end = (y: number, r: number, fill: string) => circle(0, y, r, fill);
  const metal = `url(#${id('metal')})`;

  const prop = (type: UniversalCharacterConfig['propL']): string => {
    switch (type) {
      case 'sword': return volume('M-4 -12 L-5 -96 L0 -114 L5 -96 L4 -12 Z', metal)
        + detail('M0 -100 V-16', '#F3FAFF') + volume('M-17 -12 Q0 -20 17 -12 L16 -7 Q0 -12 -16 -7 Z', '#CEAC68')
        + volume('M-3 -7 H3 V19 H-3 Z', '#60463A') + circle(0, 20, 4, '#CEAC68', outline);
      case 'shield': return volume('M-27 -39 Q0 -52 27 -39 L24 7 Q18 29 0 42 Q-18 29 -24 7 Z', metal)
        + volume('M-21 -34 Q0 -44 21 -34 L18 6 Q13 23 0 34 Q-13 23 -18 6 Z', capeColor)
        + path('M-3 -35 H3 V24 H-3 Z M-16 -10 H16 V-4 H-16 Z', '#D9BD7D') + circle(0, -7, 7, metal, outline);
      case 'magnifier': return volume('M-3 -3 H3 V30 Q0 34 -3 30 Z', '#624938')
        + circle(0, -24, 21, metal, outline) + circle(0, -24, 16, '#B9E0EA', 'fill-opacity=".7"')
        + detail('M-11 -27 Q-10 -35 -3 -36', '#FFFFFF', 3);
      case 'pipe': return volume('M-2 0 Q17 5 23 -10 L23 -20 H37 L35 -3 Q29 15 -2 6 Z', '#754C3D')
        + `<ellipse cx="30" cy="-20" rx="7" ry="3" fill="#29262E" ${outline}/>`;
      case 'none': return '';
    }
  };

  const hand = (side: 'L' | 'R'): string => {
    const sign = side === 'L' ? -1 : 1;
    const fingers = [-6, -2, 2, 6].map((x, i) => {
      const length = [9, 12, 11, 8][i];
      return joint(`finger${side}${i + 1}`, x, 17,
        cap(2.6, skin) + volume(`M-2.6 0 Q-3 4 -2.3 ${length} H2.3 Q3 4 2.6 0 Z`, skin)
        + joint(`finger${side}${i + 1}Tip`, 0, length,
          cap(2.3, skin) + volume('M-2.3 0 V5 Q0 9 2.3 5 V0 Z', skin)));
    }).join('');
    return cap(6.5, skin) + volume('M-6 -1 Q-9 5 -8 15 Q-6 21 0 22 Q8 20 8 14 L6 0 Z', skin)
      + joint(`prop${side}`, 0, 11, prop(side === 'L' ? c.propL : c.propR))
      + fingers + joint(`thumb${side}`, sign * 7, 6,
        cap(3.2, skin) + volume(`M-3 0 Q${sign * 8} 2 ${sign * 8} 7 Q${sign * 6} 12 ${sign * 3} 7 L3 2 Z`, skin))
      + detail('M-4 8 Q0 11 4 8', '#926C5C', .8);
  };

  const arm = (side: 'L' | 'R'): string => {
    const sleeveEnd = c.topType === 'shirt' ? 32 : c.topType === 'tattered' ? 24 : 70;
    const upperD = 'M-11 0 Q-15 19 -11 38 L-8 70 Q0 77 8 70 L10 42 Q15 19 11 0 Z';
    const foreD = 'M-8 0 Q-12 18 -8 38 L-6 70 Q0 75 6 70 L9 35 Q12 13 8 0 Z';
    const long = sleeveEnd === 70;
    let upper = cap(12, top) + volume(upperD, skin) + end(70, 8, skin);
    upper += volume(`M-11 0 Q-15 15 -11 ${sleeveEnd} L11 ${sleeveEnd} Q15 15 11 0 Z`, top);
    if (c.topType === 'armor') upper += volume('M-13 -5 Q0 -14 13 -5 L16 16 Q0 25 -16 16 Z', metal);
    if (c.topType === 'tattered') upper += path('M-11 17 L-9 29 L-4 23 L1 31 L6 23 L11 26 V17 Z', top);
    let fore = cap(8.5, long ? top : skin) + volume(foreD, long ? top : skin) + end(70, 6.5, skin);
    if (c.topType === 'armor') fore += volume('M-9 25 L9 25 L7 65 L-7 65 Z', metal) + detail('M-4 30 L-3 59', '#F7FCFF');
    if (long) fore += volume('M-7 60 H7 V70 H-7 Z', c.topType === 'suit' ? '#ECECE5' : top);
    return joint(`arm${side}`, side === 'L' ? -24 : 24, -110, upper
      + joint(`forearm${side}`, 0, 70, fore + joint(`wrist${side}`, 0, 70, hand(side))));
  };

  const foot = (side: 'L' | 'R'): string => {
    const s = side === 'L' ? -1 : 1;
    const fill = c.shoesType === 'barefoot' ? skin : shoe;
    const d = `M-7 -4 Q0 -9 7 -4 L9 8 Q${s * 22} 9 ${s * 23} 16 Q${s * 22} 21 ${s * 13} 21 H-9 Q-13 19 -10 12 Z`;
    let art = cap(8, fill) + volume(d, fill);
    if (c.shoesType !== 'barefoot') art += detail(`M-9 18 H${s * 19}`, '#1E2630', 3);
    if (c.shoesType === 'sneakers') art += path(`M-7 9 H8 L${s * 18} 13 L${s * 15} 17 H-8 Z`, '#EEE9DA') + detail('M-4 3 H5 M-4 7 H6');
    if (c.shoesType === 'armor_boots') art += volume(`M-6 -4 H6 L8 8 L${s * 17} 12 L${s * 13} 16 H-7 Z`, metal);
    if (c.shoesType === 'barefoot') art += detail(`M${s * 15} 13 V18 M${s * 11} 14 V19`, '#926C5C', .8);
    return joint(`foot${side}`, 0, 95, art);
  };

  const leg = (side: 'L' | 'R'): string => {
    const exposed = c.bottomType === 'skirt';
    const fill = exposed ? skin : bottom;
    let thigh = cap(15, fill) + volume('M-14 0 Q-18 27 -12 56 L-10 95 Q0 103 10 95 L13 48 Q18 23 14 0 Z', fill) + end(95, 10, fill);
    if (c.bottomType === 'armor') thigh += volume('M-12 11 L12 11 L10 63 L0 72 L-10 63 Z', metal);
    if (c.bottomType === 'torn') thigh += path('M-8 59 L5 54 L3 61 L9 65 L-6 69 L-3 63 Z', skin, outline);
    let shin = cap(10.5, fill) + volume('M-10 0 Q-15 24 -10 48 L-7 95 Q0 101 7 95 L10 48 Q15 22 10 0 Z', fill);
    if (c.shoesType === 'boots' || c.shoesType === 'armor_boots') {
      shin += volume('M-11 43 Q0 48 11 43 L8 95 Q0 101 -8 95 Z', shoe)
        + volume('M-12 40 H12 V49 H-12 Z', shoe);
    }
    if (c.bottomType === 'armor' || c.shoesType === 'armor_boots') shin += volume('M-9 15 L0 9 L9 15 L7 83 L0 91 L-7 83 Z', metal) + detail('M0 20 V78', '#F3FAFF');
    shin += end(95, 8, c.shoesType === 'barefoot' ? skin : shoe);
    return joint(`leg${side}`, side === 'L' ? -16 : 16, 0, thigh + joint(`shin${side}`, 0, 95, shin + foot(side)));
  };

  const hairShapes: Record<UniversalCharacterConfig['hairStyle'], string> = {
    none: '',
    short: 'M-26 -37 L-29 -56 L-20 -56 L-24 -66 L-10 -63 L-4 -74 L5 -66 L19 -69 L18 -61 L28 -57 L24 -35 L17 -51 L3 -48 L-4 -55 L-18 -48 Z',
    slick: 'M-26 -33 Q-35 -71 0 -71 Q36 -71 26 -32 L19 -49 Q7 -46 -14 -56 L-20 -43 Z',
    long: 'M-25 -29 Q-36 -73 0 -72 Q37 -73 26 -29 L20 -48 Q9 -47 0 -57 Q-10 -47 -20 -47 Z',
    curly: 'M-27 -34 Q-39 -41 -29 -50 Q-38 -62 -24 -65 Q-22 -77 -10 -71 Q-2 -81 8 -72 Q22 -79 26 -65 Q39 -63 30 -51 Q39 -42 26 -33 L18 -48 Q10 -42 3 -51 Q-10 -43 -18 -49 Z',
  };
  const eyes = ([-1, 1] as const).map(s => {
    const x = s * 11;
    const narrow = c.eyeType === 'serious' || c.eyeType === 'angry';
    const eyeD = `M${x - 7} -34 Q${x} ${narrow ? -38 : -42} ${x + 7} -34 Q${x} ${narrow ? -30 : -27} ${x - 7} -34 Z`;
    const pupil = c.eyeType === 'cataract' ? '#BFCED0' : '#263647';
    const brow = c.eyeType === 'angry' ? `M${x - 7} ${-45 - s * 3} L${x + 7} ${-45 + s * 3}` : `M${x - 7} -44 Q${x} -47 ${x + 7} -44`;
    return `<clipPath id="${id(`eyeClip${s}`)}">${path(eyeD, '#FFFFFF')}</clipPath>`
      + path(eyeD, '#F4F1E9', outline)
      + `<g clip-path="url(#${id(`eyeClip${s}`)})">${circle(x, -34, 3.8, pupil, 'class="pupil"')}${circle(x - 1, -35.5, 1.15, '#FFFFFF')}</g>`
      + detail(brow, hairColor, 2.8);
  }).join('');
  const mouths: Record<UniversalCharacterConfig['mouthType'], string> = {
    neutral: detail('M-7 -13 Q0 -11 7 -13', '#744B48', 1.6),
    smile: path('M-9 -15 Q0 -9 9 -15 Q0 -3 -9 -15 Z', '#633F43') + detail('M-6 -13 Q0 -10 6 -13', '#F5EDE0', 2),
    teeth: path('M-10 -16 Q0 -19 10 -16 L8 -8 Q0 -5 -8 -8 Z', '#FFF2DC', outline) + detail('M-8 -12 H8 M-3 -16 V-8 M3 -16 V-8', '#AC9183', .7),
    open: path('M-8 -15 Q0 -21 8 -15 L7 -6 Q0 0 -7 -6 Z', '#442F3A', outline) + path('M-5 -6 Q0 -10 5 -6 Q0 -2 -5 -6 Z', '#CB7B7D'),
  };
  const head = joint('head', 0, -135,
    (c.hairStyle === 'long' ? volume('M-24 -52 Q-36 -34 -32 16 L-18 22 L-12 -6 H12 L18 22 L32 16 Q36 -34 24 -52 Z', hairColor) : '')
    + volume('M-9 5 H9 L11 -18 H-11 Z', skin)
    + volume('M-24 -39 Q-34 -43 -30 -26 Q-26 -19 -22 -24 Z M24 -39 Q34 -43 30 -26 Q26 -19 22 -24 Z', skin)
    + volume(c.gender === 'female' ? 'M-24 -45 Q-25 -65 0 -66 Q25 -65 24 -45 L22 -23 Q14 -7 0 -6 Q-14 -7 -22 -23 Z' : 'M-25 -45 Q-25 -65 0 -66 Q25 -65 25 -45 L23 -22 L13 -9 Q0 -3 -13 -9 L-23 -22 Z', skin)
    + path('M-20 -27 Q-13 -23 -7 -26 L-12 -20 Z M20 -27 Q13 -23 7 -26 L12 -20 Z', '#B96D61', 'fill-opacity=".18"')
    + eyes + detail('M0 -34 L-3 -23 Q0 -20 4 -23', '#986B5C', 1)
    + joint('jaw', 0, 0, volume('M-18 -20 Q-11 -18 0 -18 Q11 -18 18 -20 L16 -10 Q0 7 -16 -10 Z', skin) + mouths[c.mouthType])
    + joint('hair', 0, 0, hairShapes[c.hairStyle] ? volume(hairShapes[c.hairStyle], hairColor) + detail('M-19 -58 Q-5 -67 13 -61', '#FFFFFF', 1) : '')
    + joint('hat', 0, 0, ''));

  const torsoD = c.gender === 'female'
    ? 'M-10 -124 Q-20 -121 -25 -110 Q-32 -90 -23 -75 Q-14 -49 -18 -30 L-29 5 Q0 20 29 5 L18 -30 Q14 -49 23 -75 Q32 -90 25 -110 Q20 -121 10 -124 Z'
    : 'M-10 -124 Q-22 -123 -27 -110 L-30 -86 Q-25 -62 -21 -37 L-27 6 Q0 19 27 6 L21 -37 Q25 -62 30 -86 L27 -110 Q22 -123 10 -124 Z';
  let torsoArt = volume('M-28 -16 Q0 -23 28 -16 L29 7 L16 22 L0 12 L-16 22 L-29 7 Z', bottom)
    + volume(torsoD, top) + volume('M-10 -132 H10 L12 -116 Q0 -103 -12 -116 Z', skin);
  if (c.topType === 'shirt' || c.topType === 'tattered') torsoArt += detail('M-14 -117 Q0 -99 14 -117', '#162D3C', 3)
    + detail('M-19 -87 Q-10 -81 -5 -84 M5 -84 Q10 -81 19 -87 M-13 -35 L-9 -47', '#FFFFFF', .8);
  if (c.topType === 'armor') torsoArt += volume('M-23 -108 L-9 -111 L0 -102 L9 -111 L23 -108 L25 -80 L17 -49 H-17 L-25 -80 Z', metal)
    + path('M0 -101 L6 -83 L0 -65 L-6 -83 Z', '#C8A35F') + detail('M-20 -77 L0 -68 L20 -77 M-18 -58 H18');
  if (c.topType === 'suit' || c.topType === 'coat') torsoArt += path('M-10 -117 L0 -63 L10 -117 Z', '#F2EDE0')
    + path('M-3 -110 H3 L5 -83 L0 -75 L-5 -83 Z', '#933D50')
    + volume('M-12 -120 L-21 -106 L-14 -96 L-20 -88 L0 -57 Z M12 -120 L21 -106 L14 -96 L20 -88 L0 -57 Z', top)
    + circle(2, -48, 1.8, '#CEB579') + circle(2, -32, 1.8, '#CEB579') + detail('M9 -88 H20', '#D5DADD', 2);
  if (c.topType === 'coat') torsoArt += volume('M-21 -39 L-32 49 L-8 44 L0 -7 L8 44 L32 49 L21 -39 Z', top) + detail('M-22 13 L-11 11 M11 11 L22 13');
  if (c.topType === 'tattered') torsoArt += path('M-26 -9 L-29 14 L-18 6 L-10 19 L0 9 L9 17 L18 5 L28 12 L26 -9 Z', top) + path('M-19 -69 L-10 -62 L-18 -58 Z', skin);
  if (c.bottomType === 'skirt') torsoArt += volume('M-25 -8 H25 L38 64 Q0 76 -38 64 Z', bottom) + detail('M-14 1 L-22 61 M0 2 V65 M14 1 L22 61', '#FFFFFF', .8);
  torsoArt += volume('M-26 -10 Q0 -5 26 -10 L26 -3 Q0 2 -26 -3 Z', '#3C3030') + volume('M-5 -10 H5 V0 H-5 Z', '#C5AB73') + path('M-2 -7 H2 V-3 H-2 Z', '#3C3030');
  const cape = c.hasCape ? volume('M-19 0 Q-34 38 -58 157 Q-30 149 -17 162 Q0 151 17 162 Q30 149 58 157 Q34 38 19 0 Q0 -10 -19 0 Z', capeColor)
    + detail('M-13 10 Q-13 74 -30 141 M13 10 Q13 74 30 141', '#202A38', 2) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-180 -250 360 500" width="360" height="500" overflow="visible" role="img" aria-labelledby="${id('title')}" data-universal-rig="1" stroke-linecap="round" stroke-linejoin="round">
<title id="${id('title')}">Modular articulated character</title>
<defs>
<linearGradient id="${id('volume')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".17"/><stop offset=".38" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#142136" stop-opacity=".25"/></linearGradient>
<linearGradient id="${id('metal')}" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#62798C"/><stop offset=".3" stop-color="#D3E1E8"/><stop offset=".5" stop-color="#A5BBC9"/><stop offset="1" stop-color="#4E6177"/></linearGradient>
</defs>${joint('root', 0, 0,
    joint('cape', 0, -115, cape) + leg('L') + leg('R') + joint('torso', 0, 0, torsoArt + head) + arm('L') + arm('R'))}</svg>`;
}

/** Sets a specified core joint without losing its required local translation. */
export function setUniversalJointAngle(svg: SVGSVGElement, prefix: string, name: UniversalJointName, degrees: number): void {
  if (!Number.isFinite(degrees)) throw new TypeError('Angle must be finite');
  const element = Array.from(svg.querySelectorAll<SVGGElement>('g[data-joint]')).find(g => g.id === `${prefix}${name}`);
  if (!element) throw new Error(`Joint not found: ${prefix}${name}`);
  const [, x, y] = UNIVERSAL_JOINTS[name];
  element.setAttribute('transform', `translate(${x}, ${y}) rotate(${degrees})`);
}
