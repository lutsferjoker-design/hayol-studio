// ============================================================
// ASSET MATCHER ENGINE
// Deterministic matcher converting requested natural language concepts
// into valid asset registry entries using priority rules:
// 1. Exact ID
// 2. Exact Name
// 3. Exact Tag
// 4. Synonym (reusing SYNONYM_DICTIONARY)
// 5. Compatible Fallback
// ============================================================

import { AssetRegistry, AssetRegistryEntry } from './registry';
import { AssetCategory } from './metadata';
import { SYNONYM_DICTIONARY, SynonymEntry } from '../prompt/dictionary';

export type MatchStatus = 'matched' | 'fallback' | 'missing' | 'generated';

export type MatchType =
  | 'exact_id'
  | 'exact_name'
  | 'exact_tag'
  | 'synonym'
  | 'compatible_fallback'
  | 'procedural'
  | 'none';

export interface MatchResult {
  requested: string;
  status: MatchStatus;
  assetId?: string;
  matchType: MatchType;
  confidence: number;
  entry?: AssetRegistryEntry;
  reason?: string;
}

/** Fast lookup map built from SYNONYM_DICTIONARY */
const SYNONYM_MAP = new Map<string, SynonymEntry>();

function initializeSynonymMap() {
  SYNONYM_MAP.clear();
  for (const entry of SYNONYM_DICTIONARY) {
    for (const syn of entry.synonyms) {
      const k = syn.toLowerCase().trim();
      if (!SYNONYM_MAP.has(k)) {
        SYNONYM_MAP.set(k, entry);
      }
    }
  }
}

// Build map on module load
initializeSynonymMap();

/**
 * Match a requested concept against the AssetRegistry and Synonym Dictionary.
 */
export function matchAsset(requested: string, categoryHint?: AssetCategory): MatchResult {
  const normalized = requested.toLowerCase().trim();

  if (!normalized) {
    return {
      requested,
      status: 'missing',
      matchType: 'none',
      confidence: 0,
      reason: 'Empty request string',
    };
  }

  // ── PRIORITY 1: Exact Asset ID ──────────────────────────────
  const exactIdMatch = AssetRegistry.getAllAssets().find(
    (asset) => asset.id.toLowerCase() === normalized && asset.available
  );
  if (exactIdMatch) {
    return {
      requested,
      status: 'matched',
      assetId: exactIdMatch.id,
      matchType: 'exact_id',
      confidence: 1.0,
      entry: exactIdMatch,
      reason: `Matched exact asset ID "${exactIdMatch.id}"`,
    };
  }

  // ── PRIORITY 2: Exact Asset Name ─────────────────────────────
  const nameMatches = AssetRegistry.findAssetsByName(normalized);
  const exactNameMatch = nameMatches.find(
    (e) => e.metadata.name.toLowerCase() === normalized && e.available
  );
  if (exactNameMatch) {
    return {
      requested,
      status: 'matched',
      assetId: exactNameMatch.id,
      matchType: 'exact_name',
      confidence: 0.98,
      entry: exactNameMatch,
      reason: `Matched exact asset name "${exactNameMatch.metadata.name}"`,
    };
  }

  // ── PRIORITY 3: Exact Tag Match ──────────────────────────────
  const tagMatches = AssetRegistry.findAssetsByTag(normalized).filter((e) => e.available);
  if (tagMatches.length > 0) {
    // If category hint provided, prioritize matching category
    let best = tagMatches.find((e) => e.category === categoryHint);
    if (!best) best = tagMatches[0];

    return {
      requested,
      status: 'matched',
      assetId: best.id,
      matchType: 'exact_tag',
      confidence: 0.95,
      entry: best,
      reason: `Matched tag "${normalized}" to asset "${best.id}"`,
    };
  }

  // ── PRIORITY 4: Synonym Dictionary Match ─────────────────────
  const synonymEntry = SYNONYM_MAP.get(normalized);
  if (synonymEntry) {
    const canonicalId = synonymEntry.canonical;
    const entry = AssetRegistry.getAsset(canonicalId);
    if (entry && entry.available) {
      return {
        requested,
        status: 'matched',
        assetId: entry.id,
        matchType: 'synonym',
        confidence: 0.9,
        entry,
        reason: `Matched synonym "${requested}" → "${entry.id}"`,
      };
    }
  }

  // Check multi-word phrase or token-level synonyms (e.g. "huge boulder" -> contains "boulder")
  const tokens = normalized.split(/\s+/);
  for (const token of tokens) {
    const tokenSyn = SYNONYM_MAP.get(token);
    if (tokenSyn) {
      const entry = AssetRegistry.getAsset(tokenSyn.canonical);
      if (entry && entry.available) {
        return {
          requested,
          status: 'matched',
          assetId: entry.id,
          matchType: 'synonym',
          confidence: 0.85,
          entry,
          reason: `Matched token synonym "${token}" → "${entry.id}"`,
        };
      }
    }
  }

  // ── PRIORITY 5: Compatible Fallback ──────────────────────────
  if (categoryHint === 'character') {
    // If request contains warrior-related words (e.g. knight, guard, fighter)
    if (normalized.includes('knight') || normalized.includes('guard') || normalized.includes('fighter')) {
      const fallbackEntry = AssetRegistry.getAsset('warrior') || AssetRegistry.getAsset('basic');
      if (fallbackEntry && fallbackEntry.available) {
        return {
          requested,
          status: 'fallback',
          assetId: fallbackEntry.id,
          matchType: 'compatible_fallback',
          confidence: 0.6,
          entry: fallbackEntry,
          reason: `Fallback character "${fallbackEntry.id}" for "${requested}"`,
        };
      }
    }
  }

  // No registered hand-coded asset match found
  return {
    requested,
    status: 'missing',
    matchType: 'none',
    confidence: 0.0,
    reason: `No registered asset found for "${requested}"`,
  };
}
