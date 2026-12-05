// ============================================================
// SCENE INTENT RUNTIME VALIDATOR
// Validates untrusted AI responses against strict schema bounds.
// Reconstructs objects explicitly without trusting raw inputs.
// ============================================================

import { SceneIntent, CharacterIntent, GroupIntent, ObjectIntent, DepthHint } from '../prompt/sceneIntent';
import { ExpressionType } from '../core/types';
import { AssetRegistry } from '../assets/registry';
import { CLOTHES_REGISTRY } from '../clothes/clothesRegistry';
import { POSES } from '../poses/poseRegistry';
import { PROP_REGISTRY } from '../props/propRegistry';
import { parsePrompt } from '../prompt/parser';

export interface SceneIntentValidationResult {
  valid: boolean;
  errors: string[];
  intent?: SceneIntent;
}

const ALLOWED_DEPTH_HINTS: Set<DepthHint> = new Set([
  'foreground',
  'foreground_center',
  'midground',
  'background',
  'background_right',
  'background_left',
  'sky',
]);

const ALLOWED_STYLES = new Set(['clean', 'ink', 'cartoon', 'pencil', 'storybook']);
const BACKGROUND_ALIASES: Record<string, string> = {
  bgSky: 'bgGrassField',
};
const ALLOWED_EXPRESSIONS = new Set<ExpressionType>([
  'neutral',
  'happy',
  'laughing',
  'sad',
  'angry',
  'scared',
  'surprised',
  'confident',
]);

export const ALLOWED_ACTIONS = ['idle', 'walk_to', 'wave', 'point_up', 'look_up'] as const;
export type AllowedAction = (typeof ALLOWED_ACTIONS)[number];

export const SCENE_SLOTS: Record<string, number> = {
  slot_far_left: 120,
  slot_left: 360,
  slot_fire_left: 440,
  slot_center: 500,
  slot_fire_right: 580,
  slot_right: 660,
  slot_far_right: 900,
};

const ACTION_KEYWORD_MAP: Array<{ match: RegExp; action: AllowedAction }> = [
  { match: /walk|step|yur|kel|bor|move|approach|yondosh|yugur|run/i, action: 'walk_to' },
  { match: /wave|salom|silkit|greet|hi|hello|hand/i, action: 'wave' },
  { match: /point|korsat|ko['‘]?rsat|yulduz|tilak|pointer/i, action: 'point_up' },
  { match: /look|qara|osmon|oy|sky|moon|bosh/i, action: 'look_up' },
  { match: /idle|stand|tur|kut|pause|stop|rest|tinch/i, action: 'idle' },
];

/**
 * Normalizes any unknown or mistyped action string to the nearest valid action.
 */
export function normalizeActionName(rawAction: unknown): AllowedAction {
  const clean = sanitizeString(rawAction, 40).toLowerCase().trim().replace(/[-\s]+/g, '_');
  if (ALLOWED_ACTIONS.includes(clean as AllowedAction)) {
    return clean as AllowedAction;
  }

  for (const { match, action } of ACTION_KEYWORD_MAP) {
    if (match.test(clean)) {
      return action;
    }
  }

  return 'idle';
}

/**
 * Normalizes a slot value (either a slot name like "slot_fire_left" or numeric X coordinate)
 */
export function normalizeSlot(rawSlot: unknown, defaultSlot = 500): number {
  if (typeof rawSlot === 'number' && !Number.isNaN(rawSlot)) {
    return Math.max(0, Math.min(1920, rawSlot));
  }

  const str = sanitizeString(rawSlot, 50).toLowerCase().trim();
  if (SCENE_SLOTS[str] !== undefined) {
    return SCENE_SLOTS[str];
  }

  if (/far.*left|juda.*chap/i.test(str)) return SCENE_SLOTS.slot_far_left;
  if (/fire.*left|olov.*chap/i.test(str)) return SCENE_SLOTS.slot_fire_left;
  if (/fire.*right|olov.*o['‘]?ng/i.test(str)) return SCENE_SLOTS.slot_fire_right;
  if (/left|chap/i.test(str)) return SCENE_SLOTS.slot_left;
  if (/right|o['‘]?ng/i.test(str)) return SCENE_SLOTS.slot_right;
  if (/center|markaz|ortada|o['‘]?rta/i.test(str)) return SCENE_SLOTS.slot_center;

  const parsedNum = parseFloat(str);
  if (!Number.isNaN(parsedNum)) {
    return Math.max(0, Math.min(1920, parsedNum));
  }

  return defaultSlot;
}

type JsonObject = Record<string, unknown>;

function isRecord(value: unknown): value is JsonObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/** Sanitizes a string: removes HTML tags, script attempts, and limits length */
function sanitizeString(str: unknown, maxLen = 100): string {
  if (typeof str !== 'string') return '';
  // Remove HTML/script tags
  const clean = str.replace(/<[^>]*>?/g, '').trim();
  return clean.substring(0, maxLen);
}

const GENERIC_GROUP_LABELS = new Set(['group', 'groups', 'people', 'person', 'character', 'characters', 'troop', 'troops', 'army']);

export function repairLocalSceneResponse(raw: unknown, rawPrompt: string): unknown {
  if (!isRecord(raw)) return raw;

  const promptIntent = parsePrompt(rawPrompt).intent;
  const characters = Array.isArray(raw.characters) ? [...raw.characters] : raw.characters;
  let groups = Array.isArray(raw.groups) ? [...raw.groups] : raw.groups;
  let objects = Array.isArray(raw.objects) ? [...raw.objects] : undefined;
  const promptGroups = promptIntent.groups;
  let repairedGroupCount = 0;
  let repairedPropCount = 0;

  if (Array.isArray(groups)) {
    const normalizedGroups: unknown[] = [];
    groups.forEach((value, index) => {
      if (!isRecord(value)) {
        normalizedGroups.push(value);
        return;
      }
      const type = sanitizeString(value.type, 40).toLowerCase();
      const asset = AssetRegistry.getAsset(type);
      if (asset?.category === 'environment') {
        if (!Array.isArray(objects)) objects = [];
        objects.push({
          type,
          location: value.location,
          scale: value.scale,
        });
        repairedGroupCount++;
        return;
      }

      const count = Number(value.count);
      const isGenericGroup = GENERIC_GROUP_LABELS.has(type);
      const matchingGroup = promptGroups.find((group) => group.type === type) ??
        promptGroups.find((group) => group.count === count) ??
        (isGenericGroup && promptGroups.length === 1 ? promptGroups[0] : undefined);
      if (matchingGroup) {
        normalizedGroups.push({ ...value, type: matchingGroup.type, count: matchingGroup.count });
        if (type !== matchingGroup.type || count !== matchingGroup.count) repairedGroupCount++;
        return;
      }
      if (isGenericGroup) {
        repairedGroupCount++;
        return;
      }
      normalizedGroups.push(value);
    });
    groups = normalizedGroups;
  }

  if (Array.isArray(objects)) {
    objects = objects.filter((value) => {
      if (!isRecord(value)) return true;
      const type = sanitizeString(value.type, 40);
      const prop = PROP_REGISTRY[type];
      const asset = AssetRegistry.getAsset(type);
      const isCharacterProp = prop
        ? prop.category === 'hand' || prop.category === 'head'
        : asset?.category === 'prop';
      if (!isCharacterProp) return true;

      const promptCharacter = promptIntent.characters.find((character) =>
        character.prop === type || character.headProp === type);
      const promptGroup = promptGroups.find((group) => group.prop === type);
      let characterIndex = promptCharacter && Array.isArray(characters)
        ? characters.findIndex((character) => isRecord(character) && character.type === promptCharacter.type)
        : -1;
      if (
        promptCharacter &&
        characterIndex < 0 &&
        Array.isArray(characters) &&
        characters.length === 1 &&
        promptIntent.characters.length === 1
      ) {
        characterIndex = 0;
      }
      const groupIndex = promptGroup && Array.isArray(groups)
        ? groups.findIndex((group) => isRecord(group) && group.type === promptGroup.type)
        : -1;

      if (prop && characterIndex >= 0 && Array.isArray(characters)) {
        const character = characters[characterIndex];
        if (isRecord(character)) {
          characters[characterIndex] = {
            ...character,
            [prop.category === 'head' ? 'headProp' : 'prop']: type,
          };
          repairedPropCount++;
          return false;
        }
      }

      if (prop?.category === 'hand' && groupIndex >= 0 && Array.isArray(groups)) {
        const group = groups[groupIndex];
        if (isRecord(group)) {
          groups[groupIndex] = { ...group, prop: type };
          repairedPropCount++;
          return false;
        }
      }

      if (promptCharacter || promptGroup) return true;

      // Local models sometimes hallucinate props in the environment-object list.
      repairedPropCount++;
      return false;
    });
  }

  if (repairedGroupCount === 0 && repairedPropCount === 0) return raw;

  const parserNotes = Array.isArray(raw.parserNotes) ? raw.parserNotes : [];
  return {
    ...raw,
    characters,
    groups,
    objects: objects ?? raw.objects,
    parserNotes: [
      ...parserNotes,
      ...(repairedGroupCount ? ['Resolved generic group label(s) using the scene prompt.'] : []),
      ...(repairedPropCount ? ['Moved requested hand props to characters and removed misplaced props from environment objects.'] : []),
    ],
  };
}

/** Sanitize depth hint location */
function sanitizeLocation(loc: unknown, defaultLoc: DepthHint = 'midground'): DepthHint {
  const clean = sanitizeString(loc, 40) as DepthHint;
  if (ALLOWED_DEPTH_HINTS.has(clean)) {
    return clean;
  }
  return defaultLoc;
}

/** Sanitize finite numbers within range */
function sanitizeNumber(val: unknown, min: number, max: number, defaultVal: number): number {
  const num = Number(val);
  if (isNaN(num) || !isFinite(num)) return defaultVal;
  return Math.min(max, Math.max(min, num));
}

function isAvailableAsset(id: string, category: string): boolean {
  const asset = AssetRegistry.getAsset(id);
  return !!asset && asset.available && asset.category === category;
}

function readOptionalProp(record: JsonObject, key: 'prop' | 'headProp', owner: string, errors: string[]): string | undefined {
  const value = record[key];
  if (value === undefined || value === null || value === '') return undefined;
  const id = sanitizeString(value, 40);
  if (!id || !isAvailableAsset(id, 'prop') || !PROP_REGISTRY[id]) {
    errors.push(`${owner} references an unavailable prop "${id}".`);
    return undefined;
  }
  return id;
}

function readOptionalClothing(record: JsonObject, owner: string, errors: string[]): string | undefined {
  const value = record.clothes;
  if (value === undefined || value === null || value === '') return undefined;
  const id = sanitizeString(value, 40);
  if (!id || !CLOTHES_REGISTRY[id]) {
    errors.push(`${owner} references an unavailable clothing asset "${id}".`);
    return undefined;
  }
  return id;
}

/**
 * Validates untrusted model JSON and reconstructs a safe SceneIntent.
 */
export function validateSceneIntent(raw: unknown, rawPrompt: string): SceneIntentValidationResult {
  const errors: string[] = [];

  if (!isRecord(raw)) {
    return {
      valid: false,
      errors: ['Model output is not a JSON object.'],
    };
  }

  // 1. Style & Background
  const rawStyle = sanitizeString(raw.style, 30) || 'cartoon';
  if (!ALLOWED_STYLES.has(rawStyle)) errors.push(`Unsupported style "${rawStyle}".`);
  const style = ALLOWED_STYLES.has(rawStyle) ? rawStyle : 'cartoon';
  const requestedBackground = sanitizeString(raw.background || 'bgGrassField', 50) || 'bgGrassField';
  const background = BACKGROUND_ALIASES[requestedBackground] ?? requestedBackground;
  const isDirectorClip = Boolean(raw.clip);
  if (!isAvailableAsset(background, 'background') && background !== 'bloodMoonMountains' && !isDirectorClip) {
    errors.push(`Unsupported background asset "${background}".`);
  }

  // 2. Characters (Max 10)
  const characters: CharacterIntent[] = [];
  if (Array.isArray(raw.characters)) {
    raw.characters.slice(0, 10).forEach((value: unknown, idx: number) => {
      if (!isRecord(value)) {
        errors.push(`Character ${idx + 1} is not an object.`);
        return;
      }
      const type = sanitizeString(value.type, 40);
      if (!type || !isAvailableAsset(type, 'character')) {
        errors.push(`Character ${idx + 1} uses an unavailable character asset "${type}".`);
        return;
      }
      const expression = sanitizeString(value.expression || 'neutral', 30) || 'neutral';
      const pose = sanitizeString(value.pose || 'stand', 30) || 'stand';
      if (!ALLOWED_EXPRESSIONS.has(expression as ExpressionType)) {
        errors.push(`Character "${type}" uses an unsupported expression "${expression}".`);
      }
      if (!POSES[pose]) errors.push(`Character "${type}" uses an unsupported pose "${pose}".`);

      const clothes = readOptionalClothing(value, `Character "${type}"`, errors);
      const prop = readOptionalProp(value, 'prop', `Character "${type}"`, errors);
      const headProp = readOptionalProp(value, 'headProp', `Character "${type}"`, errors);
      if (value.flipX !== undefined && typeof value.flipX !== 'boolean') {
        errors.push(`Character "${type}" has an invalid flipX value.`);
      }

      characters.push({
        id: sanitizeString(value.id, 40) || `char_${idx}`,
        type,
        expression: ALLOWED_EXPRESSIONS.has(expression as ExpressionType) ? expression : 'neutral',
        pose: POSES[pose] ? pose : 'stand',
        clothes,
        prop,
        headProp,
        location: sanitizeLocation(value.location, idx === 0 ? 'foreground_center' : 'foreground'),
        flipX: typeof value.flipX === 'boolean' ? value.flipX : false,
      });
    });
  } else if (raw.characters !== undefined) {
    errors.push('Characters must be an array.');
  }

  // 3. Groups (Max 5)
  const groups: GroupIntent[] = [];
  if (Array.isArray(raw.groups)) {
    raw.groups.slice(0, 5).forEach((value: unknown, idx: number) => {
      if (!isRecord(value)) {
        errors.push(`Group ${idx + 1} is not an object.`);
        return;
      }
      const type = sanitizeString(value.type, 40);
      if (!type || !isAvailableAsset(type, 'character')) {
        errors.push(`Group ${idx + 1} uses an unavailable character asset "${type}".`);
        return;
      }
      const expression = sanitizeString(value.expression || 'happy', 30) || 'happy';
      const pose = sanitizeString(value.pose || 'celebrate', 30) || 'celebrate';
      if (!ALLOWED_EXPRESSIONS.has(expression as ExpressionType)) {
        errors.push(`Group "${type}" uses an unsupported expression "${expression}".`);
      }
      if (!POSES[pose]) errors.push(`Group "${type}" uses an unsupported pose "${pose}".`);
      const prop = readOptionalProp(value, 'prop', `Group "${type}"`, errors);

      groups.push({
        type,
        count: sanitizeNumber(value.count, 1, 30, 5),
        expression: ALLOWED_EXPRESSIONS.has(expression as ExpressionType) ? expression : 'happy',
        pose: POSES[pose] ? pose : 'celebrate',
        location: sanitizeLocation(value.location, 'midground'),
        prop,
      });
    });
  } else if (raw.groups !== undefined) {
    errors.push('Groups must be an array.');
  }

  // 4. Objects (Max 20)
  const objects: ObjectIntent[] = [];
  if (Array.isArray(raw.objects)) {
    raw.objects.slice(0, 20).forEach((value: unknown, idx: number) => {
      if (!isRecord(value)) {
        errors.push(`Object ${idx + 1} is not an object.`);
        return;
      }
      const type = sanitizeString(value.type, 40);
      if (!type || !isAvailableAsset(type, 'environment')) {
        errors.push(`Object ${idx + 1} uses an unavailable environment asset "${type}".`);
        return;
      }
      objects.push({
        id: sanitizeString(value.id, 40) || `obj_${idx}`,
        type,
        location: sanitizeLocation(value.location, 'background'),
        scale: sanitizeNumber(value.scale, 0.1, 5.0, 1.0),
      });
    });
  } else if (raw.objects !== undefined) {
    errors.push('Objects must be an array.');
  }

  // Director 2.0 fields
  const clip = sanitizeString(raw.clip, 40) ||
    (/g['‘]alaba|yutuq|quvonch/i.test(rawPrompt) ? 'victory_jump'
    : /zarba|chopmoq|qilich/i.test(rawPrompt) ? 'heroic_slash'
    : /nafas|sokin|tinch/i.test(rawPrompt) ? 'idle_breathe'
    : 'epic_battle');

  const cast: string[] = Array.isArray(raw.cast)
    ? raw.cast.map((c: unknown) => sanitizeString(c, 30)).filter(Boolean)
    : (/ajdar/i.test(rawPrompt) ? ['warrior', 'dragon'] : ['warrior']);

  const dialogues: Array<{ from: number; to: number; speaker: string; text: string }> = [];
  if (Array.isArray(raw.dialogues)) {
    raw.dialogues.slice(0, 10).forEach((d: any) => {
      if (isRecord(d)) {
        dialogues.push({
          from: sanitizeNumber(d.from, 0, 100, 0),
          to: sanitizeNumber(d.to, 0, 100, 2),
          speaker: sanitizeString(d.speaker, 30) || 'warrior',
          text: sanitizeString(d.text, 200),
        });
      }
    });
  }

  // Camp-scene Timeline (Director 3.0)
  const timeline: Array<{ t: number; actor: string; action: string; dur: number; slot?: number; target?: number }> = [];
  if (Array.isArray(raw.timeline)) {
    raw.timeline.slice(0, 30).forEach((ev: any) => {
      if (isRecord(ev)) {
        const actor = sanitizeString(ev.actor, 30) || 'actor';
        const action = normalizeActionName(ev.action);
        const t = sanitizeNumber(ev.t, 0, 300, 0);
        const dur = sanitizeNumber(ev.dur, 0.2, 60, 2.0);
        const rawSlot = ev.slot ?? ev.target;
        const slot = rawSlot !== undefined ? normalizeSlot(rawSlot) : undefined;

        timeline.push({
          t,
          actor,
          action,
          dur,
          slot,
          target: slot,
        });
      }
    });
  }

  // Captions (Director 3.0)
  const captions: Array<{ from: number; to: number; text: string; speaker?: string }> = [];
  const rawCaptions = Array.isArray(raw.captions) ? raw.captions : Array.isArray(raw.dialogues) ? raw.dialogues : [];
  if (Array.isArray(rawCaptions)) {
    rawCaptions.slice(0, 20).forEach((c: any) => {
      if (isRecord(c)) {
        captions.push({
          from: sanitizeNumber(c.from, 0, 300, 0),
          to: sanitizeNumber(c.to, 0, 300, 2.5),
          speaker: sanitizeString(c.speaker, 30) || 'narrator',
          text: sanitizeString(c.text, 300),
        });
      }
    });
  }

  // Check if at least some content exists
  if (characters.length === 0 && groups.length === 0 && objects.length === 0 && cast.length === 0 && timeline.length === 0) {
    errors.push('SceneIntent contains no valid characters, groups, environment objects, or timeline.');
  }

  const parserNotes: string[] = [];
  if (Array.isArray(raw.parserNotes)) {
    raw.parserNotes.slice(0, 5).forEach((n: unknown) => {
      const clean = sanitizeString(n, 100);
      if (clean) parserNotes.push(clean);
    });
  }

  const validatedIntent: SceneIntent = {
    rawPrompt: sanitizeString(rawPrompt || raw.rawPrompt || '', 500),
    style,
    background,
    characters,
    groups,
    objects,
    confidence: sanitizeNumber(raw.confidence, 0, 1, 1.0),
    parserNotes,
    clip,
    cast,
    dialogues: dialogues.length > 0 ? dialogues : undefined,
    timeline: timeline.length > 0 ? timeline : undefined,
    captions: captions.length > 0 ? captions : undefined,
  };

  return {
    valid: errors.length === 0,
    errors,
    intent: validatedIntent,
  };
}
