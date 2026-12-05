// ============================================================================
// HIERARCHICAL SKELETAL RIG — MAKE CHARACTER (PHASE D)
// Ported from reference/camp-scene.html with articulated FK skeleton,
// facial features (eyes, blush, smile), and dynamic eye blinking/squinting.
// ============================================================================

export interface Pose {
  x: number;
  y: number;
  facing: number;       // Direction facing: 1 (right) or -1 (left)
  walkPhase: number;    // Sine wave walk cycle phase
  walkAmp: number;      // Walk amplitude / stride intensity
  armL: number;         // Left arm swing / angle offset
  armR: number;         // Right arm swing / angle offset
  elbowR: number;       // Right elbow bend angle
  headTilt: number;     // Head tilt rotation
  look: number;         // Eye gaze offset (vertical direction)
  time?: number;        // Animation time in seconds (for blinking & bounce)
  t?: number;           // Alias for time
  [key: string]: any;
}

export interface CharacterOptions {
  shirt?: string;
  pants?: string;
  skin?: string;
  pack?: string;
  scarf?: string;
  hat?: number;         // 0: no hat, 1: beanie with pom-pom, 2: brim hat
  hc?: string;          // Hat main color
  hb?: string;          // Hat brim / secondary color
  off?: number;         // Blink / motion phase offset
  strokeWidth?: number;
  scale?: number;
}

export interface CharacterController {
  root: SVGGElement;
  torsoGroup: SVGGElement;
  headGroup: SVGGElement;
  eyes: SVGElement[];
  set: (pose: Pose) => void;
  destroy?: () => void;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

export function createSvgElement<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
  parent?: SVGElement | Element | null
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }
  if (parent) {
    if ('node' in (parent as any) && (parent as any).node instanceof Element) {
      (parent as any).node.appendChild(el);
    } else {
      parent.appendChild(el);
    }
  }
  return el;
}

export function setTransform(el: SVGElement, transform: string): void {
  el.setAttribute('transform', transform);
}

/**
 * Creates an articulated 2-bone FK limb with upper and lower segments.
 * Segments are strictly parented so joints NEVER detach during motion.
 */
export function limb(
  parent: SVGElement | Element,
  x: number,
  y: number,
  l1: number,
  l2: number,
  width: number,
  color: string,
  end?: (group: SVGGElement, length: number) => void
): (a1: number, a2: number) => void {
  const baseGroup = createSvgElement('g', { transform: `translate(${x} ${y})` }, parent) as SVGGElement;
  const upperLimb = createSvgElement('g', {}, baseGroup) as SVGGElement;

  createSvgElement(
    'line',
    {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: l1,
      stroke: color,
      'stroke-width': width,
      'stroke-linecap': 'round',
    },
    upperLimb
  );

  const lowerLimb = createSvgElement('g', {}, upperLimb) as SVGGElement;
  createSvgElement(
    'line',
    {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: l2,
      stroke: color,
      'stroke-width': width * 0.92,
      'stroke-linecap': 'round',
    },
    lowerLimb
  );

  if (end) {
    end(lowerLimb, l2);
  }

  return (a1: number, a2: number) => {
    setTransform(upperLimb, `rotate(${-a1})`);
    setTransform(lowerLimb, `translate(0 ${l1}) rotate(${-a2})`);
  };
}

/**
 * Builds a complete skeletal Stickman character with articulated limbs,
 * expressive face (eyes, blush, smile), and dynamic eye blinking/squinting.
 */
export function char(
  parent: SVGElement | Element,
  options: CharacterOptions = {}
): CharacterController {
  const shirtColor = options.shirt || '#2563eb';
  const pantsColor = options.pants || '#1e293b';
  const skinColor = options.skin || '#fde047';
  const offset = options.off ?? 0;

  const root = createSvgElement('g', { class: 'stickman-rig-root', 'data-type': 'stickman-char' }, parent) as SVGGElement;

  // 1. Legs (articulated via limb: hips at -7 and 7)
  const legs = [-7, 7].map((x) =>
    limb(root, x, 0, 34, 34, 12, pantsColor, (g, L) => {
      createSvgElement(
        'ellipse',
        { cx: 7, cy: L + 2, rx: 11, ry: 5.5, fill: '#14101c' },
        g
      );
    })
  );

  // 2. Torso group Q
  const torsoGroup = createSvgElement('g', { class: 'stickman-torso' }, root) as SVGGElement;

  if (options.pack) {
    createSvgElement(
      'rect',
      { x: -27, y: -64, width: 15, height: 42, rx: 6, fill: options.pack },
      torsoGroup
    );
  }

  // Torso body line
  createSvgElement(
    'line',
    {
      x1: 0,
      y1: -2,
      x2: 0,
      y2: -56,
      stroke: shirtColor,
      'stroke-width': 26,
      'stroke-linecap': 'round',
    },
    torsoGroup
  );

  // Belt / waist line
  createSvgElement(
    'line',
    {
      x1: -13,
      x2: 13,
      y1: -3,
      y2: -3,
      stroke: '#111827',
      'stroke-width': 5,
    },
    torsoGroup
  );

  // Scarf (optional)
  if (options.scarf) {
    createSvgElement(
      'path',
      {
        d: 'M-15 -60Q0 -49 15 -60',
        stroke: options.scarf,
        'stroke-width': 9,
        fill: 'none',
        'stroke-linecap': 'round',
      },
      torsoGroup
    );
    createSvgElement(
      'path',
      {
        d: 'M9 -55Q18 -44 11 -30',
        stroke: options.scarf,
        'stroke-width': 7,
        fill: 'none',
        'stroke-linecap': 'round',
      },
      torsoGroup
    );
  }

  // 3. Arms (articulated via limb: shoulders at -12 and 12)
  const hand = (g: SVGGElement, L: number) => {
    createSvgElement('circle', { cx: 0, cy: L + 3, r: 6, fill: skinColor }, g);
  };

  const aL = limb(torsoGroup, -12, -50, 28, 26, 9.5, shirtColor, hand);
  const aR = limb(torsoGroup, 12, -50, 28, 26, 9.5, shirtColor, hand);

  // 4. Head & Face (articulated via headGroup, centered around head pivot)
  const headGroup = createSvgElement('g', { class: 'stickman-head' }, torsoGroup) as SVGGElement;

  // Head circle
  createSvgElement('circle', { cx: 0, cy: 0, r: 19, fill: skinColor, stroke: '#1e293b', 'stroke-width': 2 }, headGroup);

  // Eyes (for gazing and blinking with specular glint)
  const eyes = [3, 12].map((x) => {
    const eye = createSvgElement('ellipse', { cx: x, cy: -2, rx: 2.5, ry: 3.3, fill: '#1a1423' }, headGroup);
    createSvgElement('circle', { cx: x - 0.8, cy: -3.2, r: 0.9, fill: '#ffffff', opacity: 0.95 }, headGroup);
    return eye;
  });

  // Cheek blush
  createSvgElement('circle', { cx: 15, cy: 6, r: 3.4, fill: '#ff8a8a', opacity: 0.4 }, headGroup);

  // Smile / mouth
  createSvgElement(
    'path',
    {
      d: 'M4 7Q9.5 12.5 15 7',
      stroke: '#7a3a3a',
      'stroke-width': 2,
      fill: 'none',
      'stroke-linecap': 'round',
    },
    headGroup
  );

  // Hats (optional)
  if (options.hat === 1) {
    createSvgElement('path', { d: 'M-20 -6Q-20 -32 0 -32Q20 -32 20 -6Z', fill: options.hc || '#d9604b' }, headGroup);
    createSvgElement('rect', { x: -21, y: -13, width: 42, height: 8, rx: 4, fill: options.hb || '#f3d6a2' }, headGroup);
    createSvgElement('circle', { cx: 0, cy: -33, r: 5, fill: options.hb || '#f3d6a2' }, headGroup);
  } else if (options.hat === 2) {
    createSvgElement('ellipse', { cx: 0, cy: -12, rx: 27, ry: 5.5, fill: options.hb || '#2a1d12' }, headGroup);
    createSvgElement('path', { d: 'M-15 -12L-12 -31Q0 -36 12 -31L15 -12Z', fill: options.hc || '#7b5334' }, headGroup);
    createSvgElement('rect', { x: -15, y: -19, width: 30, height: 5, fill: options.hb || '#2a1d12' }, headGroup);
  }

  // 5. Pose solver method
  return {
    root,
    torsoGroup,
    headGroup,
    eyes,
    set(pose: Pose) {
      const s1 = Math.sin(pose.walkPhase);
      const m = pose.walkAmp;
      const c1 = Math.cos(pose.walkPhase);
      const timeVal = pose.time ?? pose.t ?? (pose.walkPhase * 0.5);
      const bl = ((timeVal + offset) % 3.6) < 0.13; // Dynamic eye squinting/blinking

      // Root position and facing scale
      setTransform(root, `translate(${pose.x} ${pose.y}) scale(${pose.facing * 0.95} 0.95)`);

      // Legs FK
      legs[0](s1 * 28 * m - 3, -Math.max(0, c1) * 42 * m);
      legs[1](-s1 * 28 * m + 3, -Math.max(0, -c1) * 42 * m);

      // Torso bounce and lean
      setTransform(torsoGroup, `translate(0 ${Math.sin(timeVal * 2.1 + offset) * 1.2}) rotate(${5 * m})`);

      // Arms FK
      aL(-s1 * 24 * m - 5 + pose.armL, 10);
      aR(s1 * 24 * m + 5 + pose.armR, 10 + pose.elbowR);

      // Head tilt (pivot at 0, 19)
      setTransform(headGroup, `translate(0 -80) rotate(${-pose.headTilt} 0 19)`);

      // Eyes gaze & blinking
      eyes.forEach((eye) => {
        eye.setAttribute('ry', String(bl ? 0.4 : 3.2));
        eye.setAttribute('cy', String(-2 - pose.look * 2));
      });
    },
    destroy() {
      root.remove();
    },
  };
}

export const makeCharacter = char;
