// ============================================================
// ASSET LIBRARY DATA TESTS (STEP 13)
// Lightweight TypeScript validation tests verifying:
// 1. Asset Registry ID uniqueness
// 2. Metadata category validity
// 3. Synonym dictionary canonical mapping integrity
// 4. Renderer availability & rendererId mapping
// 5. Zero duplicate registry entries
// ============================================================

import { AssetRegistry } from './registry';
import { SYNONYM_DICTIONARY } from '../prompt/dictionary';
import { CHARACTER_REGISTRY } from '../characters/characterRegistry';
import { PROP_REGISTRY } from '../props/propRegistry';
import { BACKGROUND_REGISTRY } from '../backgrounds/backgroundRegistry';

export interface TestSuiteResult {
  passed: boolean;
  totalTests: number;
  passCount: number;
  failCount: number;
  failures: string[];
  logs: string[];
}

export function runAssetLibraryTests(): TestSuiteResult {
  const logs: string[] = [];
  const failures: string[] = [];
  let totalTests = 0;
  let passCount = 0;

  function assert(condition: boolean, testName: string, errorMsg?: string) {
    totalTests++;
    if (condition) {
      passCount++;
      logs.push(`✅ PASS: ${testName}`);
    } else {
      const msg = `❌ FAIL: ${testName} - ${errorMsg || 'Assertion failed'}`;
      failures.push(msg);
      logs.push(msg);
    }
  }

  const allAssets = AssetRegistry.getAllAssets();

  // Test 1: Registered asset IDs are non-empty and unique
  const idSet = new Set<string>();
  let hasDuplicateId = false;
  allAssets.forEach((asset) => {
    if (idSet.has(asset.id)) {
      hasDuplicateId = true;
      failures.push(`Duplicate asset ID found: "${asset.id}"`);
    }
    idSet.add(asset.id);
  });
  assert(!hasDuplicateId && allAssets.length > 0, 'Unique Asset Registry IDs', `Found ${allAssets.length} assets`);

  // Test 2: Valid categories for all registered metadata
  const validCategories = new Set(['character', 'prop', 'environment', 'background', 'clothing', 'expression', 'pose']);
  let allCategoriesValid = true;
  allAssets.forEach((asset) => {
    if (!validCategories.has(asset.category)) {
      allCategoriesValid = false;
      failures.push(`Invalid category "${asset.category}" on asset "${asset.id}"`);
    }
  });
  assert(allCategoriesValid, 'Metadata Category Validity');

  // Test 3: Renderer ID resolution for available assets
  let allAvailableRenderersExist = true;
  allAssets.forEach((asset) => {
    if (asset.available) {
      const rId = asset.metadata.rendererId || asset.id;
      let rendererFound = false;

      if (asset.category === 'character') {
        rendererFound = !!CHARACTER_REGISTRY[rId];
      } else if (asset.category === 'prop' || asset.category === 'environment') {
        rendererFound = !!PROP_REGISTRY[asset.id] || !!PROP_REGISTRY[rId] || asset.metadata.isProcedural === true;
      } else if (asset.category === 'background') {
        rendererFound = !!BACKGROUND_REGISTRY[asset.id] || !!BACKGROUND_REGISTRY[rId];
      }

      if (!rendererFound) {
        allAvailableRenderersExist = false;
        failures.push(`Asset "${asset.id}" marked available=true but renderer "${rId}" not found`);
      }
    }
  });
  assert(allAvailableRenderersExist, 'Available Assets Have Valid Renderer Implementations');

  // Test 4: Synonym dictionary canonical integrity
  let allSynonymsResolve = true;
  SYNONYM_DICTIONARY.forEach((synEntry) => {
    if (synEntry.type === 'character' || synEntry.type === 'prop' || synEntry.type === 'environment' || synEntry.type === 'background') {
      const hasRegistryKey = AssetRegistry.hasAsset(synEntry.canonical);
      if (!hasRegistryKey) {
        allSynonymsResolve = false;
        failures.push(`Synonym canonical "${synEntry.canonical}" (${synEntry.type}) does not exist in AssetRegistry`);
      }
    }
  });
  assert(allSynonymsResolve, 'Synonym Dictionary Canonical Mapping Integrity');

  const passed = failures.length === 0;

  return {
    passed,
    totalTests,
    passCount,
    failCount: failures.length,
    failures,
    logs,
  };
}
