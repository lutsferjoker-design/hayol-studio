// ============================================================
// RULE-BASED PROMPT PARSER (No LLM required)
//
// Algorithm:
// 1. Tokenize & normalize the prompt into words and n-grams.
// 2. Scan for quantity words adjacent to concept nouns.
// 3. Detect location phrases (foreground / background / right / left).
// 4. Extract characters, expressions, poses, props, environment, background.
// 5. Build a SceneIntent.
// ============================================================

import { SYNONYM_DICTIONARY, SynonymEntry } from './dictionary';
import { SceneIntent, CharacterIntent, GroupIntent, ObjectIntent, DepthHint } from './sceneIntent';
import { normalizeLocation } from './locationNormalizer';
import { getBackgroundForCharacter } from '../backgrounds/backgroundRegistry';

// ── HELPERS ────────────────────────────────────────────────

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ʻʼ‘’`´']/g, '')
    .replace(/[,;.!?]+/g, ' | ')
    .replace(/[():]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeSynonym(text: string): string {
  return text.toLowerCase().replace(/[ʻʼ‘’`´']/g, '').replace(/\s+/g, ' ').trim();
}

function getClauseBounds(tokens: string[], index: number): { start: number; end: number } {
  let start = index;
  let end = index + 1;
  while (start > 0 && tokens[start - 1] !== '|') start--;
  while (end < tokens.length && tokens[end] !== '|') end++;
  return { start, end };
}

/** Build a fast lookup map: word → entries (could be multiple types) */
function buildLookup(): Map<string, SynonymEntry[]> {
  const map = new Map<string, SynonymEntry[]>();
  for (const entry of SYNONYM_DICTIONARY) {
    for (const syn of entry.synonyms) {
      const k = normalizeSynonym(syn);
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(entry);
    }
  }
  return map;
}

const LOOKUP = buildLookup();

/** Try to match longest n-gram first (up to 4 words) then shorter */
function matchNgrams(tokens: string[], startIdx: number): { entry: SynonymEntry; length: number } | null {
  for (let len = Math.min(4, tokens.length - startIdx); len >= 1; len--) {
    const phraseTokens = tokens.slice(startIdx, startIdx + len);
    if (phraseTokens.includes('|')) continue;
    const phrase = phraseTokens.join(' ');
    const entries = LOOKUP.get(phrase);
    if (entries && entries.length > 0) {
      // Prefer non-quantity, non-location types
      const best = entries.find(e => e.type !== 'quantity' && e.type !== 'location') || entries[0];
      return { entry: best, length: len };
    }
  }
  return null;
}

/** Parse a number word near an entity. Returns integer or default. */
function parseQuantityBefore(tokens: string[], idx: number): number {
  const { start } = getClauseBounds(tokens, idx);
  // Look up to 3 tokens before the current match
  for (let back = 1; back <= 3; back++) {
    const ti = idx - back;
    if (ti < start) break;
    const entries = LOOKUP.get(tokens[ti]);
    if (entries) {
      const qEntry = entries.find(e => e.type === 'quantity');
      if (qEntry) return parseInt(qEntry.canonical, 10) || 1;
    }
    // Direct integer
    const n = parseInt(tokens[ti], 10);
    if (!isNaN(n) && n > 0) return n;
  }
  return 1;
}

/** Look for location hints in a window around a token index */
function parseLocationAround(tokens: string[], idx: number, windowSize = 6): DepthHint {
  const bounds = getClauseBounds(tokens, idx);
  const start = Math.max(bounds.start, idx - windowSize);
  const end = Math.min(bounds.end, idx + windowSize + 1);
  let best: { location: DepthHint; distance: number; length: number } | undefined;

  for (let i = start; i < end; i++) {
    for (let len = Math.min(3, end - i); len >= 1; len--) {
      const phraseTokens = tokens.slice(i, i + len);
      if (phraseTokens.includes('|')) continue;
      const phrase = phraseTokens.join(' ');
      const entries = LOOKUP.get(phrase);
      if (entries) {
        const locEntry = entries.find(e => e.type === 'location');
        if (locEntry) {
          const distance = Math.abs(i + (len - 1) / 2 - idx);
          if (!best || distance < best.distance || (distance === best.distance && len > best.length)) {
            best = { location: locEntry.canonical as DepthHint, distance, length: len };
          }
        }
      }
    }
  }
  return best?.location ?? 'midground';
}

/** Look for pose near an entity */
function parsePoseAround(tokens: string[], idx: number, windowSize = 8): string {
  const bounds = getClauseBounds(tokens, idx);
  const start = Math.max(bounds.start, idx - windowSize);
  const end = Math.min(bounds.end, idx + windowSize + 1);

  for (let i = start; i < end; i++) {
    for (let len = Math.min(4, end - i); len >= 1; len--) {
      const phraseTokens = tokens.slice(i, i + len);
      if (phraseTokens.includes('|')) continue;
      const phrase = phraseTokens.join(' ');
      const entries = LOOKUP.get(phrase);
      if (entries) {
        const poseEntry = entries.find(e => e.type === 'pose');
        if (poseEntry) return poseEntry.canonical;
      }
    }
  }
  return 'stand';
}

/** Look for expression near an entity */
function parseExpressionAround(tokens: string[], idx: number, windowSize = 8): string {
  const bounds = getClauseBounds(tokens, idx);
  const start = Math.max(bounds.start, idx - windowSize);
  const end = Math.min(bounds.end, idx + windowSize + 1);

  for (let i = start; i < end; i++) {
    for (let len = Math.min(4, end - i); len >= 1; len--) {
      const phraseTokens = tokens.slice(i, i + len);
      if (phraseTokens.includes('|')) continue;
      const phrase = phraseTokens.join(' ');
      const entries = LOOKUP.get(phrase);
      if (entries) {
        const exprEntry = entries.find(e => e.type === 'expression');
        if (exprEntry) return exprEntry.canonical;
      }
    }
  }
  return 'neutral';
}

/** Look for prop near an entity */
function parsePropAround(tokens: string[], idx: number, windowSize = 10): string | undefined {
  const bounds = getClauseBounds(tokens, idx);
  const start = Math.max(bounds.start, idx - windowSize);
  const end = Math.min(bounds.end, idx + windowSize + 1);

  for (let i = start; i < end; i++) {
    for (let len = Math.min(4, end - i); len >= 1; len--) {
      const phraseTokens = tokens.slice(i, i + len);
      if (phraseTokens.includes('|')) continue;
      const phrase = phraseTokens.join(' ');
      const entries = LOOKUP.get(phrase);
      if (entries) {
        const propEntry = entries.find(e => e.type === 'prop');
        if (propEntry) return propEntry.canonical;
      }
    }
  }
  return undefined;
}

/** Detect global background from anywhere in the text */
function detectBackground(tokens: string[]): string {
  for (let i = 0; i < tokens.length; i++) {
    for (let len = Math.min(4, tokens.length - i); len >= 1; len--) {
      const phraseTokens = tokens.slice(i, i + len);
      if (phraseTokens.includes('|')) continue;
      const phrase = phraseTokens.join(' ');
      const entries = LOOKUP.get(phrase);
      if (entries) {
        const bgEntry = entries.find(e => e.type === 'background');
        if (bgEntry) return bgEntry.canonical;
      }
    }
  }

  // If no explicit background is mentioned, look for a character to provide a tailored atmospheric background
  for (const token of tokens) {
    const entries = LOOKUP.get(token);
    if (entries) {
      const charEntry = entries.find(e => e.type === 'character');
      if (charEntry) {
        const bgKey = getBackgroundForCharacter(charEntry.canonical);
        if (bgKey && bgKey !== 'white') {
          return 'bg' + bgKey.charAt(0).toUpperCase() + bgKey.slice(1);
        }
      }
    }
  }

  return 'bgWhite';
}

/** Detect visual style from prompt */
function detectStyle(tokens: string[]): string {
  for (const token of tokens) {
    const entries = LOOKUP.get(token);
    if (entries) {
      const styleEntry = entries.find(e => e.type === 'style');
      if (styleEntry) return styleEntry.canonical;
    }
  }
  return 'cartoon'; // default
}

// ── MAIN PARSER ─────────────────────────────────────────────

export interface ParseResult {
  intent: SceneIntent;
  debugLog: string[];
}

export function parsePrompt(rawPrompt: string): ParseResult {
  const debugLog: string[] = [];
  const normalized = normalize(rawPrompt);
  const tokens = normalized.split(' ').filter(t => t.length > 0);

  debugLog.push(`Normalized: "${normalized}"`);
  debugLog.push(`Tokens: [${tokens.join(', ')}]`);

  const characters: CharacterIntent[] = [];
  const groups: GroupIntent[] = [];
  const objects: ObjectIntent[] = [];
  const mentionsZombie = tokens.some((token) => LOOKUP.get(token)?.some((entry) =>
    entry.type === 'character' && entry.canonical === 'zombie'));
  const mentionsAttack = tokens.some((_, index) => {
    const match = matchNgrams(tokens, index);
    return match?.entry.type === 'pose' && match.entry.canonical === 'attackSword';
  });
  const zombieAttack = mentionsZombie && mentionsAttack;

  const background = detectBackground(tokens);
  const style = detectStyle(tokens);
  debugLog.push(`Background: ${background}, Style: ${style}`);

  // Track visited token ranges to avoid double-parsing
  const visited = new Set<number>();

  // Pass 1: Find all concept tokens
  for (let i = 0; i < tokens.length; i++) {
    if (visited.has(i) || tokens[i] === '|') continue;

    const match = matchNgrams(tokens, i);
    if (!match) continue;

    const { entry, length } = match;

    // Mark tokens as visited
    for (let vi = i; vi < i + length; vi++) visited.add(vi);

    // ── CHARACTER ──
    if (entry.type === 'character') {
      // Check if this character is being replaced (e.g. "retsir urniga joker bo'lsin")
      // In Uzbek "X o'rniga Y": X has nextToken="urniga" (X is replaced), Y has prevToken="urniga" (Y is the replacement to KEEP)
      const nextToken = tokens[i + length] || '';
      const isReplaced = /^(o['‘]?rniga|urniga|evaziga|orniga)$/i.test(nextToken);
      if (isReplaced) {
        debugLog.push(`Skipping replaced character: ${entry.canonical}`);
        continue;
      }

      const quantity = parseQuantityBefore(tokens, i);
      let expression = parseExpressionAround(tokens, i, 10) || 'neutral';
      let pose = parsePoseAround(tokens, i, 12) || 'stand';
      const prop = parsePropAround(tokens, i, 12);
      const rawLocation = parseLocationAround(tokens, i, 10) || 'foreground';
      let location = normalizeLocation(rawLocation, entry.canonical, false);
      const isZombieAttacker = zombieAttack && entry.canonical === 'zombie';
      const isAttackTarget = zombieAttack && entry.canonical === 'basic';
      if (zombieAttack && (isZombieAttacker || isAttackTarget)) {
        location = 'foreground_center';
        pose = isZombieAttacker ? 'attackSword' : 'run';
        expression = isZombieAttacker ? 'angry' : 'scared';
      }

      // Determine if king → foreground, others → location
      const isHero = characters.length === 0;

      if (quantity > 1) {
        // It's a group
        groups.push({
          type: entry.canonical,
          count: quantity,
          expression: expression === 'celebrate' ? 'happy' : expression,
          pose: pose,
          location: isHero ? 'foreground' : (location as DepthHint),
          prop,
        });
        debugLog.push(`Group: ${quantity}x ${entry.canonical}, pose=${pose}, expr=${expression}, loc=${location}`);
      } else {
        // It's a single character
        const charLocation: DepthHint = location === 'sky'
          ? 'sky'
          : isHero ? 'foreground_center' : location;

        // Determine head prop: king gets crown by default
        const headProp = entry.canonical === 'king' ? 'crown' : undefined;

        // Determine clothes: king gets robe, warrior gets armor
        let clothes: string | undefined;
        if (entry.canonical === 'king') clothes = 'kingRobe';
        else if (entry.canonical === 'warrior') clothes = 'armor';
        else if (entry.canonical === 'soldier') clothes = 'armor';
        else if (entry.canonical === 'taxi_driver') clothes = 'jacket';
        else if (entry.canonical === 'daydi') clothes = 'coat';
        else if (entry.canonical === 'noir_detective') clothes = 'coat';
        else if (entry.canonical === 'police_officer') clothes = 'uniform';
        else if (entry.canonical === 'trump') clothes = 'suit';
        else if (entry.canonical === 'scientist') clothes = 'labCoat';
        else if (entry.canonical === 'archer') clothes = 'none';

        characters.push({
          type: entry.canonical,
          expression,
          pose: pose,
          prop: prop === 'spear' ? 'spear' : prop === 'sword' ? 'sword' : prop,
          headProp,
          clothes,
          location: charLocation,
          flipX: isAttackTarget,
          id: `${entry.canonical}_${characters.length + 1}`,
        });
        debugLog.push(`Character: ${entry.canonical}, pose=${pose}, expr=${expression}, prop=${prop}, loc=${charLocation}`);
      }
    }

    // ── ENVIRONMENT OBJECT ──
    else if (entry.type === 'environment') {
      // Background-type envs: mountain, castle → don't add as scene objects (handled by background or environment layer)
      if (entry.canonical === 'mountain') {
        // Mountains are part of background → skip (already in detectBackground)
        debugLog.push(`Env (background): ${entry.canonical}`);
        continue;
      }

      const rawLocation = parseLocationAround(tokens, i, 8);
      const location = normalizeLocation(rawLocation, entry.canonical, true);
      objects.push({
        type: entry.canonical,
        location,
        id: `${entry.canonical}_${objects.length + 1}`,
      });
      debugLog.push(`Object: ${entry.canonical}, loc=${location}`);
    }

    // ── PROP (stand-alone, not attached to character) ──
    else if (entry.type === 'prop' && entry.canonical !== 'horse') {
      // Props attached to characters are handled in character pass.
      // Standalone props are rare – skip for now, character pass handles them.
    }

    // Skip quantity/location/style/expression/pose — already handled contextually
  }

  // ── POST-PROCESS: If no characters but groups, ensure the first group is moved to foreground ──
  if (characters.length === 0 && groups.length > 0) {
    const firstGroup = groups.shift()!;
    // Convert first-group-member to single hero character
    characters.push({
      type: firstGroup.type,
      expression: firstGroup.expression,
      pose: firstGroup.pose,
      location: 'foreground_center',
      prop: firstGroup.prop,
      id: `${firstGroup.type}_hero`,
    });
    // If there are remaining, put them back as a smaller group
    if (firstGroup.count > 1) {
      groups.unshift({ ...firstGroup, count: firstGroup.count - 1, location: 'midground' });
    }
  }

  // ── Castle: if mentioned, add as background-right object ──
  const castleMentioned = tokens.some(t => {
    const entries = LOOKUP.get(t);
    return entries?.some(e => e.type === 'environment' && e.canonical === 'castle');
  });
  if (castleMentioned && !objects.find(o => o.type === 'castle')) {
    const castleLoc: DepthHint = tokens.some(t => t === 'right' || t === 'right-side')
      ? 'background_right' : 'background';
    objects.push({ type: 'castle', location: castleLoc, id: 'castle_1' });
    debugLog.push(`Added castle at ${castleLoc}`);
  }

  // ── Mountain as environment object in background (for composition overlay) ──
  const mountainMentioned = tokens.some(t => {
    const entries = LOOKUP.get(t);
    return entries?.some(e => e.canonical === 'mountains' || e.canonical === 'mountain');
  });
  if (mountainMentioned && !objects.find(o => o.type === 'mountain')) {
    objects.push({ type: 'mountain', location: 'background', id: 'mountain_1' });
    debugLog.push('Added mountain env object');
  }

  const intent: SceneIntent = {
    rawPrompt,
    style,
    background,
    characters,
    groups,
    objects,
    confidence: characters.length > 0 ? 0.85 : 0.4,
    parserNotes: debugLog,
  };

  // ── Director 2.0: Detect animation clip & dialogues ──
  const lowerPrompt = rawPrompt.toLowerCase();
  if (/jang|urush|battle|ajdar|dragon|yirtqich/i.test(lowerPrompt)) {
    intent.clip = 'epic_battle';
    intent.cast = ['warrior', 'dragon'];
    intent.dialogues = [
      { from: 0.0, to: 1.2, speaker: 'warrior', text: 'Yurtimga qadam bosishingga yo‘l qo‘ymayman!' },
      { from: 2.5, to: 3.7, speaker: 'warrior', text: 'Nurli qilich zarbasini qabul qil!' },
    ];
    debugLog.push('Director 2.0 Clip: epic_battle');
  } else if (/qilich|zarba|slash|hujum|kes/i.test(lowerPrompt)) {
    intent.clip = 'heroic_slash';
    intent.cast = ['warrior'];
    intent.dialogues = [
      { from: 0.2, to: 1.5, speaker: 'warrior', text: 'Qilichim nuri yovuzlikni yoradi!' },
    ];
    debugLog.push('Director 2.0 Clip: heroic_slash');
  } else if (/nafas|breathe|sokin|tinch|dam/i.test(lowerPrompt)) {
    intent.clip = 'idle_breathe';
    intent.cast = ['warrior'];
    debugLog.push('Director 2.0 Clip: idle_breathe');
  } else if (/g‘alaba|galaba|yutdik|victory|nishonla/i.test(lowerPrompt)) {
    intent.clip = 'victory_jump';
    intent.cast = ['warrior'];
    intent.dialogues = [
      { from: 0.3, to: 1.6, speaker: 'warrior', text: 'Biz g‘alaba qozondik! Adolat tantana qildi!' },
    ];
    debugLog.push('Director 2.0 Clip: victory_jump');
  }

  return { intent, debugLog };
}
