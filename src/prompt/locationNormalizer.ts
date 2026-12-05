// ============================================================
// LOCATION NORMALIZER
// Converts raw parser location hints into valid DepthHint values.
// Handles cases where "right" or "left" alone are detected.
// ============================================================

import { DepthHint } from './sceneIntent';

/**
 * Normalizes a raw location string into a valid DepthHint.
 * 
 * Rules:
 *  - 'right' / 'left' alone → 'background_right' / 'background_left'
 *    for environment objects (castle, mountain, tree, etc.)
 *  - 'right' / 'left' for characters → 'midground' (characters don't
 *    use background_right as a placement hint)
 *  - Known DepthHint values pass through unchanged.
 *  - Unknown values default to 'midground'.
 */

const VALID_DEPTH_HINTS: Set<string> = new Set([
  'foreground', 'foreground_center', 'midground',
  'background', 'background_right', 'background_left', 'sky',
]);

// Assets that should be placed in background when location is just "right" or "left"
const BACKGROUND_ASSETS = new Set([
  'castle', 'mountain', 'tree', 'cloud', 'bush', 'grass',
  'largeRock', 'mediumRock', 'smallRock',
]);

export function normalizeLocation(
  rawLocation: string,
  assetType?: string,
  isEnvironment: boolean = false
): DepthHint {
  const loc = rawLocation.toLowerCase().trim();

  // Already a valid DepthHint
  if (VALID_DEPTH_HINTS.has(loc)) {
    return loc as DepthHint;
  }

  // Raw directional → composite
  if (loc === 'right') {
    if (isEnvironment || (assetType && BACKGROUND_ASSETS.has(assetType))) {
      return 'background_right';
    }
    return 'midground';
  }
  if (loc === 'left') {
    if (isEnvironment || (assetType && BACKGROUND_ASSETS.has(assetType))) {
      return 'background_left';
    }
    return 'midground';
  }

  // Default
  return 'midground';
}

/**
 * For environment objects, determine a sensible default depth based on asset type.
 */
export function defaultDepthForAsset(assetType: string): DepthHint {
  switch (assetType) {
    case 'mountain':
    case 'castle':
      return 'background';
    case 'cloud':
      return 'sky';
    case 'tree':
    case 'bush':
      return 'midground';
    case 'largeRock':
    case 'mediumRock':
    case 'smallRock':
    case 'grass':
      return 'foreground';
    default:
      return 'midground';
  }
}
