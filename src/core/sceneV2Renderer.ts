// ============================================================
// SCENE V2 RENDERER
// Converts SceneV2 into vector illustration using AssetRegistry.
// Renders Hand-Coded Assets, Procedural Assets, and Editor Placeholders.
// Wraps objects with data-object-id for interactive selection.
// ============================================================

import { SVG, Container } from '@svgdotjs/svg.js';
import { SceneV2, SceneObjectV2, DepthLayer } from '../scene/sceneSchema';
import { expandGroups } from '../scene/sceneBuilder';
import { getBackground } from '../backgrounds/backgroundRegistry';
import { getStyle } from '../styles/styleRegistry';
import { getProp } from '../props/propRegistry';
import { getCharacterRenderer } from '../characters/characterRegistry';
import { getAssetMetadata } from '../assets/metadata';
import { CharacterConfig, DrawContext, ExpressionType, DetailLevel, StyleType } from './types';

// Depth layer rendering order
const LAYER_ORDER: DepthLayer[] = ['sky', 'background', 'midground', 'foreground', 'overlay'];

function depthToZIndex(d: DepthLayer): number {
  return LAYER_ORDER.indexOf(d);
}

function assetTypePriority(obj: SceneObjectV2): number {
  if (obj.assetType === 'environment') return 0;
  if (obj.assetType === 'prop') return 1;
  if (obj.assetType === 'character') return 2;
  return 3;
}

export class SceneV2Renderer {
  private containerEl: HTMLElement;
  private svgDoc: Container | null = null;
  private currentScene: SceneV2 | null = null;

  constructor(container: HTMLElement) {
    this.containerEl = container;
  }

  public render(scene: SceneV2): Container {
    this.currentScene = scene;
    this.containerEl.innerHTML = '';

    const width = scene.canvas.width || 1280;
    const height = scene.canvas.height || 720;

    const svg = SVG().addTo(this.containerEl).size('100%', '100%').viewbox(0, 0, width, height);
    this.svgDoc = svg;

    const styleOpts = getStyle((scene.style || 'cartoon') as StyleType);
    const bgItem = getBackground(scene.background?.asset);
    const bgCtx: DrawContext = { svg, rc: null, style: styleOpts, detailLevel: 5 };
    bgItem.render(bgCtx, width, height);

    const baseWidth = 1280;
    const baseHeight = 720;
    const scale = Math.min(width / baseWidth, height / baseHeight);
    const offsetX = (width - baseWidth * scale) / 2;
    const offsetY = (height - baseHeight * scale) / 2;
    const root = svg.group().attr({
      'aria-label': 'scene-root-v2',
      transform: `matrix(${scale} 0 0 ${scale} ${offsetX} ${offsetY})`,
    });

    // 2. Collect all objects (including expanded groups), filter visible, and sort by depth + order
    const flatObjects: SceneObjectV2[] = [
      ...scene.objects,
      ...expandGroups(scene),
    ]
      .filter((obj) => obj.visible !== false) // STEP 15: Hide invisible objects
      .sort((a, b) => {
        const dA = depthToZIndex(a.depth);
        const dB = depthToZIndex(b.depth);
        if (dA !== dB) return dA - dB;
        const orderA = a.order ?? 0;
        const orderB = b.order ?? 0;
        if (orderA !== orderB) return orderA - orderB; // STEP 16: Sort by order
        return assetTypePriority(a) - assetTypePriority(b);
      });

    // 3. Render each object in depth order, wrapping with data-object-id
    for (const obj of flatObjects) {
      const wrapperGroup = root.group().attr({
        'data-object-id': obj.id,
        'data-asset-type': obj.assetType,
        class: 'scene-object-group',
      });

      const objCtx: DrawContext = {
        svg: wrapperGroup,
        rc: null,
        style: styleOpts,
        detailLevel: (obj.detailLevel ?? 3) as DetailLevel,
      };

      // Check for Missing Asset status
      if (obj.isMissing || obj.asset.startsWith('missing_')) {
        this.renderMissingPlaceholder(objCtx, obj);
        continue;
      }

      if (obj.assetType === 'character') {
        this.renderCharacter(objCtx, obj, styleOpts, baseWidth, baseHeight, svg.node as unknown as SVGSVGElement);
      } else if (obj.assetType === 'environment' || obj.assetType === 'prop') {
        this.renderEnvironmentObject(objCtx, obj);
      }
    }

    return svg;
  }

  /** Render Editor-Style Placeholder for Missing Assets (STEP 11) */
  private renderMissingPlaceholder(ctx: DrawContext, obj: SceneObjectV2) {
    const scale = obj.scale || 1.0;
    const w = 110 * scale;
    const h = 140 * scale;

    const group = ctx.svg.group().attr('aria-label', `missing-asset-${obj.id}`);

    // Dashed editor box
    group
      .rect(w, h)
      .center(obj.x, obj.y)
      .fill('rgba(239, 68, 68, 0.08)')
      .stroke({ color: '#ef4444', width: 2, dasharray: '6,4' });

    // Question mark badge
    group
      .circle(32 * scale)
      .center(obj.x, obj.y - 25 * scale)
      .fill('#fee2e2')
      .stroke({ color: '#ef4444', width: 2 });

    group
      .plain('?')
      .move(obj.x - 5 * scale, obj.y - 35 * scale)
      .font({ size: 18 * scale, weight: 'bold', fill: '#dc2626' });

    // Missing text label
    const labelText = obj.missingLabel || obj.label || obj.asset.replace('missing_', '');
    group
      .plain(`Missing Asset:`)
      .move(obj.x - w / 2 + 8, obj.y + 15 * scale)
      .font({ size: 10 * scale, weight: '600', fill: '#991b1b' });

    group
      .plain(labelText.length > 16 ? labelText.substring(0, 14) + '..' : labelText)
      .move(obj.x - w / 2 + 8, obj.y + 30 * scale)
      .font({ size: 11 * scale, weight: 'bold', fill: '#dc2626' });
  }

  private renderCharacter(
    ctx: DrawContext,
    obj: SceneObjectV2,
    styleOpts: any,
    _width: number,
    _height: number,
    _svgNode: SVGSVGElement
  ) {
    const charConfig: CharacterConfig = {
      id: obj.id,
      type: obj.asset as any,
      pose: obj.pose || 'stand',
      expression: (obj.expression || 'neutral') as ExpressionType,
      x: obj.x,
      y: obj.y,
      scale: obj.scale,
      rotation: obj.rotation || 0,
      flipX: obj.flipX ?? false,
      detailLevel: (obj.detailLevel ?? 3) as DetailLevel,
      clothes: obj.clothes,
      headProp: obj.headProp,
      prop: obj.attachments && obj.attachments.length > 0 ? obj.attachments[0].asset : undefined,
      strokeColor: styleOpts.strokeColor,
      fillColor: styleOpts.fillColor,
    };
    (charConfig as any).rigPose = (obj as any).rigPose;

    const metadata = getAssetMetadata(obj.asset);
    const rendererKey = metadata?.rendererId ?? obj.asset;
    const rendererFn = getCharacterRenderer(rendererKey);

    if (!rendererFn) {
      this.renderMissingPlaceholder(ctx, obj);
      return;
    }

    const charCtx: DrawContext = {
      ...ctx,
      style: {
        ...styleOpts,
        strokeWidth: styleOpts.strokeWidth,
      },
      detailLevel: charConfig.detailLevel,
    };
    rendererFn(charCtx, charConfig);
  }

  private renderEnvironmentObject(ctx: DrawContext, obj: SceneObjectV2) {
    const propItem = getProp(obj.asset);
    if (!propItem) {
      this.renderMissingPlaceholder(ctx, obj);
      return;
    }

    propItem.render(
      ctx,
      { x: obj.x, y: obj.y },
      {
        scale: obj.scale,
        rotation: obj.rotation,
        ...obj.options,
      }
    );
  }

  public getSVGString(): string {
    // Clone container to strip editor selection handles when exporting SVG
    const clone = this.containerEl.cloneNode(true) as HTMLElement;
    const overlay = clone.querySelector('#editor-selection-overlay');
    if (overlay) overlay.remove();
    return clone.innerHTML;
  }
}
