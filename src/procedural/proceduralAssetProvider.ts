// ============================================================
// PROCEDURAL ASSET PROVIDER & CACHE
// Generates simple vector environment and prop assets procedurally.
// Uses an extensible AssetProvider interface ready for future AI provider.
// ============================================================

import { AssetMetadata, AssetCategory } from '../assets/metadata';
import { AssetRegistry, AssetRegistryEntry } from '../assets/registry';
import { PROP_REGISTRY } from '../props/propRegistry';
import { DrawContext, StyleType } from '../core/types';

export interface GeneratedAsset {
  id: string;
  name: string;
  category: AssetCategory;
  tags: string[];
  generatedBy: 'procedural' | 'ai';
  rendererId: string;
  metadata: AssetMetadata;
}

export interface AssetProvider {
  canGenerate(request: string, categoryHint?: string): boolean;
  generate(request: string, categoryHint?: string, style?: StyleType): GeneratedAsset | null;
}

// Simple concepts that can be generated procedurally
const GENERATABLE_MAP: Record<string, { id: string; name: string; category: AssetCategory; tags: string[] }> = {
  'wooden sign': { id: 'woodenSign', name: 'Wooden Sign', category: 'environment', tags: ['wooden sign', 'sign', 'post', 'notice'] },
  'wood sign': { id: 'woodenSign', name: 'Wooden Sign', category: 'environment', tags: ['wooden sign', 'sign'] },
  'sign': { id: 'woodenSign', name: 'Wooden Sign', category: 'environment', tags: ['wooden sign', 'sign'] },
  'crate': { id: 'crate', name: 'Crate', category: 'environment', tags: ['crate', 'box', 'wooden crate'] },
  'box': { id: 'crate', name: 'Crate', category: 'environment', tags: ['crate', 'box'] },
  'small crate': { id: 'crate', name: 'Crate', category: 'environment', tags: ['crate', 'box'] },
  'house': { id: 'house', name: 'Simple House', category: 'environment', tags: ['house', 'cottage', 'home'] },
  'simple house': { id: 'house', name: 'Simple House', category: 'environment', tags: ['house', 'cottage'] },
  'tower': { id: 'tower', name: 'Simple Tower', category: 'environment', tags: ['tower', 'watchtower'] },
  'simple tower': { id: 'tower', name: 'Simple Tower', category: 'environment', tags: ['tower'] },
  'wall': { id: 'wall', name: 'Simple Wall', category: 'environment', tags: ['wall', 'fence', 'stone wall'] },
  'simple wall': { id: 'wall', name: 'Simple Wall', category: 'environment', tags: ['wall'] },
  'flag': { id: 'flag', name: 'Flag', category: 'prop', tags: ['flag', 'banner', 'pennant'] },
  'simple sword': { id: 'sword', name: 'Simple Sword', category: 'prop', tags: ['sword'] },
  'simple spear': { id: 'spear', name: 'Simple Spear', category: 'prop', tags: ['spear'] },
  'simple table': { id: 'table', name: 'Simple Table', category: 'environment', tags: ['table'] },
  'simple chair': { id: 'chair', name: 'Simple Chair', category: 'environment', tags: ['chair'] },
};

class ProceduralAssetProviderManager implements AssetProvider {
  private cache: Map<string, GeneratedAsset> = new Map();

  /**
   * Check if request can be procedurally generated.
   * Complex characters (e.g. dragon knight) are explicitly rejected.
   */
  public canGenerate(request: string, categoryHint?: string): boolean {
    const norm = request.toLowerCase().trim();

    // Never generate complex characters procedurally
    if (categoryHint === 'character' || norm.includes('knight') || norm.includes('dragon') || norm.includes('wizard')) {
      return false;
    }

    return Object.keys(GENERATABLE_MAP).some((key) => norm === key || norm.includes(key));
  }

  /**
   * Generate a procedural vector asset and register its renderer and metadata.
   */
  public generate(request: string, categoryHint?: string, style: StyleType = 'cartoon'): GeneratedAsset | null {
    if (!this.canGenerate(request, categoryHint)) return null;

    const norm = request.toLowerCase().trim();
    const matchKey = Object.keys(GENERATABLE_MAP).find((key) => norm === key || norm.includes(key)) || 'wooden sign';
    const config = GENERATABLE_MAP[matchKey];

    const cacheKey = `generated_${config.id}_${style}`;

    // Return from cache if already generated
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    const generatedId = `generated_${config.id}_${Date.now()}`;

    const metadata: AssetMetadata = {
      id: generatedId,
      category: config.category,
      name: config.name,
      tags: config.tags,
      width: config.id === 'house' ? 200 : config.id === 'tower' ? 140 : 80,
      height: config.id === 'tower' ? 280 : 100,
      anchor: { x: 40, y: 50 },
      defaultDepth: config.category === 'environment' ? 'foreground' : 'foreground',
      defaultScale: 1.0,
      isProcedural: true,
      rendererId: generatedId,
    };

    // Register SVG rendering function into PROP_REGISTRY
    this.registerProceduralRenderer(generatedId, config.id);

    const generatedAsset: GeneratedAsset = {
      id: generatedId,
      name: config.name,
      category: config.category,
      tags: config.tags,
      generatedBy: 'procedural',
      rendererId: generatedId,
      metadata,
    };

    // Register in AssetRegistry
    AssetRegistry.registerAsset(metadata, true, 'procedural');

    // Cache the asset
    this.cache.set(cacheKey, generatedAsset);

    return generatedAsset;
  }

  /**
   * Register procedural renderer functions into PROP_REGISTRY
   */
  private registerProceduralRenderer(generatedId: string, baseType: string) {
    PROP_REGISTRY[generatedId] = {
      id: generatedId,
      name: `Generated ${baseType}`,
      category: 'scene',
      render: (ctx: DrawContext, pos: { x: number; y: number }, options?: any) => {
        const scale = options?.scale ?? 1.0;
        const group = ctx.svg.group().attr('aria-label', generatedId);

        switch (baseType) {
          case 'woodenSign': {
            const x = pos.x;
            const y = pos.y;
            // Post
            group.rect(14 * scale, 110 * scale).center(x, y + 25 * scale).fill('#78350f').stroke({ color: '#451a03', width: 2 });
            // Board
            group.rect(90 * scale, 55 * scale).center(x, y - 10 * scale).fill('#92400e').stroke({ color: '#451a03', width: 3 });
            // Nails
            group.circle(6 * scale).center(x - 35 * scale, y - 25 * scale).fill('#4b5563');
            group.circle(6 * scale).center(x + 35 * scale, y - 25 * scale).fill('#4b5563');
            // Wood lines
            group.line(x - 38 * scale, y - 10 * scale, x + 38 * scale, y - 10 * scale).stroke({ color: '#78350f', width: 2 });
            group.line(x - 38 * scale, y + 5 * scale, x + 38 * scale, y + 5 * scale).stroke({ color: '#78350f', width: 2 });
            break;
          }

          case 'crate': {
            const x = pos.x;
            const y = pos.y;
            const w = 70 * scale;
            const h = 70 * scale;
            group.rect(w, h).center(x, y).fill('#b45309').stroke({ color: '#78350f', width: 3 });
            // Cross braces
            group.line(x - w / 2, y - h / 2, x + w / 2, y + h / 2).stroke({ color: '#78350f', width: 2 });
            group.line(x - w / 2, y + h / 2, x + w / 2, y - h / 2).stroke({ color: '#78350f', width: 2 });
            // Outer frame border
            group.rect(w - 10 * scale, h - 10 * scale).center(x, y).fill('none').stroke({ color: '#d97706', width: 2 });
            break;
          }

          case 'house': {
            const x = pos.x;
            const y = pos.y;
            // Main body
            group.rect(180 * scale, 120 * scale).center(x, y + 30 * scale).fill('#fef3c7').stroke({ color: '#78350f', width: 3 });
            // Roof
            group.polygon(`${x - 100 * scale},${y - 30 * scale} ${x},${y - 110 * scale} ${x + 100 * scale},${y - 30 * scale}`)
                 .fill('#b91c1c').stroke({ color: '#7f1d1d', width: 3 });
            // Door
            group.rect(40 * scale, 70 * scale).center(x, y + 55 * scale).fill('#78350f').stroke({ color: '#451a03', width: 2 });
            // Window
            group.rect(35 * scale, 35 * scale).center(x - 50 * scale, y + 20 * scale).fill('#67e8f9').stroke({ color: '#0369a1', width: 2 });
            group.rect(35 * scale, 35 * scale).center(x + 50 * scale, y + 20 * scale).fill('#67e8f9').stroke({ color: '#0369a1', width: 2 });
            break;
          }

          case 'tower': {
            const x = pos.x;
            const y = pos.y;
            // Tower body
            group.rect(120 * scale, 240 * scale).center(x, y).fill('#9ca3af').stroke({ color: '#374151', width: 3 });
            // Battlements (top)
            group.rect(140 * scale, 30 * scale).center(x, y - 130 * scale).fill('#6b7280').stroke({ color: '#374151', width: 3 });
            // Window slots
            group.rect(20 * scale, 40 * scale).center(x, y - 40 * scale).fill('#1f2937');
            group.rect(20 * scale, 40 * scale).center(x, y + 40 * scale).fill('#1f2937');
            break;
          }

          case 'wall': {
            const x = pos.x;
            const y = pos.y;
            group.rect(220 * scale, 80 * scale).center(x, y).fill('#d1d5db').stroke({ color: '#4b5563', width: 3 });
            // Brick lines
            group.line(x - 110 * scale, y - 15 * scale, x + 110 * scale, y - 15 * scale).stroke({ color: '#9ca3af', width: 2 });
            group.line(x - 110 * scale, y + 15 * scale, x + 110 * scale, y + 15 * scale).stroke({ color: '#9ca3af', width: 2 });
            break;
          }

          case 'flag': {
            const x = pos.x;
            const y = pos.y;
            // Pole
            group.line(x, y - 100 * scale, x, y + 60 * scale).stroke({ color: '#374151', width: 4 });
            // Banner
            group.polygon(`${x},${y - 100 * scale} ${x + 70 * scale},${y - 75 * scale} ${x},${y - 50 * scale}`)
                 .fill('#ef4444').stroke({ color: '#991b1b', width: 2 });
            break;
          }

          default: {
            // Default simple box placeholder
            group.rect(80 * scale, 80 * scale).center(pos.x, pos.y).fill('#e5e7eb').stroke({ color: '#9ca3af', width: 2 });
            break;
          }
        }
      },
    };
  }
}

export const ProceduralAssetProvider = new ProceduralAssetProviderManager();
