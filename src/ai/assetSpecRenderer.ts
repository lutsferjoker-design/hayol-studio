// ============================================================
// ASSET SPEC RENDERER (PHASE 4 — STEP 9 & 15)
// Data-driven renderer for AI-generated characters and objects.
// Reuses existing composition engine (base character renderers, props)
// and adds safe vector accessories (crystal spikes, horns, wings, gems).
// ============================================================

import { AssetSpec, SpecAccessory } from './assetSpec';
import { DrawContext, Point2D, CharacterConfig } from '../core/types';
import { getCharacterRenderer } from '../characters/characterRegistry';
import { getProp } from '../props/propRegistry';

export function renderGeneratedAssetSpec(
  ctx: DrawContext,
  spec: AssetSpec,
  pos: Point2D,
  options?: any
) {
  const scale = options?.scale ?? 1.0;
  const style = ctx.style;
  const root = ctx.svg.group().attr('aria-label', `ai-asset-${spec.name}`);

  // 1. CHARACTER RENDERING VIA COMPOSITION ENGINE (STEP 8 & 9)
  if (spec.category === 'character' || spec.character) {
    const charSpec = spec.character || { bodyType: 'warrior' };
    const bodyType = charSpec.bodyType || 'warrior';

    const charConfig: CharacterConfig = {
      id: `ai_${spec.name}`,
      type: bodyType as any,
      pose: options?.pose || charSpec.defaultPose || 'stand',
      expression: options?.expression || charSpec.defaultExpression || 'confident',
      x: pos.x,
      y: pos.y,
      scale,
      rotation: options?.rotation || 0,
      detailLevel: 4,
      clothes: charSpec.clothing && charSpec.clothing.length > 0 ? charSpec.clothing[0].type : undefined,
      prop: charSpec.props && charSpec.props.length > 0 ? charSpec.props[0].type : undefined,
      strokeColor: spec.palette.outline || style.strokeColor,
      fillColor: spec.palette.primary || style.fillColor,
    };

    // Draw base character
    const baseRenderer = getCharacterRenderer(bodyType);
    if (baseRenderer) {
      const charCtx: DrawContext = { ...ctx, svg: root };
      baseRenderer(charCtx, charConfig);
    }

    // Draw AI Custom Accessories (crystal spikes, horns, wings, gems)
    if (charSpec.accessories && charSpec.accessories.length > 0) {
      const accGroup = root.group().attr('aria-label', 'ai-accessories');
      charSpec.accessories.forEach((acc) => {
        renderAccessory(accGroup, acc, pos, scale, spec.palette);
      });
    }

    return;
  }

  // 2. PRIMITIVE OBJECT RENDERING (FOR COMPLEX OBJECTS — STEP 16)
  if (spec.primitiveObject && spec.primitiveObject.primitives) {
    const primGroup = root.group().attr('aria-label', 'ai-primitives');
    spec.primitiveObject.primitives.forEach((prim) => {
      const px = pos.x + prim.x * scale;
      const py = pos.y + prim.y * scale;
      const stroke = prim.stroke || spec.palette.outline;
      const fill = prim.fill || spec.palette.primary;

      switch (prim.type) {
        case 'circle': {
          const r = (prim.radius || 20) * scale;
          primGroup.circle(r * 2).center(px, py).fill(fill).stroke({ color: stroke, width: style.strokeWidth });
          break;
        }
        case 'rect': {
          const w = (prim.width || 40) * scale;
          const h = (prim.height || 40) * scale;
          primGroup.rect(w, h).center(px, py).fill(fill).stroke({ color: stroke, width: style.strokeWidth });
          break;
        }
        case 'roundedRect': {
          const w = (prim.width || 40) * scale;
          const h = (prim.height || 40) * scale;
          primGroup.rect(w, h).radius(8 * scale).center(px, py).fill(fill).stroke({ color: stroke, width: style.strokeWidth });
          break;
        }
        case 'line': {
          const w = (prim.width || 40) * scale;
          primGroup.line(px - w / 2, py, px + w / 2, py).stroke({ color: stroke, width: style.strokeWidth });
          break;
        }
        case 'polygon': {
          if (prim.points) {
            primGroup.polygon(prim.points).fill(fill).stroke({ color: stroke, width: style.strokeWidth });
          }
          break;
        }
      }
    });
  }
}

/** Render custom AI accessories (crystal spikes, horns, wings, gems) */
function renderAccessory(
  group: any,
  acc: SpecAccessory,
  pos: Point2D,
  scale: number,
  palette: AssetSpec['palette']
) {
  const primaryColor = acc.color || palette.primary || '#38bdf8';
  const accentColor = palette.accent || '#a855f7';
  const outlineColor = palette.outline || '#0f172a';

  switch (acc.type) {
    case 'crystalSpike': {
      // Crystal spikes on shoulders or head
      const isShoulders = acc.placement === 'shoulders';
      const isHead = acc.placement === 'head';

      const sy = isHead ? pos.y - 75 * scale : isShoulders ? pos.y - 40 * scale : pos.y - 20 * scale;

      // Left spike
      group.polygon(`${pos.x - 35 * scale},${sy} ${pos.x - 55 * scale},${sy - 30 * scale} ${pos.x - 25 * scale},${sy - 20 * scale}`)
           .fill(primaryColor).stroke({ color: outlineColor, width: 2 });
      group.polygon(`${pos.x - 35 * scale},${sy} ${pos.x - 45 * scale},${sy - 25 * scale} ${pos.x - 25 * scale},${sy - 20 * scale}`)
           .fill(accentColor).opacity(0.6);

      // Right spike
      group.polygon(`${pos.x + 35 * scale},${sy} ${pos.x + 55 * scale},${sy - 30 * scale} ${pos.x + 25 * scale},${sy - 20 * scale}`)
           .fill(primaryColor).stroke({ color: outlineColor, width: 2 });
      group.polygon(`${pos.x + 35 * scale},${sy} ${pos.x + 45 * scale},${sy - 25 * scale} ${pos.x + 25 * scale},${sy - 20 * scale}`)
           .fill(accentColor).opacity(0.6);
      break;
    }

    case 'horn': {
      // Horns on head
      const hy = pos.y - 75 * scale;
      group.path(`M ${pos.x - 15 * scale} ${hy} Q ${pos.x - 35 * scale} ${hy - 25 * scale} ${pos.x - 25 * scale} ${hy - 45 * scale} Q ${pos.x - 10 * scale} ${hy - 30 * scale} ${pos.x - 5 * scale} ${hy}`)
           .fill(primaryColor).stroke({ color: outlineColor, width: 2 });

      group.path(`M ${pos.x + 15 * scale} ${hy} Q ${pos.x + 35 * scale} ${hy - 25 * scale} ${pos.x + 25 * scale} ${hy - 45 * scale} Q ${pos.x + 10 * scale} ${hy - 30 * scale} ${pos.x + 5 * scale} ${hy}`)
           .fill(primaryColor).stroke({ color: outlineColor, width: 2 });
      break;
    }

    case 'wing': {
      // Dragon/Angel Wings on back
      const wy = pos.y - 30 * scale;
      group.path(`M ${pos.x - 20 * scale} ${wy} Q ${pos.x - 90 * scale} ${wy - 60 * scale} ${pos.x - 80 * scale} ${wy + 20 * scale} Q ${pos.x - 50 * scale} ${wy + 40 * scale} ${pos.x - 15 * scale} ${wy + 20 * scale} Z`)
           .fill(primaryColor).stroke({ color: outlineColor, width: 2 }).opacity(0.85);

      group.path(`M ${pos.x + 20 * scale} ${wy} Q ${pos.x + 90 * scale} ${wy - 60 * scale} ${pos.x + 80 * scale} ${wy + 20 * scale} Q ${pos.x + 50 * scale} ${wy + 40 * scale} ${pos.x + 15 * scale} ${wy + 20 * scale} Z`)
           .fill(primaryColor).stroke({ color: outlineColor, width: 2 }).opacity(0.85);
      break;
    }

    case 'gem': {
      // Glowing crystal gem on chest
      const gy = pos.y - 35 * scale;
      group.polygon(`${pos.x},${gy - 15 * scale} ${pos.x + 12 * scale},${gy} ${pos.x},${gy + 15 * scale} ${pos.x - 12 * scale},${gy}`)
           .fill(accentColor).stroke({ color: outlineColor, width: 2 });
      break;
    }
  }
}
