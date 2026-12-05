import { SVG, Container } from '@svgdotjs/svg.js';
import rough from 'roughjs';
import { SceneJSON, DrawContext, CharacterConfig, PropConfig } from './types';
import { getBackground } from '../backgrounds/backgroundRegistry';
import { getStyle } from '../styles/styleRegistry';
import { getProp } from '../props/propRegistry';
import { getCharacterRenderer } from '../characters/characterRegistry';

export class StickmanRenderer {
  private containerEl: HTMLElement;
  private svgDoc: Container | null = null;
  private roughCanvas: any = null;
  private currentScene: SceneJSON | null = null;
  private selectedCharacterId: string | null = null;
  private onSelectCallback: ((char: CharacterConfig | null) => void) | null = null;

  // Dragging state
  private isDragging: boolean = false;
  private dragStartX: number = 0;
  private dragStartY: number = 0;
  private charInitialX: number = 0;
  private charInitialY: number = 0;

  constructor(container: HTMLElement) {
    this.containerEl = container;
  }

  public setOnSelectCallback(cb: (char: CharacterConfig | null) => void) {
    this.onSelectCallback = cb;
  }

  public render(scene: SceneJSON, selectedId?: string | null): Container {
    this.currentScene = scene;
    if (selectedId !== undefined) {
      this.selectedCharacterId = selectedId;
    }

    // Clear previous DOM container content
    this.containerEl.innerHTML = '';

    // Create SVG document instance
    const width = scene.width || 1280;
    const height = scene.height || 720;

    const svg = SVG().addTo(this.containerEl).size('100%', '100%').viewbox(0, 0, width, height);
    this.svgDoc = svg;

    // Attach rough.js canvas if needed
    const svgDomNode = svg.node as unknown as SVGSVGElement;
    this.roughCanvas = rough.svg(svgDomNode);

    const styleOpts = getStyle(scene.style || 'clean');

    const mainGroup = svg.group().attr('aria-label', 'stickman-scene-root');

    // 1. Render Background
    const bgItem = getBackground(scene.background);
    const bgCtx: DrawContext = {
      svg: mainGroup,
      rc: this.roughCanvas,
      style: styleOpts,
      detailLevel: 5,
    };
    bgItem.render(bgCtx, width, height);

    // 2. Render Scene Props (Tables, Rocks, Trees, Horse, etc.)
    if (scene.props && scene.props.length > 0) {
      const propGroup = mainGroup.group().attr('aria-label', 'scene-props');
      for (const propConfig of scene.props) {
        const propItem = getProp(propConfig.type);
        if (propItem) {
          const propCtx: DrawContext = {
            svg: propGroup,
            rc: this.roughCanvas,
            style: styleOpts,
            detailLevel: 5,
          };
          propItem.render(propCtx, { x: propConfig.x, y: propConfig.y }, {
            ...propConfig.options,
            scale: propConfig.scale,
            rotation: propConfig.rotation,
          });
        }
      }
    }

    // 3. Render Characters
    const charGroupRoot = mainGroup.group().attr('aria-label', 'scene-characters');
    for (const charConfig of scene.characters) {
      const charDetailLevel = charConfig.detailLevel || 3;
      const charCtx: DrawContext = {
        svg: charGroupRoot,
        rc: this.roughCanvas,
        style: {
          ...styleOpts,
          strokeWidth: charConfig.lineWidth || styleOpts.strokeWidth,
          strokeColor: charConfig.strokeColor || styleOpts.strokeColor,
          fillColor: charConfig.fillColor || styleOpts.fillColor,
        },
        detailLevel: charDetailLevel,
      };

      const rendererFn = getCharacterRenderer(charConfig.type);
      const charElement = rendererFn(charCtx, charConfig);

      // Make character element interactive for dragging & selection
      if (charElement) {
        const node = charElement.node;
        node.style.cursor = 'grab';

        // Highlight box if selected
        if (this.selectedCharacterId === charConfig.id || (scene.characters.length === 1 && !this.selectedCharacterId)) {
          this.selectedCharacterId = charConfig.id || null;
          charGroupRoot
            .rect(140 * charConfig.scale, 200 * charConfig.scale)
            .center(charConfig.x, charConfig.y - 40 * charConfig.scale)
            .fill('none')
            .stroke({ color: '#38bdf8', width: 2, dasharray: '6,6' });
        }

        // Mouse Down for dragging
        node.addEventListener('mousedown', (e: MouseEvent) => {
          e.stopPropagation();
          this.selectedCharacterId = charConfig.id || null;
          if (this.onSelectCallback) {
            this.onSelectCallback(charConfig);
          }

          this.isDragging = true;
          this.dragStartX = e.clientX;
          this.dragStartY = e.clientY;
          this.charInitialX = charConfig.x;
          this.charInitialY = charConfig.y;

          const onMouseMove = (me: MouseEvent) => {
            if (!this.isDragging) return;
            const rect = this.containerEl.getBoundingClientRect();
            const scaleX = width / rect.width;
            const scaleY = height / rect.height;

            const dx = (me.clientX - this.dragStartX) * scaleX;
            const dy = (me.clientY - this.dragStartY) * scaleY;

            charConfig.x = Math.round(this.charInitialX + dx);
            charConfig.y = Math.round(this.charInitialY + dy);

            this.render(this.currentScene!, this.selectedCharacterId);
          };

          const onMouseUp = () => {
            this.isDragging = false;
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
          };

          window.addEventListener('mousemove', onMouseMove);
          window.addEventListener('mouseup', onMouseUp);
        });
      }
    }

    // Click canvas background to deselect
    svg.node.addEventListener('click', (e: MouseEvent) => {
      if (e.target === svg.node) {
        this.selectedCharacterId = null;
        if (this.onSelectCallback) {
          this.onSelectCallback(null);
        }
        this.render(this.currentScene!, null);
      }
    });

    return svg;
  }

  public getSVGString(): string {
    return this.containerEl.innerHTML;
  }
}
