// ============================================================
// ASSET SPEC VALIDATOR (PHASE 4 — STEP 6 & 20)
// Validates untrusted AI responses against strict schema bounds.
// Prevents code injection, prototype pollution, script tags,
// unvalidated markup, or oversized primitive counts.
// ============================================================

import {
  AssetSpec,
  AssetSpecCategory,
  AssetSpecBaseType,
  AssetSpecBodyType,
  AccessoryType,
  AccessoryPlacement,
  PrimitiveShapeType,
  SpecAccessory,
  SpecClothing,
  SpecProp,
  PrimitiveSpec,
} from './assetSpec';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  spec?: AssetSpec;
}

const ALLOWED_CATEGORIES: Set<AssetSpecCategory> = new Set(['character', 'prop', 'environment', 'equipment']);
const ALLOWED_BASE_TYPES: Set<AssetSpecBaseType> = new Set(['humanoid', 'animal', 'simpleObject', 'equipment']);
const ALLOWED_BODY_TYPES: Set<AssetSpecBodyType> = new Set(['basic', 'king', 'warrior', 'scientist', 'soldier']);
const ALLOWED_ACCESSORY_TYPES: Set<AccessoryType> = new Set(['crystalSpike', 'horn', 'wing', 'gem', 'crown', 'cape']);
const ALLOWED_PLACEMENTS: Set<AccessoryPlacement> = new Set(['head', 'shoulders', 'back', 'chest', 'hands']);
const ALLOWED_PRIMITIVE_TYPES: Set<PrimitiveShapeType> = new Set(['circle', 'rect', 'roundedRect', 'line', 'polygon']);

const HEX_COLOR_REGEX = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

function isUnsafeString(str: string): boolean {
  if (typeof str !== 'string') return true;
  const lower = str.toLowerCase();
  return (
    lower.includes('<script') ||
    lower.includes('javascript:') ||
    lower.includes('eval(') ||
    lower.includes('onload') ||
    lower.includes('onerror') ||
    lower.includes('onclick') ||
    lower.includes('__proto__') ||
    lower.includes('constructor')
  );
}

function sanitizeColor(col?: string, fallback = '#38bdf8'): string {
  if (!col || typeof col !== 'string') return fallback;
  const trimmed = col.trim();
  if (HEX_COLOR_REGEX.test(trimmed)) return trimmed;
  return fallback;
}

export function validateAssetSpec(input: unknown): ValidationResult {
  const errors: string[] = [];

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, errors: ['Input is not a valid JSON object'] };
  }

  const raw = input as Record<string, any>;

  // 1. Name
  if (!raw.name || typeof raw.name !== 'string' || isUnsafeString(raw.name)) {
    errors.push('Invalid or missing asset name');
  } else if (raw.name.length > 60) {
    errors.push('Asset name exceeds maximum length (60 chars)');
  }

  // 2. Category & BaseType
  if (!ALLOWED_CATEGORIES.has(raw.category)) {
    errors.push(`Invalid category "${raw.category}". Allowed: character, prop, environment, equipment`);
  }

  if (!ALLOWED_BASE_TYPES.has(raw.baseType)) {
    errors.push(`Invalid baseType "${raw.baseType}". Allowed: humanoid, animal, simpleObject, equipment`);
  }

  // 3. Tags
  const tags: string[] = [];
  if (Array.isArray(raw.tags)) {
    raw.tags.slice(0, 10).forEach((t: any) => {
      if (typeof t === 'string' && !isUnsafeString(t)) {
        tags.push(t.substring(0, 30));
      }
    });
  }

  // 4. Character Spec Validation
  let characterSpec: AssetSpec['character'] | undefined;
  if (raw.category === 'character' || raw.character) {
    const char = raw.character || {};
    const bodyType: AssetSpecBodyType = ALLOWED_BODY_TYPES.has(char.bodyType) ? char.bodyType : 'warrior';

    const accessories: SpecAccessory[] = [];
    if (Array.isArray(char.accessories)) {
      char.accessories.slice(0, 8).forEach((acc: any) => {
        if (acc && typeof acc === 'object') {
          const accType = ALLOWED_ACCESSORY_TYPES.has(acc.type) ? acc.type : 'crystalSpike';
          const placement = ALLOWED_PLACEMENTS.has(acc.placement) ? acc.placement : 'shoulders';
          accessories.push({
            type: accType,
            placement,
            count: Math.min(6, Math.max(1, Number(acc.count) || 2)),
            color: sanitizeColor(acc.color, '#38bdf8'),
          });
        }
      });
    }

    const clothing: SpecClothing[] = [];
    if (Array.isArray(char.clothing)) {
      char.clothing.slice(0, 4).forEach((c: any) => {
        if (c && typeof c === 'object' && typeof c.type === 'string') {
          clothing.push({
            type: c.type,
            color: sanitizeColor(c.color, '#1e293b'),
          });
        }
      });
    }

    const props: SpecProp[] = [];
    if (Array.isArray(char.props)) {
      char.props.slice(0, 2).forEach((p: any) => {
        if (p && typeof p === 'object' && typeof p.type === 'string') {
          props.push({
            type: p.type,
            hand: p.hand === 'left' ? 'left' : 'right',
            color: sanitizeColor(p.color, '#94a3b8'),
          });
        }
      });
    }

    characterSpec = {
      bodyType,
      defaultPose: char.defaultPose || 'stand',
      defaultExpression: char.defaultExpression || 'confident',
      clothing,
      accessories,
      props,
    };
  }

  // 5. Primitive Object Spec Validation (Max 20 primitives)
  let primitiveObjectSpec: AssetSpec['primitiveObject'] | undefined;
  if (raw.primitiveObject && Array.isArray(raw.primitiveObject.primitives)) {
    const primitives: PrimitiveSpec[] = [];
    raw.primitiveObject.primitives.slice(0, 20).forEach((p: any) => {
      if (p && typeof p === 'object' && ALLOWED_PRIMITIVE_TYPES.has(p.type)) {
        primitives.push({
          type: p.type,
          x: Math.min(500, Math.max(-500, Number(p.x) || 0)),
          y: Math.min(500, Math.max(-500, Number(p.y) || 0)),
          width: Math.min(500, Math.max(1, Number(p.width) || 40)),
          height: Math.min(500, Math.max(1, Number(p.height) || 40)),
          radius: Math.min(200, Math.max(1, Number(p.radius) || 20)),
          stroke: sanitizeColor(p.stroke, '#000000'),
          fill: sanitizeColor(p.fill, '#38bdf8'),
        });
      }
    });

    primitiveObjectSpec = { primitives };
  }

  // 6. Palette Validation
  const rawPal = raw.palette || {};
  const palette: AssetSpec['palette'] = {
    primary: sanitizeColor(rawPal.primary, '#38bdf8'),
    secondary: sanitizeColor(rawPal.secondary, '#e2e8f0'),
    outline: sanitizeColor(rawPal.outline, '#0f172a'),
    accent: sanitizeColor(rawPal.accent, '#a855f7'),
  };

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const spec: AssetSpec = {
    name: String(raw.name).trim(),
    category: raw.category,
    baseType: raw.baseType,
    tags,
    character: characterSpec,
    primitiveObject: primitiveObjectSpec,
    palette,
  };

  return { valid: true, errors: [], spec };
}
