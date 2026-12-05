// ============================================================
// ASSET REGISTRY ENGINE
// Central source of truth for all reusable assets in Stickman Studio.
// Wraps ASSET_METADATA and checks actual renderer availability.
// ============================================================

import { ASSET_METADATA, AssetCategory, AssetMetadata } from './metadata';
import { CHARACTER_REGISTRY } from '../characters/characterRegistry';
import { PROP_REGISTRY } from '../props/propRegistry';
import { BACKGROUND_REGISTRY } from '../backgrounds/backgroundRegistry';

export interface AssetRegistryEntry {
  id: string;
  metadata: AssetMetadata;
  category: AssetCategory;
  available: boolean;
  rendererType: 'character' | 'prop' | 'background' | 'environment' | 'procedural';
}

class AssetRegistryManager {
  private entries: Map<string, AssetRegistryEntry> = new Map();

  constructor() {
    this.initializeFromMetadata();
  }

  /** Initialize registry automatically from master ASSET_METADATA */
  private initializeFromMetadata() {
    Object.values(ASSET_METADATA).forEach((meta) => {
      this.registerAsset(meta);
    });
  }

  /** Determine whether a renderer is actually implemented for this asset */
  private checkRendererAvailability(meta: AssetMetadata): { available: boolean; rendererType: AssetRegistryEntry['rendererType'] } {
    if (meta.isProcedural) {
      return { available: true, rendererType: 'procedural' };
    }

    switch (meta.category) {
      case 'character': {
        const hasCharRenderer = !!CHARACTER_REGISTRY[meta.rendererId];
        return { available: hasCharRenderer, rendererType: 'character' };
      }
      case 'prop': {
        const hasPropRenderer = !!PROP_REGISTRY[meta.id] || !!PROP_REGISTRY[meta.rendererId];
        return { available: hasPropRenderer, rendererType: 'prop' };
      }
      case 'environment': {
        const hasEnvRenderer = !!PROP_REGISTRY[meta.id] || !!PROP_REGISTRY[meta.rendererId];
        return { available: hasEnvRenderer, rendererType: 'environment' };
      }
      case 'background': {
        const hasBgRenderer = !!BACKGROUND_REGISTRY[meta.id] || !!BACKGROUND_REGISTRY[meta.rendererId];
        return { available: hasBgRenderer, rendererType: 'background' };
      }
      default:
        return { available: false, rendererType: 'prop' };
    }
  }

  /** Register an asset in the central registry */
  public registerAsset(
    metadata: AssetMetadata,
    explicitAvailable?: boolean,
    explicitRendererType?: AssetRegistryEntry['rendererType']
  ): AssetRegistryEntry {
    const { available, rendererType } = this.checkRendererAvailability(metadata);
    const isAvail = explicitAvailable ?? available;
    const rType = explicitRendererType ?? rendererType;

    const entry: AssetRegistryEntry = {
      id: metadata.id,
      metadata,
      category: metadata.category,
      available: isAvail,
      rendererType: rType,
    };

    this.entries.set(metadata.id, entry);
    return entry;
  }

  /** Get a registered asset by ID */
  public getAsset(id: string): AssetRegistryEntry | undefined {
    return this.entries.get(id);
  }

  /** Check if an asset is registered */
  public hasAsset(id: string): boolean {
    return this.entries.has(id);
  }

  /** Find assets by category */
  public findAssetsByCategory(category: AssetCategory): AssetRegistryEntry[] {
    return Array.from(this.entries.values()).filter((e) => e.category === category);
  }

  /** Find assets by tag (case-insensitive substring match) */
  public findAssetsByTag(tag: string): AssetRegistryEntry[] {
    const lower = tag.toLowerCase();
    return Array.from(this.entries.values()).filter((e) =>
      e.metadata.tags.some((t) => t.toLowerCase() === lower || t.toLowerCase().includes(lower))
    );
  }

  /** Find assets by name (case-insensitive) */
  public findAssetsByName(name: string): AssetRegistryEntry[] {
    const lower = name.toLowerCase();
    return Array.from(this.entries.values()).filter(
      (e) => e.metadata.name.toLowerCase() === lower || e.metadata.name.toLowerCase().includes(lower)
    );
  }

  /** Get all registered assets */
  public getAllAssets(): AssetRegistryEntry[] {
    return Array.from(this.entries.values());
  }

  /** Reset/reinitialize registry */
  public reset() {
    this.entries.clear();
    this.initializeFromMetadata();
  }
}

// Global Singleton Instance
export const AssetRegistry = new AssetRegistryManager();
