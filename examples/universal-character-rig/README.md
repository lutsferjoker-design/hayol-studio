# Universal SVG character rig

Dependency-free SVG generator with a fixed local-space hierarchy, 38 individual configuration choices, and an identical skeleton for male and female artwork.

## Usage

```ts
import {
  getUniversalCharacterMarkup,
  UNIVERSAL_CHARACTER_DEFAULTS,
  setUniversalJointAngle,
} from './universal-character';

const config = {
  ...UNIVERSAL_CHARACTER_DEFAULTS,
  idPrefix: 'knight-01-',
  topType: 'armor' as const,
  hasCape: true,
  propR: 'sword' as const,
};
container.innerHTML = getUniversalCharacterMarkup(config);
const svg = container.querySelector('svg')!;
setUniversalJointAngle(svg, config.idPrefix, 'armR', -55);
setUniversalJointAngle(svg, config.idPrefix, 'forearmR', -70);
```

The JavaScript module exports the same runtime functions and constants. The TypeScript file includes the full requested interface. Both return a complete SVG, including defs and accessibility title. To compose into an existing SVG, transfer the returned SVG's children, including defs; do not discard the paint definitions.

## Coordinates and transforms

- (0,0) is the hip origin. Positive Y points downward. Rest-pose soles are approximately y=211; place the root relative to your stage floor accordingly.
- All requested joint transforms are exactly `translate(x, y) rotate(0)` initially. Local offsets do not change with configuration.
- L/R mean canvas left/right in the front-facing rest pose.
- SVG paint order is cape, left leg, right leg, torso/head, left arm, right arm.
- Arms are direct root children as specified. Torso rotation does not carry the shoulders. Coordinate the arms in your controller for torso bending, or use your engine's constraints.
- Animate SVG transform attributes; avoid CSS transform-origin and transform-box overrides.
- `UNIVERSAL_JOINTS` exports the core joint parent/offset table.
- Rotation-cap geometry prevents uncovered holes at the specified limb pivots. Joint rings intentionally remain visible as illustrated contours. Arbitrary 180-degree folds can self-intersect; SVG paint order is fixed and does not perform collision handling or automatic depth sorting.
- Capes, coats, skirts, and hair are rigid artwork in this base rig; cloth deformation is the animation engine's responsibility.
- The viewBox fits the rest pose and common gestures. For full extension, a scene-level camera/viewBox should frame the posed geometry. Overflow is visible inline, but image export canvases may crop it.

## Accessory and facial animation IDs

Every ID, including paint and clipping IDs, begins with your unique `idPrefix`.

- `hair`, `hat`: fixed groups under head. The hat slot is empty intentionally, ready for caller-supplied vector artwork. For long hair, a rear silhouette is also drawn behind the face; changing hairStyle through regeneration replaces both.
- `propL`, `propR`: stable groups under wrists, local translate(0,11). All five prop selections are implemented; empty slots stay mounted.
- `fingerL1` … `fingerL4`, `fingerR1` … `fingerR4`: four independently articulated digits on each hand, each with a nested `Tip` joint, e.g. `fingerL1Tip`.
- Finger roots are x=-6,-2,2,6; y=17. Tip offsets are y=9,12,11,8 respectively.
- `thumbL`, `thumbR`: additional articulated thumb roots at (-7,6)/(7,6).
- Finger joints carry `data-pivot-x` and `data-pivot-y`; retain these translations when rotating.
- `jaw`: lower face and mouth, local (0,0). A small extra translate(0,drop) plus rotation opens the jaw. Large translations expose the intentional articulated construction.
- `circle.pupil`: two clipped pupils. Translate these within their eye clips for gaze.
- Props are drawn in front of the palm and behind fingers. Preset poses must curl fingers to grip tools; selecting a prop does not change the rest-pose rig.

## Paint and input contract

Colors accept opaque #RGB or #RRGGBB. Local `url(#gradientId)` paint references are also accepted; the caller must supply that paint server in the same SVG. Use opaque stops for body fills if uninterrupted joint coverage is required. Alpha colors, external URLs, arbitrary markup, and CSS strings are rejected. Overlays supply directional volume without parsing colors. Generated gradients and eye clips use unique prefixed IDs. No line elements, filters, fonts, external assets, dependencies, or network requests are required.

The prefix must start with a letter or underscore and use only letters, digits, underscores, and hyphens. Use a distinct prefix for each mounted character; repeated prefixes will collide. Invalid enum values, paints, and non-finite animation angles throw errors.

Changing config requires regenerating artwork; preserve and reapply your pose state afterwards. Artwork variants do not alter rig IDs or pivots.

## Validation performed

- Executed the source using Node's TypeScript stripping.
- Generated all 38 individual enum-option variants.
- Parsed each as XML; verified exact local pivots, direct parent relationships, unique IDs, two pupils, and absence of line elements/invalid numeric output.
- Rendered and visually inspected six character examples including a bent-limb pose.

No full browser-matrix or animation-engine integration test is claimed. Preview files show the actual generated vector artwork.
