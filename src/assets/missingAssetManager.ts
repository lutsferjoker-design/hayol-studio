// ============================================================
// MISSING ASSET MANAGER
// Coordinates asset resolution through:
// 1. AssetMatcher (hand-coded assets)
// 2. ProceduralAssetProvider (simple procedural vector generation)
// 3. Editor Placeholder (safe fallback for complex missing assets)
// ============================================================

import { matchAsset, MatchResult } from './assetMatcher';
import { ProceduralAssetProvider } from '../procedural/proceduralAssetProvider';
import { AssetCategory } from './metadata';
import { StyleType } from '../core/types';

export interface ResolvedAsset {
  matchResult: MatchResult;
  assetId: string;
  isMissing: boolean;
  missingLabel?: string;
}

class MissingAssetManagerSystem {
  /**
   * Resolve a requested concept through Matcher -> Procedural Provider -> Missing Placeholder.
   */
  public resolveAsset(concept: string, categoryHint?: AssetCategory, style: StyleType = 'cartoon'): ResolvedAsset {
    // Step 1: Search Hand-Coded / Registered Assets via AssetMatcher
    const matchResult = matchAsset(concept, categoryHint);

    if (matchResult.status === 'matched' || matchResult.status === 'fallback') {
      if (matchResult.assetId) {
        return {
          matchResult,
          assetId: matchResult.assetId,
          isMissing: false,
        };
      }
    }

    // Step 2: Ask Procedural Provider if it can generate this simple asset
    if (ProceduralAssetProvider.canGenerate(concept, categoryHint)) {
      const generatedAsset = ProceduralAssetProvider.generate(concept, categoryHint, style);
      if (generatedAsset) {
        const generatedResult: MatchResult = {
          requested: concept,
          status: 'generated',
          assetId: generatedAsset.id,
          matchType: 'procedural',
          confidence: 0.85,
          reason: `Generated procedural vector asset "${generatedAsset.name}"`,
        };

        return {
          matchResult: generatedResult,
          assetId: generatedAsset.id,
          isMissing: false,
        };
      }
    }

    // Step 3: Complex or unsupported missing asset -> Return Missing Placeholder
    const missingId = `missing_${concept.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    const missingResult: MatchResult = {
      requested: concept,
      status: 'missing',
      assetId: missingId,
      matchType: 'none',
      confidence: 0.0,
      reason: `Missing asset "${concept}" — no renderer or procedural generator available`,
    };

    return {
      matchResult: missingResult,
      assetId: missingId,
      isMissing: true,
      missingLabel: concept,
    };
  }
}

export const MissingAssetManager = new MissingAssetManagerSystem();
