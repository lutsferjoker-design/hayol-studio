// ============================================================
// LOCAL AI ASSET PROVIDER & PERSISTENCE (PHASE 4 — STEP 1, 10, 21, 22)
// Extends AssetProvider interface to manage Local AI assets,
// persistence in browser storage, dynamic registry registration,
// and AssetSpec JSON export/import.
// ============================================================

import { AssetProvider, GeneratedAsset } from '../procedural/proceduralAssetProvider';
import { AssetSpec, GeneratedAIAsset } from './assetSpec';
import { validateAssetSpec } from './assetSpecValidator';
import { renderGeneratedAssetSpec } from './assetSpecRenderer';
import { LocalAIClient } from './localAIClient';
import { AssetRegistry } from '../assets/registry';
import { PROP_REGISTRY } from '../props/propRegistry';
import { AssetMetadata } from '../assets/metadata';
import { DrawContext, StyleType } from '../core/types';

const STORAGE_KEY = 'stickman_generated_ai_assets';

class LocalAIAssetProviderManager implements AssetProvider {
  private aiAssets: Map<string, GeneratedAIAsset> = new Map();

  constructor() {
    this.restorePersistedAssets();
  }

  /** Restore persisted Local AI assets on application boot (STEP 21) */
  private restorePersistedAssets() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const list: GeneratedAIAsset[] = JSON.parse(saved);
        list.forEach((item) => {
          if (item && item.spec && item.id) {
            const validation = validateAssetSpec(item.spec);
            if (validation.valid && validation.spec) {
              this.registerAIAssetInEngine(item);
            }
          }
        });
      }
    } catch (err) {
      console.warn('[LocalAIAssetProvider] Could not restore persisted assets:', err);
    }
  }

  /** Save AI assets to browser LocalStorage */
  private savePersistedAssets() {
    try {
      const list = Array.from(this.aiAssets.values());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      console.warn('[LocalAIAssetProvider] Could not persist assets:', err);
    }
  }

  /** Register generated AI asset into AssetRegistry and PROP_REGISTRY */
  public registerAIAssetInEngine(item: GeneratedAIAsset) {
    this.aiAssets.set(item.id, item);

    const spec = item.spec;

    const metadata: AssetMetadata = {
      id: item.id,
      category: spec.category as any,
      name: spec.name,
      tags: spec.tags || [],
      width: 120,
      height: 180,
      anchor: { x: 60, y: 90 },
      defaultDepth: 'foreground',
      defaultScale: 1.0,
      isProcedural: true,
      rendererId: item.id,
    };

    // Register in AssetRegistry
    AssetRegistry.registerAsset(metadata, true, 'procedural');

    // Register vector renderer in PROP_REGISTRY
    PROP_REGISTRY[item.id] = {
      id: item.id,
      name: spec.name,
      category: 'scene',
      render: (ctx: DrawContext, pos: { x: number; y: number }, options?: any) => {
        renderGeneratedAssetSpec(ctx, spec, pos, options);
      },
    };

    this.savePersistedAssets();
  }

  public canGenerate(request: string): boolean {
    const status = LocalAIClient.getStatus();
    return status === 'connected' && !!request && request.trim().length > 0;
  }

  /** Request generation via LocalAIClient */
  public async generateViaAI(
    concept: string,
    category = 'character',
    style: StyleType = 'cartoon'
  ): Promise<GeneratedAIAsset> {
    const spec = await LocalAIClient.generateAssetSpec(concept, category, style);

    const cleanName = spec.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const uniqueId = `ai_${cleanName}_${Date.now().toString(36)}`;

    const generatedItem: GeneratedAIAsset = {
      id: uniqueId,
      name: spec.name,
      category: spec.category,
      tags: spec.tags || [concept],
      generatedBy: 'local-ai',
      spec,
      createdAt: new Date().toISOString(),
      modelUsed: LocalAIClient.getSettings().model,
    };

    return generatedItem;
  }

  /** Implement AssetProvider sync fallback interface */
  public generate(request: string): GeneratedAsset | null {
    return null; // Local AI is async, handled via generateViaAI
  }

  public getAIAssets(): GeneratedAIAsset[] {
    return Array.from(this.aiAssets.values());
  }

  /** Export generated AI asset as JSON file (STEP 22) */
  public exportAssetJSON(assetId: string) {
    const item = this.aiAssets.get(assetId);
    if (!item) return;

    const jsonStr = JSON.stringify(item, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}.asset.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /** Import generated AI asset from JSON file (STEP 22) */
  public async importAssetJSON(jsonStr: string): Promise<GeneratedAIAsset> {
    const parsed = JSON.parse(jsonStr);
    const spec = parsed.spec || parsed;

    const validation = validateAssetSpec(spec);
    if (!validation.valid || !validation.spec) {
      throw new Error(`Invalid AssetSpec JSON: ${validation.errors.join(', ')}`);
    }

    const cleanName = validation.spec.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const uniqueId = parsed.id || `ai_${cleanName}_${Date.now().toString(36)}`;

    const item: GeneratedAIAsset = {
      id: uniqueId,
      name: validation.spec.name,
      category: validation.spec.category,
      tags: validation.spec.tags || [],
      generatedBy: 'local-ai',
      spec: validation.spec,
      createdAt: parsed.createdAt || new Date().toISOString(),
      modelUsed: parsed.modelUsed || 'imported',
    };

    this.registerAIAssetInEngine(item);
    return item;
  }
}

export const LocalAIAssetProvider = new LocalAIAssetProviderManager();
